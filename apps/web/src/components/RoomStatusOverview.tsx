import React from 'react';
import { Bed, Sparkles, CheckCircle, AlertTriangle, Wrench } from 'lucide-react';
import { RoomStatusSummary } from '../types';

interface RoomStatusOverviewProps {
  summary: RoomStatusSummary;
  onFilterStatus?: (status: string) => void;
}

export const RoomStatusOverview: React.FC<RoomStatusOverviewProps> = ({ summary }) => {
  const occupiedPct = Math.round((summary.occupied / summary.totalRooms) * 100);
  const cleanPct = Math.round((summary.vacantClean / summary.totalRooms) * 100);
  const inspectedPct = Math.round((summary.inspected / summary.totalRooms) * 100);
  const dirtyPct = Math.round((summary.vacantDirty / summary.totalRooms) * 100);
  const oooPct = Math.round((summary.outOfOrder / summary.totalRooms) * 100);

  return (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
            Room Inventory Status
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {summary.occupied} of {summary.totalRooms} rooms occupied ({occupiedPct}%)
          </p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-lg">
          Total: {summary.totalRooms} Keys
        </span>
      </div>

      {/* Multi-segmented Progress Bar */}
      <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full flex overflow-hidden gap-0.5 p-0.5 mb-5 shadow-2xs">
        <div
          style={{ width: `${occupiedPct}%` }}
          className="bg-blue-600 rounded-l-full h-full"
          title={`Occupied: ${summary.occupied}`}
        />
        <div
          style={{ width: `${inspectedPct}%` }}
          className="bg-teal-500 h-full"
          title={`Inspected: ${summary.inspected}`}
        />
        <div
          style={{ width: `${cleanPct}%` }}
          className="bg-sky-400 h-full"
          title={`Vacant Clean: ${summary.vacantClean}`}
        />
        <div
          style={{ width: `${dirtyPct}%` }}
          className="bg-amber-400 h-full"
          title={`Vacant Dirty: ${summary.vacantDirty}`}
        />
        <div
          style={{ width: `${oooPct}%` }}
          className="bg-rose-400 rounded-r-full h-full"
          title={`Out of Order: ${summary.outOfOrder}`}
        />
      </div>

      {/* Legend & Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
            <Bed className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Occupied</div>
            <div className="text-base font-bold text-slate-900 dark:text-white">{summary.occupied}</div>
          </div>
        </div>

        <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-950/70 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
            <CheckCircle className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Inspected</div>
            <div className="text-base font-bold text-slate-900 dark:text-white">{summary.inspected}</div>
          </div>
        </div>

        <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-sky-100 dark:bg-sky-950/70 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Vacant Clean</div>
            <div className="text-base font-bold text-slate-900 dark:text-white">{summary.vacantClean}</div>
          </div>
        </div>

        <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Vacant Dirty</div>
            <div className="text-base font-bold text-amber-600 dark:text-amber-400">{summary.vacantDirty}</div>
          </div>
        </div>

        <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
            <Wrench className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Out of Order</div>
            <div className="text-base font-bold text-rose-600 dark:text-rose-400">{summary.outOfOrder}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
