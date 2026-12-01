import React, { useState, useMemo, useEffect } from 'react';
import {
  ConciergeBell,
  BedDouble,
  CreditCard,
  UtensilsCrossed,
  ArrowDownRight,
  ArrowUpRight,
  Search,
  Eye,
  LogOut,
  RefreshCw,
  Printer,
  ShieldCheck,
  Clock,
  UserCheck,
  Building,
  CheckCircle2,
  AlertCircle,
  Phone,
  Mail,
  Receipt,
  ChefHat,
  Sparkles,
  Award,
  Layers,
  ChevronRight,
  Calendar,
  Lock,
  Plus,
  X,
  User,
  KeyRound,
  DoorOpen,
  DollarSign,
  Check,
  AlertTriangle,
  QrCode,
  FileText,
  BadgeCheck,
} from 'lucide-react';
import { ReservationRecord, RestaurantOrder, MemberRecord } from '../../types';
import { ThemeToggle } from '../../components/ThemeToggle';

export interface ReceptionPortalViewProps {
  receptionist: {
    id: string;
    name: string;
    email?: string;
    role?: string;
    counter?: string;
    shift?: string;
  };
  reservations: ReservationRecord[];
  orders: RestaurantOrder[];
  onLogout?: () => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
  isEmbeddedInAdmin?: boolean;
  onBookRoom?: (data: Omit<ReservationRecord, 'id' | 'bookingReference' | 'folioBalance'>) => void;
  onCheckoutRoom?: (roomNumber: string) => void;
}

// Full 110-room inventory with categorized categories according to hotel specifications
interface RoomInventoryItem {
  number: string;
  floor: number;
  category: string;
  bedType: string;
  ratePer12Hrs: number;
  status: 'OCCUPIED' | 'VACANT_CLEAN' | 'VACANT_DIRTY' | 'INSPECTED';
  guestName?: string;
  guestPhone?: string;
  inTime?: string;
  outTime?: string;
  folioBalance?: number;
  bookingRef?: string;
  keyCard?: string;
}

// 1. Initial 110 Rooms Mock Generator
const generateHotelRooms = (
  activeReservations: ReservationRecord[],
  statusOverrides: Record<string, 'VACANT_CLEAN' | 'VACANT_DIRTY'> = {}
): RoomInventoryItem[] => {
  const categories = [
    { name: 'Single Room - Standard', bed: '1 Single Comfort Bed', rate: 1000 },
    { name: 'Single Room - Deluxe', bed: '1 Queen Bed', rate: 1400 },
    { name: 'Single Room - Executive', bed: '1 King Bed', rate: 1800 },
    { name: 'Single Room - Suite', bed: '1 Royal King Suite Bed', rate: 2500 },
    { name: 'Double Room - Standard', bed: '1 Double Bed', rate: 1500 },
    { name: 'Double Room - Deluxe', bed: '1 King Comfort Bed', rate: 2000 },
    { name: 'Double Room - Executive', bed: '1 King Luxury Bed', rate: 2600 },
    { name: 'Double Room - Suite', bed: '1 Royal King Suite Bed', rate: 3500 },
    { name: 'Twin Sharing Room', bed: '2 Twin Separate Beds', rate: 1600 },
    { name: 'Triple Sharing Room', bed: '3 Single Comfort Beds', rate: 2200 },
    { name: 'Super Deluxe Room', bed: '1 California King Bed', rate: 2800 },
    { name: 'Family Room', bed: '2 Queen Beds + Sofa Bed', rate: 3200 },
  ];

  const rooms: RoomInventoryItem[] = [];

  // Generate Floors 1, 2, 3 (approx 36-37 rooms per floor = 110 rooms)
  for (let f = 1; f <= 3; f++) {
    const roomCount = f === 3 ? 36 : 37;
    for (let i = 1; i <= roomCount; i++) {
      const roomNum = `${f}${i < 10 ? `0${i}` : i}`;
      const cat = categories[(f * 10 + i) % categories.length];

      // Check if there is an active reservation for this room
      const matchingRes = activeReservations.find(
        (r) => r.roomNumber === roomNum && (r.status === 'CHECKED_IN' || r.status === 'CONFIRMED')
      );

      if (matchingRes) {
        rooms.push({
          number: roomNum,
          floor: f,
          category: matchingRes.roomType || cat.name,
          bedType: cat.bed,
          ratePer12Hrs: matchingRes.totalAmount || cat.rate,
          status: 'OCCUPIED',
          guestName: matchingRes.guestName,
          guestPhone: matchingRes.guestPhone,
          inTime: matchingRes.checkInDate,
          outTime: matchingRes.checkOutDate,
          folioBalance: matchingRes.folioBalance,
          bookingRef: matchingRes.bookingReference,
          keyCard: `K-${roomNum}`,
        });
      } else if (statusOverrides[roomNum]) {
        rooms.push({
          number: roomNum,
          floor: f,
          category: cat.name,
          bedType: cat.bed,
          ratePer12Hrs: cat.rate,
          status: statusOverrides[roomNum],
        });
      } else {
        // Initial sample occupied rooms remain occupied unless checked out
        const wasCheckedOut = activeReservations.some(
          (r) => r.roomNumber === roomNum && r.status === 'CHECKED_OUT'
        );
        const isStaticOccupied =
          ['101', '104', '201', '215', '302'].includes(roomNum) && !wasCheckedOut;

        if (isStaticOccupied) {
          const sampleGuests: Record<string, { name: string; phone: string; in: string; out: string; bal: number }> = {
            '101': { name: 'harsha', phone: '+91 96469 68525', in: 'Today 14:00', out: 'Tomorrow 11:00', bal: 641 },
            '104': { name: 'Claire Beauchamp', phone: '+91 98765 43211', in: 'Today 12:00', out: 'Tomorrow 11:00', bal: 180 },
            '201': { name: 'David Lee', phone: '+91 98765 43212', in: 'Yesterday 14:00', out: 'Today 12:00', bal: 0 },
            '215': { name: 'Marcus Sterling', phone: '+44 7700 900142', in: 'Today 15:30', out: '24-11-2026', bal: 350 },
            '302': { name: 'Dr. Sophia Reyes', phone: '+1 555-891-3421', in: 'Today 10:00', out: 'Tomorrow 11:00', bal: 0 },
          };
          const g = sampleGuests[roomNum];
          rooms.push({
            number: roomNum,
            floor: f,
            category: cat.name,
            bedType: cat.bed,
            ratePer12Hrs: cat.rate,
            status: 'OCCUPIED',
            guestName: g.name,
            guestPhone: g.phone,
            inTime: g.in,
            outTime: g.out,
            folioBalance: g.bal,
            bookingRef: `RES-202611-${roomNum}`,
            keyCard: `K-${roomNum}`,
          });
        } else {
          // Vacant Clean vs Housekeeping
          const isDirty = ['103', '208', '312'].includes(roomNum);
          rooms.push({
            number: roomNum,
            floor: f,
            category: cat.name,
            bedType: cat.bed,
            ratePer12Hrs: cat.rate,
            status: isDirty ? 'VACANT_DIRTY' : 'VACANT_CLEAN',
          });
        }
      }
    }
  }

  return rooms;
};

