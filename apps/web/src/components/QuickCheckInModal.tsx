import { useState } from 'react';
import { X, User, BedDouble, Crown, CheckCircle2 } from 'lucide-react';
import { ReservationRecord } from '../types';

interface QuickCheckInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (res: Omit<ReservationRecord, 'id' | 'bookingReference' | 'folioBalance'>) => void;
}

export const QuickCheckInModal: React.FC<QuickCheckInModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [roomNumber, setRoomNumber] = useState('101');
  const [roomType, setRoomType] = useState('Single Room - Standard Room');
  const [checkInDate, setCheckInDate] = useState('2026-11-17');
  const [checkOutDate, setCheckOutDate] = useState('2026-11-20');
  const [totalAmount, setTotalAmount] = useState('5400.00');
  const [isVip, setIsVip] = useState(false);
  const [memberTier, setMemberTier] = useState<'SILVER' | 'GOLD' | 'PLATINUM' | undefined>(undefined);
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      onSubmit({
        guestName,
        guestEmail: guestEmail || 'guest@example.com',
        guestPhone: guestPhone || '+1 (555) 000-0000',
        roomNumber,
        roomType,
        checkInDate,
        checkOutDate,
        status: 'CONFIRMED',
        totalAmount: parseFloat(totalAmount) || 0,
        paymentStatus: 'PAID',
        isVip,
        memberTier,
        specialRequests: specialRequests || 'Direct web booking',
      });
      setIsSubmitting(false);
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xl max-w-xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200/90 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-950/60">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">New Guest Booking & Reservation</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Atomic room inventory assignment & folio creation</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4 text-xs">
          {/* Guest Identity */}
          <div className="space-y-3">
            <h4 className="font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              Guest Information
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">Guest Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Catherine Howard"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="catherine@example.com"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block font-medium text-slate-700 dark:text-slate-300">Contact Phone (10 Digits)</label>
                  <span className={`text-[10px] font-mono ${guestPhone.length === 10 ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-400'}`}>
                    {guestPhone.length}/10
                  </span>
                </div>
                <input
                  type="tel"
                  maxLength={10}
                  inputMode="numeric"
                  placeholder="Enter 10-digit mobile"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-mono text-xs"
                />
              </div>

              <div className="flex items-center gap-4 pt-5">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isVip}
                    onChange={(e) => setIsVip(e.target.checked)}
                    className="rounded border-slate-300 dark:border-slate-700 text-emerald-600 focus:ring-emerald-500/20 bg-white dark:bg-slate-800"
                  />
                  <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                    <Crown className="w-3.5 h-3.5 text-amber-500" />
                    Mark VIP
                  </span>
                </label>

                <select
                  value={memberTier || ''}
                  onChange={(e) => setMemberTier(e.target.value ? (e.target.value as any) : undefined)}
                  className="px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 font-medium"
                >
                  <option value="">No Loyalty Tier</option>
                  <option value="SILVER">Silver Tier</option>
                  <option value="GOLD">Gold Tier</option>
                  <option value="PLATINUM">Platinum Tier</option>
                </select>
              </div>
            </div>
          </div>

          {/* Room Allocation */}
          <div className="pt-2 border-t border-slate-800 space-y-3">
            <h4 className="font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <BedDouble className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              Room & Stay Details
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">Room Category & Type</label>
                <select
                  value={roomType}
                  onChange={(e) => {
                    const selected = e.target.value;
                    setRoomType(selected);
                    // Update suggested rate
                    const rates: Record<string, number> = {
                      'Single Room - Standard Room': 1800,
                      'Single Room - Deluxe Room': 2400,
                      'Single Room - Executive Room': 3200,
                      'Single Room - Suite Room': 4500,
                      'Double Room - Standard Room': 2600,
                      'Double Room - Deluxe Room': 3400,
                      'Double Room - Executive Room': 4500,
                      'Double Room - Suite Room': 6500,
                      'Twin Sharing Room': 2800,
                      'Triple Sharing Room': 3800,
                      'Super Deluxe Room': 5200,
                      'Family Room': 7500,
                    };
                    const base = rates[selected] || 2000;
                    setTotalAmount((base * 3).toFixed(2));
                  }}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-900 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-xs font-semibold"
                >
                  <optgroup label="1. Single Room (1 Guest)">
                    <option value="Single Room - Standard Room">a) Standard Room (₹1,800/nt)</option>
                    <option value="Single Room - Deluxe Room">b) Deluxe Room (₹2,400/nt)</option>
                    <option value="Single Room - Executive Room">c) Executive Room (₹3,200/nt)</option>
                    <option value="Single Room - Suite Room">d) Suite Room (₹4,500/nt)</option>
                  </optgroup>
                  <optgroup label="2. Double Room (2 Guests)">
                    <option value="Double Room - Standard Room">a) Standard Room (₹2,600/nt)</option>
                    <option value="Double Room - Deluxe Room">b) Deluxe Room (₹3,400/nt)</option>
                    <option value="Double Room - Executive Room">c) Executive Room (₹4,500/nt)</option>
                    <option value="Double Room - Suite Room">d) Suite Room (₹6,500/nt)</option>
                  </optgroup>
                  <optgroup label="3. Twin Sharing (2 Guests)">
                    <option value="Twin Sharing Room">Twin Sharing Room (2 Single Beds - ₹2,800/nt)</option>
                  </optgroup>
                  <optgroup label="4. Triple Sharing (3 Guests)">
                    <option value="Triple Sharing Room">Triple Sharing Room (3 Beds - ₹3,800/nt)</option>
                  </optgroup>
                  <optgroup label="5. Super Deluxe (2-3 Guests)">
                    <option value="Super Deluxe Room">Super Deluxe Room (King + Sofa - ₹5,200/nt)</option>
                  </optgroup>
                  <optgroup label="6. Family Room (4-5 Guests)">
                    <option value="Family Room">Family Room (Master King + 2 Twins - ₹7,500/nt)</option>
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">Assign Room Key</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 204"
                  value={roomNumber}
                  onChange={(e) => setRoomNumber(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">Check-In Date</label>
                <input
                  type="date"
                  value={checkInDate}
                  onChange={(e) => setCheckInDate(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">Check-Out Date</label>
                <input
                  type="date"
                  value={checkOutDate}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">Total Estimated Amount (₹ INR)</label>
              <input
                type="number"
                step="0.01"
                value={totalAmount}
                onChange={(e) => setTotalAmount(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-bold"
              />
            </div>

            <div>
              <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">Special Preferences / Requests</label>
              <textarea
                rows={2}
                placeholder="Allergy notes, extra pillows, anniversary cake, airport shuttle..."
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Footer Controls */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <>Saving Booking...</>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Confirm & Open Folio
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
