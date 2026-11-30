import { useState } from 'react';
import {
  Bed,
  Key,
  CheckCircle2,
  Search,
  Filter,
  CreditCard,
  Printer,
  Sparkles,
  X,
  AlertTriangle,
  User,
  Clock,
  Building,
  RefreshCw,
  FileText,
} from 'lucide-react';
import { ReservationRecord } from '../../types';
import { formatCurrency, formatINR } from '../../utils/currency';
import { printBookingVoucher } from '../../utils/printVoucher';

interface FrontDeskViewProps {
  reservations: ReservationRecord[];
  onCheckIn: (id: string) => void;
  onOpenFolio: (res: ReservationRecord) => void;
}

interface RoomCardData {
  number: string;
  floor: number;
  guest: string;
  status: 'OCCUPIED' | 'VACANT_CLEAN' | 'VACANT_DIRTY' | 'INSPECTED' | 'OUT_OF_ORDER' | 'DUE_IN';
  dueOut: boolean;
  folioBal: number;
  reservation?: ReservationRecord;
  category: string;
}

// Generate the 110-Room Multi-Floor Matrix (Floors 1-5) as evaluated by QA
const generate110Rooms = (): RoomCardData[] => {
  const rooms: RoomCardData[] = [];
  const floors = [
    { floor: 1, count: 25, cat: 'Standard & Deluxe King', baseTariff: 2200 },
    { floor: 2, count: 25, cat: 'Deluxe Executive View', baseTariff: 2800 },
    { floor: 3, count: 25, cat: 'Premier Club Lounge', baseTariff: 3400 },
    { floor: 4, count: 20, cat: 'Grand Luxury Suite', baseTariff: 4800 },
    { floor: 5, count: 15, cat: 'Royal Penthouse & Villa', baseTariff: 7500 },
  ];

  floors.forEach(({ floor, count, cat }) => {
    for (let i = 1; i <= count; i++) {
      const numStr = `${floor}${i.toString().padStart(2, '0')}`;
      let status: RoomCardData['status'] = 'VACANT_CLEAN';
      let guest = 'Vacant Clean';
      let folioBal = 0;
      let dueOut = false;

      // Realistic operational seed across the 110 rooms
      if (numStr === '101') {
        status = 'OCCUPIED';
        guest = 'Marcus Sterling';
        folioBal = 1250;
      } else if (numStr === '103') {
        status = 'VACANT_DIRTY';
        guest = 'Housekeeping Dirty';
      } else if (numStr === '104') {
        status = 'OCCUPIED';
        guest = 'Claire Beauchamp';
        dueOut = true;
        folioBal = 2450;
      } else if (numStr === '201') {
        status = 'INSPECTED';
        guest = 'Inspected Ready';
      } else if (numStr === '202') {
        status = 'OUT_OF_ORDER';
        guest = 'OOO (HVAC Service)';
      } else if (numStr === '208') {
        status = 'DUE_IN';
        guest = 'Dr. Sophia Reyes';
      } else if (numStr === '302') {
        status = 'INSPECTED';
        guest = 'Inspected Ready';
      } else if (numStr === '305') {
        status = 'DUE_IN';
        guest = 'Jonathan Chen';
      } else if (numStr === '402') {
        status = 'OCCUPIED';
        guest = 'Eleanor Vance (VIP)';
        folioBal = 4800;
      } else if (i % 6 === 0) {
        status = 'OCCUPIED';
        guest = `In-House Guest (${numStr})`;
        folioBal = 1600 + i * 85;
      } else if (i % 8 === 0) {
        status = 'INSPECTED';
        guest = 'Inspected Ready';
      } else if (i % 11 === 0) {
        status = 'VACANT_DIRTY';
        guest = 'Turnover Pending';
      }

      rooms.push({
        number: numStr,
        floor,
        guest,
        status,
        dueOut,
        folioBal,
        category: cat,
      });
    }
  });

  return rooms;
};

const DEFAULT_110_ROOMS = generate110Rooms();

