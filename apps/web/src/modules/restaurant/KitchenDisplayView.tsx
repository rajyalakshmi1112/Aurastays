import React, { useState, useMemo } from 'react';
import {
  ChefHat,
  Clock,
  CheckCircle2,
  AlertCircle,
  ConciergeBell,
  UtensilsCrossed,
  Filter,
  Flame,
  Volume2,
  RefreshCw,
  Search,
} from 'lucide-react';
import { RestaurantOrder, OrderKitchenStatus } from '../../types';

interface KitchenDisplayViewProps {
  orders: RestaurantOrder[];
  onUpdateOrderStatus: (orderId: string, status: OrderKitchenStatus) => void;
  onNavigateToRoomService?: () => void;
}

export const KitchenDisplayView: React.FC<KitchenDisplayViewProps> = ({
  orders,
  onUpdateOrderStatus,
  onNavigateToRoomService,
}) => {
  const [stationFilter, setStationFilter] = useState('ALL');
  const [serviceFilter, setServiceFilter] = useState<'ALL' | 'ROOM_SERVICE' | 'DINE_IN'>('ALL');
  const [search, setSearch] = useState('');

  // Active cooking stations list
  const stations = [
    { id: 'ALL', name: 'All Stations' },
    { id: 'Chinese & Wok Station', name: 'Chinese & Wok' },
    { id: 'Curry & Tandoor Station', name: 'Curry & Tandoor' },
    { id: 'Biryani Station', name: 'Biryani Hub' },
    { id: 'Fry & Grill Station', name: 'Fry & Grill' },
    { id: 'Dessert & Pastry Station', name: 'Desserts & Pastry' },
    { id: 'Beverage & Coffee Station', name: 'Tea & Coffee Bar' },
  ];

  // Filter orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      if (order.kitchenStatus === 'DELIVERED') return false;

      const matchesService =
        serviceFilter === 'ALL' || order.serviceType === serviceFilter;

      const matchesStation =
        stationFilter === 'ALL' ||
        order.items.some((item) => item.station === stationFilter);

      const matchesSearch =
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.kotNumber.toLowerCase().includes(search.toLowerCase()) ||
        (order.roomNumber && order.roomNumber.includes(search)) ||
        (order.guestName && order.guestName.toLowerCase().includes(search.toLowerCase())) ||
        (order.tableNumber && order.tableNumber.toLowerCase().includes(search.toLowerCase()));

      return matchesService && matchesStation && matchesSearch;
    });
  }, [orders, stationFilter, serviceFilter, search]);

  const pendingCount = orders.filter((o) => o.kitchenStatus === 'PENDING').length;
  const preparingCount = orders.filter((o) => o.kitchenStatus === 'PREPARING').length;
  const readyCount = orders.filter((o) => o.kitchenStatus === 'READY').length;
  const roomServiceOrdersCount = orders.filter(
    (o) => o.serviceType === 'ROOM_SERVICE' && o.kitchenStatus !== 'DELIVERED'
  ).length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/80 px-2.5 py-0.5 rounded-full border border-blue-200/80 dark:border-blue-800 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Live Kitchen Display System (KDS)</span>
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">
              Real-Time WebSocket Sync
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            Active Kitchen Order Tickets (KOT)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time station dispatch for Chinese & Wok, Curry, Biryani, Tandoor, Desserts, and Coffee & Beverage stations with Room Service routing
          </p>
        </div>

        {/* Stats Pill & Room Service Shortcut */}
        <div className="flex items-center gap-2.5">
          {roomServiceOrdersCount > 0 && onNavigateToRoomService && (
            <button
              onClick={onNavigateToRoomService}
              className="px-3 py-2 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl text-xs font-semibold text-blue-700 dark:text-blue-300 flex items-center gap-1.5 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
            >
              <ConciergeBell className="w-4 h-4" />
              <span>{roomServiceOrdersCount} Room Service Orders</span>
            </button>
          )}

          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold">
            <span className="text-amber-600 dark:text-amber-400">{pendingCount} New</span>
            <span>•</span>
            <span className="text-blue-600 dark:text-blue-400">{preparingCount} Cooking</span>
            <span>•</span>
            <span className="text-emerald-600 dark:text-emerald-400">{readyCount} Ready</span>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-wrap items-center justify-between gap-3">
        {/* Station Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {stations.map((st) => (
            <button
              key={st.id}
              onClick={() => setStationFilter(st.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                stationFilter === st.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {st.name}
            </button>
          ))}
        </div>

        {/* Destination & Search */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value as any)}
            className="px-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200"
          >
            <option value="ALL">All Destinations</option>
            <option value="ROOM_SERVICE">🛎️ Room Service Only</option>
            <option value="DINE_IN">🍽️ Dine-In Tables Only</option>
          </select>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search KOT, Room, Table..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white w-48 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Live Ticket Cards Grid */}
      {filteredOrders.length === 0 ? (
        <div className="p-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
            <ChefHat className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            All Kitchen Order Stations Clear
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            No live cooking tickets in this station view. Add dishes in{' '}
            <strong>Restaurant & Dining</strong> and click "Generate Order" to dispatch tickets immediately.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredOrders.map((order) => {
            const isPending = order.kitchenStatus === 'PENDING';
            const isPreparing = order.kitchenStatus === 'PREPARING';
            const isReady = order.kitchenStatus === 'READY';
            const isDispatched = order.kitchenStatus === 'DISPATCHED';

            return (
              <div
                key={order.id}
                className={`rounded-2xl border transition-all flex flex-col justify-between overflow-hidden shadow-xs ${
                  isPending
                    ? 'border-amber-400/80 bg-amber-50/20 dark:bg-slate-900 ring-2 ring-amber-500/20'
                    : isPreparing
                    ? 'border-blue-500/70 bg-blue-50/20 dark:bg-slate-900 ring-2 ring-blue-500/20'
                    : isReady
                    ? 'border-emerald-500/70 bg-emerald-50/20 dark:bg-slate-900 ring-2 ring-emerald-500/20'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                }`}
              >
                {/* Ticket Top Bar */}
                <div
                  className={`px-4 py-3 border-b flex items-center justify-between ${
                    isPending
                      ? 'bg-amber-100/60 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800'
                      : isPreparing
                      ? 'bg-blue-100/60 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800'
                      : isReady
                      ? 'bg-emerald-100/60 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                      #{order.kotNumber}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isPending
                          ? 'bg-amber-500 text-white animate-pulse'
                          : isPreparing
                          ? 'bg-blue-600 text-white'
                          : isReady
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-600 text-white'
                      }`}
                    >
                      {order.kitchenStatus}
                    </span>
                  </div>

                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>
                      {new Date(order.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>

                {/* Ticket Body */}
                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Destination Banner */}
                    <div className="mb-3 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        {order.serviceType === 'ROOM_SERVICE' ? (
                          <div className="w-7 h-7 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                            <ConciergeBell className="w-4 h-4" />
                          </div>
                        ) : (
                          <div className="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                            <UtensilsCrossed className="w-4 h-4" />
                          </div>
                        )}
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">
                            {order.serviceType === 'ROOM_SERVICE'
                              ? `Room ${order.roomNumber} (Room Service)`
                              : `Table ${order.tableNumber} (Dine-In)`}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400">
                            Guest: {order.guestName || 'In-House Guest'}
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="font-mono font-bold text-xs text-blue-600 dark:text-blue-400">
                          ₹{order.grandTotal.toFixed(2)}
                        </span>
                        <span className="text-[10px] text-slate-400 block font-medium">
                          (incl. 5% GST)
                        </span>
                      </div>
                    </div>

                    {/* Ordered Items List */}
                    <div className="space-y-2">
                      {order.items.map((item, idx) => {
                        const isVeg = item.type === 'VEG';
                        return (
                          <div
                            key={idx}
                            className="flex items-start justify-between py-1.5 border-b border-slate-100 dark:border-slate-800 text-xs"
                          >
                            <div className="flex items-start gap-2">
                              <span
                                className={`w-3.5 h-3.5 rounded-xs border flex items-center justify-center mt-0.5 shrink-0 ${
                                  isVeg ? 'border-emerald-600 bg-emerald-50' : 'border-rose-600 bg-rose-50'
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    isVeg ? 'bg-emerald-600' : 'bg-rose-600'
                                  }`}
                                />
                              </span>
                              <div>
                                <span className="font-bold text-slate-900 dark:text-white">
                                  {item.quantity} × {item.name}
                                </span>
                                <span className="text-[10px] text-slate-400 block font-mono">
                                  {item.station}
                                </span>
                              </div>
                            </div>
                            <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                              ₹{(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Special Instructions / Notes */}
                    {order.notes && (
                      <div className="mt-3 p-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/60 text-[11px] text-amber-800 dark:text-amber-300">
                        <strong>Note:</strong> {order.notes}
                      </div>
                    )}
                  </div>

                  {/* KDS Action Workflow Buttons */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    {isPending ? (
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, 'PREPARING')}
                        className="w-full py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5"
                      >
                        <Flame className="w-3.5 h-3.5" />
                        <span>Start Cooking (Mark Preparing)</span>
                      </button>
                    ) : isPreparing ? (
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, 'READY')}
                        className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Food Ready (Notify Room Service / Waiter)</span>
                      </button>
                    ) : isReady ? (
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, 'DISPATCHED')}
                        className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5"
                      >
                        <ConciergeBell className="w-3.5 h-3.5" />
                        <span>Dispatched for Delivery</span>
                      </button>
                    ) : (
                      <div className="text-center py-1 text-xs text-emerald-600 font-bold flex items-center justify-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Order Dispatched & Cleared</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
