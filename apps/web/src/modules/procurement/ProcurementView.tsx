import { useState } from 'react';
import { Truck, Plus, CheckCircle2, Clock, FileText } from 'lucide-react';
import { PurchaseOrderRecord } from '../../types';

const INITIAL_POS: PurchaseOrderRecord[] = [
  { id: 'po-1', poNumber: 'PO-202611-041', supplier: 'Pacific Seafood Imports Ltd', date: '2026-11-16', totalAmount: 1840.0, status: 'RECEIVED', itemCount: 3 },
  { id: 'po-2', poNumber: 'PO-202611-042', supplier: 'Royal Linen & Textile Mill', date: '2026-11-17', totalAmount: 3200.0, status: 'PENDING_APPROVAL', itemCount: 5 },
  { id: 'po-3', poNumber: 'PO-202611-043', supplier: 'Heritage Vineyards Distribution', date: '2026-11-17', totalAmount: 2450.0, status: 'APPROVED', itemCount: 12 },
];

export const ProcurementView = () => {
  const [pos, setPos] = useState<PurchaseOrderRecord[]>(INITIAL_POS);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200">
            Procurement & Vendors
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white dark:text-white mt-1">Purchase Orders, Requisitions & Goods Receipts (GRN)</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Vendor terms, 3-way invoice matching, approval thresholds, and batch tracking</p>
        </div>
        <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 shadow-2xs">
          + Create Purchase Order
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Purchase Orders Registry</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/75 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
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
              {pos.map((po) => (
                <tr key={po.id} className="hover:bg-slate-50/60">
                  <td className="py-3 px-3">
                    <span className="font-mono font-bold text-slate-900 text-sm">{po.poNumber}</span>
                  </td>
                  <td className="py-3 px-3 font-medium text-slate-800">{po.supplier}</td>
                  <td className="py-3 px-3 font-mono text-slate-500">{po.date}</td>
                  <td className="py-3 px-3 text-slate-600">{po.itemCount} Items</td>
                  <td className="py-3 px-3 font-bold font-mono text-emerald-700">${po.totalAmount.toFixed(2)}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        po.status === 'RECEIVED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : po.status === 'APPROVED'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {po.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button className="text-emerald-700 font-bold hover:underline">
                      {po.status === 'PENDING_APPROVAL' ? 'Approve' : 'View GRN'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
