import { useState } from 'react';
import {
  PartyPopper,
  Plus,
  Calendar,
  Users,
  FileText,
  CheckCircle2,
  X,
  Eye,
  Search,
  Building2,
  Printer,
  Sparkles,
  MapPin,
  Clock,
} from 'lucide-react';
import { BanquetEventRecord } from '../../types';

const INITIAL_EVENTS: BanquetEventRecord[] = [
  {
    id: 'evt-1',
    eventNumber: 'BEO-202611-01',
    clientName: 'Apex Technologies Asia',
    eventName: 'Annual Tech Innovation Summit & Gala',
    hallName: 'Grand Crystal Ballroom',
    eventDate: '2026-11-20',
    guestCount: 220,
    totalAmount: 185000.0,
    depositPaid: 100000.0,
    status: 'CONFIRMED',
  },
  {
    id: 'evt-2',
    eventNumber: 'BEO-202611-02',
    clientName: 'Hamilton Wedding Reception',
    eventName: 'Luxury Garden Sunset Reception',
    hallName: 'Palm Terrace & Pavilion',
    eventDate: '2026-11-22',
    guestCount: 150,
    totalAmount: 240000.0,
    depositPaid: 150000.0,
    status: 'CONFIRMED',
  },
  {
    id: 'evt-3',
    eventNumber: 'BEO-202611-03',
    clientName: 'Deloitte Corporate Advisory',
    eventName: 'Executive Board Strategy Retreat',
    hallName: 'Sapphire Boardroom Suite',
    eventDate: '2026-11-25',
    guestCount: 24,
    totalAmount: 48000.0,
    depositPaid: 20000.0,
    status: 'INQUIRY',
  },
];

const BANQUET_HALLS = [
  { id: 'hall-1', name: 'Grand Crystal Ballroom', maxPax: 350, rate: 85000, features: 'Pillarless • Dual Projector • Soundcraft Audio' },
  { id: 'hall-2', name: 'Palm Terrace & Pavilion', maxPax: 180, rate: 60000, features: 'Open Air • Waterfall Garden • Ambient Lights' },
  { id: 'hall-3', name: 'Sapphire Boardroom Suite', maxPax: 40, rate: 25000, features: '4K Display • Video Conferencing • Ergonomic Seating' },
  { id: 'hall-4', name: 'Royal Poolside Lawn', maxPax: 500, rate: 110000, features: 'Poolside Canopies • Live BBQ Stalls • Grand Stage' },
];

