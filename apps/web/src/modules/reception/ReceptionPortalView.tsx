import React, { useState, useMemo, useEffect } from 'react';
import {
  ConciergeBell,
  BedDouble,
  CreditCard,
  UtensilsCrossed,
  ArrowDownRight,
  ArrowUpRight,
  Search,
  Eye,
  LogOut,
  RefreshCw,
  Printer,
  ShieldCheck,
  Clock,
  UserCheck,
  Building,
  CheckCircle2,
  AlertCircle,
  Phone,
  Mail,
  Receipt,
  ChefHat,
  Sparkles,
  Award,
  Layers,
  ChevronRight,
  Calendar,
  Lock,
} from 'lucide-react';
import { ReservationRecord, RestaurantOrder, MemberRecord } from '../../types';
import { ThemeToggle } from '../../components/ThemeToggle';

export interface ReceptionPortalViewProps {
  receptionist: {
    id: string;
    name: string;
    email?: string;
    role?: string;
    counter?: string;
    shift?: string;
  };
  reservations: ReservationRecord[];
  orders: RestaurantOrder[];
  onLogout?: () => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
  isEmbeddedInAdmin?: boolean;
}

// Full 110-room inventory with categorized categories according to hotel specifications
interface RoomInventoryItem {
  number: string;
  floor: number;
  category: string;
  bedType: string;
  ratePer12Hrs: number;
  status: 'OCCUPIED' | 'VACANT_CLEAN' | 'VACANT_DIRTY' | 'INSPECTED';
  guestName?: string;
  guestPhone?: string;
  inTime?: string;
  outTime?: string;
  folioBalance?: number;
  bookingRef?: string;
  keyCard?: string;
}

// 1. Initial 110 Rooms Mock Generator
const generateHotelRooms = (activeReservations: ReservationRecord[]): RoomInventoryItem[] => {
  const categories = [
    { name: 'Single Room - Standard', bed: '1 Single Comfort Bed', rate: 1000 },
    { name: 'Single Room - Deluxe', bed: '1 Queen Bed', rate: 1400 },
    { name: 'Single Room - Executive', bed: '1 King Bed', rate: 1800 },
    { name: 'Single Room - Suite', bed: '1 Royal King Suite Bed', rate: 2500 },
    { name: 'Double Room - Standard', bed: '1 Double Bed', rate: 1500 },
    { name: 'Double Room - Deluxe', bed: '1 King Comfort Bed', rate: 2000 },
    { name: 'Double Room - Executive', bed: '1 King Luxury Bed', rate: 2600 },
    { name: 'Double Room - Suite', bed: '1 Royal King Suite Bed', rate: 3500 },
    { name: 'Twin Sharing Room', bed: '2 Twin Separate Beds', rate: 1600 },
    { name: 'Triple Sharing Room', bed: '3 Single Comfort Beds', rate: 2200 },
    { name: 'Super Deluxe Room', bed: '1 California King Bed', rate: 2800 },
    { name: 'Family Room', bed: '2 Queen Beds + Sofa Bed', rate: 3200 },
  ];

  const rooms: RoomInventoryItem[] = [];

  // Generate Floors 1, 2, 3 (approx 36-37 rooms per floor = 110 rooms)
  for (let f = 1; f <= 3; f++) {
    const roomCount = f === 3 ? 36 : 37;
    for (let i = 1; i <= roomCount; i++) {
      const roomNum = `${f}${i < 10 ? `0${i}` : i}`;
      const cat = categories[(f * 10 + i) % categories.length];

      // Check if there is an active reservation for this room
      const matchingRes = activeReservations.find(
        (r) => r.roomNumber === roomNum && (r.status === 'CHECKED_IN' || r.status === 'CONFIRMED')
      );

      if (matchingRes) {
        rooms.push({
          number: roomNum,
          floor: f,
          category: matchingRes.roomType || cat.name,
          bedType: cat.bed,
          ratePer12Hrs: matchingRes.totalAmount || cat.rate,
          status: matchingRes.status === 'CHECKED_IN' ? 'OCCUPIED' : 'INSPECTED',
          guestName: matchingRes.guestName,
          guestPhone: matchingRes.guestPhone,
          inTime: matchingRes.checkInDate,
          outTime: matchingRes.checkOutDate,
          folioBalance: matchingRes.folioBalance,
          bookingRef: matchingRes.bookingReference,
          keyCard: `K-${roomNum}`,
        });
      } else {
        // Some initial sample occupied rooms if reservations is empty
        const isStaticOccupied =
          ['101', '104', '201', '215', '302'].includes(roomNum) && activeReservations.length === 0;

        if (isStaticOccupied) {
          const sampleGuests: Record<string, { name: string; phone: string; in: string; out: string; bal: number }> = {
            '101': { name: 'harsha', phone: '+91 96469 68525', in: 'Today 14:00', out: 'Tomorrow 11:00', bal: 641 },
            '104': { name: 'Claire Beauchamp', phone: '+91 98765 43211', in: 'Today 12:00', out: 'Tomorrow 11:00', bal: 180 },
            '201': { name: 'David Lee', phone: '+91 98765 43212', in: 'Yesterday 14:00', out: 'Today 12:00', bal: 0 },
            '215': { name: 'Marcus Sterling', phone: '+44 7700 900142', in: 'Today 15:30', out: '24-11-2026', bal: 350 },
            '302': { name: 'Dr. Sophia Reyes', phone: '+1 555-891-3421', in: 'Today 10:00', out: 'Tomorrow 11:00', bal: 0 },
          };
          const g = sampleGuests[roomNum];
          rooms.push({
            number: roomNum,
            floor: f,
            category: cat.name,
            bedType: cat.bed,
            ratePer12Hrs: cat.rate,
            status: 'OCCUPIED',
            guestName: g.name,
            guestPhone: g.phone,
            inTime: g.in,
            outTime: g.out,
            folioBalance: g.bal,
            bookingRef: `RES-202611-${roomNum}`,
            keyCard: `K-${roomNum}`,
          });
        } else {
          // Vacant Clean vs Housekeeping
          const isDirty = ['103', '208', '312'].includes(roomNum);
          rooms.push({
            number: roomNum,
            floor: f,
            category: cat.name,
            bedType: cat.bed,
            ratePer12Hrs: cat.rate,
            status: isDirty ? 'VACANT_DIRTY' : 'VACANT_CLEAN',
          });
        }
      }
    }
  }

  return rooms;
};

