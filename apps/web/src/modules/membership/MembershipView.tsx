import React, { useState, useEffect } from 'react';
import {
  CreditCard,
  Award,
  QrCode,
  Plus,
  Search,
  ShieldCheck,
  Gift,
  CheckCircle2,
  X,
  Printer,
  Sparkles,
  Edit2,
  Trash2,
  Coins,
  ChevronRight,
  BedDouble,
  Tag,
  Download,
  Phone,
  Copy,
  Percent,
  Utensils,
  Receipt,
  Check,
} from 'lucide-react';
import { MemberRecord } from '../../types';

const INITIAL_MEMBERS: MemberRecord[] = [
  {
    id: 'm-1',
    memberNumber: 'MEM-901',
    name: 'Eleanor Vance',
    email: 'eleanor.vance@acme.corp',
    phone: '+1 555-234-8901',
    tier: 'PLATINUM',
    plan: 'Grand Platinum Annual',
    pointsBalance: 4250,
    status: 'ACTIVE',
    expiryDate: '2027-11-15',
    vouchersCount: 4,
  },
  {
    id: 'm-2',
    memberNumber: 'MEM-902',
    name: 'Marcus Sterling',
    email: 'm.sterling@globalfin.io',
    phone: '+44 7700 900142',
    tier: 'GOLD',
    plan: 'Executive Gold Suite Pass',
    pointsBalance: 1820,
    status: 'ACTIVE',
    expiryDate: '2027-05-10',
    vouchersCount: 2,
  },
  {
    id: 'm-3',
    memberNumber: 'MEM-903',
    name: 'Dr. Sophia Reyes',
    email: 'sophia.reyes@biotech.org',
    phone: '+1 555-891-3421',
    tier: 'SILVER',
    plan: 'Dining & Spa Silver',
    pointsBalance: 650,
    status: 'ACTIVE',
    expiryDate: '2027-02-28',
    vouchersCount: 1,
  },
  {
    id: 'm-4',
    memberNumber: 'MEM-904',
    name: 'Alexander Wright',
    email: 'a.wright@wrightventures.com',
    phone: '+1 555-441-9032',
    tier: 'PLATINUM',
    plan: 'Founder VIP Lifetime',
    pointsBalance: 9800,
    status: 'ACTIVE',
    expiryDate: '2030-12-31',
    vouchersCount: 8,
  },
  {
    id: 'm-5',
    memberNumber: 'MEM-905',
    name: 'harsha',
    email: 'harsha@aurastays.com',
    phone: '+91 98765 43210',
    tier: 'PLATINUM',
    plan: 'VIP Royal Platinum Pass',
    pointsBalance: 5000,
    status: 'ACTIVE',
    expiryDate: '2028-12-31',
    vouchersCount: 5,
  },
];

