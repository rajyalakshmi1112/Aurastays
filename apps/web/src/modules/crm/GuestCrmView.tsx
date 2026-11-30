import { useState, useEffect } from 'react';
import { Users2, Crown, Search, Mail, Phone, Calendar, Building, Plus, CheckCircle2, X, Edit2, BookmarkCheck } from 'lucide-react';

interface GuestProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  isVip: boolean;
  tier: 'SILVER' | 'GOLD' | 'PLATINUM';
  totalStays: number;
  lifetimeSpend: number;
  company: string;
  preferences: string;
  lastStay: string;
}

const INITIAL_GUESTS: GuestProfile[] = [
  {
    id: 'g-1',
    name: 'Eleanor Vance',
    email: 'eleanor.vance@acme.corp',
    phone: '9876543210',
    isVip: true,
    tier: 'PLATINUM',
    totalStays: 14,
    lifetimeSpend: 248500,
    company: 'Acme Corporation (Corporate Rate: -20%)',
    preferences: 'Feather pillows, high floor, non-dairy almond milk in minibar, oceanfront preference.',
    lastStay: '2026-11-15 (Current In-House)',
  },
  {
    id: 'g-2',
    name: 'Marcus Sterling',
    email: 'm.sterling@globalfin.io',
    phone: '9876543211',
    isVip: true,
    tier: 'GOLD',
    totalStays: 8,
    lifetimeSpend: 124000,
    company: 'Global Finance Ltd',
    preferences: 'Newspaper delivered at 07:00 AM, airport limousine transfer booked.',
    lastStay: '2026-11-16 (Current In-House)',
  },
  {
    id: 'g-3',
    name: 'Dr. Sophia Reyes',
    email: 'sophia.reyes@biotech.org',
    phone: '9876543212',
    isVip: false,
    tier: 'SILVER',
    totalStays: 4,
    lifetimeSpend: 42000,
    company: 'BioTech Innovations',
    preferences: 'Quiet room away from elevator, vegan breakfast buffet.',
    lastStay: '2026-08-22',
  },
  {
    id: 'g-4',
    name: 'Alexander Wright',
    email: 'a.wright@wrightventures.com',
    phone: '9876543213',
    isVip: true,
    tier: 'PLATINUM',
    totalStays: 21,
    lifetimeSpend: 489000,
    company: 'Wright Ventures Partners',
    preferences: 'Dom Pérignon champagne on arrival, private chef banquet reservation.',
    lastStay: '2026-11-13 (Current In-House)',
  },
];

