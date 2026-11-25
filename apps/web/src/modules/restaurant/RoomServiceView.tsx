import React, { useState, useMemo } from 'react';
import {
  ConciergeBell,
  Clock,
  CheckCircle2,
  Printer,
  ChevronRight,
  Flame,
  Truck,
  Sparkles,
  Receipt,
  Search,
  BedDouble,
  User,
  ShieldCheck,
} from 'lucide-react';
import { RestaurantOrder, OrderKitchenStatus } from '../../types';
import { printRestaurantBill } from '../../utils/printRestaurantBill';

interface RoomServiceViewProps {
  orders: RestaurantOrder[];
  onUpdateOrderStatus: (orderId: string, status: OrderKitchenStatus) => void;
  onNavigateToMenu?: () => void;
}

export const RoomServiceView: React.FC<RoomServiceViewProps> = ({
  orders,
  onUpdateOrderStatus,
  onNavigateToMenu,
}) => {
  const [filter, setFilter] = useState<'ALL' | 'ACTIVE' | 'DELIVERED'>('ACTIVE');
  const [search, setSearch] = useState('');
  const [selectedOrderForBill, setSelectedOrderForBill] = useState<RestaurantOrder | null>(null);

  // Filter for Room Service only
  const roomServiceOrders = useMemo(() => {
    return orders.filter((o) => o.serviceType === 'ROOM_SERVICE');
  }, [orders]);

  const filteredOrders = useMemo(() => {
    return roomServiceOrders.filter((order) => {
      const isDelivered = order.kitchenStatus === 'DELIVERED';
      const matchesFilter =
        filter === 'ALL' ||
        (filter === 'ACTIVE' && !isDelivered) ||
        (filter === 'DELIVERED' && isDelivered);

      const matchesSearch =
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.kotNumber.toLowerCase().includes(search.toLowerCase()) ||
        (order.roomNumber && order.roomNumber.includes(search)) ||
        (order.guestName && order.guestName.toLowerCase().includes(search.toLowerCase()));

      return matchesFilter && matchesSearch;
    });
  }, [roomServiceOrders, filter, search]);

  const activeCount = roomServiceOrders.filter((o) => o.kitchenStatus !== 'DELIVERED').length;
  const deliveredCount = roomServiceOrders.filter((o) => o.kitchenStatus === 'DELIVERED').length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/80 px-2.5 py-0.5 rounded-full border border-blue-200/80 dark:border-blue-800 flex items-center gap-1.5">
              <ConciergeBell className="w-3.5 h-3.5" />
              <span>In-Room Dining & Room Service</span>
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              • 24/7 Guest Tray Dispatch
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            Room Service Orders & Folio Billing
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Track kitchen preparation, dispatch runners with food trays, post GST bills directly to room folios
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {onNavigateToMenu && (
            <button
              onClick={onNavigateToMenu}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-500/20 transition-all flex items-center gap-1.5"
            >
              <span>+ Take Room Order</span>
            </button>
          )}

          <div className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold">
            <span className="text-blue-600 dark:text-blue-400 font-bold">{activeCount} Pending/In-Transit</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setFilter('ACTIVE')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === 'ACTIVE'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Active Orders ({activeCount})
          </button>
          <button
            onClick={() => setFilter('DELIVERED')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === 'DELIVERED'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Delivered ({deliveredCount})
          </button>
          <button
            onClick={() => setFilter('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === 'ALL'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            All History ({roomServiceOrders.length})
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search Room 101, Guest Name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Orders Grid */}
      {filteredOrders.length === 0 ? (
        <div className="p-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
            <ConciergeBell className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            No Room Service Orders
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Currently there are no room service orders matching this filter. Place an order from the{' '}
            <strong>Restaurant Menu</strong> with "Room Service" selected as destination.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredOrders.map((order) => {
            const isDelivered = order.kitchenStatus === 'DELIVERED';
            const isReady = order.kitchenStatus === 'READY';
            const isDispatched = order.kitchenStatus === 'DISPATCHED';
            const isPreparing = order.kitchenStatus === 'PREPARING';
            const isPending = order.kitchenStatus === 'PENDING';

            return (
              <div
                key={order.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-all"
              >
                <div>
                  {/* Top Bar with Room Number & Folio Status */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold flex items-center justify-center text-sm shadow-xs">
                        <BedDouble className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-base font-bold text-slate-900 dark:text-white">
                            Room {order.roomNumber}
                          </h4>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                            {order.paymentMethod === 'FOLIO' ? 'Room Folio Settlement' : order.paymentMethod}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Guest: <strong>{order.guestName || 'In-House Guest'}</strong> • {order.id}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-mono font-bold text-base text-slate-900 dark:text-white">
                        ₹{order.grandTotal.toFixed(2)}
                      </div>
                      <span className="text-[10px] text-slate-400 font-semibold block">
                        incl. 5% GST
                      </span>
                    </div>
                  </div>

                  {/* Status Progression Indicator */}
                  <div className="my-3 py-2 px-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-slate-500 dark:text-slate-400">Order Placed:</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {new Date(order.createdAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 font-bold">
                      <span className="text-slate-400">Status:</span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] ${
                          isPending
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 animate-pulse'
                            : isPreparing
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                            : isReady
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : isDispatched
                            ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {isPending
                          ? '⏳ Order Received in Kitchen'
                          : isPreparing
                          ? '🔥 Cooking in Kitchen'
                          : isReady
                          ? '🍽️ Tray Ready for Pickup'
                          : isDispatched
                          ? '🚴 Runner Out for Delivery'
                          : '✅ Delivered to Room'}
                      </span>
                    </div>
                  </div>

                  {/* Itemized List */}
                  <div className="space-y-1.5 divide-y divide-slate-100 dark:divide-slate-800">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="pt-1.5 flex items-center justify-between text-xs text-slate-700 dark:text-slate-300"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-3.5 h-3.5 rounded-xs border flex items-center justify-center shrink-0 ${
                              item.type === 'VEG' ? 'border-emerald-600 bg-emerald-50' : 'border-rose-600 bg-rose-50'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                item.type === 'VEG' ? 'bg-emerald-600' : 'bg-rose-600'
                              }`}
                            />
                          </span>
                          <span className="font-semibold text-slate-900 dark:text-white">
                            {item.quantity} × {item.name}
                          </span>
                        </div>
                        <span className="font-mono text-slate-500 dark:text-slate-400">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* GST breakdown note */}
                  <div className="mt-3 pt-2 border-t border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
                    <span>
                      Items Subtotal: <strong>₹{order.subtotal.toFixed(2)}</strong> + 5% GST (₹{order.totalGst.toFixed(2)})
                    </span>
                    <span className="font-mono text-blue-600 dark:text-blue-400 font-bold">
                      Net: ₹{order.grandTotal.toFixed(2)}
                    </span>
                  </div>

                  {order.notes && (
                    <div className="mt-2 text-[11px] p-2 rounded-lg bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-800 text-blue-800 dark:text-blue-300">
                      <strong>Special Request:</strong> {order.notes}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedOrderForBill(order)}
                    className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Guest Bill</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {isReady && (
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, 'DISPATCHED')}
                        className="px-4 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        <span>Dispatch Runner</span>
                      </button>
                    )}

                    {isDispatched && (
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, 'DELIVERED')}
                        className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Confirm Delivered to Room</span>
                      </button>
                    )}

                    {isDelivered && (
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Folio Charged & Delivered</span>
                      </span>
                    )}

                    {(isPending || isPreparing) && (
                      <span className="text-[11px] text-slate-400 font-medium italic">
                        Cooking in Kitchen (KDS)...
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Guest Tray Bill Modal */}
      {selectedOrderForBill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-3 border-slate-200 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Guest Tray GST Bill Receipt
              </h3>
              <button
                onClick={() => setSelectedOrderForBill(null)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                ✕
              </button>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-950 border rounded-xl space-y-3 text-xs">
              <div className="text-center pb-2 border-b border-dashed border-slate-300 dark:border-slate-700">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">AURAStays Resort & Spa</h4>
                <p className="text-slate-500">In-Room Dining Service</p>
                <p className="text-[10px] text-slate-400 font-mono">Bill #{selectedOrderForBill.id}</p>
                <p className="text-xs font-bold text-blue-600 mt-1">Room {selectedOrderForBill.roomNumber} - {selectedOrderForBill.guestName}</p>
              </div>

              <div className="space-y-1">
                {selectedOrderForBill.items.map((i, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>{i.quantity}x {i.name}</span>
                    <span className="font-mono">₹{(i.price * i.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-dashed pt-2 space-y-1 text-slate-500">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-mono">₹{selectedOrderForBill.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>CGST (2.5%):</span>
                  <span className="font-mono">₹{selectedOrderForBill.cgst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>SGST (2.5%):</span>
                  <span className="font-mono">₹{selectedOrderForBill.sgst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-slate-900 dark:text-white text-sm border-t pt-1">
                  <span>Total Amount:</span>
                  <span className="font-mono text-blue-600">₹{selectedOrderForBill.grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="text-center pt-2 text-[10px] text-slate-400 border-t border-slate-200 dark:border-slate-800">
                Settled to Room Folio • Thank you for dining with AURAStays!
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setSelectedOrderForBill(null)}
                className="px-4 py-2 border rounded-xl text-xs font-semibold"
              >
                Close
              </button>
              <button
                onClick={() => {
                  if (selectedOrderForBill) {
                    printRestaurantBill(selectedOrderForBill);
                  }
                }}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-500/20 flex items-center gap-1.5 transition-all active:scale-[0.98]"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Bill</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
