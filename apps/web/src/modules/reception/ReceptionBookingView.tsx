import { useState, useEffect } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  Clock,
  CreditCard,
  User,
  Search,
  Plus,
  RefreshCw,
  X,
  Printer,
  ChevronRight,
  ShieldCheck,
  Building,
  ArrowRight,
  UserCheck,
  Hourglass,
  Check,
  Calendar,
  LogIn,
  LogOut,
} from 'lucide-react';
import {
  RoomSlotItem,
  ReceptionBookingRecord,
  ReceptionDashboardStats,
  CustomerType,
} from '../../types';
import { printBookingVoucher } from '../../utils/printVoucher';

interface MemberProfile {
  membershipId: string;
  name: string;
  phone: string;
  email: string;
  tier: 'SILVER' | 'GOLD' | 'PLATINUM';
  points: number;
  status: string;
  validUntil: string;
  totalStays: number;
}

interface ReceptionBookingViewProps {
  initialTab?: 'matrix' | 'bookings' | 'waiting';
  onNavigateToDashboard?: () => void;
  onBookingCreated?: () => void;
}

export const ReceptionBookingView: React.FC<ReceptionBookingViewProps> = ({
  initialTab = 'bookings',
  onNavigateToDashboard,
  onBookingCreated,
}) => {
  const [activeTab, setActiveTab] = useState<'matrix' | 'bookings' | 'waiting'>(initialTab);
  const [selectedDate, setSelectedDate] = useState<string>('2026-11-18');
  const [slots, setSlots] = useState<RoomSlotItem[]>([]);
  const [bookings, setBookings] = useState<ReceptionBookingRecord[]>([]);
  const [stats, setStats] = useState<ReceptionDashboardStats>({
    totalRooms: 110,
    activeDemoRooms: 10,
    availableRooms: 110,
    bookedRooms: 0,
    pendingRequests: 0,
    waitingQueue: 0,
    membershipBookings: 0,
    newCustomerBookings: 0,
    totalActiveBookings: 0,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');

  // Customer Room Booking Modal State
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedCustomerType, setSelectedCustomerType] = useState<CustomerType>('NEW_CUSTOMER');

  // Timing & Schedule State (Date, In Time, Out Time)
  const [bookingDateInput, setBookingDateInput] = useState<string>('2026-11-18');
  const [inTimeInput, setInTimeInput] = useState<string>('14:00');
  const [outTimeInput, setOutTimeInput] = useState<string>('11:00');

  // Member Search State
  const [memberIdInput, setMemberIdInput] = useState('MEM-901');
  const [verifiedMember, setVerifiedMember] = useState<MemberProfile | null>(null);
  const [memberLookupError, setMemberLookupError] = useState('');

  // New Customer Form State
  const [newCustName, setNewCustName] = useState('');
  const [newCustPhone, setNewCustPhone] = useState('');
  const [newCustEmail, setNewCustEmail] = useState('');
  const [newCustNotes, setNewCustNotes] = useState('');

  // Slot Selection
  const [selectedSlotForBooking, setSelectedSlotForBooking] = useState<RoomSlotItem | null>(null);
  const [bookingResult, setBookingResult] = useState<{
    booking: ReceptionBookingRecord | null;
    isAllocated: boolean;
    queuePosition: number;
    message: string;
  } | null>(null);

  // Fetch Dashboard & Slots Data
  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const [statsRes, slotsRes, bookingsRes] = await Promise.all([
        fetch(`http://localhost:5000/api/v1/reception/dashboard-stats`),
        fetch(`http://localhost:5000/api/v1/reception/slots?date=${selectedDate}`),
        fetch(`http://localhost:5000/api/v1/reception/bookings`),
      ]);

      if (statsRes.ok) {
        const d = await statsRes.json();
        if (d.success) setStats(d.data);
      }
      if (slotsRes.ok) {
        const d = await slotsRes.json();
        if (d.success) setSlots(d.data.slots);
      }
      if (bookingsRes.ok) {
        const d = await bookingsRes.json();
        if (d.success) setBookings(d.data);
      }
    } catch (e) {
      console.warn('API sync fallback or network error:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [selectedDate]);

  // Member Verification Action
  const handleVerifyMember = async () => {
    setMemberLookupError('');
    if (!memberIdInput.trim()) {
      setMemberLookupError('Please enter a Membership ID (e.g. MEM-901).');
      return;
    }
    try {
      const res = await fetch('http://localhost:5000/api/v1/reception/verify-member', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ membershipId: memberIdInput.trim() }),
      });
      const d = await res.json();
      if (d.success && d.data) {
        setVerifiedMember(d.data);
      } else {
        setMemberLookupError(d.message || 'Membership record not found.');
      }
    } catch {
      setMemberLookupError('Network error verifying membership.');
    }
  };

  // Submit FIFO Booking Request with Date, In Time, and Out Time
  const handleSubmitBooking = async () => {
    if (!selectedSlotForBooking) return;

    const payload = {
      customerType: selectedCustomerType,
      customerName:
        selectedCustomerType === 'MEMBERSHIP'
          ? verifiedMember?.name || 'Club Member'
          : newCustName.trim(),
      customerPhone:
        selectedCustomerType === 'MEMBERSHIP'
          ? verifiedMember?.phone || '9876543210'
          : newCustPhone.trim(),
      customerEmail:
        selectedCustomerType === 'MEMBERSHIP'
          ? verifiedMember?.email || ''
          : newCustEmail.trim(),
      membershipId:
        selectedCustomerType === 'MEMBERSHIP' ? verifiedMember?.membershipId : undefined,
      roomNumber: selectedSlotForBooking.roomNumber,
      timeSlotId: selectedSlotForBooking.timeSlotId,
      bookingDate: bookingDateInput || selectedDate,
      inTime: inTimeInput || selectedSlotForBooking.inTime || '14:00',
      outTime: outTimeInput || selectedSlotForBooking.outTime || '11:00',
      rate: selectedSlotForBooking.baseRate,
      notes: newCustNotes || 'Reception Counter Booking',
    };

    try {
      const res = await fetch('http://localhost:5000/api/v1/reception/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const d = await res.json();
      if (d.success) {
        setBookingResult({
          booking: d.data,
          isAllocated: d.isAllocated,
          queuePosition: d.queuePosition,
          message: d.message,
        });
        setBookingStep(4);
        setActiveTab('bookings');
        fetchDashboardData();
        if (onBookingCreated) {
          onBookingCreated();
        }
      } else {
        alert(d.message || 'Booking submission failed');
      }
    } catch (err: any) {
      alert('Error communicating with booking engine: ' + err.message);
    }
  };

  // Cancel Booking (Triggers FIFO Auto-reallocation)
  const handleCancelBooking = async (id: string) => {
    if (!confirm('Are you sure you want to cancel this booking? If a waiting list exists, the earliest customer in the FIFO queue will automatically be allocated this slot.')) {
      return;
    }
    try {
      const res = await fetch(`http://localhost:5000/api/v1/reception/bookings/${id}/cancel`, {
        method: 'POST',
      });
      const d = await res.json();
      if (d.success) {
        alert(d.message);
        fetchDashboardData();
      }
    } catch (e: any) {
      alert('Failed to cancel booking: ' + e.message);
    }
  };

  // Confirm Booking
  const handleConfirmBooking = async (id: string) => {
    try {
      const res = await fetch(`http://localhost:5000/api/v1/reception/bookings/${id}/confirm`, {
        method: 'POST',
      });
      const d = await res.json();
      if (d.success) {
        alert(d.message);
        fetchDashboardData();
      }
    } catch (e: any) {
      alert('Failed to confirm booking: ' + e.message);
    }
  };

  // Complete Booking
  const handleCompleteBooking = async (id: string) => {
    try {
      const res = await fetch(`http://localhost:5000/api/v1/reception/bookings/${id}/complete`, {
        method: 'POST',
      });
      const d = await res.json();
      if (d.success) {
        alert(d.message);
        fetchDashboardData();
      }
    } catch (e: any) {
      alert('Failed to complete booking: ' + e.message);
    }
  };

  // Filter Bookings Table
  const filteredBookings = bookings.filter((b) => {
    if (statusFilter !== 'ALL' && b.status !== statusFilter) return false;
    if (typeFilter !== 'ALL' && b.customerType !== typeFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = b.customerName.toLowerCase().includes(q);
      const matchRoom = b.roomNumber.includes(q);
      const matchRef = b.bookingRef.toLowerCase().includes(q);
      const matchMem = b.membershipId?.toLowerCase().includes(q);
      if (!matchName && !matchRoom && !matchRef && !matchMem) return false;
    }
    return true;
  });

  // Filter Waiting Queue
  const waitingQueueList = bookings
    .filter((b) => b.status === 'Waiting')
    .sort((a, b) => a.requestTimestamp - b.requestTimestamp);

  return (
    <div className="space-y-6">
      {/* Top Banner & Title */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 px-2.5 py-0.5 rounded-full border border-blue-200/60 dark:border-blue-800 flex items-center gap-1.5">
              <CalendarClock className="w-3.5 h-3.5" />
              FIFO Engine Active
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Strict First-In First-Out Room Allocation
            </span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-1.5 tracking-tight">
            Room Booking & Reception Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time room slot matrix, automated FIFO waitlist promotion, and unified Member & Walk-In intake
          </p>
        </div>

        {/* Date Selector & Primary Action */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Booking Date:</span>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setBookingDateInput(e.target.value);
              }}
              className="text-xs font-bold bg-transparent text-slate-800 dark:text-white focus:outline-none"
            />
          </div>

          <button
            onClick={() => fetchDashboardData()}
            title="Refresh Slots & Queue"
            className="p-2 text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>

          <button
            onClick={() => {
              setSelectedSlotForBooking(null);
              setBookingDateInput(selectedDate);
              setInTimeInput('14:00');
              setOutTimeInput('11:00');
              setBookingStep(1);
              setBookingResult(null);
              setIsBookingModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-500/20 transition-all active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            <span>Book Room (FIFO)</span>
          </button>
        </div>
      </div>

      {/* KPI Statistic Cards (7 Specified Metrics) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {/* 1. Total Rooms */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Total Rooms
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {stats.totalRooms}
          </div>
          <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">10 Active Demo Keys</div>
        </div>

        {/* 2. Available Rooms */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            Available Slots
          </div>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">
            {slots.filter((s) => s.status === 'Available').length}
          </div>
          <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">Instant Allocation</div>
        </div>

        {/* 3. Booked Rooms */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
            Booked Slots
          </div>
          <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mt-1">
            {slots.filter((s) => s.status === 'Confirmed').length}
          </div>
          <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">Active Room Holds</div>
        </div>

        {/* 4. Pending Booking Requests */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
            Pending Intake
          </div>
          <div className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">
            {bookings.filter((b) => b.status === 'Pending').length}
          </div>
          <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">Awaiting Check-in</div>
        </div>

        {/* 5. FIFO Waiting Queue */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
            Waiting Queue
          </div>
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mt-1">
            {waitingQueueList.length}
          </div>
          <div className="text-[10px] text-purple-500 dark:text-purple-400 font-semibold mt-1">
            FIFO Prioritized
          </div>
        </div>

        {/* 6. Membership Customer Bookings */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-semibold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
            Member Bookings
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {bookings.filter((b) => b.customerType === 'MEMBERSHIP' && b.status !== 'Cancelled').length}
          </div>
          <div className="text-[10px] text-teal-600 dark:text-teal-400 font-medium mt-1">Loyalty Tier Privileges</div>
        </div>

        {/* 7. New Customer Bookings */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            New Customers
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {bookings.filter((b) => b.customerType === 'NEW_CUSTOMER' && b.status !== 'Cancelled').length}
          </div>
          <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">Non-Member Registrations</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('matrix')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'matrix'
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-indigo-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Building className="w-4 h-4" />
          <span>Room Slots Matrix (Live Slots)</span>
        </button>

        <button
          onClick={() => setActiveTab('bookings')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'bookings'
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-indigo-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <CalendarClock className="w-4 h-4" />
          <span>Active Bookings Ledger ({bookings.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('waiting')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'waiting'
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-indigo-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Hourglass className="w-4 h-4 text-purple-400" />
          <span>FIFO Waiting Queue ({waitingQueueList.length})</span>
        </button>
      </div>

      {/* TAB 1: ROOM SLOTS MATRIX */}
      {activeTab === 'matrix' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-bold text-slate-800 dark:text-slate-200">Legend:</span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 font-semibold text-[11px]">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Available
              </span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800 font-semibold text-[11px]">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span> Confirmed
              </span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-800 font-semibold text-[11px]">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span> Waitlist Active
              </span>
            </div>

            <div className="text-slate-500 dark:text-slate-400">
              Showing slots for <strong>{selectedDate}</strong> across 10 property key sets
            </div>
          </div>

          {/* Group slots by room number */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from(new Set(slots.map((s) => s.roomNumber))).map((roomNum) => {
              const roomSlots = slots.filter((s) => s.roomNumber === roomNum);
              const firstSlot = roomSlots[0];
              if (!firstSlot) return null;

              return (
                <div
                  key={roomNum}
                  className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-4 hover:border-slate-300 dark:hover:border-slate-700 transition-all"
                >
                  {/* Room Card Header */}
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-mono font-bold text-base flex items-center justify-center border border-blue-200/60 dark:border-blue-900/40">
                        {roomNum}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white text-sm">
                          {firstSlot.roomName}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {firstSlot.roomType} • Floor {firstSlot.floor} • Base Rate: ₹{firstSlot.baseRate || 1000}
                        </div>
                      </div>
                    </div>

                    <span className="text-[11px] font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 rounded-lg border border-blue-200/50 dark:border-blue-800">
                      ₹{firstSlot.baseRate || 1000} / 12 Hours
                    </span>
                  </div>

                  {/* 12-Hour Stay Allocation List */}
                  <div className="space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      12-Hour Stay Allocation ({selectedDate})
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      {roomSlots.map((slot) => {
                        const isAvailable = slot.status === 'Available';
                        const isConfirmed = slot.status === 'Confirmed';
                        const hasWaitlist = slot.waitingCount > 0;

                        return (
                          <div
                            key={slot.slotId}
                            className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
                              isConfirmed
                                ? 'bg-blue-50/50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800/80'
                                : isAvailable
                                ? 'bg-blue-50/30 dark:bg-blue-950/20 border-blue-200/70 dark:border-blue-800/50'
                                : 'bg-slate-800/60 border-slate-200 dark:border-slate-700'
                            }`}
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-xs text-slate-900 dark:text-white">
                                  12 Hours Stay
                                </span>
                                <span
                                  className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${
                                    isConfirmed
                                      ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                                      : isAvailable
                                      ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                                      : 'bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200'
                                  }`}
                                >
                                  {slot.status}
                                </span>
                              </div>

                              {/* Package Duration & Rate Details */}
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-2 font-mono">
                                <span>Duration: <strong>12 Hours Stay</strong></span>
                                <span>•</span>
                                <span>Tariff: <strong className="text-blue-600 dark:text-blue-400">₹{slot.baseRate || 1000}</strong></span>
                              </div>

                              {/* Customer Information (Authorized Reception Staff View) */}
                              {slot.customerName && (
                                <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 flex items-center gap-2">
                                  <UserCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                                  <span className="font-semibold">{slot.customerName}</span>
                                  <span className="text-[10px] text-slate-400">({slot.customerCategory === 'MEMBERSHIP' ? `Member ${slot.membershipId}` : 'New Customer'})</span>
                                </div>
                              )}

                              {hasWaitlist && (
                                <div className="text-[10px] text-purple-700 dark:text-purple-400 font-semibold mt-0.5 flex items-center gap-1">
                                  <Hourglass className="w-3 h-3" />
                                  <span>{slot.waitingCount} in FIFO Waitlist</span>
                                </div>
                              )}
                            </div>

                            {/* Book Action Button in Royal Sapphire & Indigo */}
                            <div className="flex items-center gap-1.5 self-end sm:self-auto">
                              {isAvailable ? (
                                <button
                                  onClick={() => {
                                    setSelectedSlotForBooking(slot);
                                    setBookingDateInput(slot.bookingDate);
                                    setInTimeInput('12:00');
                                    setOutTimeInput('00:00');
                                    setBookingStep(1);
                                    setIsBookingModalOpen(true);
                                  }}
                                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/20 active:scale-95 cursor-pointer whitespace-nowrap"
                                >
                                  Book 12-Hour Slot (₹1,000)
                                </button>
                              ) : (
                                <button
                                  onClick={() => {
                                    setSelectedSlotForBooking(slot);
                                    setBookingDateInput(slot.bookingDate);
                                    setInTimeInput('12:00');
                                    setOutTimeInput('00:00');
                                    setBookingStep(1);
                                    setIsBookingModalOpen(true);
                                  }}
                                  className="px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition-all shadow-2xs flex items-center gap-1 cursor-pointer whitespace-nowrap"
                                  title="Join FIFO Waiting Queue"
                                >
                                  <Clock className="w-3 h-3" />
                                  <span>Join Waitlist</span>
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: ACTIVE BOOKINGS LEDGER */}
      {activeTab === 'bookings' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs overflow-hidden">
          {/* Filter Bar */}
          <div className="p-4 border-b border-slate-200/90 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 bg-slate-50/60 dark:bg-slate-950/40">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search booking ref, customer name, room..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-2.5 py-1.5 bg-white dark:bg-slate-800 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none"
              >
                <option value="ALL">All Statuses</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending</option>
                <option value="Waiting">Waiting (FIFO)</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>

              {/* Customer Category Filter */}
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-2.5 py-1.5 bg-white dark:bg-slate-800 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none"
              >
                <option value="ALL">All Customers</option>
                <option value="MEMBERSHIP">Membership Customers</option>
                <option value="NEW_CUSTOMER">New Customers (Non-Member)</option>
              </select>
            </div>
          </div>

          {/* Table with Date, In Time, and Out Time Columns */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[11px] font-semibold">
                  <th className="py-3 px-4">Booking Ref</th>
                  <th className="py-3 px-4">Customer Category</th>
                  <th className="py-3 px-4">Customer Details</th>
                  <th className="py-3 px-4">Room & Slot</th>
                  <th className="py-3 px-4">Stay Schedule (Date & Timings)</th>
                  <th className="py-3 px-4">Rate</th>
                  <th className="py-3 px-4">FIFO Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredBookings.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-slate-400 dark:text-slate-500">
                      No bookings matching active criteria. Click "+ Book Room (FIFO)" to create one.
                    </td>
                  </tr>
                ) : (
                  filteredBookings.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-mono font-bold text-slate-900 dark:text-white">
                        {b.bookingRef}
                      </td>

                      <td className="py-3 px-4">
                        {b.customerType === 'MEMBERSHIP' ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 border border-teal-200 dark:border-teal-800">
                            <CreditCard className="w-3 h-3" />
                            <span>Member ({b.membershipTier || 'Gold'})</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                            <User className="w-3 h-3" />
                            <span>New Customer</span>
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900 dark:text-white">{b.customerName}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">{b.customerPhone}</div>
                      </td>

                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-800 dark:text-slate-200">
                          Room {b.roomNumber} ({b.roomType})
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">{b.timeSlotLabel}</div>
                      </td>

                      {/* Explicit Date, In Time & Out Time */}
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-emerald-600" />
                          <span>{b.bookingDate}</span>
                        </div>
                        <div className="text-[11px] text-slate-600 dark:text-slate-300 font-mono mt-0.5 flex items-center gap-1.5">
                          <span className="text-blue-600 dark:text-blue-400 font-semibold">In: {b.inTime || '14:00'}</span>
                          <span>→</span>
                          <span className="text-amber-600 dark:text-amber-400 font-semibold">Out: {b.outTime || '11:00'}</span>
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <div className="font-mono text-emerald-700 dark:text-emerald-400 font-bold">${b.rate}</div>
                      </td>

                      <td className="py-3 px-4">
                        {b.status === 'Confirmed' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                            <Check className="w-3 h-3" /> Confirmed (FIFO #1)
                          </span>
                        )}
                        {b.status === 'Pending' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                            Pending Intake
                          </span>
                        )}
                        {b.status === 'Waiting' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300">
                            <Clock className="w-3 h-3" /> Queue #{b.queuePosition}
                          </span>
                        )}
                        {b.status === 'Cancelled' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300">
                            Cancelled
                          </span>
                        )}
                        {b.status === 'Completed' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                            Completed
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {b.status === 'Confirmed' && (
                            <>
                              <button
                                onClick={() => {
                                  alert(`Guest ${b.customerName} checked in to Room ${b.roomNumber}. Keycard issued and Folio FOL-${b.roomNumber}-102 initialized.`);
                                }}
                                className="px-2.5 py-1 text-xs font-bold rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1 shadow-2xs"
                                title="Check In Guest"
                              >
                                <LogIn className="w-3 h-3" />
                                <span>Check In</span>
                              </button>
                              <button
                                onClick={() => printBookingVoucher(b)}
                                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-800 text-blue-400 border border-slate-700 hover:bg-slate-700 transition-colors flex items-center gap-1 shadow-2xs"
                                title="Print Official Guest Voucher"
                              >
                                <Printer className="w-3 h-3" />
                                <span>Voucher</span>
                              </button>
                              <button
                                onClick={() => handleCompleteBooking(b.id)}
                                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                                title="Mark stay completed"
                              >
                                Complete
                              </button>
                              <button
                                onClick={() => handleCancelBooking(b.id)}
                                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800"
                                title="Cancel (Triggers FIFO auto-promotion)"
                              >
                                Cancel
                              </button>
                            </>
                          )}

                          {b.status === 'Pending' && (
                            <button
                              onClick={() => handleConfirmBooking(b.id)}
                              className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
                            >
                              Confirm
                            </button>
                          )}

                          {b.status === 'Waiting' && (
                            <button
                              onClick={() => handleCancelBooking(b.id)}
                              className="px-2.5 py-1 text-xs font-semibold rounded-lg text-slate-500 hover:text-rose-600"
                            >
                              Leave Queue
                            </button>
                          )}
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

      {/* TAB 3: FIFO WAITING QUEUE */}
      {activeTab === 'waiting' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Hourglass className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                FIFO Queue Priority Roster
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Customers are ranked chronologically by microsecond request timestamp. When any confirmed booking cancels, Position #1 is instantly allocated the slot.
              </p>
            </div>

            <span className="text-xs font-bold px-3 py-1 bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 rounded-lg border border-purple-200 dark:border-purple-800">
              {waitingQueueList.length} Active Waitlists
            </span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {waitingQueueList.length === 0 ? (
              <div className="py-8 text-center text-slate-400 dark:text-slate-500 text-xs">
                No active FIFO waiting requests. All requested room slots are currently confirmed or available.
              </div>
            ) : (
              waitingQueueList.map((w) => (
                <div key={w.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-bold flex items-center justify-center font-mono text-sm border border-purple-200 dark:border-purple-800">
                      #{w.queuePosition}
                    </div>

                    <div>
                      <div className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                        {w.customerName}
                        <span className="text-[10px] font-semibold px-2 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          {w.customerType === 'MEMBERSHIP' ? `Member ${w.membershipId}` : 'New Customer'}
                        </span>
                      </div>
                      <div className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
                        Target: Room {w.roomNumber} ({w.timeSlotLabel}) on <strong>{w.bookingDate}</strong>
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-300 font-mono mt-0.5">
                        Stay: In: {w.inTime || '14:00'} → Out: {w.outTime || '11:00'}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                        Requested: {new Date(w.requestTimestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 px-2.5 py-1 rounded-lg border border-purple-200 dark:border-purple-800">
                      Priority Rank: Position #{w.queuePosition}
                    </span>
                    <button
                      onClick={() => handleCancelBooking(w.id)}
                      className="px-2.5 py-1 text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-lg transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4-STEP CUSTOMER ROOM BOOKING SESSION MODAL */}
      {/* ========================================================================= */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[92vh]">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200/90 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-950/60">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-slate-950 font-bold text-xs shadow-xs">
                  HP
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Room Booking Session
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Step {bookingStep} of 4 • Strict FIFO Allocation
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsBookingModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs flex-1">
              {/* STEP 1: SELECT CUSTOMER CATEGORY */}
              {bookingStep === 1 && (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      1. Select Customer Booking Category
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Both Membership Customers and New Customers follow the same FIFO queue ordering.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {/* Membership Option */}
                    <div
                      onClick={() => setSelectedCustomerType('MEMBERSHIP')}
                      className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                        selectedCustomerType === 'MEMBERSHIP'
                          ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/40 ring-1 ring-blue-500/20'
                          : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-slate-50 dark:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-400 flex items-center justify-center">
                          <CreditCard className="w-5 h-5" />
                        </div>
                        {selectedCustomerType === 'MEMBERSHIP' && (
                          <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">
                            ✓
                          </span>
                        )}
                      </div>

                      <div className="font-bold text-slate-900 dark:text-white text-sm">
                        Membership Customer
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 mt-1 text-[11px] leading-relaxed">
                        Registered loyalty members. Capture Membership ID, verify tier privileges (Silver/Gold/Platinum), and access member points.
                      </p>
                    </div>

                    {/* New Customer Option */}
                    <div
                      onClick={() => setSelectedCustomerType('NEW_CUSTOMER')}
                      className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                        selectedCustomerType === 'NEW_CUSTOMER'
                          ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/40 ring-1 ring-blue-500/20'
                          : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-slate-50 dark:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-400 flex items-center justify-center">
                          <User className="w-5 h-5" />
                        </div>
                        {selectedCustomerType === 'NEW_CUSTOMER' && (
                          <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">
                            ✓
                          </span>
                        )}
                      </div>

                      <div className="font-bold text-slate-900 dark:text-white text-sm">
                        New Customer (Non-Member)
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 mt-1 text-[11px] leading-relaxed">
                        First-time guest or walk-in customer. Capture customer name, contact details, date, in time, and out time details.
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={() => setBookingStep(2)}
                      className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs transition-colors flex items-center gap-1.5 shadow-md shadow-indigo-500/20"
                    >
                      <span>Continue to Details</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: CUSTOMER DETAILS (WITH DATE, IN TIME, AND OUT TIME) */}
              {bookingStep === 2 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">
                        2. {selectedCustomerType === 'MEMBERSHIP' ? 'Verify Membership & Schedule' : 'Register New Customer & Schedule'}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Enter customer contact information and specify your stay date, check-in time, and check-out time.
                      </p>
                    </div>

                    <button
                      onClick={() => setBookingStep(1)}
                      className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-xs font-semibold"
                    >
                      Change Category
                    </button>
                  </div>

                  {selectedCustomerType === 'MEMBERSHIP' ? (
                    <div className="space-y-4 pt-1">
                      <div>
                        <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                          Membership ID *
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="e.g. MEM-901, MEM-101, MEM-204"
                            value={memberIdInput}
                            onChange={(e) => setMemberIdInput(e.target.value.toUpperCase())}
                            className="flex-1 px-3 py-2 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-mono font-bold text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                          />
                          <button
                            type="button"
                            onClick={handleVerifyMember}
                            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs transition-colors shadow-xs"
                          >
                            Verify ID
                          </button>
                        </div>
                        {memberLookupError && (
                          <p className="text-rose-600 dark:text-rose-400 text-[11px] mt-1">{memberLookupError}</p>
                        )}
                        <p className="text-slate-400 text-[10px] mt-1">
                          Quick test suggestions: <strong>MEM-901</strong> (Platinum), <strong>MEM-101</strong> (Gold), <strong>MEM-204</strong> (Silver)
                        </p>
                      </div>

                      {verifiedMember && (
                        <div className="p-4 bg-blue-50/60 dark:bg-blue-950/40 rounded-2xl border border-blue-200/80 dark:border-blue-800/80 space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                              <span className="font-bold text-slate-900 dark:text-white text-sm">
                                {verifiedMember.name}
                              </span>
                            </div>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-200 dark:bg-blue-800 text-blue-900 dark:text-blue-100 uppercase">
                              {verifiedMember.tier} Tier
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 dark:text-slate-300 pt-1">
                            <div>Member ID: <span className="font-mono font-bold">{verifiedMember.membershipId}</span></div>
                            <div>Phone: <span className="font-medium">{verifiedMember.phone}</span></div>
                            <div>Points Balance: <span className="font-bold text-blue-700 dark:text-blue-400">{verifiedMember.points.toLocaleString()} pts</span></div>
                            <div>Prior Stays: <span className="font-semibold">{verifiedMember.totalStays} Stays</span></div>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* New Customer Registration Form */
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div>
                        <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Maya Lin"
                          value={newCustName}
                          onChange={(e) => setNewCustName(e.target.value)}
                          className="w-full px-3 py-2 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="block font-medium text-slate-700 dark:text-slate-300">
                            Mobile Phone *
                          </label>
                          <span className={`text-[10px] font-mono ${newCustPhone.length === 10 ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-400'}`}>
                            {newCustPhone.length}/10 digits
                          </span>
                        </div>
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          inputMode="numeric"
                          placeholder="Enter 10-digit mobile number"
                          value={newCustPhone}
                          onChange={(e) => {
                            const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
                            setNewCustPhone(digitsOnly);
                          }}
                          className="w-full px-3 py-2 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-mono text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                        {newCustPhone.length > 0 && newCustPhone.length < 10 && (
                          <p className="text-amber-600 dark:text-amber-400 text-[10px] mt-1 font-medium">
                            Please enter complete 10-digit number ({10 - newCustPhone.length} more needed)
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="customer@example.com"
                          value={newCustEmail}
                          onChange={(e) => setNewCustEmail(e.target.value)}
                          className="w-full px-3 py-2 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                      </div>
                    </div>
                  )}

                  {/* DATE, IN TIME, AND OUT TIME DETAILS SECTION */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <h5 className="font-bold text-slate-800 dark:text-slate-200 text-xs flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                        Stay Schedule (Date, In Time & Out Time)
                      </h5>
                      <span className="text-[10px] text-slate-400">Strict FIFO queue reservation</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {/* 1. Date */}
                      <div>
                        <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1">
                          Booking Date *
                        </label>
                        <input
                          type="date"
                          required
                          value={bookingDateInput}
                          onChange={(e) => setBookingDateInput(e.target.value)}
                          className="w-full px-3 py-2 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-bold text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                      </div>

                      {/* 2. In Time */}
                      <div>
                        <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
                          <LogIn className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                          In Time (Check-In) *
                        </label>
                        <input
                          type="time"
                          required
                          value={inTimeInput}
                          onChange={(e) => setInTimeInput(e.target.value)}
                          className="w-full px-3 py-2 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-mono font-bold text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                      </div>

                      {/* 3. Out Time */}
                      <div>
                        <label className="block font-medium text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
                          <LogOut className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                          Out Time (Check-Out) *
                        </label>
                        <input
                          type="time"
                          required
                          value={outTimeInput}
                          onChange={(e) => setOutTimeInput(e.target.value)}
                          className="w-full px-3 py-2 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-mono font-bold text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                      </div>
                    </div>

                    {/* Quick 12-Hour Presets */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-[10px] text-slate-400 font-semibold mr-1">12-Hour Timing Presets:</span>
                      {[
                        { label: '12 Hours Day (08:00 - 20:00)', inT: '08:00', outT: '20:00' },
                        { label: '12 Hours Standard (12:00 - 00:00)', inT: '12:00', outT: '00:00' },
                        { label: '12 Hours Evening (14:00 - 02:00)', inT: '14:00', outT: '02:00' },
                        { label: '12 Hours Night (20:00 - 08:00)', inT: '20:00', outT: '08:00' },
                      ].map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => {
                            setInTimeInput(preset.inT);
                            setOutTimeInput(preset.outT);
                          }}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold border transition-all ${
                            inTimeInput === preset.inT && outTimeInput === preset.outT
                              ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border-blue-300 dark:border-blue-700'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => setBookingStep(1)}
                      className="px-4 py-2 text-slate-600 dark:text-slate-400 font-semibold"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => {
                        if (selectedCustomerType === 'MEMBERSHIP' && !verifiedMember) {
                          handleVerifyMember();
                        }
                        if (selectedCustomerType === 'NEW_CUSTOMER') {
                          if (!newCustName.trim()) {
                            alert('Please enter customer Full Name.');
                            return;
                          }
                          const digits = newCustPhone.replace(/\D/g, '');
                          if (digits.length !== 10) {
                            alert('Mobile phone number must be exactly 10 digits.');
                            return;
                          }
                        }
                        if (!bookingDateInput || !inTimeInput || !outTimeInput) {
                          alert('Please provide Booking Date, In Time, and Out Time.');
                          return;
                        }
                        setBookingStep(3);
                      }}
                      className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs transition-colors flex items-center gap-1.5 shadow-md shadow-indigo-500/20"
                    >
                      <span>Proceed to Room Slots</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: ROOM SLOT DISPLAY & SELECTION */}
              {bookingStep === 3 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">
                        3. Select Room & Time Slot
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Date: <strong>{bookingDateInput}</strong> • Schedule: <strong>In: {inTimeInput} → Out: {outTimeInput}</strong>
                      </p>
                    </div>

                    <button
                      onClick={() => setBookingStep(2)}
                      className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-xs font-semibold"
                    >
                      Edit Schedule & Details
                    </button>
                  </div>

                  {/* Summary Ribbon */}
                  <div className="p-3 bg-emerald-50/70 dark:bg-emerald-950/40 rounded-xl border border-emerald-200/80 dark:border-emerald-800 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Stay: {bookingDateInput}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-emerald-800 dark:text-emerald-300">
                      <span>Check-In: <strong>{inTimeInput}</strong></span>
                      <span>•</span>
                      <span>Check-Out: <strong>{outTimeInput}</strong></span>
                    </div>
                  </div>

                  <div className="max-h-80 overflow-y-auto space-y-2.5 pr-1">
                    {slots.map((slot) => {
                      const isSelected = selectedSlotForBooking?.slotId === slot.slotId;
                      const isAvailable = slot.status === 'Available';

                      return (
                        <div
                          key={slot.slotId}
                          onClick={() => {
                            setSelectedSlotForBooking(slot);
                            if (slot.inTime) setInTimeInput(slot.inTime);
                            if (slot.outTime) setOutTimeInput(slot.outTime);
                          }}
                          className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                            isSelected
                              ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/50 ring-2 ring-blue-500/20'
                              : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-slate-50 dark:bg-slate-800/40'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-mono font-bold flex items-center justify-center text-sm border border-slate-200 dark:border-slate-700">
                              {slot.roomNumber}
                            </div>
                            <div>
                              <div className="font-bold text-slate-900 dark:text-white">
                                {slot.roomName} ({slot.roomType})
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                12 Hours Stay • Floor {slot.floor}
                              </div>
                              <div className="text-[10px] text-blue-600 dark:text-blue-400 font-mono mt-0.5">
                                Package: 12 Hours Duration • Tariff: ₹{slot.baseRate || 1000}
                              </div>
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="font-mono font-bold text-slate-900 dark:text-white text-base">
                              ₹{slot.baseRate || 1000}
                            </div>
                            <span className="text-[10px] text-slate-400 block font-sans">/ 12 Hours</span>
                            <span
                              className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase inline-block mt-0.5 ${
                                isAvailable
                                  ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-200 border border-blue-300 dark:border-blue-700'
                                  : 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
                              }`}
                            >
                              {isAvailable ? 'Instant Confirm #1' : `Waitlist (#${slot.waitingCount + 1} FIFO)`}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* FIFO Confirmation Banner */}
                  {selectedSlotForBooking && (
                    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1">
                      <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <span>Selected: Room {selectedSlotForBooking.roomNumber}</span>
                        <span className="text-slate-400">•</span>
                        <span>In: {inTimeInput} → Out: {outTimeInput}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300">
                        {selectedSlotForBooking.status === 'Available'
                          ? '🎯 Immediate FIFO Allocation: This room slot is vacant and will be Confirmed immediately.'
                          : `⏳ FIFO Waitlist: This slot is currently booked. Your request will be queued at Position #${selectedSlotForBooking.waitingCount + 1} and auto-promoted if cancelled.`}
                      </p>
                    </div>
                  )}

                  <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => setBookingStep(2)}
                      className="px-4 py-2 text-slate-600 dark:text-slate-400 font-semibold"
                    >
                      Back
                    </button>
                    <button
                      disabled={!selectedSlotForBooking}
                      onClick={handleSubmitBooking}
                      className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold rounded-xl text-xs transition-colors flex items-center gap-1.5 shadow-md shadow-indigo-500/20"
                    >
                      <span>Submit Booking Request</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: FIFO BOOKING CONFIRMATION VOUCHER */}
              {bookingStep === 4 && bookingResult && (
                <div className="space-y-5 text-center py-2">
                  <div className="w-14 h-14 rounded-full mx-auto flex items-center justify-center bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 ring-4 ring-blue-500/20">
                    {bookingResult.isAllocated ? (
                      <CheckCircle2 className="w-8 h-8" />
                    ) : (
                      <Hourglass className="w-8 h-8 text-purple-400" />
                    )}
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                      {bookingResult.isAllocated
                        ? 'Booking Confirmed (FIFO Priority #1)'
                        : `Queued at Position #${bookingResult.queuePosition} in FIFO Waitlist`}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                      {bookingResult.message}
                    </p>
                  </div>

                  {/* Official Voucher Card with Date, In Time, and Out Time */}
                  {bookingResult.booking && (
                    <div id="printable-voucher" className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 max-w-lg mx-auto text-left text-xs space-y-3.5 shadow-xl">
                      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                        <div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider">AURAStays Voucher Reference</div>
                          <div className="font-mono font-bold text-slate-900 dark:text-white text-base tracking-wide">
                            {bookingResult.booking.bookingRef}
                          </div>
                        </div>
                        <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-300 dark:border-blue-800 uppercase tracking-wider">
                          FIFO Priority #1
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3.5 text-xs">
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">Customer Name</span>
                          <span className="font-bold text-slate-900 dark:text-white text-sm">
                            {bookingResult.booking.customerName}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">Customer Category</span>
                          <span className="font-semibold text-blue-700 dark:text-blue-400">
                            {bookingResult.booking.customerType === 'MEMBERSHIP' ? `Loyalty Member (${bookingResult.booking.membershipId})` : 'New Customer (Direct Intake)'}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">Allocated Room</span>
                          <span className="font-bold text-blue-700 dark:text-blue-400 text-sm">
                            Room {bookingResult.booking.roomNumber}
                          </span>
                          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">{bookingResult.booking.roomType}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">Booking Date</span>
                          <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                            {bookingResult.booking.bookingDate}
                          </span>
                        </div>
                        <div className="p-2 bg-white dark:bg-slate-950/80 rounded-xl border border-slate-200 dark:border-slate-800">
                          <span className="text-blue-600 dark:text-blue-400 font-semibold text-[11px] block">Check-In (In Time)</span>
                          <span className="font-bold text-slate-900 dark:text-white font-mono text-sm">
                            {bookingResult.booking.inTime || '14:00'}
                          </span>
                        </div>
                        <div className="p-2 bg-white dark:bg-slate-950/80 rounded-xl border border-slate-200 dark:border-slate-800">
                          <span className="text-indigo-600 dark:text-indigo-400 font-semibold text-[11px] block">Check-Out (Out Time)</span>
                          <span className="font-bold text-slate-900 dark:text-white font-mono text-sm">
                            {bookingResult.booking.outTime || '11:00'}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">Session Slot</span>
                          <span className="font-medium text-slate-700 dark:text-slate-300">
                            {bookingResult.booking.timeSlotLabel}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">Total Tariff Due</span>
                          <span className="font-mono font-bold text-blue-700 dark:text-blue-400 text-base">
                            ₹{bookingResult.booking.rate || 1000}
                          </span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
                        <span>Folio: FOL-{bookingResult.booking.roomNumber}-102</span>
                        <span>Strict FIFO Guarantee</span>
                      </div>
                    </div>
                  )}

                  <div className="pt-3 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      onClick={() => bookingResult.booking && printBookingVoucher(bookingResult.booking)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-blue-600 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all active:scale-[0.98]"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Print Official Voucher</span>
                    </button>
                    <button
                      onClick={() => {
                        setIsBookingModalOpen(false);
                        setActiveTab('bookings');
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white font-bold rounded-xl text-xs transition-colors border border-slate-200 dark:border-slate-700 shadow-xs"
                    >
                      <CalendarClock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span>View in Bookings Ledger</span>
                    </button>
                    <button
                      onClick={() => {
                        setIsBookingModalOpen(false);
                        if (onNavigateToDashboard) {
                          onNavigateToDashboard();
                        }
                      }}
                      className="px-4 py-2.5 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-bold rounded-xl text-xs transition-colors border border-slate-200 dark:border-slate-800"
                    >
                      Return to Main Dashboard
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
