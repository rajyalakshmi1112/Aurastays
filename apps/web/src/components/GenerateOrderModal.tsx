import React, { useState } from 'react';
import {
  X,
  Receipt,
  UtensilsCrossed,
  ConciergeBell,
  CheckCircle2,
  Printer,
  CreditCard,
  Building,
  User,
  Clock,
  ChefHat,
  ArrowRight,
} from 'lucide-react';
import { OrderItem, RestaurantOrder, OrderServiceType } from '../types';
import { printRestaurantBill } from '../utils/printRestaurantBill';

const DEFAULT_HOTEL_ROOMS = [
  { roomNumber: '101', guestName: 'harsha', type: 'Deluxe Suite', isOccupied: true },
  { roomNumber: '102', guestName: 'Alex Morgan', type: 'Deluxe Suite', isOccupied: true },
  { roomNumber: '103', guestName: '', type: 'Superior Garden View', isOccupied: false },
  { roomNumber: '104', guestName: '', type: 'Executive Suite', isOccupied: false },
  { roomNumber: '105', guestName: '', type: 'Executive Suite', isOccupied: false },
  { roomNumber: '106', guestName: '', type: 'Deluxe Suite', isOccupied: false },
  { roomNumber: '107', guestName: '', type: 'Deluxe Suite', isOccupied: false },
  { roomNumber: '108', guestName: '', type: 'Superior Garden View', isOccupied: false },
  { roomNumber: '109', guestName: '', type: 'Superior Garden View', isOccupied: false },
  { roomNumber: '110', guestName: '', type: 'Deluxe Suite', isOccupied: false },
  { roomNumber: '201', guestName: 'David Lee', type: 'Presidential Suite', isOccupied: true },
  { roomNumber: '202', guestName: '', type: 'Grand Suite', isOccupied: false },
  { roomNumber: '203', guestName: '', type: 'Ocean View Suite', isOccupied: false },
  { roomNumber: '204', guestName: '', type: 'Premium Villa', isOccupied: false },
  { roomNumber: '301', guestName: 'Sarah Jenkins', type: 'Royal Penthouse', isOccupied: true },
  { roomNumber: '302', guestName: '', type: 'Royal Penthouse', isOccupied: false },
];

interface GenerateOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: OrderItem[];
  onConfirmOrder: (order: RestaurantOrder) => void;
  availableRooms?: { roomNumber: string; guestName: string }[];
}

