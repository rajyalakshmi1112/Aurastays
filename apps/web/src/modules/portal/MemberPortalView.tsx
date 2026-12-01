import { useState } from 'react';
import {
  UserCheck,
  Award,
  QrCode,
  Gift,
  Calendar,
  CreditCard,
  LogOut,
  BedDouble,
  Phone,
  Sparkles,
  CheckCircle2,
  Clock,
  Tag,
  Copy,
  Download,
  Utensils,
  Coffee,
  Car,
  HeartPulse,
  Percent,
  Receipt,
  ShieldCheck,
  Check,
  ChevronRight,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { ThemeToggle } from '../../components/ThemeToggle';
import { copyToClipboard } from '../../utils/clipboard';

interface MemberPortalViewProps {
  memberData?: {
    id?: string;
    name: string;
    mobile?: string;
    email?: string;
    tier?: 'SILVER' | 'GOLD' | 'PLATINUM';
    memberNumber?: string;
    pointsBalance?: number;
  };
  onLogout: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

interface MemberStayRecord {
  id: string;
  bookingRef: string;
  roomNumber: string;
  roomCategory: string;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  status: 'ACTIVE_STAY' | 'COMPLETED' | 'UPCOMING';
  ratePerNight: number;
  totalTariff: number;
  discountApplied: number;
  folioBalance: number;
  keyCard: string;
  pointsEarned: number;
  inclusions: string[];
}

interface MemberOffer {
  id: string;
  code: string;
  title: string;
  tagline: string;
  badge: string;
  badgeColor: string;
  discountValue: string;
  category: 'STAY' | 'DINING' | 'SPA' | 'POINTS' | 'TRAVEL';
  validThrough: string;
  description: string;
  terms: string;
}

export const MemberPortalView = ({
  memberData = {
    name: 'Eleanor Vance',
    mobile: '9876543210',
    email: 'eleanor.vance@acme.corp',
    tier: 'PLATINUM',
    memberNumber: 'MEM-901',
    pointsBalance: 4250,
  },
  onLogout,
  theme,
  onToggleTheme,
}: MemberPortalViewProps) => {
  const [activeTab, setActiveTab] = useState<'stays' | 'offers' | 'benefits' | 'book' | 'points'>('stays');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const tierDiscount =
    memberData.tier === 'PLATINUM' ? '20%' : memberData.tier === 'GOLD' ? '15%' : '10%';

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopyCode = (code: string) => {
    void copyToClipboard(code);
    setCopiedCode(code);
    showToast(`Promo code ${code} copied to clipboard!`);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const handleBookRoom = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => setBookingSuccess(false), 4000);
  };

  // Active and past stays for this member
  const isHarsha = memberData.name.toLowerCase().includes('harsha');
  const activeStay: MemberStayRecord = {
    id: 'stay-current',
    bookingRef: isHarsha ? 'RES-202611-101' : 'RES-202611-901',
    roomNumber: isHarsha ? '101' : '215',
    roomCategory: isHarsha ? 'Single Room - Standard Room' : 'Single Room - Executive Suite',
    checkInDate: '22 Nov 2026, 14:00 IST',
    checkOutDate: '24 Nov 2026, 11:00 IST (2:00 PM Late Checkout)',
    nights: 2,
    status: 'ACTIVE_STAY',
    ratePerNight: isHarsha ? 1800 : 3000,
    totalTariff: isHarsha ? 3600 : 4800,
    discountApplied: isHarsha ? 720 : 1200,
    folioBalance: 641,
    keyCard: isHarsha ? 'K-101' : 'K-215',
    pointsEarned: 850,
    inclusions: [
      'Complimentary Buffet Breakfast at The Spice Pavilion',
      'Executive Club Lounge Access (Tea & Coffee)',
      'Guaranteed 2:00 PM Late Checkout',
      'High-Speed Wi-Fi & Smart Room Controls',
    ],
  };

  const pastStays: MemberStayRecord[] = [
    {
      id: 'stay-past-1',
      bookingRef: 'RES-202610-482',
      roomNumber: '302',
      roomCategory: 'Single Room - Deluxe Room',
      checkInDate: '14 Oct 2026',
      checkOutDate: '16 Oct 2026',
      nights: 2,
      status: 'COMPLETED',
      ratePerNight: 2400,
      totalTariff: 3840,
      discountApplied: 960,
      folioBalance: 0,
      keyCard: 'K-302',
      pointsEarned: 760,
      inclusions: ['Breakfast Buffet', 'Wi-Fi', 'Garden View'],
    },
    {
      id: 'stay-past-2',
      bookingRef: 'RES-202609-119',
      roomNumber: '402',
      roomCategory: 'Single Room - Suite Room',
      checkInDate: '02 Sep 2026',
      checkOutDate: '05 Sep 2026',
      nights: 3,
      status: 'COMPLETED',
      ratePerNight: 4500,
      totalTariff: 10800,
      discountApplied: 2700,
      folioBalance: 0,
      keyCard: 'K-402',
      pointsEarned: 2150,
      inclusions: ['Butler Call', 'Airport Transfer', 'Spa Pass'],
    },
    {
      id: 'stay-past-3',
      bookingRef: 'RES-202606-882',
      roomNumber: '105',
      roomCategory: 'Double Room - Standard Room',
      checkInDate: '18 Jun 2026',
      checkOutDate: '20 Jun 2026',
      nights: 2,
      status: 'COMPLETED',
      ratePerNight: 2600,
      totalTariff: 4160,
      discountApplied: 1040,
      folioBalance: 0,
      keyCard: 'K-105',
      pointsEarned: 820,
      inclusions: ['Breakfast Included', 'Late Checkout'],
    },
  ];

  // Exclusive Member Offers
  const memberOffers: MemberOffer[] = [
    {
      id: 'off-1',
      code: 'WEEKEND30',
      title: '30% Weekend Luxury Suite Escape',
      tagline: 'Flat 30% discount on Suite & Executive Room bookings',
      badge: '30% OFF',
      badgeColor: 'bg-rose-500 text-white',
      discountValue: '30% Discount',
      category: 'STAY',
      validThrough: 'Valid through 31 Dec 2026',
      description: 'Book a 2-night weekend stay in any Suite or Executive room and enjoy a flat 30% off standard tariffs plus complimentary chef breakfast for 2.',
      terms: 'Applicable on Friday to Sunday check-ins. Direct member booking only.',
    },
    {
      id: 'off-2',
      code: 'SWEETDINE',
      title: "Chef's Grand Dining Feast & Complimentary Desserts",
      tagline: 'Free Traditional Desserts & Coffee on orders above ₹1,500',
      badge: 'COMPLIMENTARY',
      badgeColor: 'bg-emerald-500 text-white',
      discountValue: 'Free Desserts & Coffee',
      category: 'DINING',
      validThrough: 'Valid through 15 Nov 2027',
      description: 'Dine at The Spice Pavilion or order In-Room Dining above ₹1,500 and receive 2 complimentary traditional Desserts (Rasmalai / Gulab Jamun) and Artisanal Coffee.',
      terms: 'Valid on both Dine-In and In-Room Dining room service orders.',
    },
    {
      id: 'off-3',
      code: 'RELAX40',
      title: '40% Ayurvedic Spa & Lotus Jacuzzi Soak',
      tagline: 'Signature 90-min Kerala Ayurvedic Therapy Package',
      badge: '40% OFF',
      badgeColor: 'bg-blue-600 text-white',
      discountValue: '40% Spa Voucher',
      category: 'SPA',
      validThrough: 'Valid through 28 Feb 2027',
      description: 'Pamper yourself at the Lotus Ayurvedic Spa. Includes a 90-minute customized herbal Abhyanga massage, steam bath, and private Jacuzzi soak.',
      terms: 'Prior 2-hour appointment booking required at the spa reception.',
    },
    {
      id: 'off-4',
      code: 'HIGHTEA',
      title: 'Unlimited High Tea & Coffee Bar Privilege',
      tagline: 'Complimentary Evening Tea & Coffee (4:00 PM - 6:00 PM)',
      badge: 'MEMBER PRIVILEGE',
      badgeColor: 'bg-amber-500 text-white',
      discountValue: 'Free Daily High Tea',
      category: 'DINING',
      validThrough: 'Valid through 15 Nov 2027',
      description: 'Present your digital member pass at The Palm Court & Cafe between 4:00 PM and 6:00 PM daily for unlimited Masala Chai, Filter Coffee, and hot evening snacks.',
      terms: 'Exclusive to Gold & Platinum members and 1 registered guest.',
    },
    {
      id: 'off-5',
      code: 'AIRCHAUFFEUR',
      title: 'Complimentary Luxury Airport Chauffeur Transfer',
      tagline: 'Free round-trip luxury sedan transfer for 2+ night stays',
      badge: 'FREE TRANSFER',
      badgeColor: 'bg-blue-600 text-white',
      discountValue: '100% Free Transfer',
      category: 'TRAVEL',
      validThrough: 'Valid through 31 Mar 2027',
      description: 'Enjoy door-to-door luxury airport pickup and drop-off in our executive sedan. Our uniformed chauffeur greets you at arrivals.',
      terms: 'Requires minimum 2 nights stay booking. Share flight details 24h prior.',
    },
    {
      id: 'off-6',
      code: '3XPOINTS',
      title: '3X Loyalty Points Multiplier on In-Room Dining',
      tagline: 'Earn 3x points on all food, desserts & beverages',
      badge: '3X ACCELERATOR',
      badgeColor: 'bg-indigo-600 text-white',
      discountValue: '3X Reward Points',
      category: 'POINTS',
      validThrough: 'Valid through 31 Dec 2026',
      description: 'Triple your reward earnings! Every ₹100 spent on In-Room Dining and restaurant meals automatically earns 3X bonus loyalty points.',
      terms: 'Points automatically credited to your points balance upon checkout.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-4 sm:p-6 lg:p-8 transition-colors duration-200">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed top-5 right-5 z-50 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-300" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Portal Header */}
        <header className="flex items-center justify-between pb-4 border-b border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-base shadow-xs">
              A
            </div>
            <div>
              <div className="font-bold text-slate-900 dark:text-white tracking-tight text-base leading-tight">
                AURAStays Member Portal
              </div>
              <div className="text-[10px] text-blue-700 dark:text-blue-400 font-semibold uppercase tracking-wider">
                Candidate Exclusive Access
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 border border-rose-200 dark:border-rose-900 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </header>

        {/* Welcome Member Hero Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-blue-900/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono tracking-wider uppercase bg-blue-500/20 text-blue-300 border border-blue-500/30">
              <Sparkles className="w-3 h-3 text-amber-400" />
              AURAStays Luxury Club
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-2">
              Welcome, {memberData.name}
            </h1>
            <p className="text-xs text-blue-200/80 mt-1 flex flex-wrap items-center gap-3">
              <span>Card: <strong className="text-white font-mono">{memberData.memberNumber}</strong></span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3" />
                {memberData.mobile}
              </span>
              <span>•</span>
              <span>Valid through <strong>15 Nov 2027</strong></span>
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 dark:bg-black/30 p-4 rounded-2xl backdrop-blur-md border border-white/10">
            <div className="w-12 h-12 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-blue-200">
                Reward Points
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-400">
                {(memberData.pointsBalance || 4250).toLocaleString()}
              </div>
              <div className="text-[10px] text-blue-300">
                {memberData.tier || 'PLATINUM'} Tier ({tierDiscount} Discount)
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs with Stay Details & Offers */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800 scrollbar-thin">
          <button
            onClick={() => setActiveTab('stays')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'stays'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <BedDouble className="w-3.5 h-3.5" />
            <span>My Stay Details</span>
          </button>

          <button
            onClick={() => setActiveTab('offers')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'offers'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Tag className="w-3.5 h-3.5" />
            <span>Exclusive Offers ({memberOffers.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('benefits')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'benefits'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Gift className="w-3.5 h-3.5" />
            <span>Privileges & Vouchers</span>
          </button>

          <button
            onClick={() => setActiveTab('book')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'book'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Direct Room Booking</span>
          </button>

          <button
            onClick={() => setActiveTab('points')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'points'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Receipt className="w-3.5 h-3.5" />
            <span>Points History</span>
          </button>
        </div>

        {/* TAB 1: MY STAY DETAILS */}
        {activeTab === 'stays' && (
          <div className="space-y-6">
            {/* Active / Current Stay Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-blue-200 dark:border-blue-900/50 p-6 sm:p-7 shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                      <span>ACTIVE IN-HOUSE STAY</span>
                    </span>
                    <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-bold">
                      {activeStay.bookingRef}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    Room {activeStay.roomNumber} • {activeStay.roomCategory}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <div className="text-[10px] uppercase font-bold text-slate-400">Total Stay Tariff</div>
                    <div className="text-xl font-bold font-mono text-slate-900 dark:text-white">
                      ₹{activeStay.totalTariff.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                      Saved ₹{activeStay.discountApplied} ({tierDiscount} off)
                    </div>
                  </div>
                </div>
              </div>

              {/* Stay Timeline and Key Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Check-In</span>
                  <strong className="text-slate-900 dark:text-white block mt-0.5 font-medium">
                    {activeStay.checkInDate}
                  </strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Check-Out</span>
                  <strong className="text-slate-900 dark:text-white block mt-0.5 font-medium">
                    {activeStay.checkOutDate}
                  </strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Digital Door Key</span>
                  <strong className="font-mono text-blue-700 dark:text-blue-300 block mt-0.5 font-bold">
                    Passcode: {activeStay.keyCard} (Active)
                  </strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Current Folio (F&B)</span>
                  <strong className="font-mono text-rose-600 dark:text-rose-400 block mt-0.5 font-bold">
                    ₹{activeStay.folioBalance}.00 Billed
                  </strong>
                </div>
              </div>

              {/* Inclusions & Privileges for this stay */}
              <div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2">
                  Your VIP Stay Inclusions & Amenities:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {activeStay.inclusions.map((inc, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="text-slate-500 text-[11px]">
                  Points to be earned upon checkout: <strong className="text-emerald-600 dark:text-emerald-400">+{activeStay.pointsEarned} pts</strong>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => showToast(`Room Service Order request queued for Room ${activeStay.roomNumber}!`)}
                    className="px-3.5 py-2 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 rounded-xl font-bold hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors flex items-center gap-1.5"
                  >
                    <Utensils className="w-3.5 h-3.5" />
                    <span>Order In-Room Dining</span>
                  </button>
                  <button
                    onClick={() => showToast(`Stay Summary & Invoice PDF generated for ${activeStay.bookingRef}`)}
                    className="px-3.5 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-semibold transition-colors flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Stay Folio</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Past Stay History */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Past Stay History & Invoices
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Previous hotel visits, room folios, points accrued, and tax bills
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {pastStays.length} Completed Stays
                </span>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50/90 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                      <th className="py-3 px-4">DATES & BOOKING REF</th>
                      <th className="py-3 px-3">ROOM & CATEGORY</th>
                      <th className="py-3 px-3">DURATION</th>
                      <th className="py-3 px-3">TOTAL PAID</th>
                      <th className="py-3 px-3">POINTS ACCRUED</th>
                      <th className="py-3 px-4 text-right">INVOICE</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {pastStays.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-900 dark:text-white">
                            {s.checkInDate} &rarr; {s.checkOutDate}
                          </div>
                          <div className="font-mono text-[11px] text-blue-600 dark:text-blue-400 mt-0.5">
                            {s.bookingRef}
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <span className="font-bold text-slate-900 dark:text-white font-mono">
                            Room {s.roomNumber}
                          </span>
                          <div className="text-[11px] text-slate-400 mt-0.5">{s.roomCategory}</div>
                        </td>

                        <td className="py-3 px-3 text-slate-600 dark:text-slate-300 font-medium">
                          {s.nights} Nights
                        </td>

                        <td className="py-3 px-3">
                          <span className="font-mono font-bold text-slate-900 dark:text-white">
                            ₹{s.totalTariff.toLocaleString()}
                          </span>
                          <div className="text-[10px] text-emerald-600 dark:text-emerald-400">
                            Saved ₹{s.discountApplied}
                          </div>
                        </td>

                        <td className="py-3 px-3 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                          +{s.pointsEarned} pts
                        </td>

                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => showToast(`Downloading tax invoice for ${s.bookingRef}...`)}
                            className="px-2.5 py-1 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors"
                          >
                            <Download className="w-3 h-3" />
                            <span>PDF Bill</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: EXCLUSIVE OFFERS & PROMOTIONS */}
        {activeTab === 'offers' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 text-white p-6 rounded-3xl shadow-lg border border-blue-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  EXCLUSIVE MEMBER BENEFITS
                </span>
                <h2 className="text-xl font-bold tracking-tight mt-1.5">
                  Handcrafted Offers & Loyalty Privileges
                </h2>
                <p className="text-xs text-blue-200/80 mt-0.5">
                  Redeem coupons for room upgrades, free gourmet dining, Ayurvedic spa packages, and 3X points accelerators.
                </p>
              </div>

              <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 text-center shrink-0">
                <div className="text-[10px] uppercase text-blue-200">Your Tier Perk</div>
                <div className="text-lg font-bold font-mono text-amber-300">
                  {tierDiscount} Flat Discount
                </div>
              </div>
            </div>

            {/* Offers Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {memberOffers.map((offer) => {
                const isCopied = copiedCode === offer.code;

                return (
                  <div
                    key={offer.id}
                    className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:border-blue-300 dark:hover:border-blue-800 transition-all flex flex-col justify-between space-y-4 group"
                  >
                    <div>
                      {/* Top Badge & Category */}
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${offer.badgeColor}`}
                        >
                          {offer.badge}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">
                          {offer.validThrough}
                        </span>
                      </div>

                      {/* Title & Tagline */}
                      <h3 className="text-base font-bold text-slate-900 dark:text-white mt-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {offer.title}
                      </h3>
                      <p className="text-xs text-blue-700 dark:text-blue-400 font-semibold mt-0.5">
                        {offer.tagline}
                      </p>

                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        {offer.description}
                      </p>

                      <div className="text-[11px] text-slate-400 mt-2 italic">
                        Note: {offer.terms}
                      </div>
                    </div>

                    {/* Bottom Promo Code Row */}
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-400 font-semibold">Promo Code:</span>
                        <span className="font-mono font-bold text-xs px-2.5 py-1 rounded-xl bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                          {offer.code}
                        </span>
                      </div>

                      <button
                        onClick={() => handleCopyCode(offer.code)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                          isCopied
                            ? 'bg-emerald-600 text-white'
                            : 'bg-blue-600 hover:bg-blue-700 text-white shadow-2xs'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Applied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Apply Offer</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: PRIVILEGES & VOUCHERS */}
        {activeTab === 'benefits' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Digital Pass Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs flex flex-col items-center text-center space-y-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Digital Pass (Touchscreen QR)
              </span>
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner">
                <QrCode className="w-36 h-36 text-slate-900 dark:text-white" />
              </div>
              <div className="font-mono font-bold text-xs text-blue-700 dark:text-blue-400">
                {memberData.memberNumber}-{memberData.tier || 'PLATINUM'}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Present this QR code at hotel restaurants, bar cellar, or spa for instant member discounts.
              </p>
            </div>

            {/* Vouchers & Privileges */}
            <div className="md:col-span-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                  <Gift className="w-4 h-4 text-blue-600" />
                  Your Active Privileges & Vouchers
                </h3>
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                  {tierDiscount} Discount Applied
                </span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    title: `${tierDiscount} Dining Privilege`,
                    outlet: 'The Spice Pavilion & Bar Cellar',
                    code: 'MEMBER-FNB-DISC',
                    expires: '15 Nov 2027',
                  },
                  {
                    title: 'Complimentary Suite Upgrade',
                    outlet: 'Subject to availability upon arrival check-in',
                    code: 'UPGRADE-PLAT-01',
                    expires: '31 Dec 2026',
                  },
                  {
                    title: 'Guaranteed 2:00 PM Late Checkout',
                    outlet: 'Valid on all direct room bookings',
                    code: 'LATE-CHECKOUT-OK',
                    expires: '15 Nov 2027',
                  },
                  {
                    title: '₹4,000 Lotus Spa & Wellness Voucher',
                    outlet: 'Signature Ayurvedic Wellness treatments',
                    code: 'SPA-VOUCH-4000',
                    expires: '28 Feb 2027',
                  },
                ].map((v, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{v.title}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">{v.outlet}</div>
                    </div>
                    <div className="text-right">
                      <span className="font-mono font-bold text-[10px] bg-blue-50 dark:bg-blue-950 text-blue-800 dark:text-blue-300 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800">
                        {v.code}
                      </span>
                      <div className="text-[10px] text-slate-400 mt-0.5">Exp: {v.expires}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: DIRECT ROOM BOOKING FORM */}
        {activeTab === 'book' && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-4">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
                <BedDouble className="w-5 h-5 text-blue-600" />
                Book Your Member Stay with {tierDiscount} Preferred Rate
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Atomic reservation booking with auto-applied loyalty privileges and points accrual
              </p>
            </div>

            {bookingSuccess && (
              <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 rounded-xl text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Reservation request received! Your confirmation and room allocation have been queued.
              </div>
            )}

            <form onSubmit={handleBookRoom} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Select Room Category & Type
                  </label>
                  <select className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white text-xs font-semibold">
                    <option>Single Room - Deluxe Room (₹2,400 / nt with {tierDiscount} off)</option>
                    <option>Single Room - Executive Room (₹3,200 / nt with {tierDiscount} off)</option>
                    <option>Single Room - Suite Room (₹4,500 / nt with {tierDiscount} off)</option>
                    <option>Double Room - Deluxe Room (₹3,400 / nt with {tierDiscount} off)</option>
                    <option>Double Room - Executive Room (₹4,500 / nt with {tierDiscount} off)</option>
                    <option>Double Room - Suite Room (₹6,500 / nt with {tierDiscount} off)</option>
                    <option>Twin Sharing Room (₹2,800 / nt with {tierDiscount} off)</option>
                    <option>Triple Sharing Room (₹3,800 / nt with {tierDiscount} off)</option>
                    <option>Super Deluxe Room (₹5,200 / nt with {tierDiscount} off)</option>
                    <option>Family Room (₹7,500 / nt with {tierDiscount} off)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Preferred Check-In Date
                  </label>
                  <input
                    type="date"
                    defaultValue="2026-11-25"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Special Requests / Dietary Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="High floor, feather pillows, airport shuttle request..."
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
              >
                Confirm Member Booking
              </button>
            </form>
          </div>
        )}

        {/* TAB 5: POINTS LEDGER HISTORY */}
        {activeTab === 'points' && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Append-Only Points Ledger
            </h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {[
                { date: '22 Nov 2026', event: 'EARN', desc: 'Points accrued on active reservation RES-901', points: '+850 pts', balance: '4,250' },
                { date: '12 Oct 2026', event: 'REDEEM', desc: 'Redeemed voucher for The Spice Pavilion dinner', points: '-500 pts', balance: '3,400' },
                { date: '01 Sep 2026', event: 'EARN', desc: 'Annual Platinum Tier renewal bonus', points: '+1,500 pts', balance: '3,900' },
              ].map((entry, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">{entry.desc}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{entry.date} • {entry.event}</div>
                  </div>
                  <div className="text-right">
                    <div className={`font-mono font-bold text-sm ${entry.points.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {entry.points}
                    </div>
                    <div className="text-[10px] text-slate-400">Bal: {entry.balance}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
