import { useState, useEffect } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Clock,
  AlertTriangle,
  User,
  Play,
  Check,
  Plus,
  Search,
  BedDouble,
  ShieldCheck,
} from 'lucide-react';
import { HousekeepingTask } from '../../types';

const INITIAL_TASKS: HousekeepingTask[] = [
  {
    id: 'hk-1',
    roomNumber: '104',
    type: 'CHECKOUT_CLEAN',
    priority: 'URGENT',
    status: 'IN_PROGRESS',
    assignedTo: 'Maria Gomez',
    dueTime: '11:45 AM',
  },
  {
    id: 'hk-2',
    roomNumber: '103',
    type: 'CHECKOUT_CLEAN',
    priority: 'HIGH',
    status: 'PENDING',
    assignedTo: 'Unassigned',
    dueTime: '12:30 PM',
  },
  {
    id: 'hk-3',
    roomNumber: '314',
    type: 'STAYOVER',
    priority: 'NORMAL',
    status: 'PENDING',
    assignedTo: 'David Kim',
    dueTime: '02:00 PM',
  },
  {
    id: 'hk-4',
    roomNumber: '201',
    type: 'DEEP_CLEAN',
    priority: 'NORMAL',
    status: 'INSPECTED',
    assignedTo: 'Anita Roy',
    dueTime: '10:00 AM',
  },
  {
    id: 'hk-5',
    roomNumber: '402',
    type: 'TURNDOWN',
    priority: 'HIGH',
    status: 'COMPLETED',
    assignedTo: 'Maria Gomez',
    dueTime: '06:00 PM',
  },
];