export const GenerateOrderModal: React.FC<GenerateOrderModalProps> = ({
  isOpen,
  onClose,
  items,
  onConfirmOrder,
  availableRooms,
}) => {
  if (!isOpen || items.length === 0) return null;

  // Merge available rooms with standard hotel rooms so the dropdown is NEVER empty
  const computedRooms = React.useMemo(() => {
    const map = new Map<string, { roomNumber: string; guestName: string; type?: string }>();

    DEFAULT_HOTEL_ROOMS.forEach((r) => {
      map.set(r.roomNumber, { ...r });
    });

    if (Array.isArray(availableRooms) && availableRooms.length > 0) {
      availableRooms.forEach((r) => {
        if (!r.roomNumber) return;
        const cleanNo = r.roomNumber.replace(/[^0-9]/g, '') || r.roomNumber;
        const existing = map.get(cleanNo);
        map.set(cleanNo, {
          roomNumber: cleanNo,
          guestName: r.guestName || (existing ? existing.guestName : ''),
          type: existing ? existing.type : 'Deluxe Suite',
        });
      });
    }

    return Array.from(map.values()).sort((a, b) =>
      a.roomNumber.localeCompare(b.roomNumber, undefined, { numeric: true })
    );
  }, [availableRooms]);

  const [serviceType, setServiceType] = useState<OrderServiceType>('ROOM_SERVICE');
  const [selectedRoom, setSelectedRoom] = useState<string>('101');
  const [customGuestName, setCustomGuestName] = useState<string>(
    computedRooms.find((r) => r.roomNumber === '101')?.guestName || 'harsha'
  );
  const [tableNumber, setTableNumber] = useState('T-01');
  const [paymentMethod, setPaymentMethod] = useState<'FOLIO' | 'CASH' | 'CARD' | 'UPI'>('FOLIO');
  const [notes, setNotes] = useState('');
  const [generatedOrder, setGeneratedOrder] = useState<RestaurantOrder | null>(null);

  // Financial calculations
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cgst = Math.round(subtotal * 0.025 * 100) / 100; // 2.5%
  const sgst = Math.round(subtotal * 0.025 * 100) / 100; // 2.5%
  const totalGst = cgst + sgst; // 5% GST
  const grandTotal = Math.round(subtotal + totalGst);

  const handleRoomChange = (roomNo: string) => {
    setSelectedRoom(roomNo);
    const room = computedRooms.find((r) => r.roomNumber === roomNo);
    if (room && room.guestName) {
      setCustomGuestName(room.guestName);
    } else if (!customGuestName || customGuestName === 'harsha') {
      setCustomGuestName(room?.guestName || `Guest Room ${roomNo}`);
    }
  };

  const handleConfirm = () => {
    const timestamp = Date.now();
    const orderId = `ORD-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
    const kotNum = `KOT-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: RestaurantOrder = {
      id: orderId,
      kotNumber: kotNum,
      serviceType,
      roomNumber: serviceType === 'ROOM_SERVICE' ? selectedRoom : undefined,
      guestName: serviceType === 'ROOM_SERVICE' ? customGuestName : undefined,
      tableNumber: serviceType === 'DINE_IN' ? tableNumber : undefined,
      items,
      subtotal,
      cgst,
      sgst,
      totalGst,
      grandTotal,
      paymentMethod,
      paymentStatus: paymentMethod === 'FOLIO' ? 'CHARGED_TO_ROOM' : 'PAID',
      kitchenStatus: 'PENDING',
      createdAt: new Date().toISOString(),
      notes: notes.trim() || undefined,
    };

    setGeneratedOrder(newOrder);
    onConfirmOrder(newOrder);
  };

  const printBill = () => {
    if (generatedOrder) {
      printRestaurantBill(generatedOrder);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-2xl w-full max-h-[92vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-xs">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {generatedOrder ? 'Order Confirmed & GST Bill' : 'Generate Order & GST Tax Invoice'}
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                  GST 5.0%
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                AURAStays F&B POS • Direct KDS & Room Service Dispatch
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs">
          {generatedOrder ? (
            /* Confirmation & Bill View */
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-slate-900 dark:text-white">
                      Order Confirmed & Sent to Kitchen!
                    </div>
                    <div className="text-slate-500 dark:text-slate-400 text-xs">
                      Dispatched to <strong>Kitchen Display (KDS)</strong> and{' '}
                      <strong>
                        {generatedOrder.serviceType === 'ROOM_SERVICE'
                          ? `Room Service (Room ${generatedOrder.roomNumber})`
                          : `Dining Floor (${generatedOrder.tableNumber})`}
                      </strong>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono font-bold text-sm text-blue-600 dark:text-blue-400 block">
                    {generatedOrder.id}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    KOT #{generatedOrder.kotNumber}
                  </span>
                </div>
              </div>

              {/* Printable Invoice Card */}
              <div
                id="printable-gst-invoice"
                className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4 shadow-xs"
              >
                <div className="border-b border-dashed border-slate-200 dark:border-slate-800 pb-3 flex items-start justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                      AURAStays Resort & Spa
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      The Spice Pavilion & In-Room Dining
                    </p>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">GSTIN: 36AAAAA0000A1Z5</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      TAX INVOICE / KOT
                    </span>
                    <div className="font-mono text-xs font-bold text-slate-900 dark:text-white mt-1">
                      {generatedOrder.id}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {new Date(generatedOrder.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                </div>

                {/* Service Details */}
                <div className="grid grid-cols-2 gap-2 text-[11px] bg-slate-50 dark:bg-slate-900 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-slate-400 block">Service Mode:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {generatedOrder.serviceType === 'ROOM_SERVICE'
                        ? `🛎️ Room Service • Room ${generatedOrder.roomNumber}`
                        : `🍽️ Table ${generatedOrder.tableNumber} (Dine-In)`}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Guest / Settlement:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {generatedOrder.guestName || 'Walk-In Guest'} (
                      {generatedOrder.paymentMethod === 'FOLIO' ? 'Room Folio' : generatedOrder.paymentMethod})
                    </span>
                  </div>
                </div>

                {/* Items Table */}
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 text-[10px] uppercase">
                      <th className="py-1.5">Item</th>
                      <th className="py-1.5 text-center">Qty</th>
                      <th className="py-1.5 text-right">Rate</th>
                      <th className="py-1.5 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-900">
                    {generatedOrder.items.map((item, idx) => (
                      <tr key={idx} className="py-1.5">
                        <td className="py-1.5">
                          <span className="font-bold text-slate-800 dark:text-slate-200">
                            {item.name}
                          </span>
                          <span className="text-[10px] text-slate-400 block font-mono">
                            {item.station}
                          </span>
                        </td>
                        <td className="py-1.5 text-center font-bold text-slate-700 dark:text-slate-300">
                          {item.quantity}
                        </td>
                        <td className="py-1.5 text-right text-slate-600 dark:text-slate-400">
                          ₹{item.price.toFixed(2)}
                        </td>
                        <td className="py-1.5 text-right font-bold text-slate-900 dark:text-white">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Tax Breakdown */}
                <div className="border-t border-dashed border-slate-200 dark:border-slate-800 pt-3 space-y-1.5">
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Subtotal</span>
                    <span className="font-mono">₹{generatedOrder.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500 text-[11px]">
                    <span>CGST (2.5%)</span>
                    <span className="font-mono">₹{generatedOrder.cgst.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500 text-[11px]">
                    <span>SGST (2.5%)</span>
                    <span className="font-mono">₹{generatedOrder.sgst.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-700 dark:text-slate-300 font-semibold text-xs border-t border-slate-100 dark:border-slate-900 pt-1">
                    <span>Total GST (5%)</span>
                    <span className="font-mono">₹{generatedOrder.totalGst.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-slate-900 dark:text-white pt-1 border-t border-slate-200 dark:border-slate-800">
                    <span>Grand Total</span>
                    <span className="font-mono text-blue-600 dark:text-blue-400">
                      ₹{generatedOrder.grandTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Order Input & Generation Form */
            <div className="space-y-4">
              {/* Service Destination Mode */}
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Order Destination
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setServiceType('ROOM_SERVICE')}
                    className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                      serviceType === 'ROOM_SERVICE'
                        ? 'border-blue-500 bg-blue-50/70 dark:bg-blue-950/60 ring-2 ring-blue-500/20 text-blue-700 dark:text-blue-300'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold text-xs">
                      <ConciergeBell className="w-4 h-4" />
                      <span>Room Service</span>
                    </div>
                    <span className="text-[10px] mt-1 text-slate-500">In-Room Dining</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setServiceType('DINE_IN')}
                    className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                      serviceType === 'DINE_IN'
                        ? 'border-blue-500 bg-blue-50/70 dark:bg-blue-950/60 ring-2 ring-blue-500/20 text-blue-700 dark:text-blue-300'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold text-xs">
                      <UtensilsCrossed className="w-4 h-4" />
                      <span>Dine-In Table</span>
                    </div>
                    <span className="text-[10px] mt-1 text-slate-500">Restaurant Floor</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setServiceType('TAKEAWAY')}
                    className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                      serviceType === 'TAKEAWAY'
                        ? 'border-blue-500 bg-blue-50/70 dark:bg-blue-950/60 ring-2 ring-blue-500/20 text-blue-700 dark:text-blue-300'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold text-xs">
                      <Clock className="w-4 h-4" />
                      <span>Takeaway</span>
                    </div>
                    <span className="text-[10px] mt-1 text-slate-500">Express Pickup</span>
                  </button>
                </div>
              </div>

              {/* Service Details Details (Room or Table) */}
              {serviceType === 'ROOM_SERVICE' ? (
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="font-semibold text-slate-700 dark:text-slate-300 text-xs">
                          Select Guest Room
                        </label>
                        <span className="text-[10px] text-blue-600 dark:text-blue-400 font-bold">
                          {computedRooms.length} Rooms Available
                        </span>
                      </div>
                      <select
                        value={selectedRoom}
                        onChange={(e) => handleRoomChange(e.target.value)}
                        className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-bold text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 shadow-xs cursor-pointer"
                      >
                        {computedRooms.map((r) => (
                          <option key={r.roomNumber} value={r.roomNumber} className="py-1">
                            Room {r.roomNumber} {r.guestName ? `— ${r.guestName} (${r.type})` : `— (${r.type || 'Available'})`}
                          </option>
                        ))}
                      </select>

                      <div className="flex items-center gap-2 mt-2 text-[11px] text-slate-500">
                        <span>Or enter custom room:</span>
                        <input
                          type="text"
                          placeholder="e.g. 101"
                          value={selectedRoom}
                          onChange={(e) => handleRoomChange(e.target.value)}
                          className="w-20 px-2 py-0.5 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white font-mono font-bold text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1 text-xs">
                        Guest Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. harsha"
                        value={customGuestName}
                        onChange={(e) => setCustomGuestName(e.target.value)}
                        className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-semibold text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                      <p className="text-[10px] text-slate-400 mt-1">
                        Charges will post to Room {selectedRoom} ({customGuestName || 'Guest'})
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1 text-xs">
                    <input
                      type="checkbox"
                      id="folio-charge"
                      checked={paymentMethod === 'FOLIO'}
                      onChange={(e) => setPaymentMethod(e.target.checked ? 'FOLIO' : 'CASH')}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <label htmlFor="folio-charge" className="text-slate-700 dark:text-slate-300 font-medium cursor-pointer">
                      Charge directly to Room Folio (Settled on Checkout)
                    </label>
                  </div>
                </div>
              ) : serviceType === 'DINE_IN' ? (
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
                        Table Number
                      </label>
                      <select
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-semibold"
                      >
                        <option value="T-01">Table T-01 (Main Dining - 2 Seats)</option>
                        <option value="T-02">Table T-02 (Window View - 4 Seats)</option>
                        <option value="T-03">Table T-03 (Family Booth - 4 Seats)</option>
                        <option value="T-04">Table T-04 (Executive - 6 Seats)</option>
                        <option value="T-05">Table T-05 (Private Room - 8 Seats)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
                        Settlement Mode
                      </label>
                      <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value as any)}
                        className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-semibold"
                      >
                        <option value="CASH">Cash Counter</option>
                        <option value="CARD">Credit / Debit Card</option>
                        <option value="UPI">UPI / QR Scan</option>
                        <option value="FOLIO">Bill to Guest Room Folio</option>
                      </select>
                    </div>
                  </div>
                </div>
              ) : null}

              {/* Items Selected Summary */}
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Ordered Items ({items.reduce((acc, i) => acc + i.quantity, 0)})
                </label>
                <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-800 max-h-48 overflow-y-auto">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="p-2.5 flex items-center justify-between bg-white dark:bg-slate-900 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center shrink-0 ${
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
                        <div>
                          <span className="font-bold text-slate-900 dark:text-white">{item.name}</span>
                          <span className="text-[10px] text-slate-400 ml-1.5">({item.station})</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-bold text-slate-700 dark:text-slate-300">
                          {item.quantity} × ₹{item.price}
                        </span>
                        <span className="font-bold font-mono text-slate-900 dark:text-white">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Special Instructions */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Kitchen Notes & Special Instructions (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Mild spicy, deliver hot with extra cutlery"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                />
              </div>

              {/* GST Calculation Card */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-2">
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Subtotal Amount</span>
                  <span className="font-mono font-bold">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-500 text-[11px]">
                  <span>CGST (Central GST @ 2.5%)</span>
                  <span className="font-mono">₹{cgst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-500 text-[11px]">
                  <span>SGST (State GST @ 2.5%)</span>
                  <span className="font-mono">₹{sgst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs font-semibold text-blue-600 dark:text-blue-400 border-t border-slate-200 dark:border-slate-700/60 pt-1.5">
                  <span>Total Tax (5.0% GST)</span>
                  <span className="font-mono">₹{totalGst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-slate-900 dark:text-white border-t border-slate-200 dark:border-slate-700 pt-2">
                  <span>Grand Total (Bill Amount)</span>
                  <span className="font-mono text-blue-600 dark:text-blue-400">
                    ₹{grandTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex items-center justify-between">
          {generatedOrder ? (
            <>
              <button
                type="button"
                onClick={printBill}
                className="px-4 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-xl text-xs flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print GST Invoice / KOT</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs shadow-md shadow-indigo-500/20 transition-all flex items-center gap-1.5"
              >
                <span>Done & Return</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-slate-600 dark:text-slate-300 font-semibold rounded-xl text-xs hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirm}
                className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs shadow-md shadow-indigo-500/20 transition-all flex items-center gap-2 active:scale-[0.98]"
              >
                <ChefHat className="w-4 h-4" />
                <span>Generate Order & Dispatch to Kitchen (₹{grandTotal})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