export const BanquetsView = () => {
  const [events, setEvents] = useState<BanquetEventRecord[]>(() => {
    const saved = localStorage.getItem('aurastays_banquets');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_EVENTS;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBEO, setSelectedBEO] = useState<BanquetEventRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'CONFIRMED' | 'INQUIRY'>('ALL');

  // Form State
  const [eventName, setEventName] = useState('');
  const [clientName, setClientName] = useState('');
  const [hallName, setHallName] = useState('Grand Crystal Ballroom');
  const [eventDate, setEventDate] = useState('2026-11-28');
  const [guestCount, setGuestCount] = useState(100);
  const [totalAmount, setTotalAmount] = useState(85000);
  const [depositPaid, setDepositPaid] = useState(30000);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleOpenModal = (preselectedHall?: string) => {
    if (preselectedHall) {
      setHallName(preselectedHall);
      const matched = BANQUET_HALLS.find((h) => h.name === preselectedHall);
      if (matched) {
        setTotalAmount(matched.rate);
      }
    }
    setIsModalOpen(true);
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventName.trim() || !clientName.trim()) {
      showToast('Please fill all required fields');
      return;
    }

    const newEvt: BanquetEventRecord = {
      id: `evt-${Date.now()}`,
      eventNumber: `BEO-202611-${Math.floor(10 + Math.random() * 90)}`,
      eventName: eventName.trim(),
      clientName: clientName.trim(),
      hallName,
      eventDate,
      guestCount: Number(guestCount),
      totalAmount: Number(totalAmount),
      depositPaid: Number(depositPaid),
      status: 'CONFIRMED',
    };

    const updated = [newEvt, ...events];
    setEvents(updated);
    localStorage.setItem('aurastays_banquets', JSON.stringify(updated));
    setIsModalOpen(false);
    showToast(`BEO ${newEvt.eventNumber} for ${clientName} created successfully!`);

    // Reset Form
    setEventName('');
    setClientName('');
    setGuestCount(100);
    setTotalAmount(85000);
    setDepositPaid(30000);
  };

  const filteredEvents = events.filter((evt) => {
    if (statusFilter !== 'ALL' && evt.status !== statusFilter) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        evt.eventName.toLowerCase().includes(q) ||
        evt.clientName.toLowerCase().includes(q) ||
        evt.hallName.toLowerCase().includes(q) ||
        evt.eventNumber.toLowerCase().includes(q)
      );
    }
    return true;
  });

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
          <span className="text-xs font-bold text-pink-700 bg-pink-50 dark:bg-pink-950/60 dark:text-pink-300 px-2 py-0.5 rounded-full border border-pink-200 dark:border-pink-800">
            Events & Catering Operations
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">Banquets & Function Sheets (BEO)</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Hall reservations, catering menus, audiovisual setups, milestone billing, and event operations
          </p>
        </div>

        <button
          type="button"
          id="new-banquet-booking-btn"
          data-testid="new-banquet-booking-btn"
          onClick={() => handleOpenModal()}
          className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ New Banquet Booking (BEO)</span>
        </button>
      </div>

      {/* Venue Capacity Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {BANQUET_HALLS.map((h) => (
          <div
            key={h.id}
            className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-2 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Venue Hall
                </span>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Max {h.maxPax} Pax
                </span>
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mt-0.5">{h.name}</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{h.features}</p>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block">Base Tariff</span>
                <span className="font-bold font-mono text-xs text-slate-900 dark:text-white">
                  ₹{h.rate.toLocaleString()}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleOpenModal(h.name)}
                className="px-2.5 py-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/60 rounded-lg transition-colors cursor-pointer"
              >
                Book Hall &rarr;
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Events Table Container */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <PartyPopper className="w-4 h-4 text-pink-600" />
              <span>Upcoming Banquet Event Orders ({filteredEvents.length} BEOs)</span>
            </h3>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search event, client, hall..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 w-48"
              />
            </div>

            <div className="flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
              {(['ALL', 'CONFIRMED', 'INQUIRY'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    statusFilter === st
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {st === 'ALL' ? 'All' : st}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/75 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-semibold">
                <th className="py-2.5 px-3">BEO Ref & Event</th>
                <th className="py-2.5 px-3">Client / Host</th>
                <th className="py-2.5 px-3">Venue / Hall</th>
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3">Pax Count</th>
                <th className="py-2.5 px-3">Financial Total</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredEvents.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400 dark:text-slate-500">
                    <div className="space-y-2">
                      <p>No banquet bookings found matching the selected criteria.</p>
                      <button
                        type="button"
                        onClick={() => handleOpenModal()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>+ New Banquet Booking (BEO)</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredEvents.map((evt) => (
                  <tr key={evt.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-3">
                      <span className="font-mono font-bold text-slate-900 dark:text-white">{evt.eventNumber}</span>
                      <div className="text-[11px] font-medium text-slate-800 dark:text-slate-200">{evt.eventName}</div>
                    </td>
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-300 font-medium">{evt.clientName}</td>
                    <td className="py-3 px-3 font-semibold text-blue-700 dark:text-blue-400">{evt.hallName}</td>
                    <td className="py-3 px-3 font-mono text-slate-500 dark:text-slate-400">{evt.eventDate}</td>
                    <td className="py-3 px-3 font-bold text-slate-800 dark:text-slate-200">{evt.guestCount} Pax</td>
                    <td className="py-3 px-3">
                      <div className="font-bold font-mono text-emerald-600 dark:text-emerald-400">
                        ₹{evt.totalAmount.toLocaleString()}
                      </div>
                      <div className="text-[10px] text-slate-400">Deposit: ₹{evt.depositPaid.toLocaleString()}</div>
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          evt.status === 'CONFIRMED'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        {evt.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedBEO(evt)}
                        className="text-blue-600 dark:text-blue-400 font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View BEO Sheet</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* New BEO Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <PartyPopper className="w-5 h-5 text-pink-600" />
                <span>New Banquet Event Order (BEO)</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Event Name / Occasion *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Annual Tech Summit & Awards"
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Client / Host Organization *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Acme Global Corp"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Venue / Banquet Hall
                  </label>
                  <select
                    value={hallName}
                    onChange={(e) => {
                      setHallName(e.target.value);
                      const matched = BANQUET_HALLS.find((h) => h.name === e.target.value);
                      if (matched) setTotalAmount(matched.rate);
                    }}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none"
                  >
                    {BANQUET_HALLS.map((h) => (
                      <option key={h.name} value={h.name}>
                        {h.name} (Max {h.maxPax} Pax)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Event Date</label>
                  <input
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Expected Pax Count</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Total Package Price (₹ INR)
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={totalAmount}
                    onChange={(e) => setTotalAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Advance Deposit Paid (₹ INR)
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={depositPaid}
                    onChange={(e) => setDepositPaid(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
                >
                  Confirm BEO Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View BEO Sheet Modal */}
      {selectedBEO && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  {selectedBEO.eventNumber}
                </span>
                <h3 className="font-bold text-base text-slate-900 dark:text-white mt-1">
                  {selectedBEO.eventName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBEO(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl">
                <span className="text-slate-400 block text-[11px]">Client Organization</span>
                <strong className="text-slate-900 dark:text-white">{selectedBEO.clientName}</strong>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl">
                <span className="text-slate-400 block text-[11px]">Venue Hall</span>
                <strong className="text-blue-600 dark:text-blue-400">{selectedBEO.hallName}</strong>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl">
                <span className="text-slate-400 block text-[11px]">Event Date</span>
                <strong className="font-mono text-slate-900 dark:text-white">{selectedBEO.eventDate}</strong>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl">
                <span className="text-slate-400 block text-[11px]">Guests Attending</span>
                <strong className="text-slate-900 dark:text-white">{selectedBEO.guestCount} Pax</strong>
              </div>
            </div>

            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200 dark:border-emerald-800 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-emerald-950 dark:text-emerald-200">Total BEO Billing:</span>
                <strong className="font-mono text-emerald-700 dark:text-emerald-400 text-sm">
                  ₹{selectedBEO.totalAmount.toLocaleString()}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-950 dark:text-emerald-200">Deposit Paid:</span>
                <span className="font-mono text-emerald-800 dark:text-emerald-300">
                  ₹{selectedBEO.depositPaid.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between pt-1 border-t border-emerald-200 dark:border-emerald-800 font-bold">
                <span className="text-emerald-950 dark:text-emerald-200">Pending Balance:</span>
                <span className="font-mono text-rose-600 dark:text-rose-400">
                  ₹{(selectedBEO.totalAmount - selectedBEO.depositPaid).toLocaleString()}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  showToast(`Function Sheet PDF generated for ${selectedBEO.eventNumber}`);
                  setSelectedBEO(null);
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Function Sheet (PDF)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
