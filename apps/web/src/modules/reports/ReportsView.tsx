import { useState } from 'react';
import { BarChart3, Download, Calendar, TrendingUp, DollarSign } from 'lucide-react';

export const ReportsView = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            Business Intelligence
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white dark:text-white mt-1">Reports, Analytics & Ledger Reconciliations</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">RevPAR, ADR, Occupancy, Outlet Sales, Points Liability, and GST statutory statements</p>
        </div>
        <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 shadow-2xs flex items-center gap-1.5">
          <Download className="w-3.5 h-3.5" />
          <span>Export Period Statement (CSV)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: 'Room Revenue & RevPAR Audit', period: 'Month to Date (Nov 2026)', total: '$418,200', metric: 'RevPAR $162.40 • ADR $188.00' },
          { title: 'Food & Beverage Outlets Sales', period: 'Month to Date (Nov 2026)', total: '$142,650', metric: '1,420 Checks • Avg Check $100.45' },
          { title: 'Statutory GST & Taxes Collected', period: 'Month to Date (Nov 2026)', total: '$52,180', metric: 'CGST 2.5% + SGST 2.5% Balanced' },
        ].map((card, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{card.title}</span>
            <div className="text-2xl font-bold font-mono text-emerald-700">{card.total}</div>
            <div className="text-xs text-slate-600 font-medium">{card.metric}</div>
            <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">{card.period}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