export const GuestCrmView = () => {
  const [guests, setGuests] = useState<GuestProfile[]>(() => {
    const saved = localStorage.getItem('aurastays_crm_guests');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return INITIAL_GUESTS;
  });

  const [search, setSearch] = useState('');
  const [selectedGuest, setSelectedGuest] = useState<GuestProfile>(guests[0] || INITIAL_GUESTS[0]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [tier, setTier] = useState<'SILVER' | 'GOLD' | 'PLATINUM'>('GOLD');
  const [isVip, setIsVip] = useState(false);
  const [preferences, setPreferences] = useState('');

  useEffect(() => {
    localStorage.setItem('aurastays_crm_guests', JSON.stringify(guests));
  }, [guests]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleCreateGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      showToast('Please provide guest full name and phone number');
      return;
    }

    const newGuest: GuestProfile = {
      id: `g-${Date.now()}`,
      name: name.trim(),
      email: email.trim() || `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
      phone: phone.trim(),
      isVip,
      tier,
      totalStays: 1,
      lifetimeSpend: 15000,
      company: company.trim() || 'Individual Guest',
      preferences: preferences.trim() || 'Standard hospitality amenities',
      lastStay: new Date().toISOString().split('T')[0],
    };

    const updated = [newGuest, ...guests];
    setGuests(updated);
    setSelectedGuest(newGuest);
    setIsAddModalOpen(false);
    showToast(`Guest profile created for ${newGuest.name}! Added to 360 CRM.`);

    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setPreferences('');
    setIsVip(false);
  };

  const filteredGuests = guests.filter(
    (g) =>
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.email.toLowerCase().includes(search.toLowerCase()) ||
      g.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 bg-slate-900 dark:bg-slate-800 text-white rounded-xl shadow-2xl border border-blue-500/30 text-xs font-semibold animate-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-800">
            Guest CRM & Loyalty
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">Guest 360° Profiles & Corporate Accounts</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Comprehensive stay records, VIP preferences, spend analytics, and feedback notes</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add Guest Profile</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Guest Directory */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-xs space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, company, email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none"
            />
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[500px] overflow-y-auto">
            {filteredGuests.map((g) => {
              const isSelected = selectedGuest.id === g.id;
              return (
                <div
                  key={g.id}
                  onClick={() => setSelectedGuest(g)}
                  className={`p-3 rounded-xl cursor-pointer transition-all ${
                    isSelected ? 'bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-1.5">
                      {g.name}
                      {g.isVip && <Crown className="w-3.5 h-3.5 text-amber-500" />}
                    </div>
                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300">
                      {g.tier}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 truncate mt-0.5">{g.email}</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300 font-medium mt-1 flex items-center justify-between">
                    <span>{g.totalStays} Stays</span>
                    <span className="font-bold font-mono text-emerald-600 dark:text-emerald-400">₹{g.lifetimeSpend.toLocaleString()}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Guest 360 Detail View */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 gap-3">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white font-bold text-xl flex items-center justify-center shadow-xs">
                {selectedGuest.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{selectedGuest.name}</h3>
                  {selectedGuest.isVip && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-700">
                      <Crown className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                      VIP Guest
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {selectedGuest.email}</span>
                  <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {selectedGuest.phone}</span>
                </div>
              </div>
            </div>

            <span className="text-xs font-bold px-3 py-1 bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 rounded-xl self-start sm:self-center">
              {selectedGuest.tier} Member
            </span>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-slate-400 block text-[11px]">Lifetime Spend</span>
              <span className="font-bold font-mono text-base text-emerald-600 dark:text-emerald-400">₹{selectedGuest.lifetimeSpend.toLocaleString()}</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-slate-400 block text-[11px]">Completed Stays</span>
              <span className="font-bold text-base text-slate-900 dark:text-white">{selectedGuest.totalStays} Stays</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-slate-400 block text-[11px]">Corporate Account</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200 truncate block">{selectedGuest.company.split('(')[0]}</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-slate-400 block text-[11px]">Last Stay Date</span>
              <span className="font-medium text-slate-800 dark:text-slate-200 block truncate">{selectedGuest.lastStay}</span>
            </div>
          </div>

          {/* Preferences */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Guest Hospitality Preferences</h4>
            <div className="p-4 bg-amber-50/60 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-800 text-xs text-amber-950 dark:text-amber-200 leading-relaxed font-medium">
              {selectedGuest.preferences}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2 text-xs">
            <button
              onClick={() => showToast(`VIP Preferences notes updated for ${selectedGuest.name}`)}
              className="px-3.5 py-1.5 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-semibold transition-colors flex items-center gap-1.5"
            >
              <BookmarkCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>Update Preferences</span>
            </button>
            <button
              onClick={() => showToast(`Direct booking fast-track opened for ${selectedGuest.name} (Folio pre-authorized)`)}
              className="px-4 py-1.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-xs transition-colors"
            >
              Open Direct Reservation
            </button>
          </div>
        </div>
      </div>

      {/* New Guest Profile Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Users2 className="w-5 h-5 text-blue-600" />
                Register New Guest 360 Profile
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateGuest} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Johnathan Davis"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Mobile Phone *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543219"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. j.davis@corp.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Company / Corporate Rate</label>
                  <input
                    type="text"
                    placeholder="e.g. Cisco Systems (-15%)"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Loyalty Tier</label>
                  <select
                    value={tier}
                    onChange={(e) => setTier(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium"
                  >
                    <option value="SILVER">Silver (10% Discount)</option>
                    <option value="GOLD">Gold (15% Discount + Late Checkout)</option>
                    <option value="PLATINUM">Platinum (20% + Suite Upgrade)</option>
                  </select>
                </div>
                <div className="flex items-center gap-2 pt-6">
                  <input
                    type="checkbox"
                    id="vip-check"
                    checked={isVip}
                    onChange={(e) => setIsVip(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <label htmlFor="vip-check" className="font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                    Flag as VIP Guest
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Hospitality Preferences</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Feather-free pillows, corner quiet room, soy milk for breakfast..."
                  value={preferences}
                  onChange={(e) => setPreferences(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-xs transition-colors"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
