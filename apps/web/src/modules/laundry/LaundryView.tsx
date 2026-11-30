import { useState, useEffect } from 'react';
import {
  Shirt,
  CheckCircle2,
  Receipt,
  Plus,
  X,
  ChevronRight,
  Settings,
  Search,
  Sparkles,
  Clock,
} from 'lucide-react';
import { LaundryOrderRecord } from '../../types';

const INITIAL_LAUNDRY: LaundryOrderRecord[] = [
  {
    id: 'lnd-1',
    roomNumber: '402',
    guestName: 'Eleanor Vance',
    serviceType: 'DRY_CLEAN',
    itemCount: 4,
    amount: 650.0,
    status: 'IN_PROCESS',
    folioPosted: true,
  },
  {
    id: 'lnd-2',
    roomNumber: '314',
    guestName: 'Marcus Sterling',
    serviceType: 'EXPRESS',
    itemCount: 2,
    amount: 480.0,
    status: 'READY',
    folioPosted: true,
  },
  {
    id: 'lnd-3',
    roomNumber: '112',
    guestName: 'Liam Davies',
    serviceType: 'WASH_AND_FOLD',
    itemCount: 12,
    amount: 360.0,
    status: 'COLLECTED',
    folioPosted: false,
  },
  {
    id: 'lnd-4',
    roomNumber: '208',
    guestName: 'Dr. Sophia Reyes',
    serviceType: 'PRESSING',
    itemCount: 3,
    amount: 250.0,
    status: 'DELIVERED',
    folioPosted: true,
  },
];

