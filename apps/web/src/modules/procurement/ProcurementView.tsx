import { useState, useEffect } from 'react';
import {
  Truck,
  Plus,
  CheckCircle2,
  Clock,
  FileText,
  X,
  Eye,
  Trash2,
  Printer,
  Package,
  Building2,
  Search,
} from 'lucide-react';
import { PurchaseOrderRecord } from '../../types';

interface LineItem {
  id: string;
  name: string;
  quantity: number;
  uom: string;
  unitPrice: number;
}

const INITIAL_POS: PurchaseOrderRecord[] = [
  {
    id: 'po-1',
    poNumber: 'PO-202611-041',
    supplier: 'Pacific Seafood Imports Ltd',
    date: '2026-11-16',
    totalAmount: 184000.0,
    status: 'RECEIVED',
    itemCount: 3,
  },
  {
    id: 'po-2',
    poNumber: 'PO-202611-042',
    supplier: 'Royal Linen & Textile Mill',
    date: '2026-11-17',
    totalAmount: 320000.0,
    status: 'PENDING_APPROVAL',
    itemCount: 5,
  },
  {
    id: 'po-3',
    poNumber: 'PO-202611-043',
    supplier: 'Heritage Vineyards Distribution',
    date: '2026-11-17',
    totalAmount: 245000.0,
    status: 'APPROVED',
    itemCount: 12,
  },
  {
    id: 'po-4',
    poNumber: 'PO-202611-044',
    supplier: 'Diversey Hygiene Care India',
    date: '2026-11-18',
    totalAmount: 68000.0,
    status: 'APPROVED',
    itemCount: 4,
  },
];

const VENDOR_OPTIONS = [
  'Royal Linen & Textile Mill',
  'Pacific Seafood Imports Ltd',
  'Heritage Vineyards Distribution',
  'Diversey Hygiene Care India',
  'ITC Agro & Dairy Farm Ltd',
  'Godrej Interio Hospitality',
];