// 2. Initial Sample Membership Registry
const INITIAL_MEMBERS_LIST: MemberRecord[] = [
  {
    id: 'mem-1',
    memberNumber: 'MEM-901',
    name: 'Eleanor Vance',
    email: 'eleanor.vance@acme.corp',
    phone: '+91 98765 43210',
    tier: 'PLATINUM',
    plan: 'Grand Platinum Annual',
    pointsBalance: 4250,
    status: 'ACTIVE',
    expiryDate: '15-11-2027',
    vouchersCount: 4,
  },
  {
    id: 'mem-2',
    memberNumber: 'MEM-902',
    name: 'Marcus Sterling',
    email: 'm.sterling@globalfin.io',
    phone: '+44 7700 900142',
    tier: 'GOLD',
    plan: 'Executive Gold Suite Pass',
    pointsBalance: 1820,
    status: 'ACTIVE',
    expiryDate: '10-05-2027',
    vouchersCount: 2,
  },
  {
    id: 'mem-3',
    memberNumber: 'MEM-903',
    name: 'Dr. Sophia Reyes',
    email: 'sophia.reyes@biotech.org',
    phone: '+1 555-891-3421',
    tier: 'SILVER',
    plan: 'Dining & Spa Silver Pass',
    pointsBalance: 650,
    status: 'ACTIVE',
    expiryDate: '28-02-2027',
    vouchersCount: 1,
  },
  {
    id: 'mem-4',
    memberNumber: 'MEM-904',
    name: 'Alexander Wright',
    email: 'a.wright@wrightventures.com',
    phone: '+91 98450 11223',
    tier: 'PLATINUM',
    plan: 'Founder VIP Lifetime Pass',
    pointsBalance: 9800,
    status: 'ACTIVE',
    expiryDate: '31-12-2030',
    vouchersCount: 8,
  },
  {
    id: 'mem-5',
    memberNumber: 'MEM-905',
    name: 'harsha',
    email: 'harsha@aurastays.com',
    phone: '+91 96469 68525',
    tier: 'PLATINUM',
    plan: 'Elite Presidential Club',
    pointsBalance: 5600,
    status: 'ACTIVE',
    expiryDate: '01-01-2028',
    vouchersCount: 5,
  },
  {
    id: 'mem-6',
    memberNumber: 'MEM-906',
    name: 'Ananya Sharma',
    email: 'ananya.s@techconsult.in',
    phone: '+91 97112 34567',
    tier: 'GOLD',
    plan: 'Executive Gold Suite Pass',
    pointsBalance: 2400,
    status: 'ACTIVE',
    expiryDate: '18-09-2027',
    vouchersCount: 3,
  },
  {
    id: 'mem-7',
    memberNumber: 'MEM-907',
    name: 'Vikramaditya Roy',
    email: 'vikram.roy@heritage.org',
    phone: '+91 99201 98765',
    tier: 'SILVER',
    plan: 'Dining & Spa Silver Pass',
    pointsBalance: 920,
    status: 'ACTIVE',
    expiryDate: '14-04-2027',
    vouchersCount: 1,
  },
];

// 3. Initial Sample Guest Movement (Coming & Going) Logs
interface MovementLog {
  id: string;
  type: 'CHECK_IN' | 'CHECK_OUT';
  guestName: string;
  guestPhone: string;
  roomNumber: string;
  roomCategory: string;
  timestamp: string;
  idProof: string;
  keyCardStatus: string;
  settlementStatus: string;
  dutyOfficer: string;
  notes?: string;
}

