import { useState } from 'react';
import { Sliders, Save, CheckCircle2 } from 'lucide-react';

export const SettingsView = () => {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
            System Administration
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white dark:text-white mt-1">Global System Parameters & Document Series</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Numbering sequences, cancellation windows, no-show fees, and audit rules</p>
        </div>
        <button
          onClick={handleSave}
          className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 shadow-2xs flex items-center gap-1.5"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Changes</span>
        </button>
      </div>

      {saved && (
        <div className="p-3.5 bg-emerald-50 text-emerald-900 rounded-xl border border-emerald-200 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          System configuration updated and committed.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Document Numbering Series</h3>
          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Reservation Prefix</label>
              <input type="text" defaultValue="RES-{YYYY}{MM}-" className="w-full px-3 py-2 bg-slate-50 border rounded-lg font-mono" />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Tax Invoice Prefix</label>
              <input type="text" defaultValue="INV-{YYYY}{MM}-" className="w-full px-3 py-2 bg-slate-50 border rounded-lg font-mono" />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">POS Kitchen Order Ticket (KOT) Prefix</label>
              <input type="text" defaultValue="KOT-{YYYY}{MM}-" className="w-full px-3 py-2 bg-slate-50 border rounded-lg font-mono" />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Guest Room Folio Prefix</label>
              <input type="text" defaultValue="FOL-{ROOM}-" className="w-full px-3 py-2 bg-slate-50 border rounded-lg font-mono" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Operational & Night Audit Parameters</h3>
          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Automated Night Audit Execution Hour</label>
              <input type="time" defaultValue="02:00" className="w-full px-3 py-2 bg-slate-50 border rounded-lg font-mono" />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Cancellation Grace Window (Hours before Check-in)</label>
              <input type="number" defaultValue="24" className="w-full px-3 py-2 bg-slate-50 border rounded-lg font-mono" />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">POS Shift Cash Variance Alert Threshold (₹ INR)</label>
              <input type="number" defaultValue="20.00" className="w-full px-3 py-2 bg-slate-50 border rounded-lg font-mono" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
