import { useState } from 'react';
import { FileSpreadsheet, CheckCircle2, DollarSign, Calendar, Lock, AlertCircle } from 'lucide-react';
import { InvoiceRecord } from '../../types';

const INITIAL_INVOICES: InvoiceRecord[] = [
  { id: 'inv-1', invoiceNumber: 'INV-202611-0081', customerName: 'Eleanor Vance', gstin: '29ABCDE1234F1Z5', type: 'ROOM_FOLIO', subtotal: 1850.0, cgst: 46.25, sgst: 46.25, grandTotal: 1942.5, date: '2026-11-17', status: 'PAID' },
  { id: 'inv-2', invoiceNumber: 'INV-POS-202611-0092', customerName: 'Table T-04 (The Spice Pavilion)', type: 'RESTAURANT', subtotal: 268.0, cgst: 6.7, sgst: 6.7, grandTotal: 281.4, date: '2026-11-17', status: 'PAID' },
  { id: 'inv-3', invoiceNumber: 'INV-EVT-202611-0014', customerName: 'Apex Tech Annual Gala', gstin: '33AABCT9921D1ZZ', type: 'BANQUET', subtotal: 8400.0, cgst: 210.0, sgst: 210.0, grandTotal: 8820.0, date: '2026-11-16', status: 'PAID' },
];

export const FinanceView = () => {
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(INITIAL_INVOICES);
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditSuccess, setAuditSuccess] = useState(false);

  const runNightAudit = () => {
    setIsAuditing(true);
    setTimeout(() => {
      setIsAuditing(false);
      setAuditSuccess(true);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            Accounting & Statutory
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white dark:text-white mt-1">Finance, GST Tax Invoices & Night Audit</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            India-ready GSTIN/HSN/SAC breakups (CGST/SGST/IGST), cash book reconciliation, and EOD business date roll
          </p>
        </div>
        <button
          onClick={runNightAudit}
          disabled={isAuditing}
          className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 shadow-2xs flex items-center gap-1.5"
        >
          <Lock className="w-3.5 h-3.5 text-emerald-400" />
          <span>{isAuditing ? 'Executing Night Audit...' : 'Execute Night Audit Roll'}</span>
        </button>
      </div>

      {auditSuccess && (
        <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center justify-between gap-3 text-xs text-emerald-950 animate-in fade-in">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>
              <strong>Night Audit Successful:</strong> Room revenue ($22,450.00) and POS sales ($5,970.00) reconciled. Business date rolled to <strong>18 Nov 2026</strong>.
            </span>
          </div>
          <button onClick={() => setAuditSuccess(false)} className="text-emerald-700 font-bold hover:underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Tax Registry Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Statutory GST Tax Invoices Issued Today</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/75 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
                <th className="py-2.5 px-3">Invoice Number</th>
                <th className="py-2.5 px-3">Customer / Folio</th>
                <th className="py-2.5 px-3">GSTIN / Place of Supply</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Taxable (Net)</th>
                <th className="py-2.5 px-3">CGST / SGST</th>
                <th className="py-2.5 px-3">Grand Total</th>
                <th className="py-2.5 px-3 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50/60">
                  <td className="py-3 px-3">
                    <span className="font-mono font-bold text-slate-900">{inv.invoiceNumber}</span>
                  </td>
                  <td className="py-3 px-3 font-medium text-slate-800">{inv.customerName}</td>
                  <td className="py-3 px-3 font-mono text-[11px] text-slate-500">{inv.gstin || 'B2C Retail'}</td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium text-[10px]">
                      {inv.type}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono font-bold">${inv.subtotal.toFixed(2)}</td>
                  <td className="py-3 px-3 font-mono text-slate-500">
                    ${inv.cgst.toFixed(2)} + ${inv.sgst.toFixed(2)}
                  </td>
                  <td className="py-3 px-3 font-bold font-mono text-emerald-700">${inv.grandTotal.toFixed(2)}</td>
                  <td className="py-3 px-3 text-right">
                    <button className="text-emerald-700 font-bold hover:underline">Print Tax PDF</button>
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