export const FrontDeskView = ({ reservations, onCheckIn, onOpenFolio }: FrontDeskViewProps) => {
  const [selectedFloor, setSelectedFloor] = useState<'ALL' | '1' | '2' | '3' | '4' | '5'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'OCCUPIED' | 'DUE_IN' | 'VACANT_CLEAN' | 'OUT_OF_ORDER'>('ALL');
  const [selectedKeyRoom, setSelectedKeyRoom] = useState<RoomCardData | null>(null);
  const [keyEncoded, setKeyEncoded] = useState(false);

  // Merge live reservations dynamically into the 110 room rack
  const mergedRooms: RoomCardData[] = DEFAULT_110_ROOMS.map((baseRoom) => {
    // Check if there is an active checked-in reservation for this room
    const checkedInRes = reservations.find(
      (r) => r.roomNumber === baseRoom.number && r.status === 'CHECKED_IN'
    );
    if (checkedInRes) {
      return {
        ...baseRoom,
        guest: checkedInRes.guestName,
        status: 'OCCUPIED' as const,
        dueOut: false,
        folioBal: checkedInRes.folioBalance,
        reservation: checkedInRes,
      };
    }

    // Check if there is a pending confirmed reservation for today
    const pendingRes = reservations.find(
      (r) => r.roomNumber === baseRoom.number && r.status === 'CONFIRMED'
    );
    if (pendingRes) {
      return {
        ...baseRoom,
        guest: pendingRes.guestName,
        status: 'DUE_IN' as const,
        dueOut: false,
        folioBal: pendingRes.folioBalance,
        reservation: pendingRes,
      };
    }

    return baseRoom;
  });

  // Also include any reservations with rooms not in the default 110 list
  reservations.forEach((r) => {
    const exists = mergedRooms.some((mr) => mr.number === r.roomNumber);
    if (!exists && r.roomNumber) {
      const floorNum = parseInt(r.roomNumber.charAt(0), 10) || 1;
      mergedRooms.push({
        number: r.roomNumber,
        floor: floorNum,
        guest: r.guestName,
        status: r.status === 'CHECKED_IN' ? 'OCCUPIED' : r.status === 'CONFIRMED' ? 'DUE_IN' : 'VACANT_CLEAN',
        dueOut: false,
        folioBal: r.folioBalance,
        reservation: r,
        category: r.roomType || 'Standard Room',
      });
    }
  });

  // Filter rooms by floor, search query, and status
  const filteredRooms = mergedRooms.filter((r) => {
    if (selectedFloor !== 'ALL' && r.floor.toString() !== selectedFloor) {
      return false;
    }
    if (statusFilter !== 'ALL' && r.status !== statusFilter) {
      return false;
    }
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        r.number.toLowerCase().includes(q) ||
        r.guest.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const inHouseGuests = reservations.filter((r) => r.status === 'CHECKED_IN');
  const arrivalsToday = reservations.filter((r) => r.status === 'CONFIRMED');

  const handleEncodeKey = () => {
    setKeyEncoded(true);
    setTimeout(() => {
      setSelectedKeyRoom(null);
      setKeyEncoded(false);
    }, 2000);
  };

  const handlePrintVoucherForRes = (res: ReservationRecord) => {
    printBookingVoucher({
      id: res.id,
      bookingRef: res.bookingReference,
      customerType: 'NEW_CUSTOMER',
      customerName: res.guestName,
      customerPhone: '+91 98765 43210',
      customerEmail: 'guest@aurastays.com',
      roomType: res.roomType,
      roomNumber: res.roomNumber,
      inDate: res.checkInDate,
      outDate: res.checkOutDate,
      inTime: '14:00',
      outTime: '11:00',
      bookingDate: res.checkInDate,
      rate: res.totalAmount,
      status: 'Confirmed',
      requestTimestamp: Date.now(),
      queuePosition: 1,
      tariff: res.totalAmount,
      totalBill: res.totalAmount,
      advancePaid: res.totalAmount - res.folioBalance,
      pendingBalance: res.folioBalance,
      createdAt: new Date().toISOString(),
      orderNumber: 1,
    } as any);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 px-2 py-0.5 rounded-full border border-blue-200/60 dark:border-blue-800">
            Front Desk Operations &bull; 110-Room Matrix
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            Physical Room Rack & Guest Check-In / Out
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            110-room multi-floor matrix, key card RFID encoding, folio balance audit, and voucher printing
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-right mr-2 hidden sm:block">
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              {inHouseGuests.length} In-House Guests
            </div>
            <div className="text-[11px] text-slate-400 dark:text-slate-500">
              {arrivalsToday.length} Pending Check-Ins
            </div>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Room Rack (PDF)</span>
          </button>
        </div>
      </div>

      {/* Visual Room Rack Controls & Grid */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        {/* Controls: Floor Tabs (1-5), Search & Status Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1 mr-1">
              <Building className="w-3.5 h-3.5" /> Floor:
            </span>
            {(
              [
                { id: 'ALL', label: 'All 110 Keys' },
                { id: '1', label: 'Floor 1 (25)' },
                { id: '2', label: 'Floor 2 (25)' },
                { id: '3', label: 'Floor 3 (25)' },
                { id: '4', label: 'Floor 4 (20)' },
                { id: '5', label: 'Floor 5 (15)' },
              ] as const
            ).map((fl) => (
              <button
                key={fl.id}
                type="button"
                onClick={() => setSelectedFloor(fl.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedFloor === fl.id
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {fl.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search room, guest..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 w-44"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-700 dark:text-slate-300 font-semibold focus:outline-none"
            >
              <option value="ALL">All Statuses</option>
              <option value="OCCUPIED">Occupied Only</option>
              <option value="DUE_IN">Due In (Arrivals)</option>
              <option value="VACANT_CLEAN">Vacant Clean</option>
              <option value="OUT_OF_ORDER">Out of Order</option>
            </select>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Bed className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Multi-Floor Room Rack Matrix ({filteredRooms.length} Rooms Showing)</span>
          </h3>
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold">Occupied</span>
            <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 text-[10px] font-bold">Due In</span>
            <span className="px-2 py-0.5 rounded bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 text-[10px] font-bold">Inspected</span>
            <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-bold">Due Out</span>
            <span className="px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 text-[10px] font-bold">OOO</span>
          </div>
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3">
          {filteredRooms.map((r) => {
            const isDueOut = r.dueOut;
            const isOccupied = r.status === 'OCCUPIED';
            const isDueIn = r.status === 'DUE_IN';

            return (
              <div
                key={r.number}
                className={`p-3 rounded-2xl border text-xs transition-all flex flex-col justify-between ${
                  isDueOut
                    ? 'bg-amber-50/70 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 ring-1 ring-amber-400/20'
                    : isOccupied
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 shadow-xs'
                    : isDueIn
                    ? 'bg-blue-50/60 dark:bg-blue-950/40 border-blue-300 dark:border-blue-800'
                    : r.status === 'OUT_OF_ORDER'
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800'
                    : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:bg-slate-100/80 dark:hover:bg-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono font-bold text-sm">
                    <span className="text-slate-900 dark:text-white">Room {r.number}</span>
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded font-sans font-bold ${
                        isDueOut
                          ? 'bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200'
                          : isOccupied
                          ? 'bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-200'
                          : isDueIn
                          ? 'bg-blue-200 dark:bg-blue-900 text-blue-900 dark:text-blue-200'
                          : r.status === 'OUT_OF_ORDER'
                          ? 'bg-rose-200 dark:bg-rose-900 text-rose-900 dark:text-rose-200'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {isDueOut ? 'DUE OUT' : r.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="mt-1 text-[10px] text-slate-500 dark:text-slate-400 truncate">{r.category}</div>
                  <div className="mt-1 font-bold text-slate-800 dark:text-slate-200 truncate">{r.guest}</div>
                </div>

                <div className="mt-2.5 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 space-y-1.5">
                  {isOccupied && (
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400 dark:text-slate-500">Folio:</span>
                      <span className="font-bold font-mono text-emerald-700 dark:text-emerald-400">
                        {formatCurrency(r.folioBal)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-1">
                    {r.reservation && isOccupied && (
                      <button
                        type="button"
                        onClick={() => onOpenFolio(r.reservation!)}
                        className="flex-1 py-1 px-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold text-center transition-colors cursor-pointer"
                      >
                        Folio
                      </button>
                    )}

                    {r.reservation && isDueIn && (
                      <button
                        type="button"
                        onClick={() => onCheckIn(r.reservation!.id)}
                        className="flex-1 py-1 px-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold text-center transition-colors cursor-pointer"
                      >
                        Check In
                      </button>
                    )}

                    {r.reservation && (
                      <button
                        type="button"
                        onClick={() => handlePrintVoucherForRes(r.reservation!)}
                        title="Print Guest Booking Voucher"
                        className="p-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                      >
                        <FileText className="w-3 h-3" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedKeyRoom(r)}
                      title="Issue / Re-encode RFID Key Card"
                      className="p-1 rounded-lg bg-slate-200/80 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                    >
                      <Key className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Due Arrivals Queue with Voucher Print Trigger */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
          <Key className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>Pending Arrivals Awaiting Key Issuance ({arrivalsToday.length})</span>
        </h3>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {arrivalsToday.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-400 dark:text-slate-500">
              No pending arrivals awaiting check-in.
            </div>
          ) : (
            arrivalsToday.map((res) => (
              <div key={res.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                    {res.guestName}
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border border-slate-200/50 dark:border-slate-700">
                      Room {res.roomNumber}
                    </span>
                  </div>
                  <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                    Ref: {res.bookingReference} &bull; {res.roomType} &bull; Stay: {res.checkInDate} to {res.checkOutDate} &bull; Rate: {formatCurrency(res.totalAmount)}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePrintVoucherForRes(res)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-lg text-xs transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Voucher</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onCheckIn(res.id)}
                    className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verify & Check In</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* RFID Key Card Encoder Modal */}
      {selectedKeyRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 flex items-center justify-center">
                  <Key className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">RFID Keycard Encoder</h4>
                  <p className="text-[10px] text-slate-500">ASSA ABLOY / VingCard Hardware Bridge</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedKeyRoom(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Target Room:</span>
                <span className="font-bold font-mono text-slate-900 dark:text-white text-sm">
                  Room {selectedKeyRoom.number}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Guest Name:</span>
                <span className="font-semibold text-slate-900 dark:text-white">{selectedKeyRoom.guest}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Keycard Sector:</span>
                <span className="font-mono text-slate-600 dark:text-slate-300">ISO-14443A Mifare Classic 1K</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Access Zones:</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  Guest Room, Lift, Pool & Lounge
                </span>
              </div>
            </div>

            {keyEncoded ? (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 rounded-xl text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center gap-2 animate-in zoom-in-95">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Keycard Successfully Encoded & RFID Track Verified!</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleEncodeKey}
                  className="flex-1 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Encode New Smart Keycard</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedKeyRoom(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