export const ProcurementView = () => {
  const [pos, setPos] = useState<PurchaseOrderRecord[]>(() => {
    const saved = localStorage.getItem('aurastays_procurement');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_POS;
  });

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [viewingGRN, setViewingGRN] = useState<PurchaseOrderRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING_APPROVAL' | 'APPROVED' | 'RECEIVED'>('ALL');

  // New PO Modal State with dynamic line items
  const [supplier, setSupplier] = useState('Royal Linen & Textile Mill');
  const [deliveryDate, setDeliveryDate] = useState('2026-11-25');
  const [poCategory, setPoCategory] = useState('Linen & Guest Supplies');
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { id: 'item-1', name: '400TC Egyptian Cotton King Bed Sheets', quantity: 100, uom: 'Pcs', unitPrice: 1250 },
    { id: 'item-2', name: 'Plush Bath Towels 650 GSM (White)', quantity: 200, uom: 'Pcs', unitPrice: 650 },
  ]);

  useEffect(() => {
    localStorage.setItem('aurastays_procurement', JSON.stringify(pos));
  }, [pos]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleOpenAddModal = () => {
    setSupplier('Royal Linen & Textile Mill');
    setDeliveryDate('2026-11-25');
    setPoCategory('Linen & Guest Supplies');
    setLineItems([
      { id: `item-1`, name: '400TC Egyptian Cotton King Bed Sheets', quantity: 100, uom: 'Pcs', unitPrice: 1250 },
      { id: `item-2`, name: 'Plush Bath Towels 650 GSM (White)', quantity: 200, uom: 'Pcs', unitPrice: 650 },
    ]);
    setIsAddModalOpen(true);
  };

  const handleAddLineItem = () => {
    const newItem: LineItem = {
      id: `item-${Date.now()}`,
      name: '',
      quantity: 10,
      uom: 'Pcs',
      unitPrice: 500,
    };
    setLineItems((prev) => [...prev, newItem]);
  };

  const handleRemoveLineItem = (id: string) => {
    if (lineItems.length <= 1) {
      showToast('PO must have at least one line item');
      return;
    }
    setLineItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleLineItemChange = (id: string, field: keyof LineItem, value: any) => {
    setLineItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return { ...item, [field]: value };
        }
        return item;
      })
    );
  };

  const calculateTotal = () => {
    return lineItems.reduce((acc, item) => acc + (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0), 0);
  };

  const handleCreatePO = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supplier.trim()) {
      showToast('Please specify a supplier');
      return;
    }
    const hasEmptyItem = lineItems.some((it) => !it.name.trim());
    if (hasEmptyItem) {
      showToast('Please enter descriptions for all line items');
      return;
    }

    const calculatedTotal = calculateTotal();
    const newPO: PurchaseOrderRecord = {
      id: `po-${Date.now()}`,
      poNumber: `PO-202611-${Math.floor(100 + Math.random() * 900)}`,
      supplier: supplier.trim(),
      date: new Date().toISOString().split('T')[0],
      totalAmount: calculatedTotal,
      status: 'PENDING_APPROVAL',
      itemCount: lineItems.length,
    };

    setPos((prev) => [newPO, ...prev]);
    setIsAddModalOpen(false);
    showToast(`Purchase Order ${newPO.poNumber} created for ${newPO.supplier}! Total: ₹${calculatedTotal.toLocaleString()}`);
  };

  const handleApprovePO = (id: string) => {
    setPos((prev) =>
      prev.map((po) => {
        if (po.id === id) {
          const nextStatus: PurchaseOrderRecord['status'] =
            po.status === 'PENDING_APPROVAL' ? 'APPROVED' : 'RECEIVED';
          showToast(`PO ${po.poNumber} marked as ${nextStatus}!`);
          return { ...po, status: nextStatus };
        }
        return po;
      })
    );
  };

  const filteredPOs = pos.filter((po) => {
    if (statusFilter !== 'ALL' && po.status !== statusFilter) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        po.poNumber.toLowerCase().includes(q) ||
        po.supplier.toLowerCase().includes(q)
      );
    }
    return true;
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
          <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded-full border border-indigo-200 dark:border-indigo-800">
            Procurement & Supply Chain
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            Purchase Orders, Requisitions & Goods Receipts (GRN)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Vendor terms, 3-way invoice matching, approval thresholds, and batch tracking
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            id="create-purchase-order-btn"
            data-testid="create-purchase-order-btn"
            onClick={handleOpenAddModal}
            className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>+ Create Purchase Order</span>
          </button>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 flex items-center justify-center shrink-0">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Active Requisitions</div>
            <div className="text-xl font-bold font-mono text-slate-900 dark:text-white">
              {pos.filter((p) => p.status === 'PENDING_APPROVAL').length} Pending Approval
            </div>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Approved Orders (In Transit)</div>
            <div className="text-xl font-bold font-mono text-indigo-600 dark:text-indigo-400">
              {pos.filter((p) => p.status === 'APPROVED').length} Orders
            </div>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold">GRN Receipts Cleared</div>
            <div className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
              {pos.filter((p) => p.status === 'RECEIVED').length} Received
            </div>
          </div>
        </div>
      </div>

      {/* PO Registry Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Truck className="w-4 h-4 text-blue-600" />
            <span>Purchase Orders Registry ({filteredPOs.length} POs)</span>
          </h3>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search PO or supplier..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-44"
              />
            </div>

            <div className="flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
              {(['ALL', 'PENDING_APPROVAL', 'APPROVED', 'RECEIVED'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    statusFilter === st
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {st === 'ALL' ? 'All' : st === 'PENDING_APPROVAL' ? 'Pending' : st}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/75 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-semibold">
                <th className="py-2.5 px-3">PO Reference</th>
                <th className="py-2.5 px-3">Supplier Name</th>
                <th className="py-2.5 px-3">Order Date</th>
                <th className="py-2.5 px-3">Line Items</th>
                <th className="py-2.5 px-3">Total Cost</th>
                <th className="py-2.5 px-3">Approval Status</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredPOs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 dark:text-slate-500">
                    <div className="space-y-2">
                      <p>No purchase orders found matching your search.</p>
                      <button
                        type="button"
                        onClick={handleOpenAddModal}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>+ Create Purchase Order</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredPOs.map((po) => (
                  <tr key={po.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-3">
                      <span className="font-mono font-bold text-slate-900 dark:text-white text-sm">
                        {po.poNumber}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-medium text-slate-800 dark:text-slate-200">{po.supplier}</td>
                    <td className="py-3 px-3 font-mono text-slate-500 dark:text-slate-400">{po.date}</td>
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-400">{po.itemCount} Items</td>
                    <td className="py-3 px-3 font-bold font-mono text-emerald-600 dark:text-emerald-400">
                      ₹{po.totalAmount.toLocaleString()}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          po.status === 'RECEIVED'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : po.status === 'APPROVED'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        {po.status.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <div className="inline-flex items-center gap-1.5 justify-end">
                        {po.status === 'PENDING_APPROVAL' && (
                          <button
                            type="button"
                            onClick={() => handleApprovePO(po.id)}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer"
                          >
                            Approve PO
                          </button>
                        )}
                        {po.status === 'APPROVED' && (
                          <button
                            type="button"
                            onClick={() => handleApprovePO(po.id)}
                            className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer"
                          >
                            Receive (GRN)
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setViewingGRN(po)}
                          className="text-blue-600 dark:text-blue-400 font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Details</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* NEW PURCHASE ORDER MODAL WITH LINE-ITEM INPUTS */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-2xl w-full p-6 space-y-4 animate-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Truck className="w-5 h-5 text-indigo-600" />
                <span>Issue Supplier Purchase Order (PO)</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePO} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Vendor / Supplier Organization *
                  </label>
                  <input
                    type="text"
                    required
                    list="vendors-list"
                    placeholder="Select or enter vendor..."
                    value={supplier}
                    onChange={(e) => setSupplier(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  <datalist id="vendors-list">
                    {VENDOR_OPTIONS.map((v) => (
                      <option key={v} value={v} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Required Delivery Date
                  </label>
                  <input
                    type="date"
                    required
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono focus:outline-none"
                  />
                </div>
              </div>

              {/* Line Items Requisition Section */}
              <div className="space-y-2 border-t border-b border-slate-100 dark:border-slate-800 py-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs flex items-center gap-1.5">
                    <Package className="w-4 h-4 text-blue-600" />
                    <span>Purchase Requisition Line Items ({lineItems.length})</span>
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddLineItem}
                    className="px-2.5 py-1 bg-blue-50 dark:bg-blue-950/70 hover:bg-blue-100 text-blue-700 dark:text-blue-300 rounded-lg text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>+ Add Line Item</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {lineItems.map((item, index) => {
                    const lineTotal = (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0);
                    return (
                      <div
                        key={item.id}
                        className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
                      >
                        <div className="sm:col-span-5">
                          <label className="block text-[10px] text-slate-400 mb-0.5">Item #{index + 1} Description *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. King Pillowcases or Salmon Fillets"
                            value={item.name}
                            onChange={(e) => handleLineItemChange(item.id, 'name', e.target.value)}
                            className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[10px] text-slate-400 mb-0.5">Quantity</label>
                          <input
                            type="number"
                            min="1"
                            required
                            value={item.quantity}
                            onChange={(e) => handleLineItemChange(item.id, 'quantity', Number(e.target.value))}
                            className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white font-mono"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[10px] text-slate-400 mb-0.5">Unit Price (₹)</label>
                          <input
                            type="number"
                            min="0"
                            required
                            value={item.unitPrice}
                            onChange={(e) => handleLineItemChange(item.id, 'unitPrice', Number(e.target.value))}
                            className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white font-mono"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[10px] text-slate-400 mb-0.5">Line Total</label>
                          <div className="font-mono font-bold text-slate-800 dark:text-slate-200 py-1.5">
                            ₹{lineTotal.toLocaleString()}
                          </div>
                        </div>

                        <div className="sm:col-span-1 flex justify-end">
                          <button
                            type="button"
                            onClick={() => handleRemoveLineItem(item.id)}
                            className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-lg cursor-pointer"
                            title="Remove Line Item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Total Calculation Banner */}
              <div className="p-3 bg-blue-50 dark:bg-blue-950/40 rounded-xl border border-blue-200 dark:border-blue-800 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-blue-900 dark:text-blue-300 font-semibold block">
                    Calculated Total Purchase Requisition Value:
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">
                    Terms: Net 30 Days • Authorized by Procurement Officer
                  </span>
                </div>
                <div className="text-xl font-bold font-mono text-blue-700 dark:text-blue-300">
                  ₹{calculateTotal().toLocaleString()}
                </div>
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
                  Submit & Issue Purchase Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW GRN / PO DETAILS MODAL */}
      {viewingGRN && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {viewingGRN.poNumber}
                </span>
                <h3 className="font-bold text-base text-slate-900 dark:text-white mt-1">
                  Purchase Order / Goods Receipt Note
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setViewingGRN(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Supplier:</span>
                <strong className="text-slate-900 dark:text-white">{viewingGRN.supplier}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Date Issued:</span>
                <span className="font-mono text-slate-800 dark:text-slate-200">{viewingGRN.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Line Items:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{viewingGRN.itemCount} Items</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Status:</span>
                <span className="font-bold font-mono text-blue-600 dark:text-blue-400">
                  {viewingGRN.status.replace(/_/g, ' ')}
                </span>
              </div>
            </div>

            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200 dark:border-emerald-800 text-xs flex justify-between items-center">
              <div>
                <span className="text-emerald-950 dark:text-emerald-200 block font-semibold">Total PO Valuation:</span>
                <span className="text-[10px] text-slate-500">Includes all GST & Shipping terms</span>
              </div>
              <div className="text-xl font-bold font-mono text-emerald-700 dark:text-emerald-400">
                ₹{viewingGRN.totalAmount.toLocaleString()}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  showToast(`GRN Sheet generated for ${viewingGRN.poNumber}`);
                  setViewingGRN(null);
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print PO / GRN Document</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
