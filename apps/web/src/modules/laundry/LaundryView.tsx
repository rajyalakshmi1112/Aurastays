import { useState } from 'react';
import { Shirt, CheckCircle2, Receipt, Plus } from 'lucide-react';
import { LaundryOrderRecord } from '../../types';

const INITIAL_LAUNDRY: LaundryOrderRecord[] = [
  { id: 'lnd-1', roomNumber: '402', guestName: 'Eleanor Vance', serviceType: 'DRY_CLEAN', itemCount: 4, amount: 65.0, status: 'IN_PROCESS', folioPosted: true },
  { id: 'lnd-2', roomNumber: '314', guestName: 'Marcus Sterling', serviceType: 'EXPRESS', itemCount: 2, amount: 48.0, status: 'READY', folioPosted: true },
  { id: 'lnd-3', roomNumber: '112', guestName: 'Liam Davies', serviceType: 'WASH_AND_FOLD', itemCount: 12, amount: 36.0, status: 'COLLECTED', folioPosted: false },
];

export const LaundryView = () => {
  const [orders, setOrders] = useState<LaundryOrderRecord[]>(INITIAL_LAUNDRY);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
            Valet & Operations
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white dark:text-white mt-1">Guest Laundry & Hotel Linen Management</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Track guest garment services, vendor batches, turnaround times, and room folio billing</p>
        </div>
        <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 shadow-2xs">
          + New Laundry Order
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Active Guest Laundry Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/75 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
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
              {orders.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50/60">
                  <td className="py-3 px-3">
                    <span className="font-bold font-mono text-slate-900 text-sm">Room {ord.roomNumber}</span>
                    <div className="text-[11px] text-slate-500">{ord.guestName}</div>
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                      {ord.serviceType.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-semibold text-slate-700">{ord.itemCount} Garments</td>
                  <td className="py-3 px-3 font-bold font-mono text-emerald-700">${ord.amount.toFixed(2)}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        ord.folioPosted ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {ord.folioPosted ? 'Charged to Folio' : 'Pending Settle'}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                      {ord.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button className="text-emerald-700 font-bold hover:underline">Update</button>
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
