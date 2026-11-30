import React from 'react';
import {
  X,
  ConciergeBell,
  BedDouble,
  UtensilsCrossed,
  CalendarClock,
  LayoutGrid,
  ChefHat,
  Coffee,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { ModuleId } from '../types';

interface ReceptionHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectModule: (module: ModuleId) => void;
  onOpenRoomBookingSession?: () => void;
  onOpenPostCharge?: () => void;
}

export const ReceptionHubModal: React.FC<ReceptionHubModalProps> = ({
  isOpen,
  onClose,
  onSelectModule,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200/90 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-xs">
              <ConciergeBell className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                  AURAStays Reception Hub
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800">
                  Dual-Phase Reception
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Select an operational reception phase to manage bookings and guest services
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2-Phase Selection Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* PHASE 1: ROOM BOOKINGS */}
          <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border-2 border-blue-500/30 dark:border-blue-500/30 hover:border-blue-600 dark:hover:border-blue-400 transition-all flex flex-col justify-between space-y-4 group">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center shadow-xs">
                  <BedDouble className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300">
                  Phase 1
                </span>
              </div>

              <div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  Room Bookings
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Manage accommodation intake with strict <strong>First-In First-Out (FIFO)</strong> slot allocations. Support for both <strong>Membership Customers</strong> and <strong>New Walk-Ins</strong>.
                </p>
              </div>

              <div className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>Room Slot Matrix & Time Slots</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>FIFO Automated Waitlist Promotion</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>Membership Verification & History</span>
                </div>
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <button
                onClick={() => {
                  onSelectModule('reception-booking');
                  onClose();
                }}
                className="w-full py-2.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-2"
              >
                <CalendarClock className="w-4 h-4" />
                <span>Open Room Bookings & Ledger</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  onSelectModule('frontdesk');
                  onClose();
                }}
                className="w-full py-2 px-3 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-semibold rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors flex items-center justify-center gap-1.5"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>View Front Desk & Room Rack</span>
              </button>
            </div>
          </div>

          {/* PHASE 2: RESTAURANT */}
          <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border-2 border-indigo-500/30 dark:border-indigo-500/30 hover:border-indigo-600 dark:hover:border-indigo-400 transition-all flex flex-col justify-between space-y-4 group">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shadow-xs">
                  <UtensilsCrossed className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300">
                  Phase 2
                </span>
              </div>

              <div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  Restaurant
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Manage dining reception, table reservations, restaurant floor tables, Kitchen Display System (KDS), and folio charge posting.
                </p>
              </div>

              <div className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>Table Floor Map & Seating</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>Kitchen Order Tickets (KDS & KOT)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>Direct Room Folio Billing</span>
                </div>
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <button
                onClick={() => {
                  onSelectModule('restaurant');
                  onClose();
                }}
                className="w-full py-2.5 px-4 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-2"
              >
                <UtensilsCrossed className="w-4 h-4" />
                <span>Open Restaurant & Dining</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    onSelectModule('kds');
                    onClose();
                  }}
                  className="py-2 px-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-semibold rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors flex items-center justify-center gap-1"
                >
                  <ChefHat className="w-3.5 h-3.5" />
                  <span>KDS Screen</span>
                </button>

                <button
                  onClick={() => {
                    onSelectModule('room-service');
                    onClose();
                  }}
                  className="py-2 px-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-semibold rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors flex items-center justify-center gap-1"
                >
                  <ConciergeBell className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>Room Service</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-200/90 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>AURAStays Reception System &bull; Integrated with FIFO Allocation Engine</span>
          <button
            onClick={onClose}
            className="px-3 py-1 text-xs font-semibold rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