const INITIAL_MOVEMENT_LOGS: MovementLog[] = [
  {
    id: 'mov-101',
    type: 'CHECK_IN',
    guestName: 'harsha',
    guestPhone: '+91 96469 68525',
    roomNumber: '101',
    roomCategory: 'Single Room - Standard',
    timestamp: 'Today, 14:10 IST',
    idProof: 'Aadhaar Card **** 8923 (Verified)',
    keyCardStatus: 'Key Card #K-101 Handed Over',
    settlementStatus: 'Folio Active (Billed to Room)',
    dutyOfficer: 'Priya Sharma (Counter 1)',
    notes: 'Requested extra room service menu, luggage assisted by bellboy',
  },
  {
    id: 'mov-102',
    type: 'CHECK_IN',
    guestName: 'Marcus Sterling',
    guestPhone: '+44 7700 900142',
    roomNumber: '215',
    roomCategory: 'Single Room - Suite',
    timestamp: 'Today, 15:30 IST',
    idProof: 'Passport #UK-9812480 (Verified)',
    keyCardStatus: 'Key Card #K-215 Handed Over',
    settlementStatus: 'Gold Membership Direct Charge',
    dutyOfficer: 'Priya Sharma (Counter 1)',
    notes: 'VIP Welcome drink served at Reception lounge',
  },
  {
    id: 'mov-103',
    type: 'CHECK_OUT',
    guestName: 'David Lee',
    guestPhone: '+91 98765 43212',
    roomNumber: '201',
    roomCategory: 'Double Room - Standard',
    timestamp: 'Today, 11:45 IST',
    idProof: 'Driving License DL-KA-2022-9182',
    keyCardStatus: 'Key Card #K-201 Returned & Deactivated',
    settlementStatus: 'Settled to ₹0.00 via UPI (₹3,000)',
    dutyOfficer: 'Priya Sharma (Counter 1)',
    notes: 'GST Tax invoice receipt handed over & emailed to guest',
  },
  {
    id: 'mov-104',
    type: 'CHECK_IN',
    guestName: 'Claire Beauchamp',
    guestPhone: '+91 98765 43211',
    roomNumber: '104',
    roomCategory: 'Twin Sharing Room',
    timestamp: 'Today, 12:00 IST',
    idProof: 'Passport #FR-781920 (Verified)',
    keyCardStatus: 'Key Card #K-104 Handed Over',
    settlementStatus: 'Advance Paid ₹2,000',
    dutyOfficer: 'Priya Sharma (Counter 1)',
    notes: 'Requested early morning wake-up call at 06:00 AM',
  },
  {
    id: 'mov-105',
    type: 'CHECK_OUT',
    guestName: 'Jonathan Chen',
    guestPhone: '+1 555-321-7789',
    roomNumber: '305',
    roomCategory: 'Single Room - Deluxe',
    timestamp: 'Today, 09:30 IST',
    idProof: 'Passport #US-882910',
    keyCardStatus: 'Key Card #K-305 Returned & Deactivated',
    settlementStatus: 'Settled to ₹0.00 via Credit Card (₹2,400)',
    dutyOfficer: 'Priya Sharma (Counter 1)',
    notes: 'Airport taxi arranged for 10:15 AM departure',
  },
];

