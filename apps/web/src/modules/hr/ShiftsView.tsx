import { useState } from 'react';
import { Clock, CheckCircle2, UserCheck, Calendar, Sparkles, Plus, AlertCircle } from 'lucide-react';

const SHIFTS_LIST = [
  { id: 'sh-1', name: 'Morning Service (AM)', hours: '07:00 - 15:30', scheduled: 18, present: 18, lead: 'Carlos Santana', dept: 'Front Office & F&B' },
  { id: 'sh-2', name: 'Afternoon & Dinner (PM)', hours: '15:00 - 23:30', scheduled: 24, present: 22, lead: 'Elena Rostova', dept: 'F&B & Hot Kitchen' },
  { id: 'sh-3', name: 'Night Audit & Security', hours: '23:00 - 07:30', scheduled: 6, present: 6, lead: 'David Vance', dept: 'Front Desk & Security' },
];

export const ShiftsView = () => {
  const [shifts, setShifts] = useState(SHIFTS_LIST);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handlePublishRoster = () => {
    showToast('✅ Weekly workforce roster published to all department heads and staff portals!');
  };

  return (
    <div className="space-y-6">
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 bg-slate-900 dark:bg-slate-800 text-white rounded-xl shadow-2xl border border-blue-500/30 text-xs font-semibold animate-in slide-in-from-top-2">
          <Sparkles className="w-4 h-4 text-blue-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-900/60">
            Workforce Scheduling
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1.5">
            Shifts, Attendance & Rostering Matrix
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Live clock-in registers, split shifts, overtime logs, and department shift allocations.
          </p>
        </div>
        <button
          onClick={handlePublishRoster}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl text-xs shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
        >
          <Calendar className="w-4 h-4" />
          <span>+ Publish Weekly Roster</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {shifts.map((sh) => (
          <div
            key={sh.id}
            className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 dark:text-white text-sm">{sh.name}</span>
              <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 px-2 py-1 rounded-md inline-block border border-blue-100 dark:border-blue-900/40">
              {sh.hours}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Coverage: <span className="font-medium text-slate-700 dark:text-slate-300">{sh.dept}</span>
            </div>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Attendance:</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                {sh.present} / {sh.scheduled} Present
              </span>
            </div>
            <div className="text-[11px] text-slate-400 flex items-center justify-between">
              <span>Shift Lead:</span>
              <span className="font-semibold text-slate-700 dark:text-slate-300">{sh.lead}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
