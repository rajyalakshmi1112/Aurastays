import { useState } from 'react';
import { BarChart3, Download, Calendar, TrendingUp, CheckCircle2 } from 'lucide-react';

export const ReportsView = () => {
  const [period, setPeriod] = useState<'today' | 'week' | 'month' | 'quarter'>('month');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const REPORT_DATA = {
    today: {
      roomRev: 28450,
      revPar: 1800,
      adr: 2200,
      fnbSales: 14200,
      checksCount: 94,
      avgCheck: 151,
      gstCollected: 2132,
    },
    week: {
      roomRev: 198400,
      revPar: 1650,
      adr: 2100,
      fnbSales: 89400,
      checksCount: 620,
      avgCheck: 144,
      gstCollected: 14390,
    },
    month: {
      roomRev: 4182000,
      revPar: 1624,
      adr: 1880,
      fnbSales: 1426500,
      checksCount: 1420,
      avgCheck: 1004,
      gstCollected: 280425,
    },
    quarter: {
      roomRev: 12450000,
      revPar: 1680,
      adr: 1950,
      fnbSales: 4180000,
      checksCount: 4200,
      avgCheck: 995,
      gstCollected: 831500,
    },
  };

  const current = REPORT_DATA[period];

  const handleExportCSV = () => {
    const csvContent =
      'Category,Metric,Period Total (INR),Notes\n' +
      `Room Revenue,RevPAR ₹${current.revPar} • ADR ₹${current.adr},₹${current.roomRev.toLocaleString()},Month Audit Validated\n` +
      `Food & Beverage Outlets,${current.checksCount} Checks • Avg Check ₹${current.avgCheck},₹${current.fnbSales.toLocaleString()},The Spice Pavilion & Room Service\n` +
      `Statutory GST Collected,CGST 2.5% + SGST 2.5%,₹${current.gstCollected.toLocaleString()},Statutory Tax Compliance\n`;

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `aurastays_financial_statement_${period}_2026.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(`Financial Statement for (${period.toUpperCase()}) exported to CSV successfully!`);
  };

  return (
    <div className="space-y-6">
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 bg-slate-900 dark:bg-slate-800 text-white rounded-xl shadow-2xl border border-blue-500/30 text-xs font-semibold animate-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
            Business Intelligence
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">Reports, Analytics & Ledger Reconciliations</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">RevPAR, ADR, Occupancy, Outlet Sales, Points Liability, and GST statutory statements</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Period Selector Tabs */}
          <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-bold">
            {(['today', 'week', 'month', 'quarter'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-lg capitalize transition-all ${
                  period === p
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Statement (CSV)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: 'Room Revenue & RevPAR Audit',
            period: `Period: ${period.toUpperCase()} 2026`,
            total: `₹${current.roomRev.toLocaleString()}`,
            metric: `RevPAR ₹${current.revPar} | ADR ₹${current.adr}`,
          },
          {
            title: 'Food & Beverage Outlets Sales',
            period: `Period: ${period.toUpperCase()} 2026`,
            total: `₹${current.fnbSales.toLocaleString()}`,
            metric: `${current.checksCount} Checks | Avg Check ₹${current.avgCheck}`,
          },
          {
            title: 'Statutory GST & Taxes Collected',
            period: `Period: ${period.toUpperCase()} 2026`,
            total: `₹${current.gstCollected.toLocaleString()}`,
            metric: 'CGST 2.5% + SGST 2.5% Balanced',
          },
        ].map((card, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{card.title}</span>
            <div className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400">{card.total}</div>
            <div className="text-xs text-slate-600 dark:text-slate-300 font-medium">{card.metric}</div>
            <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">{card.period}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