// 2. Initial Sample Membership Registry
const INITIAL_MEMBERS_LIST: MemberRecord[] = [
  {
    id: 'mem-1',
    memberNumber: 'MEM-901',
    name: 'Eleanor Vance',
    email: 'eleanor.vance@acme.corp',
    phone: '+91 98765 43210',
    tier: 'PLATINUM',
    plan: 'Grand Platinum Annual',
    pointsBalance: 4250,
    status: 'ACTIVE',
    expiryDate: '15-11-2027',
    vouchersCount: 4,
  },
  {
    id: 'mem-2',
    memberNumber: 'MEM-902',
    name: 'Marcus Sterling',
    email: 'm.sterling@globalfin.io',
    phone: '+44 7700 900142',
    tier: 'GOLD',
    plan: 'Executive Gold Suite Pass',
    pointsBalance: 1820,
    status: 'ACTIVE',
    expiryDate: '10-05-2027',
    vouchersCount: 2,
  },
  {
    id: 'mem-3',
    memberNumber: 'MEM-903',
    name: 'Dr. Sophia Reyes',
    email: 'sophia.reyes@biotech.org',
    phone: '+1 555-891-3421',
    tier: 'SILVER',
    plan: 'Dining & Spa Silver Pass',
    pointsBalance: 650,
    status: 'ACTIVE',
    expiryDate: '28-02-2027',
    vouchersCount: 1,
  },
  {
    id: 'mem-4',
    memberNumber: 'MEM-904',
    name: 'Alexander Wright',
    email: 'a.wright@wrightventures.com',
    phone: '+91 98450 11223',
    tier: 'PLATINUM',
    plan: 'Founder VIP Lifetime Pass',
    pointsBalance: 9800,
    status: 'ACTIVE',
    expiryDate: '31-12-2030',
    vouchersCount: 8,
  },
  {
    id: 'mem-5',
    memberNumber: 'MEM-905',
    name: 'harsha',
    email: 'harsha@aurastays.com',
    phone: '+91 96469 68525',
    tier: 'PLATINUM',
    plan: 'Elite Presidential Club',
    pointsBalance: 5600,
    status: 'ACTIVE',
    expiryDate: '01-01-2028',
    vouchersCount: 5,
  },
  {
    id: 'mem-6',
    memberNumber: 'MEM-906',
    name: 'Ananya Sharma',
    email: 'ananya.s@techconsult.in',
    phone: '+91 97112 34567',
    tier: 'GOLD',
    plan: 'Executive Gold Suite Pass',
    pointsBalance: 2400,
    status: 'ACTIVE',
    expiryDate: '18-09-2027',
    vouchersCount: 3,
  },
  {
    id: 'mem-7',
    memberNumber: 'MEM-907',
    name: 'Vikramaditya Roy',
    email: 'vikram.roy@heritage.org',
    phone: '+91 99201 98765',
    tier: 'SILVER',
    plan: 'Dining & Spa Silver Pass',
    pointsBalance: 920,
    status: 'ACTIVE',
    expiryDate: '14-04-2027',
    vouchersCount: 1,
  },
];

// 3. Initial Sample Guest Movement (Coming & Going) Logs
interface MovementLog {
  id: string;
  type: 'CHECK_IN' | 'CHECK_OUT';
  guestName: string;
  guestPhone: string;
  roomNumber: string;
  roomCategory: string;
  timestamp: string;
  idProof: string;
  keyCardStatus: string;
  settlementStatus: string;
  dutyOfficer: string;
  notes?: string;
}

const INITIAL_MOVEMENT_LOGS: MovementLog[] = [
  {
    id: 'mov-101',
    type: 'CHECK_IN',
    guestName: 'harsha',
    guestPhone: '+91 96469 68525',
    roomNumber: '101',
    roomCategory: 'Single Room - Standard',
    timestamp: 'Today, 14:10 IST',
    idProof: 'Aadhaar Card **** 8923 (Verified)',
    keyCardStatus: 'Key Card #K-101 Handed Over',
    settlementStatus: 'Folio Active (Billed to Room)',
    dutyOfficer: 'Priya Sharma (Counter 1)',
    notes: 'Requested extra room service menu, luggage assisted by bellboy',
  },
  {
    id: 'mov-102',
    type: 'CHECK_IN',
    guestName: 'Marcus Sterling',
    guestPhone: '+44 7700 900142',
    roomNumber: '215',
    roomCategory: 'Single Room - Suite',
    timestamp: 'Today, 15:30 IST',
    idProof: 'Passport #UK-9812480 (Verified)',
    keyCardStatus: 'Key Card #K-215 Handed Over',
    settlementStatus: 'Gold Membership Direct Charge',
    dutyOfficer: 'Priya Sharma (Counter 1)',
    notes: 'VIP Welcome drink served at Reception lounge',
  },
  {
    id: 'mov-103',
    type: 'CHECK_OUT',
    guestName: 'David Lee',
    guestPhone: '+91 98765 43212',
    roomNumber: '201',
    roomCategory: 'Double Room - Standard',
    timestamp: 'Today, 11:45 IST',
    idProof: 'Driving License DL-KA-2022-9182',
    keyCardStatus: 'Key Card #K-201 Returned & Deactivated',
    settlementStatus: 'Settled to ₹0.00 via UPI (₹3,000)',
    dutyOfficer: 'Priya Sharma (Counter 1)',
    notes: 'GST Tax invoice receipt handed over & emailed to guest',
  },
  {
    id: 'mov-104',
    type: 'CHECK_IN',
    guestName: 'Claire Beauchamp',
    guestPhone: '+91 98765 43211',
    roomNumber: '104',
    roomCategory: 'Twin Sharing Room',
    timestamp: 'Today, 12:00 IST',
    idProof: 'Passport #FR-781920 (Verified)',
    keyCardStatus: 'Key Card #K-104 Handed Over',
    settlementStatus: 'Advance Paid ₹2,000',
    dutyOfficer: 'Priya Sharma (Counter 1)',
    notes: 'Requested early morning wake-up call at 06:00 AM',
  },
  {
    id: 'mov-105',
    type: 'CHECK_OUT',
    guestName: 'Jonathan Chen',
    guestPhone: '+1 555-321-7789',
    roomNumber: '305',
    roomCategory: 'Single Room - Deluxe',
    timestamp: 'Today, 09:30 IST',
    idProof: 'Passport #US-882910',
    keyCardStatus: 'Key Card #K-305 Returned & Deactivated',
    settlementStatus: 'Settled to ₹0.00 via Credit Card (₹2,400)',
    dutyOfficer: 'Priya Sharma (Counter 1)',
    notes: 'Airport taxi arranged for 10:15 AM departure',
  },
];

