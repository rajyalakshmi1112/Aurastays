import { useState } from 'react';
import { ShieldAlert, Check, X, Lock } from 'lucide-react';

const PERMISSION_MATRIX = [
  { module: 'Reservations & Front Office', key: 'reservations.check_in', label: 'Guest Check-In & Room Key Issue', roles: { SUPER_ADMIN: true, GM: true, FRONT_DESK: true, CASHIER: false, WAITER: false, CHEF: false } },
  { module: 'Reservations & Front Office', key: 'reservations.room_move', label: 'Execute Room Moves', roles: { SUPER_ADMIN: true, GM: true, FRONT_DESK: true, CASHIER: false, WAITER: false, CHEF: false } },
  { module: 'Folios & Billing', key: 'folios.charge', label: 'Post Charges to Room Folio', roles: { SUPER_ADMIN: true, GM: true, FRONT_DESK: true, CASHIER: true, WAITER: false, CHEF: false } },
  { module: 'Folios & Billing', key: 'folios.refund', label: 'Process Folio Cash/Card Refunds', roles: { SUPER_ADMIN: true, GM: true, FRONT_DESK: false, CASHIER: false, WAITER: false, CHEF: false } },
  { module: 'Restaurant POS', key: 'pos.order.create', label: 'Punch Orders & Fire KOT', roles: { SUPER_ADMIN: true, GM: true, FRONT_DESK: false, CASHIER: true, WAITER: true, CHEF: false } },
  { module: 'Restaurant POS', key: 'pos.order.discount', label: 'Apply Discretionary Bill Discounts', roles: { SUPER_ADMIN: true, GM: true, FRONT_DESK: false, CASHIER: false, WAITER: false, CHEF: false } },
  { module: 'Restaurant POS', key: 'pos.shift.close', label: 'Perform Cash Drop & Z-Report', roles: { SUPER_ADMIN: true, GM: true, FRONT_DESK: false, CASHIER: true, WAITER: false, CHEF: false } },
  { module: 'Kitchen KDS', key: 'kds.bump', label: 'Bump Orders & Mark Prepared', roles: { SUPER_ADMIN: true, GM: true, FRONT_DESK: false, CASHIER: false, WAITER: false, CHEF: true } },
  { module: 'Membership', key: 'membership.points.adjust', label: 'Manual Points Adjustment Override', roles: { SUPER_ADMIN: true, GM: true, FRONT_DESK: false, CASHIER: false, WAITER: false, CHEF: false } },
  { module: 'Finance & Audit', key: 'finance.night_audit.run', label: 'Execute Night Audit Business Date Roll', roles: { SUPER_ADMIN: true, GM: true, FRONT_DESK: false, CASHIER: false, WAITER: false, CHEF: false } },
];

export const RbacView = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/80 px-2 py-0.5 rounded-full border border-blue-200/80 dark:border-blue-800">
            Dynamic Authorization
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">Role-Based Access Control (RBAC) Matrix</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Fine-grained permission keys (`module.action`) with default-deny server enforcement</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Dynamic Permissions Matrix</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/75 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
                <th className="py-2.5 px-3">Permission Key & Capability</th>
                <th className="py-2.5 px-3">Domain</th>
                <th className="py-2.5 px-3 text-center">Super Admin</th>
                <th className="py-2.5 px-3 text-center">General Mgr</th>
                <th className="py-2.5 px-3 text-center">Front Desk</th>
                <th className="py-2.5 px-3 text-center">Cashier</th>
                <th className="py-2.5 px-3 text-center">Waiter</th>
                <th className="py-2.5 px-3 text-center">Kitchen Chef</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {PERMISSION_MATRIX.map((perm) => (
                <tr key={perm.key} className="hover:bg-slate-50/60">
                  <td className="py-3 px-3">
                    <span className="font-bold text-slate-900 block">{perm.label}</span>
                    <span className="font-mono text-[10px] text-slate-400">{perm.key}</span>
                  </td>
                  <td className="py-3 px-3 text-slate-500 font-medium">{perm.module}</td>
                  <td className="py-3 px-3 text-center">
                    <span className="inline-flex p-1 rounded-full bg-emerald-100 text-emerald-800"><Check className="w-3.5 h-3.5" /></span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    {perm.roles.GM ? <span className="inline-flex p-1 rounded-full bg-emerald-100 text-emerald-800"><Check className="w-3.5 h-3.5" /></span> : <span className="inline-flex p-1 rounded-full bg-slate-100 text-slate-400"><X className="w-3.5 h-3.5" /></span>}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {perm.roles.FRONT_DESK ? <span className="inline-flex p-1 rounded-full bg-emerald-100 text-emerald-800"><Check className="w-3.5 h-3.5" /></span> : <span className="inline-flex p-1 rounded-full bg-slate-100 text-slate-400"><X className="w-3.5 h-3.5" /></span>}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {perm.roles.CASHIER ? <span className="inline-flex p-1 rounded-full bg-emerald-100 text-emerald-800"><Check className="w-3.5 h-3.5" /></span> : <span className="inline-flex p-1 rounded-full bg-slate-100 text-slate-400"><X className="w-3.5 h-3.5" /></span>}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {perm.roles.WAITER ? <span className="inline-flex p-1 rounded-full bg-emerald-100 text-emerald-800"><Check className="w-3.5 h-3.5" /></span> : <span className="inline-flex p-1 rounded-full bg-slate-100 text-slate-400"><X className="w-3.5 h-3.5" /></span>}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {perm.roles.CHEF ? <span className="inline-flex p-1 rounded-full bg-emerald-100 text-emerald-800"><Check className="w-3.5 h-3.5" /></span> : <span className="inline-flex p-1 rounded-full bg-slate-100 text-slate-400"><X className="w-3.5 h-3.5" /></span>}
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