export const LaundryView = () => {
  const [orders, setOrders] = useState<LaundryOrderRecord[]>(() => {
    const saved = localStorage.getItem('aurastays_laundry');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_LAUNDRY;
  });

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [updatingOrder, setUpdatingOrder] = useState<LaundryOrderRecord | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<LaundryOrderRecord['status']>('IN_PROCESS');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [roomNumber, setRoomNumber] = useState('101');
  const [guestName, setGuestName] = useState('');
  const [serviceType, setServiceType] = useState<LaundryOrderRecord['serviceType']>('DRY_CLEAN');
  const [itemCount, setItemCount] = useState(3);
  const [amount, setAmount] = useState(450);
  const [postToFolio, setPostToFolio] = useState(true);

  useEffect(() => {
    localStorage.setItem('aurastays_laundry', JSON.stringify(orders));
  }, [orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleOpenAddModal = () => {
    setRoomNumber('101');
    setGuestName('');
    setServiceType('DRY_CLEAN');
    setItemCount(3);
    setAmount(450);
    setPostToFolio(true);
    setIsAddModalOpen(true);
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      showToast('Please enter guest name');
      return;
    }

    const newOrd: LaundryOrderRecord = {
      id: `lnd-${Date.now()}`,
      roomNumber,
      guestName: guestName.trim(),
      serviceType,
      itemCount: Number(itemCount),
      amount: Number(amount),
      status: 'COLLECTED',
      folioPosted: postToFolio,
    };

    setOrders((prev) => [newOrd, ...prev]);
    setIsAddModalOpen(false);
    showToast(
      `Laundry order created for Room ${roomNumber} (${guestName})! ${
        postToFolio ? 'Charged to Room Folio.' : ''
      }`
    );

    setGuestName('');
    setItemCount(3);
    setAmount(450);
  };

  const handleOpenUpdateModal = (ord: LaundryOrderRecord) => {
    setUpdatingOrder(ord);
    setSelectedStatus(ord.status);
  };

  const handleSaveStatusUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!updatingOrder) return;

    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === updatingOrder.id) {
          return { ...ord, status: selectedStatus };
        }
        return ord;
      })
    );

    showToast(`Order for Room ${updatingOrder.roomNumber} updated to ${selectedStatus.replace(/_/g, ' ')}!`);
    setUpdatingOrder(null);
  };

  const handleAdvanceStatus = (id: string) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === id) {
          let nextStatus: LaundryOrderRecord['status'] = ord.status;
          if (ord.status === 'COLLECTED') nextStatus = 'IN_PROCESS';
          else if (ord.status === 'IN_PROCESS') nextStatus = 'READY';
          else if (ord.status === 'READY') nextStatus = 'DELIVERED';
          showToast(`Order for Room ${ord.roomNumber} updated to ${nextStatus.replace(/_/g, ' ')}`);
          return { ...ord, status: nextStatus };
        }
        return ord;
      })
    );
  };

  const filteredOrders = orders.filter((ord) => {
    if (searchQuery.trim() === '') return true;
    const q = searchQuery.toLowerCase();
    return (
      ord.roomNumber.toLowerCase().includes(q) ||
      ord.guestName.toLowerCase().includes(q) ||
      ord.serviceType.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 bg-slate-900 dark:bg-slate-800 text-white rounded-xl shadow-2xl border border-blue-500/30 text-xs font-semibold animate-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Banner */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950 px-2 py-0.5 rounded-full border border-sky-200 dark:border-sky-800">
            Valet & Operations
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            Guest Laundry & Hotel Linen Management
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Track guest garment services, vendor batches, turnaround times, and room folio billing
          </p>
        </div>

        <button
          type="button"
          id="new-laundry-order-btn"
          data-testid="new-laundry-order-btn"
          onClick={handleOpenAddModal}
          className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ New Laundry Order</span>
        </button>
      </div>

      {/* Laundry Orders Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Shirt className="w-4 h-4 text-sky-600" />
            <span>Active Guest Laundry Orders ({filteredOrders.length})</span>
          </h3>

          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search room or guest..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-44"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/75 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-semibold">
                <th className="py-2.5 px-3">Room & Guest</th>
                <th className="py-2.5 px-3">Service Type</th>
                <th className="py-2.5 px-3">Item Count</th>
                <th className="py-2.5 px-3">Bill Amount</th>
                <th className="py-2.5 px-3">Folio Status</th>
                <th className="py-2.5 px-3">Order Status</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 dark:text-slate-500">
                    <div className="space-y-2">
                      <p>No laundry orders found matching your search.</p>
                      <button
                        type="button"
                        onClick={handleOpenAddModal}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>+ New Laundry Order</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-3">
                      <span className="font-bold font-mono text-slate-900 dark:text-white text-sm">
                        Room {ord.roomNumber}
                      </span>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">{ord.guestName}</div>
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                        {ord.serviceType.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-700 dark:text-slate-300">
                      {ord.itemCount} Garments
                    </td>
                    <td className="py-3 px-3 font-bold font-mono text-emerald-600 dark:text-emerald-400">
                      ₹{ord.amount.toFixed(2)}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          ord.folioPosted
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        {ord.folioPosted ? 'Charged to Folio' : 'Pending Settle'}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          ord.status === 'DELIVERED'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : ord.status === 'READY'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                            : ord.status === 'IN_PROCESS'
                            ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        {ord.status.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <div className="inline-flex items-center gap-1.5 justify-end">
                        <button
                          type="button"
                          id={`update-laundry-${ord.id}`}
                          data-testid={`update-laundry-${ord.id}`}
                          onClick={() => handleOpenUpdateModal(ord)}
                          className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs shadow-xs transition-colors cursor-pointer inline-flex items-center gap-1 active:scale-95"
                        >
                          <Settings className="w-3 h-3" />
                          <span>Update</span>
                        </button>

                        {ord.status !== 'DELIVERED' && (
                          <button
                            type="button"
                            onClick={() => handleAdvanceStatus(ord.id)}
                            className="px-2 py-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-lg text-[11px] transition-colors cursor-pointer"
                          >
                            {ord.status === 'COLLECTED'
                              ? 'Process'
                              : ord.status === 'IN_PROCESS'
                              ? 'Ready'
                              : 'Deliver'}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* NEW LAUNDRY ORDER MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Shirt className="w-5 h-5 text-sky-600" />
                <span>New Guest Laundry Order</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateOrder} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Room Number *</label>
                  <input
                    type="text"
                    required
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Guest Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Eleanor Vance"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Laundry Service Type
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none"
                >
                  <option value="DRY_CLEAN">Dry Cleaning & Delicate Press</option>
                  <option value="EXPRESS">Express Same-Day Turnaround</option>
                  <option value="WASH_AND_FOLD">Standard Wash & Fold</option>
                  <option value="PRESSING">Garment Steam Press Only</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Garment Count</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={itemCount}
                    onChange={(e) => setItemCount(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Bill Amount (₹ INR)</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono focus:outline-none"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 block">Settle Charge to Room Folio</span>
                  <span className="text-[11px] text-slate-400">Post ₹{amount} directly to room bill</span>
                </div>
                <input
                  type="checkbox"
                  checked={postToFolio}
                  onChange={(e) => setPostToFolio(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded cursor-pointer"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
                >
                  Create Laundry Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* UPDATE STATUS MODAL */}
      {updatingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Update Laundry Order (Room {updatingOrder.roomNumber})
                </h3>
                <p className="text-[11px] text-slate-500">Guest: {updatingOrder.guestName}</p>
              </div>
              <button
                type="button"
                onClick={() => setUpdatingOrder(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveStatusUpdate} className="space-y-4 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-400">Service:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {updatingOrder.serviceType.replace(/_/g, ' ')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Garments:</span>
                  <span className="font-semibold">{updatingOrder.itemCount} Pcs</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Tariff:</span>
                  <span className="font-bold font-mono text-emerald-600">₹{updatingOrder.amount.toFixed(2)}</span>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Transition Status To *
                </label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-bold focus:outline-none"
                >
                  <option value="COLLECTED">COLLECTED (At Valet Desk)</option>
                  <option value="IN_PROCESS">IN PROCESS (Wash & Dry Cycle)</option>
                  <option value="READY">READY (Inspected & Packaged)</option>
                  <option value="DELIVERED">DELIVERED (Returned to Room)</option>
                </select>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setUpdatingOrder(null)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
                >
                  Confirm Status Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