export const HousekeepingView = () => {
  const [tasks, setTasks] = useState<HousekeepingTask[]>(() => {
    const saved = localStorage.getItem('aurastays_housekeeping');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_TASKS;
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'CHECKOUT_CLEAN' | 'STAYOVER' | 'TURNDOWN' | 'DEEP_CLEAN'>('ALL');

  useEffect(() => {
    localStorage.setItem('aurastays_housekeeping', JSON.stringify(tasks));
  }, [tasks]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const advanceTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          let nextStatus: HousekeepingTask['status'] = t.status;
          if (t.status === 'PENDING') nextStatus = 'IN_PROGRESS';
          else if (t.status === 'IN_PROGRESS') nextStatus = 'INSPECTED';
          else if (t.status === 'INSPECTED') nextStatus = 'COMPLETED';

          showToast(`Room ${t.roomNumber} marked as ${nextStatus.replace(/_/g, ' ')}!`);
          return { ...t, status: nextStatus };
        }
        return t;
      })
    );
  };

  const handleGenerateTurndown = () => {
    const newTurndowns: HousekeepingTask[] = [
      {
        id: `hk-td-1-${Date.now()}`,
        roomNumber: '101',
        type: 'TURNDOWN',
        priority: 'NORMAL',
        status: 'PENDING',
        assignedTo: 'Maria Gomez',
        dueTime: '06:30 PM',
      },
      {
        id: `hk-td-2-${Date.now()}`,
        roomNumber: '215',
        type: 'TURNDOWN',
        priority: 'HIGH',
        status: 'PENDING',
        assignedTo: 'Anita Roy',
        dueTime: '07:00 PM',
      },
      {
        id: `hk-td-3-${Date.now()}`,
        roomNumber: '302',
        type: 'TURNDOWN',
        priority: 'NORMAL',
        status: 'PENDING',
        assignedTo: 'David Kim',
        dueTime: '07:30 PM',
      },
      {
        id: `hk-td-4-${Date.now()}`,
        roomNumber: '402',
        type: 'TURNDOWN',
        priority: 'HIGH',
        status: 'PENDING',
        assignedTo: 'Maria Gomez',
        dueTime: '08:00 PM',
      },
    ];

    setTasks((prev) => [...newTurndowns, ...prev]);
    showToast('Evening turndown roster generated for 4 occupied suites! Assigned to floor attendants.');
  };

  const filteredTasks = tasks.filter((t) => {
    if (typeFilter !== 'ALL' && t.type !== typeFilter) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        t.roomNumber.toLowerCase().includes(q) ||
        t.assignedTo.toLowerCase().includes(q) ||
        t.type.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const pendingCount = tasks.filter((t) => t.status === 'PENDING').length;
  const inProgressCount = tasks.filter((t) => t.status === 'IN_PROGRESS').length;
  const inspectedCount = tasks.filter((t) => t.status === 'INSPECTED').length;
  const completedCount = tasks.filter((t) => t.status === 'COMPLETED').length;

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
          <span className="text-xs font-bold text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-950 px-2 py-0.5 rounded-full border border-orange-200 dark:border-orange-800">
            Housekeeping Operations
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            Room Cleaning Tasks & Inspection Workflow
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Auto-task generation from checkouts, mobile cleaning checklists, and ready-for-sale verification
          </p>
        </div>

        <button
          type="button"
          id="generate-turndown-roster-btn"
          data-testid="generate-turndown-roster-btn"
          onClick={handleGenerateTurndown}
          className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>+ Generate Turndown Roster</span>
        </button>
      </div>

      {/* Task Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-xs text-slate-400 font-semibold uppercase">Pending Rooms</div>
          <div className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">{pendingCount} Rooms</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Awaiting attendant pickup</div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-xs text-slate-400 font-semibold uppercase">In Progress</div>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">{inProgressCount} Rooms</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Staff active on floors</div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-xs text-slate-400 font-semibold uppercase">Awaiting Inspection</div>
          <div className="text-2xl font-bold text-teal-600 dark:text-teal-400 mt-1">{inspectedCount} Rooms</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Supervisor review needed</div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-xs text-slate-400 font-semibold uppercase">Clean & Ready for Sale</div>
          <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
            {18 + completedCount} Rooms
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Front desk inventory unlocked</div>
        </div>
      </div>

      {/* Tasks Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BedDouble className="w-4 h-4 text-blue-600" />
            <span>Room Cleaning Schedule ({filteredTasks.length} Tasks)</span>
          </h3>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search room, attendant..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-44"
              />
            </div>

            <div className="flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
              {(['ALL', 'CHECKOUT_CLEAN', 'STAYOVER', 'TURNDOWN', 'DEEP_CLEAN'] as const).map((tp) => (
                <button
                  key={tp}
                  type="button"
                  onClick={() => setTypeFilter(tp)}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    typeFilter === tp
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tp === 'ALL' ? 'All' : tp.replace(/_/g, ' ')}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/75 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-semibold">
                <th className="py-2.5 px-3">Room</th>
                <th className="py-2.5 px-3">Task Type</th>
                <th className="py-2.5 px-3">Priority</th>
                <th className="py-2.5 px-3">Assigned Attendant</th>
                <th className="py-2.5 px-3">Target Time</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Workflow Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 dark:text-slate-500">
                    <p>No housekeeping tasks found matching the filter.</p>
                  </td>
                </tr>
              ) : (
                filteredTasks.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-3">
                      <span className="font-mono font-bold text-slate-900 dark:text-white text-sm">
                        Room {t.roomNumber}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px]">
                        {t.type.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          t.priority === 'URGENT'
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            : t.priority === 'HIGH'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {t.priority}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-700 dark:text-slate-300 font-medium">{t.assignedTo}</td>
                    <td className="py-3 px-3 font-mono text-slate-500 dark:text-slate-400">{t.dueTime}</td>
                    <td className="py-3 px-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          t.status === 'COMPLETED'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : t.status === 'INSPECTED'
                            ? 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300'
                            : t.status === 'IN_PROGRESS'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        {t.status.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      {t.status !== 'COMPLETED' ? (
                        <button
                          type="button"
                          onClick={() => advanceTask(t.id)}
                          className="px-2.5 py-1 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950 dark:hover:bg-blue-900 text-blue-700 dark:text-blue-300 font-bold rounded-lg text-xs transition-colors cursor-pointer active:scale-95"
                        >
                          {t.status === 'PENDING'
                            ? 'Start Cleaning'
                            : t.status === 'IN_PROGRESS'
                            ? 'Submit Inspection'
                            : 'Mark Ready'}
                        </button>
                      ) : (
                        <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Ready for Sale</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
