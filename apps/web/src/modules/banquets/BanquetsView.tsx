import { useState } from 'react';
import { PartyPopper, Plus, Calendar, Users, DollarSign, FileText } from 'lucide-react';
import { BanquetEventRecord } from '../../types';

const INITIAL_EVENTS: BanquetEventRecord[] = [
  { id: 'evt-1', eventNumber: 'BEO-202611-01', clientName: 'Apex Technologies Asia', eventName: 'Annual Tech Innovation Summit & Gala', hallName: 'Grand Crystal Ballroom', eventDate: '2026-11-20', guestCount: 220, totalAmount: 18500.0, depositPaid: 10000.0, status: 'CONFIRMED' },
  { id: 'evt-2', eventNumber: 'BEO-202611-02', clientName: 'Hamilton Wedding Reception', eventName: 'Luxury Garden Sunset Reception', hallName: 'Palm Terrace & Pavilion', eventDate: '2026-11-22', guestCount: 150, totalAmount: 24000.0, depositPaid: 15000.0, status: 'CONFIRMED' },
  { id: 'evt-3', eventNumber: 'BEO-202611-03', clientName: 'Deloitte Corporate Advisory', eventName: 'Executive Board Strategy Retreat', hallName: 'Sapphire Boardroom Suite', eventDate: '2026-11-25', guestCount: 24, totalAmount: 4800.0, depositPaid: 2000.0, status: 'INQUIRY' },
];

export const BanquetsView = () => {
  const [events, setEvents] = useState<BanquetEventRecord[]>(INITIAL_EVENTS);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-pink-700 bg-pink-50 px-2 py-0.5 rounded-full border border-pink-200">
            Events & Catering
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white dark:text-white mt-1">Banquets & Function Sheets (BEO)</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Hall reservations, catering menus, audiovisual setups, milestone billing, and event operations</p>
        </div>
        <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 shadow-2xs">
          + New Banquet Booking (BEO)
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Upcoming Banquet Event Orders (BEOs)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/75 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
                <th className="py-2.5 px-3">BEO Ref & Event</th>
                <th className="py-2.5 px-3">Client / Host</th>
                <th className="py-2.5 px-3">Venue / Hall</th>
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3">Pax Count</th>
                <th className="py-2.5 px-3">Financial Total</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {events.map((evt) => (
                <tr key={evt.id} className="hover:bg-slate-50/60">
                  <td className="py-3 px-3">
                    <span className="font-mono font-bold text-slate-900">{evt.eventNumber}</span>
                    <div className="text-[11px] font-medium text-slate-800">{evt.eventName}</div>
                  </td>
                  <td className="py-3 px-3 text-slate-600 font-medium">{evt.clientName}</td>
                  <td className="py-3 px-3 font-semibold text-emerald-800">{evt.hallName}</td>
                  <td className="py-3 px-3 font-mono text-slate-500">{evt.eventDate}</td>
                  <td className="py-3 px-3 font-bold text-slate-800">{evt.guestCount} Pax</td>
                  <td className="py-3 px-3">
                    <div className="font-bold font-mono text-emerald-700">${evt.totalAmount.toFixed(2)}</div>
                    <div className="text-[10px] text-slate-400">Deposit: ${evt.depositPaid.toFixed(2)}</div>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button className="text-emerald-700 font-bold hover:underline">View BEO Sheet</button>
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