export const ReceptionPortalView: React.FC<ReceptionPortalViewProps> = ({
  receptionist,
  reservations,
  orders,
  onLogout,
  theme,
  onToggleTheme,
  isEmbeddedInAdmin = false,
}) => {
  // Navigation Tabs for Reception View
  const [activeTab, setActiveTab] = useState<'cockpit' | 'rooms' | 'members' | 'orders' | 'logs'>('cockpit');

  // Filter states
  const [roomFilter, setRoomFilter] = useState<'ALL' | 'OCCUPIED' | 'VACANT_CLEAN' | 'VACANT_DIRTY'>('ALL');
  const [floorFilter, setFloorFilter] = useState<number | 'ALL'>('ALL');
  const [roomSearch, setRoomSearch] = useState('');

  const [memberSearch, setMemberSearch] = useState('');
  const [memberTierFilter, setMemberTierFilter] = useState<'ALL' | 'PLATINUM' | 'GOLD' | 'SILVER'>('ALL');

  const [orderStatusFilter, setOrderStatusFilter] = useState<'ALL' | 'PENDING' | 'PREPARING' | 'READY' | 'DELIVERED'>('ALL');
  const [orderSearch, setOrderSearch] = useState('');

  const [movementFilter, setMovementFilter] = useState<'ALL' | 'CHECK_IN' | 'CHECK_OUT'>('ALL');
  const [movementSearch, setMovementSearch] = useState('');

  // Live Time state
  const [currentTime, setCurrentTime] = useState<string>(() => new Date().toLocaleTimeString('en-IN', { hour12: true }));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString('en-IN', { hour12: true }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Compute Full 110-room status
  const allRooms = useMemo(() => generateHotelRooms(reservations), [reservations]);

  const bookedRoomsCount = useMemo(() => allRooms.filter((r) => r.status === 'OCCUPIED').length, [allRooms]);
  const emptyRoomsCount = useMemo(() => allRooms.filter((r) => r.status === 'VACANT_CLEAN').length, [allRooms]);
  const dirtyRoomsCount = useMemo(() => allRooms.filter((r) => r.status === 'VACANT_DIRTY').length, [allRooms]);

  // Filtered Rooms
  const filteredRooms = useMemo(() => {
    return allRooms.filter((r) => {
      const matchesStatus = roomFilter === 'ALL' || r.status === roomFilter;
      const matchesFloor = floorFilter === 'ALL' || r.floor === floorFilter;
      const query = roomSearch.trim().toLowerCase();
      const matchesSearch =
        !query ||
        r.number.includes(query) ||
        r.category.toLowerCase().includes(query) ||
        (r.guestName && r.guestName.toLowerCase().includes(query)) ||
        (r.guestPhone && r.guestPhone.includes(query));

      return matchesStatus && matchesFloor && matchesSearch;
    });
  }, [allRooms, roomFilter, floorFilter, roomSearch]);

  // Members list
  const filteredMembers = useMemo(() => {
    return INITIAL_MEMBERS_LIST.filter((m) => {
      const matchesTier = memberTierFilter === 'ALL' || m.tier === memberTierFilter;
      const query = memberSearch.trim().toLowerCase();
      const matchesSearch =
        !query ||
        m.name.toLowerCase().includes(query) ||
        m.memberNumber.toLowerCase().includes(query) ||
        m.phone.includes(query) ||
        m.email.toLowerCase().includes(query);

      return matchesTier && matchesSearch;
    });
  }, [memberTierFilter, memberSearch]);

  // Filtered Room Service Orders
  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchesStatus = orderStatusFilter === 'ALL' || o.kitchenStatus === orderStatusFilter;
      const query = orderSearch.trim().toLowerCase();
      const matchesSearch =
        !query ||
        o.id.toLowerCase().includes(query) ||
        (o.roomNumber && o.roomNumber.includes(query)) ||
        (o.guestName && o.guestName.toLowerCase().includes(query)) ||
        o.items.some((item) => item.name.toLowerCase().includes(query));

      return matchesStatus && matchesSearch;
    });
  }, [orders, orderStatusFilter, orderSearch]);

  // Filtered Movement Logs
  const filteredMovementLogs = useMemo(() => {
    return INITIAL_MOVEMENT_LOGS.filter((l) => {
      const matchesType = movementFilter === 'ALL' || l.type === movementFilter;
      const query = movementSearch.trim().toLowerCase();
      const matchesSearch =
        !query ||
        l.guestName.toLowerCase().includes(query) ||
        l.roomNumber.includes(query) ||
        l.guestPhone.includes(query) ||
        l.idProof.toLowerCase().includes(query);

      return matchesType && matchesSearch;
    });
  }, [movementFilter, movementSearch]);

  return (
    <div className={`space-y-6 ${!isEmbeddedInAdmin ? 'min-h-screen bg-slate-50 dark:bg-slate-950 p-4 sm:p-6 lg:p-8' : ''}`}>
      {/* Reception Top Header */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/80 px-2.5 py-0.5 rounded-full border border-blue-200/80 dark:border-blue-800 flex items-center gap-1.5">
              <ConciergeBell className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>RECEPTION DESK LIVE PORTAL</span>
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span>View-Only Active</span>
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              • Terminal IST Clock: <strong className="font-mono text-slate-800 dark:text-slate-200">{currentTime}</strong>
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1.5 tracking-tight flex items-center gap-2">
            <span>Front Desk & Reception Operations</span>
          </h1>

          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Duty Officer: <strong className="text-slate-800 dark:text-slate-200">{receptionist.name}</strong> •{' '}
            {receptionist.counter || 'Terminal 01'} • Shift: Morning & Evening Desk
          </p>
        </div>

        {/* Action Controls & Logout */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors flex items-center gap-1.5 shadow-2xs"
            title="Print Reception Shift Report"
          >
            <Printer className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Print Report</span>
          </button>

          {theme && onToggleTheme && <ThemeToggle theme={theme} onToggle={onToggleTheme} />}

          {onLogout && (
            <button
              onClick={onLogout}
              className="px-3.5 py-2 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-xl border border-rose-200 dark:border-rose-900/60 transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </div>

      {/* KPI Counters Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {/* Booked Rooms */}
        <div
          onClick={() => {
            setActiveTab('rooms');
            setRoomFilter('OCCUPIED');
          }}
          className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-rose-200/80 dark:border-rose-900/40 shadow-xs cursor-pointer hover:border-rose-400 transition-all"
        >
          <div className="flex items-center justify-between text-xs text-rose-600 dark:text-rose-400 font-bold">
            <span>Booked Rooms</span>
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {bookedRoomsCount}{' '}
            <span className="text-xs font-normal text-slate-400">/ 110 Total</span>
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Occupied by In-House Guests</div>
        </div>

        {/* Empty Rooms */}
        <div
          onClick={() => {
            setActiveTab('rooms');
            setRoomFilter('VACANT_CLEAN');
          }}
          className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-emerald-200/80 dark:border-emerald-900/40 shadow-xs cursor-pointer hover:border-emerald-400 transition-all"
        >
          <div className="flex items-center justify-between text-xs text-emerald-600 dark:text-emerald-400 font-bold">
            <span>Empty & Available</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {emptyRoomsCount}{' '}
            <span className="text-xs font-normal text-slate-400">Rooms</span>
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Clean & Ready for Check-in</div>
        </div>

        {/* Active Members */}
        <div
          onClick={() => setActiveTab('members')}
          className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-purple-200/80 dark:border-purple-900/40 shadow-xs cursor-pointer hover:border-purple-400 transition-all"
        >
          <div className="flex items-center justify-between text-xs text-purple-600 dark:text-purple-400 font-bold">
            <span>Loyalty Members</span>
            <Award className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {INITIAL_MEMBERS_LIST.length}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Platinum, Gold & Silver Tiers</div>
        </div>

        {/* Room F&B Orders */}
        <div
          onClick={() => setActiveTab('orders')}
          className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-blue-200/80 dark:border-blue-900/40 shadow-xs cursor-pointer hover:border-blue-400 transition-all"
        >
          <div className="flex items-center justify-between text-xs text-blue-600 dark:text-blue-400 font-bold">
            <span>Room Food Orders</span>
            <UtensilsCrossed className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {orders.length}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Active Tray Orders Dispatched</div>
        </div>

        {/* Movement Logs */}
        <div
          onClick={() => setActiveTab('logs')}
          className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs cursor-pointer hover:border-blue-400 transition-all"
        >
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 font-bold">
            <span>Coming / Going Logs</span>
            <Calendar className="w-4 h-4 text-slate-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {INITIAL_MOVEMENT_LOGS.length}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Check-in / Check-out Records</div>
        </div>
      </div>

      {/* Reception Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'cockpit', label: '📊 Unified Reception Cockpit', icon: Layers },
          { id: 'rooms', label: `🏨 Booked & Empty Rooms (${allRooms.length})`, icon: BedDouble },
          { id: 'members', label: `⭐ Membership List (${INITIAL_MEMBERS_LIST.length})`, icon: CreditCard },
          { id: 'orders', label: `🍽️ Room F&B Orders (${orders.length})`, icon: UtensilsCrossed },
          { id: 'logs', label: `📋 All Activity Logs & Movement (${INITIAL_MOVEMENT_LOGS.length})`, icon: ArrowDownRight },
        ].map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
              }`}
            >
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: UNIFIED COCKPIT (All 4 modules in one master view) */}
      {activeTab === 'cockpit' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Panel 1: Booked & Empty Rooms Preview */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <BedDouble className="w-4 h-4 text-blue-600" />
                  <span>Booked Rooms vs Empty Rooms</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {bookedRoomsCount} Occupied • {emptyRoomsCount} Available
                </p>
              </div>
              <button
                onClick={() => setActiveTab('rooms')}
                className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline flex items-center gap-1"
              >
                <span>View Full Rack</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {allRooms
                .filter((r) => r.status === 'OCCUPIED' || r.number === '102' || r.number === '105')
                .slice(0, 6)
                .map((room) => (
                  <div
                    key={room.number}
                    className={`p-3 rounded-2xl border flex items-center justify-between text-xs ${
                      room.status === 'OCCUPIED'
                        ? 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/40'
                        : 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono font-bold ${
                          room.status === 'OCCUPIED'
                            ? 'bg-rose-600 text-white'
                            : 'bg-emerald-600 text-white'
                        }`}
                      >
                        {room.number}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                          <span>{room.status === 'OCCUPIED' ? room.guestName : 'Available for Intake'}</span>
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                              room.status === 'OCCUPIED'
                                ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                                : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            }`}
                          >
                            {room.status === 'OCCUPIED' ? 'BOOKED' : 'EMPTY'}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {room.category} • Floor {room.floor}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-bold font-mono text-slate-900 dark:text-white">
                        {room.status === 'OCCUPIED' ? `₹${room.folioBalance} Folio` : `₹${room.ratePer12Hrs} / 12h`}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {room.status === 'OCCUPIED' ? room.outTime : 'Clean & Inspected'}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Panel 2: Room F&B Orders Preview */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <UtensilsCrossed className="w-4 h-4 text-blue-600" />
                  <span>Which Room Ordered Which Items</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {orders.length} In-Room Dining Tray Orders
                </p>
              </div>
              <button
                onClick={() => setActiveTab('orders')}
                className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline flex items-center gap-1"
              >
                <span>All Orders</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold px-2 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300">
                        Room {order.roomNumber || '101'}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {order.guestName || 'harsha'}
                      </span>
                    </div>
                    <span className="font-mono font-bold text-slate-900 dark:text-white text-sm">
                      ₹{order.grandTotal.toFixed(2)}
                    </span>
                  </div>

                  {/* Items Ordered List */}
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 text-[11px] space-y-1">
                    {order.items.map((it, idx) => (
                      <div key={idx} className="flex items-center justify-between text-slate-700 dark:text-slate-300">
                        <span>
                          <strong className="text-blue-600 dark:text-blue-400">{it.quantity}×</strong> {it.name}
                        </span>
                        <span className="font-mono text-slate-400">₹{it.price * it.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                    <span>Folio: Charged directly to Room</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      Status: {order.kitchenStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Panel 3: Membership List Preview */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-purple-600" />
                  <span>Membership Registry</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {INITIAL_MEMBERS_LIST.length} Registered Club Members
                </p>
              </div>
              <button
                onClick={() => setActiveTab('members')}
                className="text-xs text-purple-600 dark:text-purple-400 font-bold hover:underline flex items-center gap-1"
              >
                <span>Full Directory</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {INITIAL_MEMBERS_LIST.slice(0, 5).map((m) => (
                <div
                  key={m.id}
                  className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950 flex items-center justify-center text-purple-700 dark:text-purple-300 font-bold text-xs">
                      {m.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <span>{m.name}</span>
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full ${
                            m.tier === 'PLATINUM'
                              ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                              : m.tier === 'GOLD'
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                              : 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {m.tier}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                        {m.memberNumber} • {m.phone}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-bold font-mono text-purple-600 dark:text-purple-400">
                      {m.pointsBalance.toLocaleString()} pts
                    </div>
                    <div className="text-[10px] text-slate-400">Exp: {m.expiryDate}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Panel 4: Coming & Going Logs Preview */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ArrowDownRight className="w-4 h-4 text-emerald-600" />
                  <span>Who Are Coming & Going Logs</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Live Guest Check-in & Check-out Movements
                </p>
              </div>
              <button
                onClick={() => setActiveTab('logs')}
                className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline flex items-center gap-1"
              >
                <span>Full Logs</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {INITIAL_MOVEMENT_LOGS.slice(0, 4).map((log) => {
                const isCheckIn = log.type === 'CHECK_IN';
                return (
                  <div
                    key={log.id}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`p-1.5 rounded-xl ${
                          isCheckIn
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        {isCheckIn ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                      </span>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                          <span>{log.guestName}</span>
                          <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400 font-semibold">
                            (Room {log.roomNumber})
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {isCheckIn ? 'Coming In: ' : 'Going Out: '}
                          <span className="font-medium">{log.idProof}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-bold text-slate-900 dark:text-white">{log.timestamp}</div>
                      <div className="text-[10px] text-slate-400">{log.dutyOfficer}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ALL BOOKED ROOMS & EMPTY ROOMS */}
      {activeTab === 'rooms' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-xs space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Booked Rooms & Empty Rooms Inventory (110 Rooms)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Full visual room rack across Floors 1, 2, and 3. Inspect in-house guests, check-in schedules, and vacant clean rooms.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Floor Switcher */}
              <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
                {[
                  { id: 'ALL', label: 'All Floors' },
                  { id: 1, label: 'Floor 1' },
                  { id: 2, label: 'Floor 2' },
                  { id: 3, label: 'Floor 3' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFloorFilter(f.id as any)}
                    className={`px-3 py-1 rounded-lg transition-all ${
                      floorFilter === f.id
                        ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 font-bold shadow-2xs'
                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Status Filter */}
              <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
                <button
                  onClick={() => setRoomFilter('ALL')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    roomFilter === 'ALL'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold shadow-2xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  All (110)
                </button>
                <button
                  onClick={() => setRoomFilter('OCCUPIED')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    roomFilter === 'OCCUPIED'
                      ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 font-bold shadow-2xs'
                      : 'text-slate-500 hover:text-rose-600'
                  }`}
                >
                  🔴 Booked ({bookedRoomsCount})
                </button>
                <button
                  onClick={() => setRoomFilter('VACANT_CLEAN')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    roomFilter === 'VACANT_CLEAN'
                      ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 font-bold shadow-2xs'
                      : 'text-slate-500 hover:text-emerald-600'
                  }`}
                >
                  🟢 Empty ({emptyRoomsCount})
                </button>
                <button
                  onClick={() => setRoomFilter('VACANT_DIRTY')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    roomFilter === 'VACANT_DIRTY'
                      ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 font-bold shadow-2xs'
                      : 'text-slate-500 hover:text-amber-600'
                  }`}
                >
                  🟡 Cleaning ({dirtyRoomsCount})
                </button>
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-48">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Room # or guest..."
                  value={roomSearch}
                  onChange={(e) => setRoomSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>
          </div>

          {/* Rooms Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {filteredRooms.map((r) => {
              const isOccupied = r.status === 'OCCUPIED';
              const isClean = r.status === 'VACANT_CLEAN';

              return (
                <div
                  key={r.number}
                  className={`p-4 rounded-2xl border transition-all text-xs space-y-2.5 ${
                    isOccupied
                      ? 'bg-rose-50/40 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/50 shadow-2xs'
                      : isClean
                      ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50'
                      : 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-base font-black text-slate-900 dark:text-white">
                      Room {r.number}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isOccupied
                          ? 'bg-rose-600 text-white shadow-2xs'
                          : isClean
                          ? 'bg-emerald-600 text-white shadow-2xs'
                          : 'bg-amber-500 text-white'
                      }`}
                    >
                      {isOccupied ? '🔴 BOOKED' : isClean ? '🟢 EMPTY & READY' : '🟡 DIRTY'}
                    </span>
                  </div>

                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white line-clamp-1">
                      {r.category}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Floor {r.floor} • {r.bedType}
                    </div>
                  </div>

                  {isOccupied ? (
                    /* Booked Room Details */
                    <div className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-rose-200/80 dark:border-rose-900/40 space-y-1.5">
                      <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
                        <span>Guest: {r.guestName}</span>
                        <span className="font-mono text-rose-600 dark:text-rose-400">₹{r.folioBalance}</span>
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 font-mono flex items-center gap-1">
                        <Phone className="w-3 h-3 text-slate-400" />
                        <span>{r.guestPhone || 'No contact'}</span>
                      </div>
                      <div className="text-[10px] text-slate-500 flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800">
                        <span>Schedule:</span>
                        <span className="font-medium">{r.outTime || '11:00 Checkout'}</span>
                      </div>
                    </div>
                  ) : (
                    /* Empty Room Details */
                    <div className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-emerald-200/80 dark:border-emerald-900/40 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-slate-400">12-Hour Tariff:</div>
                        <div className="font-bold font-mono text-sm text-emerald-600 dark:text-emerald-400">
                          ₹{r.ratePer12Hrs.toLocaleString()}
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950 px-2 py-1 rounded-lg">
                        Ready for Intake
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: MEMBERSHIP LIST */}
      {activeTab === 'members' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Loyalty & VIP Membership Directory
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Front desk view of registered club members, loyalty tier privileges, point balances, and active vouchers.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {/* Tier Filter */}
              <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
                {['ALL', 'PLATINUM', 'GOLD', 'SILVER'].map((tier) => (
                  <button
                    key={tier}
                    onClick={() => setMemberTierFilter(tier as any)}
                    className={`px-3 py-1 rounded-lg transition-all ${
                      memberTierFilter === tier
                        ? 'bg-white dark:bg-slate-900 text-purple-600 dark:text-purple-400 font-bold shadow-2xs'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search member name or phone..."
                  value={memberSearch}
                  onChange={(e) => setMemberSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                />
              </div>
            </div>
          </div>

          {/* Members Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50/90 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                  <th className="py-3 px-4">MEMBER NUMBER & NAME</th>
                  <th className="py-3 px-3">TIER & STATUS</th>
                  <th className="py-3 px-3">CONTACT DETAILS</th>
                  <th className="py-3 px-3">PLAN NAME</th>
                  <th className="py-3 px-3">POINTS BALANCE</th>
                  <th className="py-3 px-4 text-right">EXPIRY DATE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredMembers.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-950 flex items-center justify-center text-purple-700 dark:text-purple-300 font-bold text-sm">
                          {m.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">{m.name}</div>
                          <div className="font-mono text-[11px] text-slate-400">{m.memberNumber}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-3">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          m.tier === 'PLATINUM'
                            ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border border-purple-200 dark:border-purple-800'
                            : m.tier === 'GOLD'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                            : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <Award className="w-3 h-3" />
                        <span>{m.tier}</span>
                      </span>
                    </td>

                    <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                      <div className="flex items-center gap-1 font-mono">{m.phone}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{m.email}</div>
                    </td>

                    <td className="py-3 px-3 text-slate-700 dark:text-slate-200 font-medium">
                      {m.plan}
                    </td>

                    <td className="py-3 px-3">
                      <span className="font-bold font-mono text-purple-600 dark:text-purple-400 text-sm">
                        {m.pointsBalance.toLocaleString()} pts
                      </span>
                      <div className="text-[10px] text-slate-400">{m.vouchersCount} Vouchers</div>
                    </td>

                    <td className="py-3 px-4 text-right font-mono text-slate-600 dark:text-slate-300">
                      {m.expiryDate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: ROOM F&B ORDERS ("Which room ordered which items") */}
      {activeTab === 'orders' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                In-Room Dining Orders & Tray Dispatch Ledger
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Front desk monitoring: See exactly which room ordered which items, quantities, KOT station routing, and folio settlement.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {/* Order Status Filter */}
              <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
                {['ALL', 'PENDING', 'PREPARING', 'READY', 'DELIVERED'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setOrderStatusFilter(st as any)}
                    className={`px-3 py-1 rounded-lg transition-all ${
                      orderStatusFilter === st
                        ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 font-bold shadow-2xs'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-60">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search Room # or item..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>
          </div>

          {/* Detailed Room Orders Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredOrders.map((ord) => (
              <div
                key={ord.id}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3.5 shadow-2xs"
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="px-3 py-1 bg-blue-600 text-white rounded-xl font-mono font-bold text-sm shadow-xs">
                      Room {ord.roomNumber || '101'}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white text-sm">
                        Guest: {ord.guestName || 'harsha'}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                        {ord.id} • KOT: {ord.kotNumber}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      ord.kitchenStatus === 'PENDING'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : ord.kitchenStatus === 'PREPARING'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                        : ord.kitchenStatus === 'READY'
                        ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}
                  >
                    {ord.kitchenStatus}
                  </span>
                </div>

                {/* Ordered Items List */}
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-2">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    ORDERED FOOD & DRINKS ({ord.items.length} items)
                  </div>

                  <div className="space-y-1.5 text-xs">
                    {ord.items.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-slate-800 dark:text-slate-200">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-3.5 h-3.5 rounded-xs border flex items-center justify-center shrink-0 ${
                              item.type === 'VEG'
                                ? 'border-emerald-600 bg-emerald-50'
                                : 'border-rose-600 bg-rose-50'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                item.type === 'VEG' ? 'bg-emerald-600' : 'bg-rose-600'
                              }`}
                            />
                          </span>
                          <span>
                            <strong className="text-blue-600 dark:text-blue-400">{item.quantity}×</strong>{' '}
                            {item.name}
                          </span>
                          <span className="text-[10px] text-slate-400 font-normal">
                            ({item.station})
                          </span>
                        </div>
                        <span className="font-mono font-bold text-slate-900 dark:text-white">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  {ord.notes && (
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 italic pt-1 border-t border-slate-100 dark:border-slate-800">
                      Note: "{ord.notes}"
                    </div>
                  )}
                </div>

                {/* Billing Summary */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <div>
                    <span className="text-[11px] text-slate-400">Settlement: </span>
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      Charged to Room Folio
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1">
                    <span className="text-[10px] text-slate-400">Total (incl. 5% GST):</span>
                    <span className="font-bold font-mono text-base text-slate-900 dark:text-white">
                      ₹{ord.grandTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: COMING AND GOING LOGS */}
      {activeTab === 'logs' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Guest Coming & Going (Check-In / Check-Out) Movement Logs
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Front desk audit trail of all arriving and departing guests, identity verification documents, key card issuance, and folio settlements.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {/* Type Filter */}
              <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
                <button
                  onClick={() => setMovementFilter('ALL')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    movementFilter === 'ALL'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold shadow-2xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  All ({INITIAL_MOVEMENT_LOGS.length})
                </button>
                <button
                  onClick={() => setMovementFilter('CHECK_IN')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    movementFilter === 'CHECK_IN'
                      ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 font-bold shadow-2xs'
                      : 'text-slate-500 hover:text-emerald-600'
                  }`}
                >
                  🟢 Coming In (Check-Ins)
                </button>
                <button
                  onClick={() => setMovementFilter('CHECK_OUT')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    movementFilter === 'CHECK_OUT'
                      ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 font-bold shadow-2xs'
                      : 'text-slate-500 hover:text-amber-600'
                  }`}
                >
                  🔴 Going Out (Check-Outs)
                </button>
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-60">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search guest or room..."
                  value={movementSearch}
                  onChange={(e) => setMovementSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>
          </div>

          {/* Movement Logs Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50/90 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                  <th className="py-3 px-4">MOVEMENT & TIMESTAMP</th>
                  <th className="py-3 px-3">GUEST NAME & PHONE</th>
                  <th className="py-3 px-3">ROOM ALLOCATION</th>
                  <th className="py-3 px-3">IDENTITY VERIFIED</th>
                  <th className="py-3 px-3">KEY CARD STATUS</th>
                  <th className="py-3 px-3">FOLIO SETTLEMENT</th>
                  <th className="py-3 px-4 text-right">DUTY OFFICER</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredMovementLogs.map((log) => {
                  const isCheckIn = log.type === 'CHECK_IN';
                  return (
                    <tr key={log.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                              isCheckIn
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            }`}
                          >
                            {isCheckIn ? <ArrowDownRight className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
                            <span>{isCheckIn ? 'CHECK-IN' : 'CHECK-OUT'}</span>
                          </span>
                          <span className="font-bold text-slate-900 dark:text-white font-mono text-[11px]">
                            {log.timestamp}
                          </span>
                        </div>
                      </td>

                      <td className="py-3 px-3">
                        <div className="font-bold text-slate-900 dark:text-white">{log.guestName}</div>
                        <div className="font-mono text-[11px] text-slate-400 mt-0.5">{log.guestPhone}</div>
                      </td>

                      <td className="py-3 px-3">
                        <span className="font-bold font-mono text-blue-600 dark:text-blue-400">
                          Room {log.roomNumber}
                        </span>
                        <div className="text-[11px] text-slate-400 mt-0.5">{log.roomCategory}</div>
                      </td>

                      <td className="py-3 px-3 text-slate-700 dark:text-slate-300 font-medium">
                        {log.idProof}
                      </td>

                      <td className="py-3 px-3">
                        <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 font-mono text-[11px]">
                          <Lock className="w-3 h-3 text-slate-400" />
                          <span>{log.keyCardStatus}</span>
                        </span>
                      </td>

                      <td className="py-3 px-3 font-medium text-slate-700 dark:text-slate-300">
                        {log.settlementStatus}
                      </td>

                      <td className="py-3 px-4 text-right text-slate-500 font-medium">
                        {log.dutyOfficer}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
