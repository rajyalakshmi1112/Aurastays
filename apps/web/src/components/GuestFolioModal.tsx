import { X, Printer, Download, Plus } from 'lucide-react';
import { ReservationRecord } from '../types';

interface GuestFolioModalProps {
  isOpen: boolean;
  onClose: () => void;
  guest: ReservationRecord | null;
  onAddCharge: () => void;
}

export const GuestFolioModal: React.FC<GuestFolioModalProps> = ({
  isOpen,
  onClose,
  guest,
  onAddCharge,
}) => {
  if (!isOpen || !guest) return null;

  const mockLines = [
    { date: '2026-11-15', description: 'Room Charge - Deluxe Suite (Night 1)', department: 'ROOMS', amount: 250.0 },
    { date: '2026-11-15', description: 'Airport Luxury Transfer Limousine', department: 'TRANSPORT', amount: 85.0 },
    { date: '2026-11-16', description: 'Room Charge - Deluxe Suite (Night 2)', department: 'ROOMS', amount: 250.0 },
    { date: '2026-11-16', description: 'The Spice Pavilion Dinner (Bill #3912)', department: 'RESTAURANT', amount: 142.5 },
    { date: '2026-11-16', description: 'Credit Card Advance Deposit', department: 'PAYMENT', amount: -307.0 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200/90 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-950/60">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Guest Folio & Billing Ledger</h3>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold">
                FOL-{guest.roomNumber}-102
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Official statement for {guest.guestName} (Room {guest.roomNumber})</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Guest Summary Card */}
        <div className="p-6 pb-2 space-y-4 overflow-y-auto">
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/70 dark:border-slate-700/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Guest Name</span>
              <span className="font-bold text-slate-900 dark:text-white">{guest.guestName}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Room & Type</span>
              <span className="font-bold text-slate-900 dark:text-white">Room {guest.roomNumber}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Stay Duration</span>
              <span className="font-medium text-slate-800 dark:text-slate-200">{guest.checkInDate} → {guest.checkOutDate}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Outstanding Due</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400 font-mono text-sm">${guest.folioBalance.toFixed(2)}</span>
            </div>
          </div>

          {/* Ledger Table */}
          <div className="border border-slate-800 rounded-xl overflow-hidden mt-4">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100/75 dark:bg-slate-950/80 border-b border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-semibold">
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Description</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {mockLines.map((line, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                    <td className="py-2.5 px-3 text-slate-500 dark:text-slate-400 font-mono">{line.date}</td>
                    <td className="py-2.5 px-3 font-medium text-slate-800 dark:text-slate-200">{line.description}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700">
                        {line.department}
                      </span>
                    </td>
                    <td className={`py-2.5 px-3 text-right font-mono font-bold ${
                      line.amount < 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-900 dark:text-white'
                    }`}>
                      {line.amount < 0 ? `-₹${Math.abs(line.amount).toFixed(2)}` : `₹${line.amount.toFixed(2)}`}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-50 dark:bg-slate-950/80 font-bold border-t border-slate-800">
                  <td colSpan={3} className="py-3 px-3 text-slate-700 dark:text-slate-300">Net Folio Balance Due</td>
                  <td className="py-3 px-3 text-right text-emerald-700 dark:text-emerald-400 font-mono text-sm">
                    ₹{guest.folioBalance.toFixed(2)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-2xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Folio</span>
            </button>
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-2xs">
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onAddCharge();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-800 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Charge</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