export const MembershipView: React.FC = () => {
  const [members, setMembers] = useState<MemberRecord[]>(() => {
    const saved = localStorage.getItem('aurastays_members');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_MEMBERS;
  });

  const [search, setSearch] = useState('');
  const [selectedMember, setSelectedMember] = useState<MemberRecord | null>(null);
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [editingPointsMember, setEditingPointsMember] = useState<MemberRecord | null>(null);
  const [pointsDelta, setPointsDelta] = useState<number>(500);
  const [pointsReason, setPointsReason] = useState('Welcome Loyalty Reward');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [adminSubTab, setAdminSubTab] = useState<'directory' | 'stays' | 'offers'>('directory');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // New Membership Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tier: 'PLATINUM' as 'SILVER' | 'GOLD' | 'PLATINUM',
    plan: 'Grand Platinum Annual',
    initialPoints: 1000,
    vouchersCount: 3,
    validityYears: 2,
  });

  useEffect(() => {
    localStorage.setItem('aurastays_members', JSON.stringify(members));
  }, [members]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleOpenIssueModal = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      tier: 'PLATINUM',
      plan: 'Grand Platinum Annual',
      initialPoints: 1000,
      vouchersCount: 3,
      validityYears: 2,
    });
    setIsIssueModalOpen(true);
  };

  const handleTierChange = (newTier: 'SILVER' | 'GOLD' | 'PLATINUM') => {
    let plan = 'Dining & Spa Silver';
    let points = 500;
    let vouchers = 1;

    if (newTier === 'GOLD') {
      plan = 'Executive Gold Suite Pass';
      points = 1500;
      vouchers = 3;
    } else if (newTier === 'PLATINUM') {
      plan = 'Grand Platinum VIP Annual';
      points = 2500;
      vouchers = 5;
    }

    setFormData((prev) => ({
      ...prev,
      tier: newTier,
      plan,
      initialPoints: points,
      vouchersCount: vouchers,
    }));
  };

  const handleSaveMembership = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;

    const expiry = new Date();
    expiry.setFullYear(expiry.getFullYear() + formData.validityYears);
    const expiryStr = expiry.toISOString().split('T')[0];

    const newMemberNum = `MEM-${Math.floor(900 + Math.random() * 99)}`;

    const newMember: MemberRecord = {
      id: `m-${Date.now()}`,
      memberNumber: newMemberNum,
      name: formData.name,
      email: formData.email,
      phone: formData.phone || '+1 555-000-0000',
      tier: formData.tier,
      plan: formData.plan,
      pointsBalance: Number(formData.initialPoints),
      status: 'ACTIVE',
      expiryDate: expiryStr,
      vouchersCount: Number(formData.vouchersCount),
    };

    setMembers((prev) => [newMember, ...prev]);
    setIsIssueModalOpen(false);
    showToast(
      `🎉 Membership ${newMemberNum} successfully issued to ${newMember.name} with ${newMember.pointsBalance} loyalty points!`
    );
  };

  const handleAdjustPoints = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPointsMember) return;

    const newBalance = Math.max(0, editingPointsMember.pointsBalance + pointsDelta);
    setMembers((prev) =>
      prev.map((m) =>
        m.id === editingPointsMember.id ? { ...m, pointsBalance: newBalance } : m
      )
    );
    showToast(
      `Points balance for ${editingPointsMember.name} adjusted by ${pointsDelta > 0 ? `+${pointsDelta}` : pointsDelta} pts (${pointsReason}).`
    );
    setEditingPointsMember(null);
  };

  const filteredMembers = members.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.memberNumber.toLowerCase().includes(search.toLowerCase()) ||
      m.tier.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase())
  );

  const silverCount = members.filter((m) => m.tier === 'SILVER').length;
  const goldCount = members.filter((m) => m.tier === 'GOLD').length;
  const platinumCount = members.filter((m) => m.tier === 'PLATINUM').length;

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Banner Header */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/80 px-2.5 py-0.5 rounded-full border border-blue-200/80 dark:border-blue-800">
              Loyalty & Privileges
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              • Integrated with FIFO Room Bookings
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            Loyalty Programs, Tiers & Points Ledger
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tier qualification, append-only points transactions, complimentary voucher awards, and instant digital VIP cards
          </p>
        </div>

        {/* Working Issue New Membership Button */}
        <button
          onClick={handleOpenIssueModal}
          className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-500/20 transition-all flex items-center gap-2 active:scale-[0.98] shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Issue New Membership</span>
        </button>
      </div>

      {/* Tier Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-700 dark:text-slate-300 text-sm">Silver Tier</span>
            <Award className="w-5 h-5 text-slate-400" />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            1.0x Point Multiplier • 10% F&B Discount
          </div>
          <div className="mt-3 text-lg font-bold text-slate-900 dark:text-white font-mono">
            {silverCount} Active Members
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-amber-200/70 dark:border-amber-900/40 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-amber-700 dark:text-amber-400 text-sm">Gold Tier</span>
            <Award className="w-5 h-5 text-amber-500" />
          </div>
          <div className="text-xs text-amber-600/80 dark:text-amber-400/80 mt-1">
            1.5x Points • 15% F&B • Late 2PM Checkout
          </div>
          <div className="mt-3 text-lg font-bold text-amber-800 dark:text-amber-300 font-mono">
            {goldCount} Active Members
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-blue-200/80 dark:border-blue-900/40 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-blue-700 dark:text-blue-400 text-sm">Platinum VIP Tier</span>
            <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="text-xs text-blue-600/80 dark:text-blue-300/80 mt-1">
            2.0x Points • 20% F&B • Suite Upgrade Annual
          </div>
          <div className="mt-3 text-lg font-bold text-blue-700 dark:text-blue-300 font-mono">
            {platinumCount} VIP Members
          </div>
        </div>
      </div>

      {/* Sub Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setAdminSubTab('directory')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
            adminSubTab === 'directory'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>Members Directory ({members.length})</span>
        </button>

        <button
          onClick={() => setAdminSubTab('stays')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
            adminSubTab === 'stays'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <BedDouble className="w-3.5 h-3.5" />
          <span>Member Stay Details & Folios (4 Stays)</span>
        </button>

        <button
          onClick={() => setAdminSubTab('offers')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
            adminSubTab === 'offers'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Loyalty Offers & Campaigns (6 Active)</span>
        </button>
      </div>

      {/* SUB-TAB 1: MEMBERS DIRECTORY */}
      {adminSubTab === 'directory' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Enrolled Members
              </h3>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {members.length} members
              </span>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search member, number, tier..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-slate-800">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50/90 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                  <th className="py-3 px-3.5">MEMBER DETAILS</th>
                  <th className="py-3 px-3">TIER & PLAN</th>
                  <th className="py-3 px-3">POINTS BALANCE</th>
                  <th className="py-3 px-3">VOUCHERS</th>
                  <th className="py-3 px-3">VALIDITY</th>
                  <th className="py-3 px-3.5 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredMembers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-slate-400 text-xs">
                      No members match "{search}".
                    </td>
                  </tr>
                ) : (
                  filteredMembers.map((m) => (
                    <tr
                      key={m.id}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3 px-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold flex items-center justify-center text-xs">
                            {m.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                              <span>{m.name}</span>
                              {m.name.toLowerCase() === 'harsha' && (
                                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                                  In-House Guest
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                              {m.memberNumber} • {m.email}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-3">
                        <span
                          className={`font-bold font-mono px-2 py-0.5 rounded-md text-[10px] ${
                            m.tier === 'PLATINUM'
                              ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                              : m.tier === 'GOLD'
                              ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          {m.tier}
                        </span>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {m.plan}
                        </div>
                      </td>

                      <td className="py-3 px-3">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold font-mono text-blue-600 dark:text-blue-400 text-sm">
                            {m.pointsBalance.toLocaleString()} pts
                          </span>
                          <button
                            onClick={() => {
                              setEditingPointsMember(m);
                              setPointsDelta(500);
                              setPointsReason('Stay Spend Reward');
                            }}
                            className="text-[10px] text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 underline font-semibold"
                          >
                            + Adjust
                          </button>
                        </div>
                      </td>

                      <td className="py-3 px-3">
                        <span className="inline-flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                          <Gift className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                          <span>{m.vouchersCount} Active</span>
                        </span>
                      </td>

                      <td className="py-3 px-3 text-slate-600 dark:text-slate-400 font-mono text-[11px]">
                        Valid till {m.expiryDate}
                      </td>

                      <td className="py-3 px-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => setSelectedMember(m)}
                            className="px-2.5 py-1 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900 border border-blue-200 dark:border-blue-800 font-bold rounded-lg text-xs transition-colors"
                          >
                            Digital Pass
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: MEMBER STAY DETAILS & IN-HOUSE BOOKINGS */}
      {adminSubTab === 'stays' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BedDouble className="w-4 h-4 text-blue-600" />
                <span>Member Stay Records & Room Folio Billing</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Live monitoring of all member check-ins, room categories, length of stay, and loyalty discounts applied.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-slate-800">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50/90 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                  <th className="py-3 px-4">MEMBER NAME & NUMBER</th>
                  <th className="py-3 px-3">ROOM ALLOCATION</th>
                  <th className="py-3 px-3">SCHEDULE & NIGHTS</th>
                  <th className="py-3 px-3">STATUS</th>
                  <th className="py-3 px-3">ROOM TARIFF & DISCOUNT</th>
                  <th className="py-3 px-3">F&B FOLIO</th>
                  <th className="py-3 px-4 text-right">POINTS ACCRUED</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {[
                  {
                    name: 'Eleanor Vance',
                    code: 'MEM-901',
                    tier: 'PLATINUM',
                    room: 'Suite 215',
                    cat: 'Single Room - Executive Suite',
                    dates: '22 Nov → 24 Nov 2026',
                    nights: 2,
                    status: 'IN_HOUSE',
                    tariff: 4800,
                    saved: 1200,
                    folio: 641,
                    points: 850,
                  },
                  {
                    name: 'harsha',
                    code: 'MEM-905',
                    tier: 'PLATINUM',
                    room: 'Room 101',
                    cat: 'Single Room - Standard Room',
                    dates: '22 Nov → 23 Nov 2026',
                    nights: 1,
                    status: 'IN_HOUSE',
                    tariff: 1800,
                    saved: 360,
                    folio: 641,
                    points: 500,
                  },
                  {
                    name: 'Marcus Sterling',
                    code: 'MEM-902',
                    tier: 'GOLD',
                    room: 'Room 208',
                    cat: 'Double Room - Deluxe Room',
                    dates: '18 Nov → 20 Nov 2026',
                    nights: 2,
                    status: 'CHECKED_OUT',
                    tariff: 3400,
                    saved: 600,
                    folio: 0,
                    points: 680,
                  },
                  {
                    name: 'Dr. Sophia Reyes',
                    code: 'MEM-903',
                    tier: 'SILVER',
                    room: 'Room 302',
                    cat: 'Single Room - Deluxe Room',
                    dates: '10 Nov → 12 Nov 2026',
                    nights: 2,
                    status: 'CHECKED_OUT',
                    tariff: 2400,
                    saved: 240,
                    folio: 0,
                    points: 480,
                  },
                ].map((s, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <span>{s.name}</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                          {s.tier}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono text-slate-400">{s.code}</div>
                    </td>

                    <td className="py-3 px-3">
                      <span className="font-bold font-mono text-blue-600 dark:text-blue-400">
                        {s.room}
                      </span>
                      <div className="text-[11px] text-slate-400 mt-0.5">{s.cat}</div>
                    </td>

                    <td className="py-3 px-3 text-slate-700 dark:text-slate-300">
                      <div>{s.dates}</div>
                      <div className="text-[11px] text-slate-400 font-medium">{s.nights} Nights Stay</div>
                    </td>

                    <td className="py-3 px-3">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          s.status === 'IN_HOUSE'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {s.status === 'IN_HOUSE' ? '🔴 ACTIVE IN-HOUSE' : 'COMPLETED'}
                      </span>
                    </td>

                    <td className="py-3 px-3">
                      <span className="font-mono font-bold text-slate-900 dark:text-white">
                        ₹{s.tariff.toLocaleString()}
                      </span>
                      <div className="text-[10px] text-emerald-600 dark:text-emerald-400">
                        Saved ₹{s.saved} ({s.tier === 'PLATINUM' ? '20%' : s.tier === 'GOLD' ? '15%' : '10%'} off)
                      </div>
                    </td>

                    <td className="py-3 px-3 font-mono font-bold text-slate-900 dark:text-white">
                      ₹{s.folio}.00
                    </td>

                    <td className="py-3 px-4 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      +{s.points} pts
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: LOYALTY OFFERS & CAMPAIGNS */}
      {adminSubTab === 'offers' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>Active Member Promotions & Campaign Registry</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Manage promotional coupon codes, discounts, dining packages, and loyalty point multipliers.
              </p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              6 Live Campaigns
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {[
              {
                code: 'WEEKEND30',
                title: '30% Weekend Suite Escape',
                desc: 'Flat 30% discount on Suite Room bookings + free breakfast for 2',
                badge: '30% OFF',
                badgeColor: 'bg-rose-500 text-white',
                eligible: 'All Club Members',
                valid: 'Until 31 Dec 2026',
              },
              {
                code: 'SWEETDINE',
                title: 'Complimentary Desserts & Coffee',
                desc: 'Free traditional desserts & filter coffee on ₹1,500 F&B spend',
                badge: 'FREE FOOD',
                badgeColor: 'bg-emerald-500 text-white',
                eligible: 'All Members',
                valid: 'Until 15 Nov 2027',
              },
              {
                code: 'RELAX40',
                title: '40% Ayurvedic Spa & Jacuzzi',
                desc: '40% off 90-min Signature Kerala Ayurvedic Abhyanga package',
                badge: '40% OFF',
                badgeColor: 'bg-purple-600 text-white',
                eligible: 'Gold & Platinum',
                valid: 'Until 28 Feb 2027',
              },
              {
                code: 'HIGHTEA',
                title: 'Unlimited High Tea & Coffee Bar',
                desc: 'Complimentary evening tea, coffee & snacks at Palm Court (4-6 PM)',
                badge: 'DAILY PASS',
                badgeColor: 'bg-amber-500 text-white',
                eligible: 'Gold & Platinum VIP',
                valid: 'Until 15 Nov 2027',
              },
              {
                code: 'AIRCHAUFFEUR',
                title: 'Free Luxury Airport Chauffeur',
                desc: 'Round-trip executive sedan transfer on bookings of 2+ nights',
                badge: 'FREE CAR',
                badgeColor: 'bg-blue-600 text-white',
                eligible: 'Platinum VIP Only',
                valid: 'Until 31 Mar 2027',
              },
              {
                code: '3XPOINTS',
                title: '3X Loyalty Points Multiplier',
                desc: 'Triple point accrual on all In-Room Dining & Room Service spend',
                badge: '3X POINTS',
                badgeColor: 'bg-indigo-600 text-white',
                eligible: 'All Enrolled Members',
                valid: 'Until 31 Dec 2026',
              },
            ].map((c, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${c.badgeColor}`}>
                    {c.badge}
                  </span>
                  <span className="font-mono font-bold text-xs px-2 py-0.5 rounded-lg bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                    {c.code}
                  </span>
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">{c.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{c.desc}</p>
                </div>

                <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Eligible: <strong>{c.eligible}</strong></span>
                  <span className="font-mono">{c.valid}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Issue New Membership Modal */}
      {isIssueModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/50">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-xs">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Issue New Loyalty Membership
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Enroll guest into AURAStays Luxury Club tier program
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsIssueModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMembership} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Member Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Harsha Vardhan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="harsha@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block font-semibold text-slate-700 dark:text-slate-300">
                      Mobile Number (10 Digits)
                    </label>
                    <span className={`text-[10px] font-mono ${formData.phone.length === 10 ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-400'}`}>
                      {formData.phone.length}/10
                    </span>
                  </div>
                  <input
                    type="tel"
                    maxLength={10}
                    inputMode="numeric"
                    placeholder="Enter 10-digit mobile"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              {/* Tier Selection Pills */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Select Membership Tier
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['SILVER', 'GOLD', 'PLATINUM'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => handleTierChange(t)}
                      className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${
                        formData.tier === t
                          ? 'border-blue-500 bg-blue-50/70 dark:bg-blue-950/60 ring-2 ring-blue-500/20 font-bold text-blue-700 dark:text-blue-300'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                      }`}
                    >
                      <Award className="w-4 h-4" />
                      <span className="text-xs">{t}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Plan Title
                  </label>
                  <input
                    type="text"
                    value={formData.plan}
                    onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Welcome Bonus Points
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="100"
                    value={formData.initialPoints}
                    onChange={(e) =>
                      setFormData({ ...formData, initialPoints: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Complimentary Vouchers
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    value={formData.vouchersCount}
                    onChange={(e) =>
                      setFormData({ ...formData, vouchersCount: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Validity Duration
                  </label>
                  <select
                    value={formData.validityYears}
                    onChange={(e) =>
                      setFormData({ ...formData, validityYears: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value={1}>1 Year Validity</option>
                    <option value={2}>2 Years Validity</option>
                    <option value={5}>5 Years (Executive VIP)</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsIssueModalOpen(false)}
                  className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-bold shadow-md shadow-indigo-500/20 transition-all flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Issue & Activate Pass</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Adjust Points Modal */}
      {editingPointsMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-sm w-full p-5 space-y-4">
            <div className="flex items-center justify-between border-b pb-3 border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                Adjust Points Balance
              </h3>
              <button
                onClick={() => setEditingPointsMember(null)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAdjustPoints} className="space-y-3 text-xs">
              <div>
                <span className="text-slate-500 block">Member:</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {editingPointsMember.name} ({editingPointsMember.memberNumber})
                </span>
                <span className="text-blue-600 block mt-0.5 font-mono">
                  Current: {editingPointsMember.pointsBalance} pts
                </span>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Points Adjustment (+/-)
                </label>
                <input
                  type="number"
                  step="50"
                  value={pointsDelta}
                  onChange={(e) => setPointsDelta(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border rounded-xl font-mono text-sm"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Adjustment Reason
                </label>
                <input
                  type="text"
                  value={pointsReason}
                  onChange={(e) => setPointsReason(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border rounded-xl"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingPointsMember(null)}
                  className="px-3 py-1.5 border rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-blue-600 text-white rounded-lg font-bold"
                >
                  Save Points
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Digital Member Card Preview Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-700 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-blue-400">
                  AURAStays Luxury Club
                </div>
                <div className="text-lg font-bold tracking-tight">{selectedMember.plan}</div>
              </div>
              <Award className="w-7 h-7 text-amber-400" />
            </div>

            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-md flex items-center justify-between">
              <div>
                <div className="text-[10px] text-slate-400 uppercase">Cardholder</div>
                <div className="font-bold text-base">{selectedMember.name}</div>
                <div className="text-xs font-mono text-blue-300 mt-1">
                  {selectedMember.memberNumber} • {selectedMember.tier}
                </div>
              </div>
              <div className="w-16 h-16 bg-white p-1 rounded-xl flex items-center justify-center text-slate-900">
                <QrCode className="w-14 h-14" />
              </div>
            </div>

            <div className="flex justify-between items-center text-xs pt-1">
              <div>
                <span className="text-slate-400 block text-[10px]">Points Balance</span>
                <span className="font-bold font-mono text-blue-400 text-sm">
                  {selectedMember.pointsBalance.toLocaleString()} pts
                </span>
              </div>
              <div className="text-right">
                <span className="text-slate-400 block text-[10px]">Tier Expiry</span>
                <span className="font-mono">{selectedMember.expiryDate}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => window.print()}
                className="w-1/2 py-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Card</span>
              </button>
              <button
                onClick={() => setSelectedMember(null)}
                className="w-1/2 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-colors"
              >
                Close Pass
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
