import { useState } from 'react';
import { Users2, Crown, Search, Mail, Phone, Calendar, DollarSign, Building } from 'lucide-react';

const GUESTS_360 = [
  {
    id: 'g-1',
    name: 'Eleanor Vance',
    email: 'eleanor.vance@acme.corp',
    phone: '+1 (555) 234-8901',
    isVip: true,
    tier: 'PLATINUM',
    totalStays: 14,
    lifetimeSpend: 24850,
    company: 'Acme Corporation (Corporate Rate: -20%)',
    preferences: 'Feather pillows, high floor, non-dairy almond milk in minibar, oceanfront preference.',
    lastStay: '2026-11-15 (Current In-House)',
  },
  {
    id: 'g-2',
    name: 'Marcus Sterling',
    email: 'm.sterling@globalfin.io',
    phone: '+44 7700 900142',
    isVip: true,
    tier: 'GOLD',
    totalStays: 8,
    lifetimeSpend: 12400,
    company: 'Global Finance Ltd',
    preferences: 'Newspaper delivered at 07:00 AM, airport limousine transfer booked.',
    lastStay: '2026-11-16 (Current In-House)',
  },
  {
    id: 'g-3',
    name: 'Dr. Sophia Reyes',
    email: 'sophia.reyes@biotech.org',
    phone: '+1 (555) 891-3421',
    isVip: false,
    tier: 'SILVER',
    totalStays: 4,
    lifetimeSpend: 4200,
    company: 'BioTech Innovations',
    preferences: 'Quiet room away from elevator, vegan breakfast buffet.',
    lastStay: '2026-08-22',
  },
  {
    id: 'g-4',
    name: 'Alexander Wright',
    email: 'a.wright@wrightventures.com',
    phone: '+1 (555) 441-9032',
    isVip: true,
    tier: 'PLATINUM',
    totalStays: 21,
    lifetimeSpend: 48900,
    company: 'Wright Ventures Partners',
    preferences: 'Dom Pérignon champagne on arrival, private chef banquet reservation.',
    lastStay: '2026-11-13 (Current In-House)',
  },
];

export const GuestCrmView = () => {
  const [search, setSearch] = useState('');
  const [selectedGuest, setSelectedGuest] = useState(GUESTS_360[0]);

  const filteredGuests = GUESTS_360.filter(
    (g) =>
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.email.toLowerCase().includes(search.toLowerCase()) ||
      g.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200">
            Guest CRM & Loyalty
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white dark:text-white mt-1">Guest 360° Profiles & Corporate Accounts</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Comprehensive stay records, VIP preferences, spend analytics, and feedback notes</p>
        </div>
        <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 shadow-2xs">
          + Add Guest Profile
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
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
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
                    isSelected ? 'bg-purple-50/80 border border-purple-200' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                      {g.name}
                      {g.isVip && <Crown className="w-3.5 h-3.5 text-amber-500" />}
                    </div>
                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-purple-100 text-purple-800">
                      {g.tier}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 truncate mt-0.5">{g.email}</div>
                  <div className="text-[11px] text-slate-600 font-medium mt-1 flex items-center justify-between">
                    <span>{g.totalStays} Stays</span>
                    <span className="font-bold font-mono text-emerald-700">${g.lifetimeSpend.toLocaleString()}</span>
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
              <div className="w-14 h-14 rounded-2xl bg-purple-600 text-white font-bold text-xl flex items-center justify-center shadow-xs">
                {selectedGuest.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{selectedGuest.name}</h3>
                  {selectedGuest.isVip && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
                      <Crown className="w-3 h-3 text-amber-600" />
                      VIP Guest
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-3">
                  <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {selectedGuest.email}</span>
                  <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {selectedGuest.phone}</span>
                </div>
              </div>
            </div>

            <span className="text-xs font-bold px-3 py-1 bg-purple-100 text-purple-800 rounded-xl self-start sm:self-center">
              {selectedGuest.tier} Member
            </span>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-slate-400 block text-[11px]">Lifetime Spend</span>
              <span className="font-bold font-mono text-base text-emerald-700">${selectedGuest.lifetimeSpend.toLocaleString()}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-slate-400 block text-[11px]">Completed Stays</span>
              <span className="font-bold text-base text-slate-900">{selectedGuest.totalStays} Stays</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-slate-400 block text-[11px]">Corporate Account</span>
              <span className="font-semibold text-slate-800 truncate block">{selectedGuest.company.split('(')[0]}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-slate-400 block text-[11px]">Last Stay Date</span>
              <span className="font-medium text-slate-800 block truncate">{selectedGuest.lastStay}</span>
            </div>
          </div>

          {/* Preferences */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Guest Hospitality Preferences</h4>
            <div className="p-4 bg-amber-50/60 rounded-xl border border-amber-200 text-xs text-amber-950 leading-relaxed font-medium">
              {selectedGuest.preferences}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2 text-xs">
            <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 font-semibold">
              Edit Profile
            </button>
            <button className="px-3.5 py-1.5 bg-purple-600 text-white rounded-lg font-bold hover:bg-purple-700 shadow-2xs">
              Open Direct Reservation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
