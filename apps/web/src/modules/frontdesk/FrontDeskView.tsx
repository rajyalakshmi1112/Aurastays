import { useState } from 'react';
import { Bed, Key, CheckCircle2 } from 'lucide-react';
import { ReservationRecord } from '../../types';

interface FrontDeskViewProps {
  reservations: ReservationRecord[];
  onCheckIn: (id: string) => void;
  onOpenFolio: (res: ReservationRecord) => void;
}

export const FrontDeskView = ({ reservations, onCheckIn }: FrontDeskViewProps) => {
  const [, setSelectedFloor] = useState<number>(1);

  // Group rooms by floor
  const floorRooms = [
    { number: '101', guest: 'Marcus Sterling', status: 'OCCUPIED', dueOut: false, folioBal: 128.0 },
    { number: '102', guest: 'Vacant Clean', status: 'VACANT_CLEAN', dueOut: false, folioBal: 0 },
    { number: '103', guest: 'Housekeeping Dirty', status: 'VACANT_DIRTY', dueOut: false, folioBal: 0 },
    { number: '104', guest: 'Claire Beauchamp', status: 'OCCUPIED', dueOut: true, folioBal: 75.0 },
    { number: '201', guest: 'Inspected Ready', status: 'INSPECTED', dueOut: false, folioBal: 0 },
    { number: '202', guest: 'Out of Order (HVAC)', status: 'OUT_OF_ORDER', dueOut: false, folioBal: 0 },
    { number: '208', guest: 'Dr. Sophia Reyes', status: 'DUE_IN', dueOut: false, folioBal: 0 },
    { number: '305', guest: 'Jonathan Chen', status: 'DUE_IN', dueOut: false, folioBal: 0 },
    { number: '402', guest: 'Eleanor Vance (VIP)', status: 'OCCUPIED', dueOut: false, folioBal: 420.5 },
  ];

  const inHouseGuests = reservations.filter((r) => r.status === 'CHECKED_IN');
  const arrivalsToday = reservations.filter((r) => r.status === 'CONFIRMED');

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 px-2 py-0.5 rounded-full border border-blue-200/60 dark:border-blue-800">
            Front Desk Operations
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white dark:text-white mt-1">Room Rack & Guest Check-In / Out</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 dark:text-slate-400">
            Live room rack matrix, key card generation, guest verification, and folio reconciliation
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-right mr-2 hidden sm:block">
            <div className="text-xs font-bold text-slate-900 dark:text-white">{inHouseGuests.length} In-House Guests</div>
            <div className="text-[11px] text-slate-400 dark:text-slate-500">{arrivalsToday.length} Pending Check-Ins</div>
          </div>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
          >
            Print Room Rack (PDF)
          </button>
        </div>
      </div>

      {/* Visual Room Rack Grid */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white dark:text-white flex items-center gap-2">
            <Bed className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            Live Property Room Rack (Floor Matrix)
          </h3>
          <div className="flex items-center gap-1.5 text-xs">
            <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold">Occupied</span>
            <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 text-[10px] font-bold">Due In</span>
            <span className="px-2 py-0.5 rounded bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 text-[10px] font-bold">Inspected</span>
            <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-bold">Due Out</span>
            <span className="px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 text-[10px] font-bold">OOO</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {floorRooms.map((r) => {
            const isDueOut = r.dueOut;
            const isOccupied = r.status === 'OCCUPIED';
            const isDueIn = r.status === 'DUE_IN';

            return (
              <div
                key={r.number}
                className={`p-3.5 rounded-xl border text-xs transition-all ${
                  isDueOut
                    ? 'bg-amber-50/70 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 ring-1 ring-amber-400/20'
                    : isOccupied
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
                    : isDueIn
                    ? 'bg-blue-50/60 dark:bg-blue-950/40 border-blue-300 dark:border-blue-800'
                    : r.status === 'OUT_OF_ORDER'
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800'
                    : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:bg-slate-100/80 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center justify-between font-mono font-bold text-sm">
                  <span className="text-slate-900 dark:text-white">Room {r.number}</span>
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded font-sans font-bold ${
                      isDueOut
                        ? 'bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200'
                        : isOccupied
                        ? 'bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-200'
                        : isDueIn
                        ? 'bg-blue-200 dark:bg-blue-900 text-blue-900 dark:text-blue-200'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {isDueOut ? 'DUE OUT' : r.status}
                  </span>
                </div>

                <div className="mt-2 font-medium text-slate-800 dark:text-slate-200 truncate">{r.guest}</div>
                {isOccupied && (
                  <div className="mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-700 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 dark:text-slate-500">Folio:</span>
                    <span className="font-bold font-mono text-emerald-700 dark:text-emerald-400">${r.folioBal.toFixed(2)}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Due Arrivals Queue */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white dark:text-white mb-3 flex items-center gap-2">
          <Key className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          Pending Arrivals Awaiting Key Issuance ({arrivalsToday.length})
        </h3>

        <div className="divide-y divide-slate-100 dark:divide-slate-800 dark:divide-slate-800">
          {arrivalsToday.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-400 dark:text-slate-500">
              No pending arrivals awaiting check-in.
            </div>
          ) : (
            arrivalsToday.map((res) => (
              <div key={res.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                    {res.guestName}
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border border-slate-200/50 dark:border-slate-700">
                      Room {res.roomNumber}
                    </span>
                  </div>
                  <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                    Ref: {res.bookingReference} • {res.roomType} • Stay: {res.checkInDate} to {res.checkOutDate}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onCheckIn(res.id)}
                    className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-2xs transition-colors flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verify & Check In</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
