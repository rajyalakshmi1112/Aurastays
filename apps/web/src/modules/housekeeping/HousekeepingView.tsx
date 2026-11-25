import { useState } from 'react';
import { Sparkles, CheckCircle2, Clock, AlertTriangle, User, Play, Check } from 'lucide-react';
import { HousekeepingTask } from '../../types';

const INITIAL_TASKS: HousekeepingTask[] = [
  { id: 'hk-1', roomNumber: '104', type: 'CHECKOUT_CLEAN', priority: 'URGENT', status: 'IN_PROGRESS', assignedTo: 'Maria Gomez', dueTime: '11:45 AM' },
  { id: 'hk-2', roomNumber: '103', type: 'CHECKOUT_CLEAN', priority: 'HIGH', status: 'PENDING', assignedTo: 'Unassigned', dueTime: '12:30 PM' },
  { id: 'hk-3', roomNumber: '314', type: 'STAYOVER', priority: 'NORMAL', status: 'PENDING', assignedTo: 'David Kim', dueTime: '02:00 PM' },
  { id: 'hk-4', roomNumber: '201', type: 'DEEP_CLEAN', priority: 'NORMAL', status: 'INSPECTED', assignedTo: 'Anita Roy', dueTime: '10:00 AM' },
  { id: 'hk-5', roomNumber: '402', type: 'TURNDOWN', priority: 'HIGH', status: 'COMPLETED', assignedTo: 'Maria Gomez', dueTime: '06:00 PM' },
];

export const HousekeepingView = () => {
  const [tasks, setTasks] = useState<HousekeepingTask[]>(INITIAL_TASKS);

  const advanceTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          if (t.status === 'PENDING') return { ...t, status: 'IN_PROGRESS' };
          if (t.status === 'IN_PROGRESS') return { ...t, status: 'INSPECTED' };
          if (t.status === 'INSPECTED') return { ...t, status: 'COMPLETED' };
        }
        return t;
      })
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded-full border border-orange-200">
            Housekeeping Operations
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white dark:text-white mt-1">Room Cleaning Tasks & Inspection Workflow</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Auto-task generation from checkouts, mobile cleaning checklists, and ready-for-sale verification</p>
        </div>
        <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 shadow-2xs">
          + Generate Turndown Roster
        </button>
      </div>

      {/* Task Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-xs text-slate-400 font-semibold uppercase">Pending Rooms</div>
          <div className="text-2xl font-bold text-amber-700 mt-1">2 Rooms</div>
          <div className="text-[11px] text-slate-500 mt-1">1 Checkout Clean Due</div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-xs text-slate-400 font-semibold uppercase">In Progress</div>
          <div className="text-2xl font-bold text-blue-700 mt-1">1 Room</div>
          <div className="text-[11px] text-slate-500 mt-1">Staff active on Floor 1</div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-xs text-slate-400 font-semibold uppercase">Awaiting Inspection</div>
          <div className="text-2xl font-bold text-teal-700 mt-1">1 Room</div>
          <div className="text-[11px] text-slate-500 mt-1">Supervisor review needed</div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-xs text-slate-400 font-semibold uppercase">Clean & Ready for Sale</div>
          <div className="text-2xl font-bold text-emerald-700 mt-1">18 Rooms</div>
          <div className="text-[11px] text-slate-500 mt-1">Inventory unlocked</div>
        </div>
      </div>

      {/* Tasks Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Active Housekeeping Schedule</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/75 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
                <th className="py-2.5 px-3">Room Key</th>
                <th className="py-2.5 px-3">Task Type</th>
                <th className="py-2.5 px-3">Priority</th>
                <th className="py-2.5 px-3">Assigned Attendant</th>
                <th className="py-2.5 px-3">Due By</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Workflow Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {tasks.map((task) => (
                <tr key={task.id} className="hover:bg-slate-50/60">
                  <td className="py-3 px-3">
                    <span className="font-mono font-bold text-slate-900 text-sm bg-slate-100 px-2 py-0.5 rounded">
                      Room {task.roomNumber}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-medium text-slate-800">{task.type.replace(/_/g, ' ')}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        task.priority === 'URGENT'
                          ? 'bg-rose-100 text-rose-800'
                          : task.priority === 'HIGH'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {task.priority}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-700 font-medium">{task.assignedTo}</td>
                  <td className="py-3 px-3 font-mono text-slate-500">{task.dueTime}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        task.status === 'COMPLETED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : task.status === 'INSPECTED'
                          ? 'bg-teal-100 text-teal-800'
                          : task.status === 'IN_PROGRESS'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {task.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    {task.status !== 'COMPLETED' && (
                      <button
                        onClick={() => advanceTask(task.id)}
                        className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow-2xs transition-colors"
                      >
                        {task.status === 'PENDING' ? 'Start Cleaning' : task.status === 'IN_PROGRESS' ? 'Mark Cleaned' : 'Supervisor Inspect'}
                      </button>
                    )}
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
