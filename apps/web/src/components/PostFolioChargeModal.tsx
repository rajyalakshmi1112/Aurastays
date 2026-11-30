import { useState } from 'react';
import { X, Receipt, CheckCircle2 } from 'lucide-react';
import { ReservationRecord } from '../types';

interface PostFolioChargeModalProps {
  isOpen: boolean;
  onClose: () => void;
  guest: ReservationRecord | null;
  onSubmitCharge: (resId: string, amount: number, outlet: string, reference: string) => void;
}

const OUTLETS = [
  'The Spice Pavilion (Fine Dining)',
  'The Vintage Cellar & Lounge',
  'In-Room Dining (Room Service)',
  'Lotus Spa & Wellness Pavilion',
  'Valet Laundry & Dry Cleaning',
  'Lagoon Poolside Cafe',
];

export const PostFolioChargeModal: React.FC<PostFolioChargeModalProps> = ({
  isOpen,
  onClose,
  guest,
  onSubmitCharge,
}) => {
  const [outlet, setOutlet] = useState(OUTLETS[0]);
  const [amount, setAmount] = useState('85.50');
  const [reference, setReference] = useState('INV-POS-4491');
  const [isSignatureVerified, setIsSignatureVerified] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !guest) return null;

  const numAmount = parseFloat(amount) || 0;
  const serviceCharge = numAmount * 0.1; // 10%
  const gstTax = numAmount * 0.05; // 5%
  const grandTotal = numAmount + serviceCharge + gstTax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (numAmount <= 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      onSubmitCharge(guest.id, grandTotal, outlet, reference);
      setIsSubmitting(false);
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xl max-w-lg w-full overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200/90 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-950/60">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Receipt className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Post Charge to Room Folio
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Atomic ledger billing with room charge validation</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {/* Guest Context Banner */}
          <div className="p-3.5 bg-emerald-50/80 dark:bg-emerald-950/40 rounded-xl border border-emerald-200/70 dark:border-emerald-800/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white font-bold flex items-center justify-center text-xs">
                {guest.roomNumber}
              </div>
              <div>
                <div className="font-bold text-slate-900 dark:text-white text-sm">{guest.guestName}</div>
                <div className="text-[11px] text-emerald-800 dark:text-emerald-300 font-medium">
                  {guest.roomType} • Ref: {guest.bookingReference}
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">
                Current Balance
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                ${guest.folioBalance.toFixed(2)}
              </div>
            </div>
          </div>

          {/* Department / Outlet */}
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Select Revenue Center / Outlet *
            </label>
            <select
              value={outlet}
              onChange={(e) => setOutlet(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-xs font-medium"
            >
              {OUTLETS.map((out) => (
                <option key={out} value={out}>
                  {out}
                </option>
              ))}
            </select>
          </div>

          {/* Amount & Reference */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Net Bill Amount (₹ INR) *
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-xs font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                POS Receipt / Check Ref #
              </label>
              <input
                type="text"
                required
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-xs font-mono"
              />
            </div>
          </div>

          {/* Live Financial Breakdown Card */}
          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700/80 space-y-1.5 text-[11px]">
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>Subtotal:</span>
              <span className="font-mono text-slate-800 dark:text-slate-200">${numAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>Service Charge (10%):</span>
              <span className="font-mono text-slate-800 dark:text-slate-200">${serviceCharge.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>GST / VAT (5%):</span>
              <span className="font-mono text-slate-800 dark:text-slate-200">${gstTax.toFixed(2)}</span>
            </div>
            <div className="pt-1.5 border-t border-slate-200 dark:border-slate-700 flex justify-between font-bold text-slate-900 dark:text-white text-xs">
              <span>Charge to Post to Folio:</span>
              <span className="font-mono text-emerald-700 dark:text-emerald-400 text-sm font-bold">
                ${grandTotal.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Guest Verification */}
          <label className="flex items-center gap-2 pt-1 cursor-pointer">
            <input
              type="checkbox"
              checked={isSignatureVerified}
              onChange={(e) => setIsSignatureVerified(e.target.checked)}
              className="rounded border-slate-300 dark:border-slate-700 text-emerald-600 focus:ring-emerald-500/20 bg-white dark:bg-slate-800"
            />
            <span className="text-[11px] text-slate-600 dark:text-slate-400">
              Guest signed POS bill matching in-house signature on profile.
            </span>
          </label>

          {/* Footer Actions */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || numAmount <= 0}
              className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <>Posting Charge...</>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Post ${grandTotal.toFixed(2)} to Folio
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