export const ReceptionPortalView: React.FC<ReceptionPortalViewProps> = ({
  receptionist,
  reservations,
  orders,
  onLogout,
  theme,
  onToggleTheme,
  isEmbeddedInAdmin = false,
  onBookRoom,
  onCheckoutRoom,
}) => {
  // Navigation Tabs for Reception View
  const [activeTab, setActiveTab] = useState<'cockpit' | 'rooms' | 'members' | 'orders' | 'logs'>('cockpit');

  // Filter states
  const [roomFilter, setRoomFilter] = useState<'ALL' | 'OCCUPIED' | 'VACANT_CLEAN' | 'VACANT_DIRTY'>('ALL');
  const [floorFilter, setFloorFilter] = useState<number | 'ALL'>('ALL');
  const [roomSearch, setRoomSearch] = useState('');

  const [memberSearch, setMemberSearch] = useState('');
  const [memberTierFilter, setMemberTierFilter] = useState<'ALL' | 'PLATINUM' | 'GOLD' | 'SILVER'>('ALL');

  const [orderStatusFilter, setOrderStatusFilter] = useState<'ALL' | 'PENDING' | 'PREPARING' | 'READY' | 'DELIVERED'>('ALL');
  const [orderSearch, setOrderSearch] = useState('');

  const [movementFilter, setMovementFilter] = useState<'ALL' | 'CHECK_IN' | 'CHECK_OUT'>('ALL');
  const [movementSearch, setMovementSearch] = useState('');

  // Live Time state
  const [currentTime, setCurrentTime] = useState<string>(() => new Date().toLocaleTimeString('en-IN', { hour12: true }));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString('en-IN', { hour12: true }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Dynamic reservations and overrides
  const [dynamicReservations, setDynamicReservations] = useState<ReservationRecord[]>(() => {
    try {
      const saved = localStorage.getItem('aurastays_reception_bookings');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const map = new Map<string, ReservationRecord>();
          reservations.forEach((r) => map.set(r.id, r));
          parsed.forEach((r: ReservationRecord) => map.set(r.id, r));
          return Array.from(map.values());
        }
      }
    } catch {}
    return reservations;
  });

  const [roomStatusOverrides, setRoomStatusOverrides] = useState<Record<string, 'VACANT_CLEAN' | 'VACANT_DIRTY'>>(() => {
    try {
      const saved = localStorage.getItem('aurastays_room_overrides');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  // Movement Logs (Guest Check-in / Check-out activity audit trail)
  const [movementLogs, setMovementLogs] = useState<MovementLog[]>(() => {
    try {
      const saved = localStorage.getItem('aurastays_movement_logs');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return INITIAL_MOVEMENT_LOGS;
  });

  // Hydrate reception bookings, overrides, and movement logs from backend API (cross-browser sync)
  const syncPortalStateToApi = (
    nextBookings: ReservationRecord[],
    nextOverrides: Record<string, 'VACANT_CLEAN' | 'VACANT_DIRTY'>,
    nextLogs: MovementLog[]
  ) => {
    fetch('/api/v1/reception/portal-state', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        bookings: nextBookings,
        roomOverrides: nextOverrides,
        movementLogs: nextLogs,
      }),
    }).catch(() => {});
  };

  useEffect(() => {
    let active = true;
    fetch('/api/v1/reception/portal-state')
      .then((res) => (res.ok ? res.json() : null))
      .then((d) => {
        if (!active || !d?.success || !d.data) return;
        const { bookings, roomOverrides, movementLogs: remoteLogs } = d.data;
        if (Array.isArray(bookings) && bookings.length > 0) {
          setDynamicReservations((prev) => {
            const map = new Map<string, ReservationRecord>();
            prev.forEach((r) => map.set(r.id, r));
            bookings.forEach((r: ReservationRecord) => map.set(r.id, r));
            const merged = Array.from(map.values());
            try {
              localStorage.setItem('aurastays_reception_bookings', JSON.stringify(merged));
            } catch {}
            return merged;
          });
        }
        if (roomOverrides && typeof roomOverrides === 'object' && Object.keys(roomOverrides).length > 0) {
          setRoomStatusOverrides((prev) => {
            const merged = { ...prev, ...roomOverrides };
            try {
              localStorage.setItem('aurastays_room_overrides', JSON.stringify(merged));
            } catch {}
            return merged;
          });
        }
        if (Array.isArray(remoteLogs) && remoteLogs.length > 0) {
          setMovementLogs(remoteLogs);
          try {
            localStorage.setItem('aurastays_movement_logs', JSON.stringify(remoteLogs));
          } catch {}
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Keep dynamicReservations updated when prop changes
  useEffect(() => {
    setDynamicReservations((prev) => {
      const prevIds = new Set(prev.map((r) => r.id));
      const incoming = reservations.filter((r) => !prevIds.has(r.id));
      if (incoming.length > 0) {
        return [...incoming, ...prev];
      }
      return prev;
    });
  }, [reservations]);

  // Compute Full 110-room status
  const allRooms = useMemo(
    () => generateHotelRooms(dynamicReservations, roomStatusOverrides),
    [dynamicReservations, roomStatusOverrides]
  );

  const bookedRoomsCount = useMemo(() => allRooms.filter((r) => r.status === 'OCCUPIED').length, [allRooms]);
  const emptyRoomsCount = useMemo(() => allRooms.filter((r) => r.status === 'VACANT_CLEAN').length, [allRooms]);
  const dirtyRoomsCount = useMemo(() => allRooms.filter((r) => r.status === 'VACANT_DIRTY').length, [allRooms]);

  // Filtered Rooms
  const filteredRooms = useMemo(() => {
    return allRooms.filter((r) => {
      const matchesStatus = roomFilter === 'ALL' || r.status === roomFilter;
      const matchesFloor = floorFilter === 'ALL' || r.floor === floorFilter;
      const query = roomSearch.trim().toLowerCase();
      const matchesSearch =
        !query ||
        r.number.includes(query) ||
        r.category.toLowerCase().includes(query) ||
        (r.guestName && r.guestName.toLowerCase().includes(query)) ||
        (r.guestPhone && r.guestPhone.includes(query));

      return matchesStatus && matchesFloor && matchesSearch;
    });
  }, [allRooms, roomFilter, floorFilter, roomSearch]);

  // Members list
  const filteredMembers = useMemo(() => {
    return INITIAL_MEMBERS_LIST.filter((m) => {
      const matchesTier = memberTierFilter === 'ALL' || m.tier === memberTierFilter;
      const query = memberSearch.trim().toLowerCase();
      const matchesSearch =
        !query ||
        m.name.toLowerCase().includes(query) ||
        m.memberNumber.toLowerCase().includes(query) ||
        m.phone.includes(query) ||
        m.email.toLowerCase().includes(query);

      return matchesTier && matchesSearch;
    });
  }, [memberTierFilter, memberSearch]);

  // Filtered Room Service Orders
  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchesStatus = orderStatusFilter === 'ALL' || o.kitchenStatus === orderStatusFilter;
      const query = orderSearch.trim().toLowerCase();
      const matchesSearch =
        !query ||
        o.id.toLowerCase().includes(query) ||
        (o.roomNumber && o.roomNumber.includes(query)) ||
        (o.guestName && o.guestName.toLowerCase().includes(query)) ||
        o.items.some((item) => item.name.toLowerCase().includes(query));

      return matchesStatus && matchesSearch;
    });
  }, [orders, orderStatusFilter, orderSearch]);

  // Filtered Movement Logs
  const filteredMovementLogs = useMemo(() => {
    return movementLogs.filter((l) => {
      const matchesType = movementFilter === 'ALL' || l.type === movementFilter;
      const query = movementSearch.trim().toLowerCase();
      const matchesSearch =
        !query ||
        l.guestName.toLowerCase().includes(query) ||
        l.roomNumber.includes(query) ||
        l.guestPhone.includes(query) ||
        l.idProof.toLowerCase().includes(query);

      return matchesType && matchesSearch;
    });
  }, [movementLogs, movementFilter, movementSearch]);

  // BOOKING MODAL STATES
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingRoomNumber, setBookingRoomNumber] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [idType, setIdType] = useState('Aadhaar Card');
  const [idNumber, setIdNumber] = useState('');
  const [customerType, setCustomerType] = useState<'STANDARD' | 'MEMBER'>('STANDARD');
  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [stayDuration, setStayDuration] = useState<'12_HOURS' | '1_NIGHT' | '2_NIGHTS' | '3_NIGHTS'>('12_HOURS');
  const [guestCount, setGuestCount] = useState(1);
  const [paymentMode, setPaymentMode] = useState<'CASH' | 'UPI' | 'CARD' | 'UNPAID'>('UPI');
  const [issueKeyCard, setIssueKeyCard] = useState(true);
  const [specialRequests, setSpecialRequests] = useState('');
  const [bookingNotification, setBookingNotification] = useState<{ type: 'success' | 'info'; text: string } | null>(null);

  // CONFIRMED VOUCHER SLIP
  const [confirmedBookingSlip, setConfirmedBookingSlip] = useState<{
    bookingRef: string;
    roomNumber: string;
    roomCategory: string;
    guestName: string;
    guestPhone: string;
    checkInDate: string;
    checkOutDate: string;
    keyCard: string;
    totalAmount: number;
    paymentMode: string;
    paymentStatus: string;
    dutyOfficer: string;
    counter: string;
  } | null>(null);

  // CHECK-OUT MODAL STATES
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [checkoutRoom, setCheckoutRoom] = useState<RoomInventoryItem | null>(null);
  const [checkoutPaymentMode, setCheckoutPaymentMode] = useState<'CASH' | 'UPI' | 'CARD'>('UPI');
  const [keyCardReturned, setKeyCardReturned] = useState(true);

  // Selected room for booking calculations
  const selectedRoomForForm = useMemo(() => {
    return allRooms.find((r) => r.number === bookingRoomNumber) || allRooms.find((r) => r.status === 'VACANT_CLEAN') || allRooms[0];
  }, [allRooms, bookingRoomNumber]);

  const computedTotal = useMemo(() => {
    if (!selectedRoomForForm) return 1000;
    const base = selectedRoomForForm.ratePer12Hrs;
    let multiplier = 1;
    if (stayDuration === '1_NIGHT') multiplier = 1.5;
    else if (stayDuration === '2_NIGHTS') multiplier = 3.0;
    else if (stayDuration === '3_NIGHTS') multiplier = 4.5;

    let sub = base * multiplier;
    if (customerType === 'MEMBER') {
      sub = sub * 0.9; // 10% loyalty discount
    }
    return Math.round(sub * 1.05); // 5% GST
  }, [selectedRoomForForm, stayDuration, customerType]);

  const handleOpenBookingModal = (room?: RoomInventoryItem | null) => {
    if (room) {
      setBookingRoomNumber(room.number);
    } else {
      const firstAvailable = allRooms.find((r) => r.status === 'VACANT_CLEAN');
      setBookingRoomNumber(firstAvailable ? firstAvailable.number : '102');
    }
    setGuestName('');
    setGuestPhone('');
    setGuestEmail('');
    setIdNumber('');
    setIdType('Aadhaar Card');
    setCustomerType('STANDARD');
    setSelectedMemberId('');
    setStayDuration('12_HOURS');
    setGuestCount(1);
    setPaymentMode('UPI');
    setIssueKeyCard(true);
    setSpecialRequests('');
    setIsBookingModalOpen(true);
  };

  const handleSelectMember = (memId: string) => {
    setSelectedMemberId(memId);
    if (!memId) {
      setCustomerType('STANDARD');
      return;
    }
    const mem = INITIAL_MEMBERS_LIST.find((m) => m.id === memId);
    if (mem) {
      setCustomerType('MEMBER');
      setGuestName(mem.name);
      setGuestPhone(mem.phone);
      setGuestEmail(mem.email);
      setIdType('Passport / Member ID');
      setIdNumber(mem.memberNumber);
    }
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingRoomNumber || !guestName.trim() || !guestPhone.trim() || !idNumber.trim()) {
      alert('Please fill all required guest details (Name, Phone, ID Proof, and Room).');
      return;
    }

    const room = allRooms.find((r) => r.number === bookingRoomNumber) || selectedRoomForForm;
    const newRef = `BK-${Date.now().toString().slice(-6)}`;
    const checkIn = `Today, ${currentTime}`;
    const checkOut =
      stayDuration === '12_HOURS'
        ? `Today (${new Date(Date.now() + 12 * 3600000).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })})`
        : `${new Date(Date.now() + 86400000).toLocaleDateString('en-GB')} (11:00 AM Checkout)`;

    const newRecord: ReservationRecord = {
      id: `res-${Date.now()}`,
      bookingReference: newRef,
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim() || `${guestName.toLowerCase().replace(/\s+/g, '')}@guest.aurastays.com`,
      guestPhone: guestPhone.trim(),
      isVip: customerType === 'MEMBER',
      memberTier: customerType === 'MEMBER' ? 'GOLD' : undefined,
      roomNumber: room.number,
      roomType: room.category,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      status: 'CHECKED_IN',
      folioBalance: paymentMode === 'UNPAID' ? computedTotal : 0,
      totalAmount: computedTotal,
      paymentStatus: paymentMode === 'UNPAID' ? 'UNPAID' : 'PAID',
      specialRequests: specialRequests.trim() || 'Front Desk Room Allocation',
    };

    const updatedBookings = [newRecord, ...dynamicReservations];
    setDynamicReservations(updatedBookings);
    try {
      localStorage.setItem('aurastays_reception_bookings', JSON.stringify(updatedBookings));
    } catch {}

    onBookRoom?.(newRecord);

    const nextOverrides = { ...roomStatusOverrides };
    delete nextOverrides[room.number];
    setRoomStatusOverrides(nextOverrides);
    try {
      localStorage.setItem('aurastays_room_overrides', JSON.stringify(nextOverrides));
    } catch {}

    const newLog: MovementLog = {
      id: `mov-${Date.now()}`,
      type: 'CHECK_IN',
      guestName: newRecord.guestName,
      guestPhone: newRecord.guestPhone,
      roomNumber: room.number,
      roomCategory: room.category,
      timestamp: `Today, ${currentTime}`,
      idProof: `${idType} (${idNumber}) (Verified)`,
      keyCardStatus: issueKeyCard ? `Key Card #K-${room.number} Handed Over` : 'Digital PIN Access Issued',
      settlementStatus: paymentMode === 'UNPAID' ? 'Folio Active (Billed to Room)' : `Paid ₹${computedTotal.toLocaleString()} via ${paymentMode}`,
      dutyOfficer: `${receptionist.name} (${receptionist.counter || 'Terminal 01'})`,
      notes: specialRequests || 'Counter walk-in check-in',
    };

    const updatedLogs = [newLog, ...movementLogs];
    setMovementLogs(updatedLogs);
    try {
      localStorage.setItem('aurastays_movement_logs', JSON.stringify(updatedLogs));
    } catch {}

    syncPortalStateToApi(updatedBookings, nextOverrides, updatedLogs);

    setIsBookingModalOpen(false);

    setConfirmedBookingSlip({
      bookingRef: newRef,
      roomNumber: room.number,
      roomCategory: room.category,
      guestName: newRecord.guestName,
      guestPhone: newRecord.guestPhone,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      keyCard: `K-${room.number}`,
      totalAmount: computedTotal,
      paymentMode,
      paymentStatus: newRecord.paymentStatus,
      dutyOfficer: receptionist.name,
      counter: receptionist.counter || 'Terminal 01 - Main Lobby',
    });

    setBookingNotification({
      type: 'success',
      text: `Room ${room.number} successfully booked for ${newRecord.guestName}! Keycard #K-${room.number} issued.`,
    });
    setTimeout(() => setBookingNotification(null), 5000);
  };

  const handleOpenCheckoutModal = (room: RoomInventoryItem) => {
    setCheckoutRoom(room);
    setCheckoutPaymentMode('UPI');
    setKeyCardReturned(true);
    setIsCheckoutModalOpen(true);
  };

  const handleConfirmCheckout = () => {
    if (!checkoutRoom) return;
    const r = checkoutRoom;

    const updatedBookings = dynamicReservations.map((res) =>
      res.roomNumber === r.number ? { ...res, status: 'CHECKED_OUT' as const } : res
    );
    setDynamicReservations(updatedBookings);
    try {
      localStorage.setItem('aurastays_reception_bookings', JSON.stringify(updatedBookings));
    } catch {}

    onCheckoutRoom?.(r.number);

    const nextOverrides = { ...roomStatusOverrides, [r.number]: 'VACANT_DIRTY' as const };
    setRoomStatusOverrides(nextOverrides);
    try {
      localStorage.setItem('aurastays_room_overrides', JSON.stringify(nextOverrides));
    } catch {}

    const checkOutLog: MovementLog = {
      id: `mov-${Date.now()}`,
      type: 'CHECK_OUT',
      guestName: r.guestName || 'In-House Guest',
      guestPhone: r.guestPhone || '+91 98765 00000',
      roomNumber: r.number,
      roomCategory: r.category,
      timestamp: `Today, ${currentTime}`,
      idProof: 'Verified at Intake',
      keyCardStatus: keyCardReturned ? `Key Card #K-${r.number} Returned & Deactivated` : 'Key Card Retained',
      settlementStatus: `Settled to ₹0.00 via ${checkoutPaymentMode}`,
      dutyOfficer: `${receptionist.name} (${receptionist.counter || 'Terminal 01'})`,
      notes: 'Guest checked out successfully at Reception Desk',
    };

    const updatedLogs = [checkOutLog, ...movementLogs];
    setMovementLogs(updatedLogs);
    try {
      localStorage.setItem('aurastays_movement_logs', JSON.stringify(updatedLogs));
    } catch {}

    syncPortalStateToApi(updatedBookings, nextOverrides, updatedLogs);

    setIsCheckoutModalOpen(false);
    setCheckoutRoom(null);

    setBookingNotification({
      type: 'info',
      text: `Guest ${r.guestName} checked out of Room ${r.number}. Room marked for Housekeeping.`,
    });
    setTimeout(() => setBookingNotification(null), 5000);
  };

  const handleMarkClean = (roomNumber: string) => {
    const nextOverrides = { ...roomStatusOverrides, [roomNumber]: 'VACANT_CLEAN' as const };
    setRoomStatusOverrides(nextOverrides);
    try {
      localStorage.setItem('aurastays_room_overrides', JSON.stringify(nextOverrides));
    } catch {}
    syncPortalStateToApi(dynamicReservations, nextOverrides, movementLogs);
    setBookingNotification({
      type: 'success',
      text: `Room ${roomNumber} marked Clean & Ready for Intake.`,
    });
    setTimeout(() => setBookingNotification(null), 4000);
  };

  return (
    <div className={`space-y-6 ${!isEmbeddedInAdmin ? 'min-h-screen bg-slate-50 dark:bg-slate-950 p-4 sm:p-6 lg:p-8' : ''}`}>
      {/* Reception Top Header */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/80 px-2.5 py-0.5 rounded-full border border-blue-200/80 dark:border-blue-800 flex items-center gap-1.5">
              <ConciergeBell className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>RECEPTION DESK LIVE PORTAL</span>
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Intake & Booking Active</span>
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              • Terminal IST Clock: <strong className="font-mono text-slate-800 dark:text-slate-200">{currentTime}</strong>
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1.5 tracking-tight flex items-center gap-2">
            <span>Front Desk & Reception Operations</span>
          </h1>

          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Duty Officer: <strong className="text-slate-800 dark:text-slate-200">{receptionist.name}</strong> •{' '}
            {receptionist.counter || 'Terminal 01'} • Shift: Morning & Evening Desk
          </p>
        </div>

        {/* Action Controls & Logout */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={() => handleOpenBookingModal(null)}
            className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ Book Room (Walk-in)</span>
          </button>

          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors flex items-center gap-1.5 shadow-2xs"
            title="Print Reception Shift Report"
          >
            <Printer className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Print Report</span>
          </button>

          {theme && onToggleTheme && <ThemeToggle theme={theme} onToggle={onToggleTheme} />}

          {onLogout && (
            <button
              onClick={onLogout}
              className="px-3.5 py-2 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-xl border border-rose-200 dark:border-rose-900/60 transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </div>

      {/* Booking Notification Banner */}
      {bookingNotification && (
        <div
          className={`p-3.5 rounded-2xl border text-xs font-semibold flex items-center justify-between gap-2 shadow-xs animate-in slide-in-from-top-2 duration-200 ${
            bookingNotification.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
              : 'bg-blue-50 dark:bg-blue-950/80 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{bookingNotification.text}</span>
          </div>
          <button onClick={() => setBookingNotification(null)} className="p-1 hover:opacity-75">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* KPI Counters Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {/* Booked Rooms */}
        <div
          onClick={() => {
            setActiveTab('rooms');
            setRoomFilter('OCCUPIED');
          }}
          className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-rose-200/80 dark:border-rose-900/40 shadow-xs cursor-pointer hover:border-rose-400 transition-all"
        >
          <div className="flex items-center justify-between text-xs text-rose-600 dark:text-rose-400 font-bold">
            <span>Booked Rooms</span>
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {bookedRoomsCount}{' '}
            <span className="text-xs font-normal text-slate-400">/ 110 Total</span>
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Occupied by In-House Guests</div>
        </div>

        {/* Empty Rooms */}
        <div
          onClick={() => {
            setActiveTab('rooms');
            setRoomFilter('VACANT_CLEAN');
          }}
          className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-emerald-200/80 dark:border-emerald-900/40 shadow-xs cursor-pointer hover:border-emerald-400 transition-all"
        >
          <div className="flex items-center justify-between text-xs text-emerald-600 dark:text-emerald-400 font-bold">
            <span>Empty & Available</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {emptyRoomsCount}{' '}
            <span className="text-xs font-normal text-slate-400">Rooms</span>
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Clean & Ready for Check-in</div>
        </div>

        {/* Active Members */}
        <div
          onClick={() => setActiveTab('members')}
          className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-purple-200/80 dark:border-purple-900/40 shadow-xs cursor-pointer hover:border-purple-400 transition-all"
        >
          <div className="flex items-center justify-between text-xs text-purple-600 dark:text-purple-400 font-bold">
            <span>Loyalty Members</span>
            <Award className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {INITIAL_MEMBERS_LIST.length}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Platinum, Gold & Silver Tiers</div>
        </div>

        {/* Room F&B Orders */}
        <div
          onClick={() => setActiveTab('orders')}
          className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-blue-200/80 dark:border-blue-900/40 shadow-xs cursor-pointer hover:border-blue-400 transition-all"
        >
          <div className="flex items-center justify-between text-xs text-blue-600 dark:text-blue-400 font-bold">
            <span>Room Food Orders</span>
            <UtensilsCrossed className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {orders.length}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Active Tray Orders Dispatched</div>
        </div>

        {/* Movement Logs */}
        <div
          onClick={() => setActiveTab('logs')}
          className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs cursor-pointer hover:border-blue-400 transition-all"
        >
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 font-bold">
            <span>Coming / Going Logs</span>
            <Calendar className="w-4 h-4 text-slate-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {movementLogs.length}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Check-in / Check-out Records</div>
        </div>
      </div>

      {/* Reception Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'cockpit', label: '📊 Unified Reception Cockpit', icon: Layers },
          { id: 'rooms', label: `🏨 Booked & Empty Rooms (${allRooms.length})`, icon: BedDouble },
          { id: 'members', label: `⭐ Membership List (${INITIAL_MEMBERS_LIST.length})`, icon: CreditCard },
          { id: 'orders', label: `🍽️ Room F&B Orders (${orders.length})`, icon: UtensilsCrossed },
          { id: 'logs', label: `📋 All Activity Logs & Movement (${movementLogs.length})`, icon: ArrowDownRight },
        ].map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
              }`}
            >
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: UNIFIED COCKPIT (All 4 modules in one master view) */}
      {activeTab === 'cockpit' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Panel 1: Booked & Empty Rooms Preview */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <BedDouble className="w-4 h-4 text-blue-600" />
                  <span>Booked Rooms vs Empty Rooms</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {bookedRoomsCount} Occupied • {emptyRoomsCount} Available
                </p>
              </div>
              <button
                onClick={() => setActiveTab('rooms')}
                className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline flex items-center gap-1"
              >
                <span>View Full Rack</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {allRooms
                .filter((r) => r.status === 'OCCUPIED' || r.number === '102' || r.number === '105')
                .slice(0, 6)
                .map((room) => (
                  <div
                    key={room.number}
                    className={`p-3 rounded-2xl border flex items-center justify-between text-xs ${
                      room.status === 'OCCUPIED'
                        ? 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/40'
                        : 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono font-bold ${
                          room.status === 'OCCUPIED'
                            ? 'bg-rose-600 text-white'
                            : 'bg-emerald-600 text-white'
                        }`}
                      >
                        {room.number}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                          <span>{room.status === 'OCCUPIED' ? room.guestName : 'Available for Intake'}</span>
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                              room.status === 'OCCUPIED'
                                ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                                : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            }`}
                          >
                            {room.status === 'OCCUPIED' ? 'BOOKED' : 'EMPTY'}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {room.category} • Floor {room.floor}
                        </div>
                      </div>
                    </div>

                    <div className="text-right flex items-center gap-2.5">
                      <div>
                        <div className="font-bold font-mono text-slate-900 dark:text-white">
                          {room.status === 'OCCUPIED' ? `₹${room.folioBalance} Folio` : `₹${room.ratePer12Hrs} / 12h`}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {room.status === 'OCCUPIED' ? room.outTime : 'Clean & Inspected'}
                        </div>
                      </div>

                      {room.status !== 'OCCUPIED' ? (
                        <button
                          type="button"
                          onClick={() => handleOpenBookingModal(room)}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-2xs cursor-pointer flex items-center gap-1 active:scale-95"
                        >
                          <Plus className="w-3 h-3" />
                          <span>Book</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleOpenCheckoutModal(room)}
                          className="px-2 py-1 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 rounded-lg text-[10px] font-bold"
                        >
                          Out
                        </button>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Panel 2: Room F&B Orders Preview */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <UtensilsCrossed className="w-4 h-4 text-blue-600" />
                  <span>Which Room Ordered Which Items</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {orders.length} In-Room Dining Tray Orders
                </p>
              </div>
              <button
                onClick={() => setActiveTab('orders')}
                className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline flex items-center gap-1"
              >
                <span>All Orders</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold px-2 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300">
                        Room {order.roomNumber || '101'}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {order.guestName || 'harsha'}
                      </span>
                    </div>
                    <span className="font-mono font-bold text-slate-900 dark:text-white text-sm">
                      ₹{order.grandTotal.toFixed(2)}
                    </span>
                  </div>

                  {/* Items Ordered List */}
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 text-[11px] space-y-1">
                    {order.items.map((it, idx) => (
                      <div key={idx} className="flex items-center justify-between text-slate-700 dark:text-slate-300">
                        <span>
                          <strong className="text-blue-600 dark:text-blue-400">{it.quantity}×</strong> {it.name}
                        </span>
                        <span className="font-mono text-slate-400">₹{it.price * it.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                    <span>Folio: Charged directly to Room</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      Status: {order.kitchenStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Panel 3: Membership List Preview */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-purple-600" />
                  <span>Membership Registry</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {INITIAL_MEMBERS_LIST.length} Registered Club Members
                </p>
              </div>
              <button
                onClick={() => setActiveTab('members')}
                className="text-xs text-purple-600 dark:text-purple-400 font-bold hover:underline flex items-center gap-1"
              >
                <span>Full Directory</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {INITIAL_MEMBERS_LIST.slice(0, 5).map((m) => (
                <div
                  key={m.id}
                  className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950 flex items-center justify-center text-purple-700 dark:text-purple-300 font-bold text-xs">
                      {m.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <span>{m.name}</span>
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full ${
                            m.tier === 'PLATINUM'
                              ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                              : m.tier === 'GOLD'
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                              : 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {m.tier}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                        {m.memberNumber} • {m.phone}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-bold font-mono text-purple-600 dark:text-purple-400">
                      {m.pointsBalance.toLocaleString()} pts
                    </div>
                    <div className="text-[10px] text-slate-400">Exp: {m.expiryDate}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Panel 4: Coming & Going Logs Preview */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ArrowDownRight className="w-4 h-4 text-emerald-600" />
                  <span>Who Are Coming & Going Logs</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Live Guest Check-in & Check-out Movements
                </p>
              </div>
              <button
                onClick={() => setActiveTab('logs')}
                className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline flex items-center gap-1"
              >
                <span>Full Logs</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {movementLogs.slice(0, 4).map((log) => {
                const isCheckIn = log.type === 'CHECK_IN';
                return (
                  <div
                    key={log.id}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`p-1.5 rounded-xl ${
                          isCheckIn
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        {isCheckIn ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                      </span>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                          <span>{log.guestName}</span>
                          <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400 font-semibold">
                            (Room {log.roomNumber})
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {isCheckIn ? 'Coming In: ' : 'Going Out: '}
                          <span className="font-medium">{log.idProof}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-bold text-slate-900 dark:text-white">{log.timestamp}</div>
                      <div className="text-[10px] text-slate-400">{log.dutyOfficer}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ALL BOOKED ROOMS & EMPTY ROOMS */}
      {activeTab === 'rooms' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-xs space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Booked Rooms & Empty Rooms Inventory (110 Rooms)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Full visual room rack across Floors 1, 2, and 3. Inspect in-house guests, check-in schedules, and vacant clean rooms.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Floor Switcher */}
              <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
                {[
                  { id: 'ALL', label: 'All Floors' },
                  { id: 1, label: 'Floor 1' },
                  { id: 2, label: 'Floor 2' },
                  { id: 3, label: 'Floor 3' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFloorFilter(f.id as any)}
                    className={`px-3 py-1 rounded-lg transition-all ${
                      floorFilter === f.id
                        ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 font-bold shadow-2xs'
                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Status Filter */}
              <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
                <button
                  onClick={() => setRoomFilter('ALL')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    roomFilter === 'ALL'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold shadow-2xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  All (110)
                </button>
                <button
                  onClick={() => setRoomFilter('OCCUPIED')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    roomFilter === 'OCCUPIED'
                      ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 font-bold shadow-2xs'
                      : 'text-slate-500 hover:text-rose-600'
                  }`}
                >
                  🔴 Booked ({bookedRoomsCount})
                </button>
                <button
                  onClick={() => setRoomFilter('VACANT_CLEAN')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    roomFilter === 'VACANT_CLEAN'
                      ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 font-bold shadow-2xs'
                      : 'text-slate-500 hover:text-emerald-600'
                  }`}
                >
                  🟢 Empty ({emptyRoomsCount})
                </button>
                <button
                  onClick={() => setRoomFilter('VACANT_DIRTY')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    roomFilter === 'VACANT_DIRTY'
                      ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 font-bold shadow-2xs'
                      : 'text-slate-500 hover:text-amber-600'
                  }`}
                >
                  🟡 Cleaning ({dirtyRoomsCount})
                </button>
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-48">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Room # or guest..."
                  value={roomSearch}
                  onChange={(e) => setRoomSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>
          </div>

          {/* Rooms Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {filteredRooms.map((r) => {
              const isOccupied = r.status === 'OCCUPIED';
              const isClean = r.status === 'VACANT_CLEAN';

              return (
                <div
                  key={r.number}
                  className={`p-4 rounded-2xl border transition-all text-xs space-y-2.5 ${
                    isOccupied
                      ? 'bg-rose-50/40 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/50 shadow-2xs'
                      : isClean
                      ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50'
                      : 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-base font-black text-slate-900 dark:text-white">
                      Room {r.number}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isOccupied
                          ? 'bg-rose-600 text-white shadow-2xs'
                          : isClean
                          ? 'bg-emerald-600 text-white shadow-2xs'
                          : 'bg-amber-500 text-white'
                      }`}
                    >
                      {isOccupied ? '🔴 BOOKED' : isClean ? '🟢 EMPTY & READY' : '🟡 DIRTY'}
                    </span>
                  </div>

                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white line-clamp-1">
                      {r.category}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Floor {r.floor} • {r.bedType}
                    </div>
                  </div>

                  {isOccupied ? (
                    /* Booked Room Details */
                    <div className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-rose-200/80 dark:border-rose-900/40 space-y-1.5">
                      <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
                        <span>Guest: {r.guestName}</span>
                        <span className="font-mono text-rose-600 dark:text-rose-400">₹{r.folioBalance}</span>
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 font-mono flex items-center gap-1">
                        <Phone className="w-3 h-3 text-slate-400" />
                        <span>{r.guestPhone || 'No contact'}</span>
                      </div>
                      <div className="text-[10px] text-slate-500 flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800">
                        <span>Schedule:</span>
                        <span className="font-medium">{r.outTime || '11:00 Checkout'}</span>
                      </div>
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                        <span className="text-[10px] text-slate-400 font-mono">
                          Key: {r.keyCard || `K-${r.number}`}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenCheckoutModal(r);
                          }}
                          className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 dark:hover:bg-rose-900/80 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 rounded-lg text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                        >
                          <DoorOpen className="w-3 h-3" />
                          <span>Check Out</span>
                        </button>
                      </div>
                    </div>
                  ) : isClean ? (
                    /* Empty Clean Room Details */
                    <div className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-emerald-200/80 dark:border-emerald-900/40 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-slate-400">12-Hour Tariff:</div>
                        <div className="font-bold font-mono text-sm text-emerald-600 dark:text-emerald-400">
                          ₹{r.ratePer12Hrs.toLocaleString()}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenBookingModal(r);
                        }}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                        title="Book Room & Check In Guest"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Book Room</span>
                      </button>
                    </div>
                  ) : (
                    /* Dirty / Housekeeping Room Details */
                    <div className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-amber-200/80 dark:border-amber-900/40 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-slate-400">Housekeeping:</div>
                        <div className="font-bold font-mono text-xs text-amber-700 dark:text-amber-400">
                          Dirty / Cleaning
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMarkClean(r.number);
                          }}
                          className="px-2 py-1 bg-amber-100 hover:bg-amber-200 text-amber-800 dark:bg-amber-950 dark:text-amber-300 rounded-lg text-[10px] font-bold transition-all cursor-pointer"
                          title="Mark clean after housekeeping"
                        >
                          Mark Clean
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenBookingModal(r);
                          }}
                          className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[10px] font-bold shadow-2xs transition-all cursor-pointer"
                        >
                          Book
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: MEMBERSHIP LIST */}
      {activeTab === 'members' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Loyalty & VIP Membership Directory
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Front desk view of registered club members, loyalty tier privileges, point balances, and active vouchers.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {/* Tier Filter */}
              <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
                {['ALL', 'PLATINUM', 'GOLD', 'SILVER'].map((tier) => (
                  <button
                    key={tier}
                    onClick={() => setMemberTierFilter(tier as any)}
                    className={`px-3 py-1 rounded-lg transition-all ${
                      memberTierFilter === tier
                        ? 'bg-white dark:bg-slate-900 text-purple-600 dark:text-purple-400 font-bold shadow-2xs'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search member name or phone..."
                  value={memberSearch}
                  onChange={(e) => setMemberSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                />
              </div>
            </div>
          </div>

          {/* Members Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50/90 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                  <th className="py-3 px-4">MEMBER NUMBER & NAME</th>
                  <th className="py-3 px-3">TIER & STATUS</th>
                  <th className="py-3 px-3">CONTACT DETAILS</th>
                  <th className="py-3 px-3">PLAN NAME</th>
                  <th className="py-3 px-3">POINTS BALANCE</th>
                  <th className="py-3 px-4 text-right">EXPIRY DATE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredMembers.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-950 flex items-center justify-center text-purple-700 dark:text-purple-300 font-bold text-sm">
                          {m.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">{m.name}</div>
                          <div className="font-mono text-[11px] text-slate-400">{m.memberNumber}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-3">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          m.tier === 'PLATINUM'
                            ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border border-purple-200 dark:border-purple-800'
                            : m.tier === 'GOLD'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                            : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <Award className="w-3 h-3" />
                        <span>{m.tier}</span>
                      </span>
                    </td>

                    <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                      <div className="flex items-center gap-1 font-mono">{m.phone}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{m.email}</div>
                    </td>

                    <td className="py-3 px-3 text-slate-700 dark:text-slate-200 font-medium">
                      {m.plan}
                    </td>

                    <td className="py-3 px-3">
                      <span className="font-bold font-mono text-purple-600 dark:text-purple-400 text-sm">
                        {m.pointsBalance.toLocaleString()} pts
                      </span>
                      <div className="text-[10px] text-slate-400">{m.vouchersCount} Vouchers</div>
                    </td>

                    <td className="py-3 px-4 text-right font-mono text-slate-600 dark:text-slate-300">
                      {m.expiryDate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: ROOM F&B ORDERS ("Which room ordered which items") */}
      {activeTab === 'orders' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                In-Room Dining Orders & Tray Dispatch Ledger
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Front desk monitoring: See exactly which room ordered which items, quantities, KOT station routing, and folio settlement.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {/* Order Status Filter */}
              <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
                {['ALL', 'PENDING', 'PREPARING', 'READY', 'DELIVERED'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setOrderStatusFilter(st as any)}
                    className={`px-3 py-1 rounded-lg transition-all ${
                      orderStatusFilter === st
                        ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 font-bold shadow-2xs'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-60">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search Room # or item..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>
          </div>

          {/* Detailed Room Orders Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredOrders.map((ord) => (
              <div
                key={ord.id}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3.5 shadow-2xs"
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="px-3 py-1 bg-blue-600 text-white rounded-xl font-mono font-bold text-sm shadow-xs">
                      Room {ord.roomNumber || '101'}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white text-sm">
                        Guest: {ord.guestName || 'harsha'}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                        {ord.id} • KOT: {ord.kotNumber}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      ord.kitchenStatus === 'PENDING'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : ord.kitchenStatus === 'PREPARING'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                        : ord.kitchenStatus === 'READY'
                        ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}
                  >
                    {ord.kitchenStatus}
                  </span>
                </div>

                {/* Ordered Items List */}
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-2">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    ORDERED FOOD & DRINKS ({ord.items.length} items)
                  </div>

                  <div className="space-y-1.5 text-xs">
                    {ord.items.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-slate-800 dark:text-slate-200">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-3.5 h-3.5 rounded-xs border flex items-center justify-center shrink-0 ${
                              item.type === 'VEG'
                                ? 'border-emerald-600 bg-emerald-50'
                                : 'border-rose-600 bg-rose-50'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                item.type === 'VEG' ? 'bg-emerald-600' : 'bg-rose-600'
                              }`}
                            />
                          </span>
                          <span>
                            <strong className="text-blue-600 dark:text-blue-400">{item.quantity}×</strong>{' '}
                            {item.name}
                          </span>
                          <span className="text-[10px] text-slate-400 font-normal">
                            ({item.station})
                          </span>
                        </div>
                        <span className="font-mono font-bold text-slate-900 dark:text-white">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  {ord.notes && (
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 italic pt-1 border-t border-slate-100 dark:border-slate-800">
                      Note: "{ord.notes}"
                    </div>
                  )}
                </div>

                {/* Billing Summary */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <div>
                    <span className="text-[11px] text-slate-400">Settlement: </span>
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      Charged to Room Folio
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1">
                    <span className="text-[10px] text-slate-400">Total (incl. 5% GST):</span>
                    <span className="font-bold font-mono text-base text-slate-900 dark:text-white">
                      ₹{ord.grandTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: COMING AND GOING LOGS */}
      {activeTab === 'logs' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Guest Coming & Going (Check-In / Check-Out) Movement Logs
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Front desk audit trail of all arriving and departing guests, identity verification documents, key card issuance, and folio settlements.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {/* Type Filter */}
              <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
                <button
                  onClick={() => setMovementFilter('ALL')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    movementFilter === 'ALL'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold shadow-2xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  All ({movementLogs.length})
                </button>
                <button
                  onClick={() => setMovementFilter('CHECK_IN')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    movementFilter === 'CHECK_IN'
                      ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 font-bold shadow-2xs'
                      : 'text-slate-500 hover:text-emerald-600'
                  }`}
                >
                  🟢 Coming In (Check-Ins)
                </button>
                <button
                  onClick={() => setMovementFilter('CHECK_OUT')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    movementFilter === 'CHECK_OUT'
                      ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 font-bold shadow-2xs'
                      : 'text-slate-500 hover:text-amber-600'
                  }`}
                >
                  🔴 Going Out (Check-Outs)
                </button>
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-60">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search guest or room..."
                  value={movementSearch}
                  onChange={(e) => setMovementSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>
          </div>

          {/* Movement Logs Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50/90 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                  <th className="py-3 px-4">MOVEMENT & TIMESTAMP</th>
                  <th className="py-3 px-3">GUEST NAME & PHONE</th>
                  <th className="py-3 px-3">ROOM ALLOCATION</th>
                  <th className="py-3 px-3">IDENTITY VERIFIED</th>
                  <th className="py-3 px-3">KEY CARD STATUS</th>
                  <th className="py-3 px-3">FOLIO SETTLEMENT</th>
                  <th className="py-3 px-4 text-right">DUTY OFFICER</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredMovementLogs.map((log) => {
                  const isCheckIn = log.type === 'CHECK_IN';
                  return (
                    <tr key={log.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                              isCheckIn
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            }`}
                          >
                            {isCheckIn ? <ArrowDownRight className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
                            <span>{isCheckIn ? 'CHECK-IN' : 'CHECK-OUT'}</span>
                          </span>
                          <span className="font-bold text-slate-900 dark:text-white font-mono text-[11px]">
                            {log.timestamp}
                          </span>
                        </div>
                      </td>

                      <td className="py-3 px-3">
                        <div className="font-bold text-slate-900 dark:text-white">{log.guestName}</div>
                        <div className="font-mono text-[11px] text-slate-400 mt-0.5">{log.guestPhone}</div>
                      </td>

                      <td className="py-3 px-3">
                        <span className="font-bold font-mono text-blue-600 dark:text-blue-400">
                          Room {log.roomNumber}
                        </span>
                        <div className="text-[11px] text-slate-400 mt-0.5">{log.roomCategory}</div>
                      </td>

                      <td className="py-3 px-3 text-slate-700 dark:text-slate-300 font-medium">
                        {log.idProof}
                      </td>

                      <td className="py-3 px-3">
                        <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 font-mono text-[11px]">
                          <Lock className="w-3 h-3 text-slate-400" />
                          <span>{log.keyCardStatus}</span>
                        </span>
                      </td>

                      <td className="py-3 px-3 font-medium text-slate-700 dark:text-slate-300">
                        {log.settlementStatus}
                      </td>

                      <td className="py-3 px-4 text-right text-slate-500 font-medium">
                        {log.dutyOfficer}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL 1: FRONT DESK ROOM BOOKING & GUEST INTAKE */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-2xl w-full overflow-hidden max-h-[92vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/50 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white flex items-center justify-center shadow-xs">
                  <ConciergeBell className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span>Front Desk Room Booking & Intake</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      Walk-in / Direct
                    </span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Duty Officer: <strong>{receptionist.name}</strong> • Counter: {receptionist.counter || 'Terminal 01'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsBookingModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleConfirmBooking} className="p-6 space-y-4 text-xs overflow-y-auto flex-1">
              {/* Room Selection Banner */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block font-bold text-slate-800 dark:text-slate-200">
                    Allocated Room Number *
                  </label>
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                    Tariff: ₹{selectedRoomForForm.ratePer12Hrs.toLocaleString()} / 12 Hours
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <select
                      value={bookingRoomNumber}
                      onChange={(e) => setBookingRoomNumber(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl font-bold text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500/20"
                    >
                      {allRooms.map((rm) => (
                        <option
                          key={rm.number}
                          value={rm.number}
                          disabled={rm.status === 'OCCUPIED'}
                        >
                          Room {rm.number} — {rm.category} (Floor {rm.floor}) {rm.status === 'OCCUPIED' ? '• [Occupied]' : rm.status === 'VACANT_DIRTY' ? '• [Cleaning]' : '• [Ready]'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300">
                    <div className="font-semibold text-slate-900 dark:text-white">{selectedRoomForForm.category}</div>
                    <div className="text-slate-400">Floor {selectedRoomForForm.floor} • {selectedRoomForForm.bedType}</div>
                  </div>
                </div>
              </div>

              {/* Guest Profile & Quick Loyalty Member Fill */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[11px]">
                    Guest Personal & Identification Details
                  </span>

                  {/* Loyalty Member Picker */}
                  <div className="flex items-center gap-1.5 text-[11px]">
                    <Award className="w-3.5 h-3.5 text-purple-600" />
                    <span className="text-slate-500">Club Member?</span>
                    <select
                      value={selectedMemberId}
                      onChange={(e) => handleSelectMember(e.target.value)}
                      className="px-2 py-1 bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 rounded-lg font-bold text-[10px]"
                    >
                      <option value="">Standard Walk-in Guest</option>
                      {INITIAL_MEMBERS_LIST.map((m) => (
                        <option key={m.id} value={m.id}>
                          ⭐ {m.name} ({m.tier} • {m.memberNumber})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">
                      Guest Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rajesh Kumar"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">
                      Mobile Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. +91 98765 43210"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">
                      Guest Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        placeholder="e.g. guest@gmail.com"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">
                      Govt ID Proof Type *
                    </label>
                    <select
                      value={idType}
                      onChange={(e) => setIdType(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    >
                      <option value="Aadhaar Card">Aadhaar Card</option>
                      <option value="Passport">Passport</option>
                      <option value="Driving License">Driving License</option>
                      <option value="Voter ID">Voter ID</option>
                      <option value="PAN Card">PAN Card</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">
                      ID Proof Number *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. **** 4892 or Z981248"
                      value={idNumber}
                      onChange={(e) => setIdNumber(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>
              </div>

              {/* Stay Duration & Schedule */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">
                    Stay Duration & Package
                  </label>
                  <select
                    value={stayDuration}
                    onChange={(e) => setStayDuration(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <option value="12_HOURS">12-Hour Transit Stay (Standard Tariff)</option>
                    <option value="1_NIGHT">1 Night Standard (11:00 AM Checkout Next Day)</option>
                    <option value="2_NIGHTS">2 Nights Extended Stay</option>
                    <option value="3_NIGHTS">3 Nights Extended Stay</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">
                    Number of Guests
                  </label>
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <option value={1}>1 Guest (Primary)</option>
                    <option value={2}>2 Guests</option>
                    <option value={3}>3 Guests</option>
                    <option value={4}>4 Guests (Family)</option>
                  </select>
                </div>
              </div>

              {/* Billing & Settlement */}
              <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-900 dark:text-emerald-200">
                    Billing & Payment Settlement
                  </span>
                  <div className="text-right">
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400">Total (incl. 5% GST): </span>
                    <span className="text-base font-black font-mono text-emerald-700 dark:text-emerald-300">
                      ₹{computedTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
                      Payment Mode
                    </label>
                    <select
                      value={paymentMode}
                      onChange={(e) => setPaymentMode(e.target.value as any)}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 rounded-xl font-bold text-slate-900 dark:text-white"
                    >
                      <option value="UPI">UPI (GooglePay / PhonePe / Paytm)</option>
                      <option value="CASH">Cash at Counter</option>
                      <option value="CARD">Credit / Debit Card (POS Swipe)</option>
                      <option value="UNPAID">Post to Room Folio (Pay at Checkout)</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2 pt-5">
                    <input
                      type="checkbox"
                      id="issueKeyCard"
                      checked={issueKeyCard}
                      onChange={(e) => setIssueKeyCard(e.target.checked)}
                      className="w-4 h-4 text-emerald-600 rounded-md focus:ring-emerald-500 cursor-pointer"
                    />
                    <label htmlFor="issueKeyCard" className="text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                      Encode & Issue RFID Keycard (#K-{selectedRoomForForm.number})
                    </label>
                  </div>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">
                  Special Notes / Guest Preferences (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Quiet floor requested, extra pillows, early breakfast"
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                />
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsBookingModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-xs transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm Booking & Check In Guest</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: CONFIRMED BOOKING SLIP & KEYCARD VOUCHER */}
      {confirmedBookingSlip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full overflow-hidden p-6 space-y-4">
            {/* Header */}
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                Booking Confirmed & Room Allocated!
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                AURAStays Front Desk Guest Check-in Voucher
              </p>
            </div>

            {/* Slip Card */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5 text-xs font-mono">
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="text-slate-400 font-sans">Booking Ref:</span>
                <span className="font-bold text-blue-600 dark:text-blue-400">{confirmedBookingSlip.bookingRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-sans">Room Allocated:</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  Room {confirmedBookingSlip.roomNumber} ({confirmedBookingSlip.roomCategory})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-sans">Guest Name:</span>
                <span className="font-bold text-slate-900 dark:text-white font-sans">{confirmedBookingSlip.guestName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-sans">Contact:</span>
                <span className="text-slate-700 dark:text-slate-300">{confirmedBookingSlip.guestPhone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-sans">Key Card Issued:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>{confirmedBookingSlip.keyCard}</span>
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-sans">Tariff & Billing:</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  ₹{confirmedBookingSlip.totalAmount.toLocaleString()} ({confirmedBookingSlip.paymentMode})
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 dark:border-slate-800 pt-2">
                <span className="text-slate-400 font-sans">Duty Officer:</span>
                <span className="font-sans text-slate-600 dark:text-slate-300">{confirmedBookingSlip.dutyOfficer}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between gap-2 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Slip</span>
              </button>

              <button
                type="button"
                onClick={() => setConfirmedBookingSlip(null)}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Done / View Room Grid
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: GUEST CHECK-OUT & FOLIO SETTLEMENT */}
      {isCheckoutModalOpen && checkoutRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                  <DoorOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Guest Check-Out & Folio Settlement
                  </h3>
                  <p className="text-xs text-slate-400">
                    Room {checkoutRoom.number} • {checkoutRoom.category}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsCheckoutModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">In-House Guest:</span>
                <span className="font-bold text-slate-900 dark:text-white">{checkoutRoom.guestName || 'In-House Guest'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Phone Contact:</span>
                <span className="font-mono text-slate-700 dark:text-slate-300">{checkoutRoom.guestPhone || 'No contact'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Outstanding Folio Balance:</span>
                <span className="font-mono font-bold text-rose-600 dark:text-rose-400 text-sm">
                  ₹{checkoutRoom.folioBalance || 0}
                </span>
              </div>
            </div>

            {/* Settlement Mode */}
            <div className="space-y-2 text-xs">
              <label className="block font-semibold text-slate-700 dark:text-slate-300">
                Folio Settlement Mode
              </label>
              <select
                value={checkoutPaymentMode}
                onChange={(e) => setCheckoutPaymentMode(e.target.value as any)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl font-bold text-slate-900 dark:text-white"
              >
                <option value="UPI">UPI (GooglePay / PhonePe / Paytm)</option>
                <option value="CASH">Cash at Counter</option>
                <option value="CARD">Credit / Debit Card (POS Swipe)</option>
              </select>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="returnKey"
                  checked={keyCardReturned}
                  onChange={(e) => setKeyCardReturned(e.target.checked)}
                  className="w-4 h-4 text-rose-600 rounded-md focus:ring-rose-500 cursor-pointer"
                />
                <label htmlFor="returnKey" className="text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                  Key Card #K-{checkoutRoom.number} Returned & Deactivated
                </label>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsCheckoutModalOpen(false)}
                className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold text-xs"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirmCheckout}
                className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <DoorOpen className="w-4 h-4" />
                <span>Complete Check-Out & Release Room</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
