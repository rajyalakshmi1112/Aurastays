import { useState, useEffect } from 'react';
import {
  BedDouble,
  DollarSign,
  TrendingUp,
  Users,
  RefreshCw,
  Plus,
  ConciergeBell,
  CalendarClock,
  ArrowRight,
  Search,
  Sparkles,
} from 'lucide-react';

import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MetricCard } from './components/MetricCard';
import { RoomStatusOverview } from './components/RoomStatusOverview';
import { ChartsSection } from './components/ChartsSection';
import { ReservationsTable } from './components/ReservationsTable';
import { QuickCheckInModal } from './components/QuickCheckInModal';
import { PostFolioChargeModal } from './components/PostFolioChargeModal';
import { GuestFolioModal } from './components/GuestFolioModal';
import { ReceptionHubModal } from './components/ReceptionHubModal';
import { ToastContainer } from './components/Toast';
import { LoginPage, AuthSession } from './components/LoginPage';

// Domain Module Views
import { ReceptionBookingView } from './modules/reception/ReceptionBookingView';
import { ReceptionPortalView } from './modules/reception/ReceptionPortalView';
import { RoomsView } from './modules/rooms/RoomsView';
import { FrontDeskView } from './modules/frontdesk/FrontDeskView';
import { GuestCrmView } from './modules/crm/GuestCrmView';
import { MembershipView } from './modules/membership/MembershipView';
import { RestaurantView } from './modules/restaurant/RestaurantView';
import { KitchenDisplayView } from './modules/restaurant/KitchenDisplayView';
import { RoomServiceView } from './modules/restaurant/RoomServiceView';
import { HousekeepingView } from './modules/housekeeping/HousekeepingView';
import { LaundryView } from './modules/laundry/LaundryView';
import { InventoryView } from './modules/inventory/InventoryView';
import { ProcurementView } from './modules/procurement/ProcurementView';
import { FinanceView } from './modules/finance/FinanceView';
import { EmployeeView } from './modules/hr/EmployeeView';
import { ShiftsView } from './modules/hr/ShiftsView';
import { MaintenanceView } from './modules/maintenance/MaintenanceView';
import { BanquetsView } from './modules/banquets/BanquetsView';
import { ReportsView } from './modules/reports/ReportsView';
import { NotificationsView } from './modules/notifications/NotificationsView';
import { PropertyView } from './modules/property/PropertyView';
import { UsersView } from './modules/rbac/UsersView';
import { RbacView } from './modules/rbac/RbacView';
import { SettingsView } from './modules/settings/SettingsView';
import { MemberPortalView } from './modules/portal/MemberPortalView';

import {
  INITIAL_METRICS,
  INITIAL_ROOM_STATUS,
  INITIAL_RESERVATIONS,
} from './data/mockData';
import { ModuleId, ReservationRecord, ToastMessage, RestaurantOrder, OrderKitchenStatus } from './types';

export default function App() {
  // Theme state: light / dark with persistent storage & reactive DOM sync
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('aurastays_theme');
    return (saved as 'light' | 'dark') || 'dark';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('aurastays_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      if (next === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      try {
        localStorage.setItem('aurastays_theme', next);
      } catch {}
      return next;
    });
  };

  // Auth Session state: Admin vs Member Portal
  const [authSession, setAuthSession] = useState<AuthSession | null>(() => {
    const saved = sessionStorage.getItem('aurastays_session');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (session: AuthSession) => {
    setAuthSession(session);
    sessionStorage.setItem('aurastays_session', JSON.stringify(session));
    addToast(
      'success',
      session.type === 'admin' ? 'Staff Authentication Successful' : 'Member Welcome',
      `Signed in as ${session.user.name}.`
    );
  };

  const handleLogout = () => {
    setAuthSession(null);
    sessionStorage.removeItem('aurastays_session');
    addToast('info', 'Signed Out', 'You have been safely disconnected from AURAStays.');
  };

  // Navigation & Data State
  const [currentModule, setCurrentModule] = useState<ModuleId>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Clean persistent state (synced with PostgreSQL/Express backend)
  const [reservations, setReservations] = useState<ReservationRecord[]>(INITIAL_RESERVATIONS);
  const [metrics, setMetrics] = useState(INITIAL_METRICS);
  const [roomStatus, setRoomStatus] = useState(INITIAL_ROOM_STATUS);

  // Synchronize bookings from Reception FIFO API across all operational modules
  const syncBookingsFromApi = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/v1/reception/bookings');
      const d = await res.json();
      if (d.success && Array.isArray(d.data)) {
        const mapped: ReservationRecord[] = d.data.map((b: any) => ({
          id: b.id,
          bookingReference: b.bookingRef,
          guestName: b.customerName,
          guestEmail: b.customerEmail || 'counter.intake@aurastays.com',
          guestPhone: b.customerPhone || '9876543210',
          isVip: b.customerType === 'MEMBERSHIP' && b.membershipTier === 'PLATINUM',
          memberTier: b.membershipTier,
          roomNumber: b.roomNumber,
          roomType: b.roomType,
          checkInDate: `${b.bookingDate} (${b.inTime || '14:00'})`,
          checkOutDate: `${b.bookingDate} (${b.outTime || '11:00'})`,
          status: b.status === 'Confirmed' ? 'CONFIRMED' : b.status === 'Completed' ? 'CHECKED_OUT' : 'CANCELLED',
          folioBalance: b.rate,
          totalAmount: b.rate,
          paymentStatus: 'UNPAID',
          specialRequests: `FIFO Priority #${b.queuePosition || 1} • Slot: ${b.timeSlotLabel}`,
        }));
        setReservations(mapped);

        const confirmedBookings = d.data.filter((b: any) => b.status === 'Confirmed');
        const confirmedCount = confirmedBookings.length;
        const totalRev = confirmedBookings.reduce((acc: number, curr: any) => acc + (curr.rate || 0), 0);
        const totalRooms = 110;
        const occRate = Math.round((confirmedCount / totalRooms) * 100);

        setMetrics((prev) => ({
          ...prev,
          occupancyRate: occRate,
          dailyRevenue: totalRev,
          inHouseGuests: confirmedCount,
          arrivalsToday: confirmedCount,
          departuresToday: 0,
        }));

        setRoomStatus((prev) => ({
          ...prev,
          occupied: confirmedCount,
          vacantClean: Math.max(0, totalRooms - confirmedCount),
        }));
      }
    } catch (e) {
      console.warn('Syncing bookings failed:', e);
    }
  };

  useEffect(() => {
    syncBookingsFromApi();
    const timer = setInterval(syncBookingsFromApi, 4000);
    return () => clearInterval(timer);
  }, []);

  // Modals state
  const [isReceptionHubOpen, setIsReceptionHubOpen] = useState(false);
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);
  const [isPostChargeModalOpen, setIsPostChargeModalOpen] = useState(false);
  const [isFolioModalOpen, setIsFolioModalOpen] = useState(false);
  const [selectedGuest, setSelectedGuest] = useState<ReservationRecord | null>(null);

  // Toast notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: 'success' | 'error' | 'info', title: string, message: string) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Restaurant & F&B Orders State (Synchronized with KDS & Room Service)
  const [orders, setOrders] = useState<RestaurantOrder[]>(() => {
    const saved = localStorage.getItem('aurastays_orders');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return [
      {
        id: 'ORD-261121-1001',
        kotNumber: 'KOT-1042',
        serviceType: 'ROOM_SERVICE',
        roomNumber: '101',
        guestName: 'harsha',
        items: [
          {
            id: 'item-v1',
            name: 'Veg Fried Rice',
            code: 'FNB-V101',
            price: 120,
            quantity: 2,
            type: 'VEG',
            station: 'Chinese & Wok Station',
            category: 'Rice & Noodles',
          },
          {
            id: 'item-v4',
            name: 'Paneer Butter Masala',
            code: 'FNB-V104',
            price: 190,
            quantity: 1,
            type: 'VEG',
            station: 'Curry & Tandoor Station',
            category: 'Curries & Gravies',
          },
          {
            id: 'item-nv5',
            name: 'Chicken Dum Biryani',
            code: 'FNB-NV205',
            price: 180,
            quantity: 1,
            type: 'NON_VEG',
            station: 'Biryani Station',
            category: 'Biryanis',
          },
        ],
        subtotal: 610,
        cgst: 15.25,
        sgst: 15.25,
        totalGst: 30.5,
        grandTotal: 641,
        paymentMethod: 'FOLIO',
        paymentStatus: 'CHARGED_TO_ROOM',
        kitchenStatus: 'PENDING',
        createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
        notes: 'Mild spicy, delivered promptly to Room 101',
      },
      {
        id: 'ORD-261121-1002',
        kotNumber: 'KOT-1043',
        serviceType: 'ROOM_SERVICE',
        roomNumber: '104',
        guestName: 'Claire Beauchamp',
        items: [
          {
            id: 'item-c1',
            name: 'South Indian Filter Coffee',
            code: 'FNB-C501',
            price: 50,
            quantity: 2,
            type: 'VEG',
            station: 'Beverage & Coffee Station',
            category: 'Coffee',
          },
          {
            id: 'item-d2',
            name: 'Rasmalai (2 pcs)',
            code: 'FNB-D302',
            price: 110,
            quantity: 2,
            type: 'VEG',
            station: 'Dessert & Pastry Station',
            category: 'Desserts',
          },
          {
            id: 'item-v2',
            name: 'Veg Noodles',
            code: 'FNB-V102',
            price: 120,
            quantity: 1,
            type: 'VEG',
            station: 'Chinese & Wok Station',
            category: 'Rice & Noodles',
          },
        ],
        subtotal: 440,
        cgst: 11,
        sgst: 11,
        totalGst: 22,
        grandTotal: 462,
        paymentMethod: 'FOLIO',
        paymentStatus: 'CHARGED_TO_ROOM',
        kitchenStatus: 'READY',
        createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
        notes: 'Hot coffee with low sugar, extra napkins',
      },
      {
        id: 'ORD-261121-1003',
        kotNumber: 'KOT-1044',
        serviceType: 'ROOM_SERVICE',
        roomNumber: '215',
        guestName: 'Marcus Sterling',
        items: [
          {
            id: 'item-d5',
            name: 'Chocolate Lava Cake',
            code: 'FNB-D305',
            price: 140,
            quantity: 1,
            type: 'VEG',
            station: 'Dessert & Pastry Station',
            category: 'Desserts',
          },
          {
            id: 'item-c6',
            name: 'Hazelnut Iced Frappe',
            code: 'FNB-C506',
            price: 140,
            quantity: 1,
            type: 'VEG',
            station: 'Beverage & Coffee Station',
            category: 'Coffee',
          },
        ],
        subtotal: 280,
        cgst: 7,
        sgst: 7,
        totalGst: 14,
        grandTotal: 294,
        paymentMethod: 'FOLIO',
        paymentStatus: 'CHARGED_TO_ROOM',
        kitchenStatus: 'DELIVERED',
        createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
        notes: 'Delivered to Suite 215 with compliments',
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem('aurastays_orders', JSON.stringify(orders));
  }, [orders]);

  const handlePlaceOrder = (newOrder: RestaurantOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
    addToast(
      'success',
      `Order ${newOrder.id} Generated with 5% GST`,
      `Dispatched to Kitchen Display System (KDS) & ${
        newOrder.serviceType === 'ROOM_SERVICE'
          ? `Room Service (Room ${newOrder.roomNumber})`
          : `Table ${newOrder.tableNumber}`
      }.`
    );
    // If room service and charged to folio, update guest folio
    if (newOrder.serviceType === 'ROOM_SERVICE' && newOrder.roomNumber) {
      setReservations((prev) =>
        prev.map((r) =>
          r.roomNumber === newOrder.roomNumber
            ? {
                ...r,
                folioBalance: r.folioBalance + newOrder.grandTotal,
                totalAmount: r.totalAmount + newOrder.grandTotal,
              }
            : r
        )
      );
    }
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderKitchenStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, kitchenStatus: status } : o))
    );
    addToast('info', 'Order Status Updated', `Order #${orderId} marked as ${status}.`);
  };

  // Action: Check in a guest
  const handleCheckInGuest = (id: string) => {
    setReservations((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          addToast(
            'success',
            'Guest Checked In Successfully',
            `${r.guestName} assigned to Room ${r.roomNumber}. Folio FOL-${r.roomNumber}-102 initialized.`
          );
          return { ...r, status: 'CHECKED_IN' };
        }
        return r;
      })
    );

    setRoomStatus((prev) => ({
      ...prev,
      occupied: prev.occupied + 1,
      vacantClean: Math.max(0, prev.vacantClean - 1),
    }));

    setMetrics((prev) => ({
      ...prev,
      inHouseGuests: prev.inHouseGuests + 1,
      arrivalsToday: Math.max(0, prev.arrivalsToday - 1),
      occupancyRate: Math.round(((prev.inHouseGuests + 1) / 110) * 100),
    }));
  };

  // Action: Create new reservation
  const handleCreateReservation = (
    data: Omit<ReservationRecord, 'id' | 'bookingReference' | 'folioBalance'>
  ) => {
    const newId = `res-${Date.now()}`;
    const newRef = `RES-202611-${Math.floor(100 + Math.random() * 900)}`;

    const newRecord: ReservationRecord = {
      ...data,
      id: newId,
      bookingReference: newRef,
      folioBalance: 0,
    };

    setReservations((prev) => [newRecord, ...prev]);

    setMetrics((prev) => ({
      ...prev,
      arrivalsToday: prev.arrivalsToday + 1,
      dailyRevenue: prev.dailyRevenue + data.totalAmount,
    }));

    addToast(
      'success',
      'Booking Confirmed & Room Allocated',
      `Reservation ${newRef} for ${data.guestName} created. Room ${data.roomNumber} blocked.`
    );
  };

  const handleCheckoutReservation = (roomNumber: string) => {
    setReservations((prev) =>
      prev.map((r) =>
        r.roomNumber === roomNumber ? { ...r, status: 'CHECKED_OUT' } : r
      )
    );
    addToast('info', 'Guest Checked Out', `Room ${roomNumber} has been checked out and released for cleaning.`);
  };

  // Action: Post charge to guest folio
  const handlePostFolioCharge = (
    resId: string,
    amount: number,
    outlet: string,
    reference: string
  ) => {
    setReservations((prev) =>
      prev.map((r) => {
        if (r.id === resId) {
          const updatedBal = r.folioBalance + amount;
          addToast(
            'success',
            'Charge Posted to Room Folio',
            `₹${amount.toFixed(2)} from ${outlet} (Ref: ${reference}) posted to Room ${r.roomNumber}.`
          );
          return { ...r, folioBalance: updatedBal };
        }
        return r;
      })
    );
  };

  // 1. IF NOT LOGGED IN: Render Login Page with Staff & Member Tabs
  if (!authSession) {
    return (
      <>
        <ToastContainer toasts={toasts} onDismiss={removeToast} />
        <LoginPage
          onLoginSuccess={handleLogin}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      </>
    );
  }

  // 2. IF LOGGED IN AS MEMBER: Render Dedicated Isolated Member Portal
  if (authSession.type === 'member') {
    return (
      <>
        <ToastContainer toasts={toasts} onDismiss={removeToast} />
        <MemberPortalView
          memberData={authSession.user}
          onLogout={handleLogout}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      </>
    );
  }

  // 3. IF LOGGED IN AS RECEPTIONIST: Open Dedicated Reception Page with Full Activity Logs
  if (authSession.type === 'reception') {
    return (
      <>
        <ToastContainer toasts={toasts} onDismiss={removeToast} />
        <ReceptionPortalView
          receptionist={{
            id: authSession.user.id,
            name: authSession.user.name,
            email: authSession.user.email,
            role: authSession.user.role || 'Front Desk Receptionist',
            counter: authSession.user.counter || 'Terminal 01 - Main Lobby Reception',
            shift: authSession.user.shift || 'Morning Shift',
          }}
          reservations={reservations}
          orders={orders}
          onLogout={handleLogout}
          theme={theme}
          onToggleTheme={toggleTheme}
          isEmbeddedInAdmin={false}
          onBookRoom={handleCreateReservation}
          onCheckoutRoom={handleCheckoutReservation}
        />
      </>
    );
  }

  // 4. IF LOGGED IN AS ADMIN / STAFF: Render Full Operations Platform
  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-blue-100 selection:text-blue-900 transition-colors duration-200">
      {/* Toast Notification Layer */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

      {/* Responsive Sidebar with all 25 modules */}
      <Sidebar
        currentModule={currentModule}
        onSelectModule={setCurrentModule}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Header */}
        <Header
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onOpenNewReservation={() => setIsReceptionHubOpen(true)}
          onOpenPostCharge={() => {
            const checkedIn = reservations.find((r) => r.status === 'CHECKED_IN');
            if (checkedIn) {
              setSelectedGuest(checkedIn);
              setIsPostChargeModalOpen(true);
            } else {
              addToast('info', 'No In-House Guests', 'Create and check in a guest booking first.');
            }
          }}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          theme={theme}
          onToggleTheme={toggleTheme}
          onLogout={handleLogout}
          userName={authSession.user.name}
          userRole={authSession.user.role}
        />

        {/* Dynamic Main Body Content Router */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
          {currentModule === 'reception-portal' ? (
            /* Reception Desk & View-Only Operations Center */
            <ReceptionPortalView
              receptionist={{
                id: authSession.user.id,
                name: authSession.user.name,
                role: authSession.user.role || 'Front Desk Receptionist (View Only)',
                counter: 'Terminal 01 - Main Lobby Reception',
                shift: 'Active Duty Shift',
              }}
              reservations={reservations}
              orders={orders}
              onLogout={handleLogout}
              theme={theme}
              onToggleTheme={toggleTheme}
              isEmbeddedInAdmin={true}
              onBookRoom={handleCreateReservation}
              onCheckoutRoom={handleCheckoutReservation}
            />
          ) : currentModule === 'reception-booking' ? (
            /* Room Booking & Reception Management (FIFO) */
            <ReceptionBookingView
              onNavigateToDashboard={() => setCurrentModule('dashboard')}
              onBookingCreated={syncBookingsFromApi}
            />
          ) : currentModule === 'dashboard' ? (
            /* Executive Dashboard */
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/80 px-2.5 py-0.5 rounded-full border border-blue-200/80 dark:border-blue-800 uppercase tracking-wider">
                      Operations Dashboard
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">| Property Time: 07:25 AM</span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight mt-1">
                    Good Morning, {authSession.user.name}
                  </h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Property is live with <strong>{reservations.length} active bookings</strong>. System ready for operations.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      syncBookingsFromApi();
                      addToast('info', 'Refreshing Property Metrics', 'Synced live with PostgreSQL and Reception FIFO primary ledger.');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/70 dark:hover:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors shadow-2xs"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Sync Metrics</span>
                  </button>
                  <button
                    onClick={() => setIsReceptionHubOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl shadow-md shadow-indigo-500/20 transition-all active:scale-[0.98]"
                  >
                    <ConciergeBell className="w-4 h-4" />
                    <span>Reception</span>
                  </button>
                </div>
              </div>

              {/* Universal Search Live Results Banner */}
              {searchQuery.trim() !== '' && (
                <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-blue-500/40 p-5 shadow-lg space-y-3 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Search className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        Universal Search Results for "{searchQuery}" ({reservations.filter((r) =>
                          r.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.roomNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.bookingReference.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (r.roomType && r.roomType.toLowerCase().includes(searchQuery.toLowerCase()))
                        ).length} Bookings Found)
                      </h3>
                    </div>
                    <button
                      onClick={() => setSearchQuery('')}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white px-2 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      Clear Search
                    </button>
                  </div>

                  {reservations.filter((r) =>
                    r.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    r.roomNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    r.bookingReference.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    (r.roomType && r.roomType.toLowerCase().includes(searchQuery.toLowerCase()))
                  ).length === 0 ? (
                    <div className="py-4 text-center text-xs text-slate-400">
                      No guests, rooms, or booking references matched "{searchQuery}".
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {reservations
                        .filter((r) =>
                          r.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.roomNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.bookingReference.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (r.roomType && r.roomType.toLowerCase().includes(searchQuery.toLowerCase()))
                        )
                        .map((res) => (
                          <div
                            key={res.id}
                            className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-slate-900 dark:text-white text-sm">{res.guestName}</span>
                                <span className="px-2 py-0.5 rounded font-mono font-bold bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                                  Room {res.roomNumber}
                                </span>
                                <span
                                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                    res.status === 'CHECKED_IN'
                                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                      : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                                  }`}
                                >
                                  {res.status.replace('_', ' ')}
                                </span>
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                Ref: {res.bookingReference} • {res.roomType} • Stay: {res.checkInDate} to {res.checkOutDate} • Folio: ₹{res.folioBalance.toLocaleString()}
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              {res.status === 'CHECKED_IN' && (
                                <button
                                  onClick={() => {
                                    setSelectedGuest(res);
                                    setIsFolioModalOpen(true);
                                  }}
                                  className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer"
                                >
                                  Open Folio
                                </button>
                              )}
                              {res.status === 'CONFIRMED' && (
                                <button
                                  onClick={() => handleCheckInGuest(res.id)}
                                  className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer"
                                >
                                  Check In
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              )}

              {/* Top 5 Realtime KPI Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
                <MetricCard
                  title="Occupancy Rate"
                  value={`${metrics.occupancyRate}%`}
                  change={metrics.occupancyChange}
                  icon={BedDouble}
                  iconColor="text-blue-600 dark:text-blue-400"
                  iconBg="bg-blue-50 dark:bg-blue-950/60"
                  progressPercent={metrics.occupancyRate}
                  subtitle={`${roomStatus.occupied} / ${roomStatus.totalRooms} Rooms`}
                />

                <MetricCard
                  title="Average Daily Rate (ADR)"
                  value={`₹${metrics.adr.toFixed(2)}`}
                  change={metrics.adrChange}
                  icon={TrendingUp}
                  iconColor="text-indigo-600 dark:text-indigo-400"
                  iconBg="bg-indigo-50 dark:bg-indigo-950/60"
                  subtitle="Average Tariff Realized"
                />

                <MetricCard
                  title="RevPAR (Rev per Room)"
                  value={`₹${((metrics.adr * metrics.occupancyRate) / 100).toFixed(2)}`}
                  change={metrics.occupancyChange}
                  icon={Sparkles}
                  iconColor="text-emerald-600 dark:text-emerald-400"
                  iconBg="bg-emerald-50 dark:bg-emerald-950/60"
                  subtitle="ADR × Occupancy %"
                />

                <MetricCard
                  title="Gross Revenue Today"
                  value={`₹${metrics.dailyRevenue.toLocaleString()}`}
                  change={metrics.revenueChange}
                  icon={DollarSign}
                  iconColor="text-blue-600 dark:text-blue-400"
                  iconBg="bg-blue-50 dark:bg-blue-950/60"
                  subtitle="Rooms + F&B + Banquets"
                />

                <MetricCard
                  title="In-House Guests"
                  value={`${metrics.inHouseGuests}`}
                  change={0}
                  icon={Users}
                  iconColor="text-cyan-600 dark:text-cyan-400"
                  iconBg="bg-cyan-50 dark:bg-cyan-950/60"
                  subtitle={`${metrics.arrivalsToday} Due In • ${metrics.departuresToday} Due Out`}
                />
              </div>

              {/* Room Inventory Status Overview */}
              <RoomStatusOverview summary={roomStatus} />

              {/* Interactive Charts: 7-Day Revenue & F&B Outlets */}
              <ChartsSection />

              {/* Active Room Bookings & Reception Ledger (Redirected to 2nd Image) */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950 px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-800 uppercase tracking-wider">
                      Active Bookings Ledger
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">• Strict FIFO Engine</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight mt-1">
                    Room Booking & Reception Ledger ({reservations.length} Active)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Live room bookings, in/out stay schedules, guest folios, and reception queue. Redirected to the unified Room Booking & Reception module.
                  </p>
                </div>
                <button
                  onClick={() => setCurrentModule('reception-booking')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-500/20 transition-all active:scale-[0.98] shrink-0"
                >
                  <CalendarClock className="w-4 h-4" />
                  <span>Open Active Bookings Ledger</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          ) : currentModule === 'reservations' ? (
            /* Redirected from 1st Image (Reservations) to 2nd Image (Active Bookings Ledger) */
            <ReceptionBookingView
              initialTab="bookings"
              onNavigateToDashboard={() => setCurrentModule('dashboard')}
              onBookingCreated={syncBookingsFromApi}
            />
          ) : currentModule === 'frontdesk' ? (
            /* Front Desk Room Rack */
            <FrontDeskView
              reservations={reservations}
              onCheckIn={handleCheckInGuest}
              onOpenFolio={(res) => {
                setSelectedGuest(res);
                setIsFolioModalOpen(true);
              }}
            />
          ) : currentModule === 'rooms' ? (
            /* Rooms & Rate Plans */
            <RoomsView />
          ) : currentModule === 'crm' ? (
            /* Guest 360 CRM */
            <GuestCrmView />
          ) : currentModule === 'membership' ? (
            /* Membership Programs & Points */
            <MembershipView />
          ) : currentModule === 'portal' ? (
            /* Member Self-Service Portal Preview */
            <MemberPortalView
              memberData={authSession.user}
              onLogout={handleLogout}
              theme={theme}
              onToggleTheme={toggleTheme}
            />
          ) : currentModule === 'restaurant' ? (
            /* F&B Outlets & Menu Catalog */
            <RestaurantView
              onPlaceOrder={handlePlaceOrder}
              availableRooms={
                reservations.length > 0
                  ? reservations.map((r) => ({
                      roomNumber: r.roomNumber,
                      guestName: r.guestName,
                    }))
                  : [
                      { roomNumber: '101', guestName: 'harsha' },
                      { roomNumber: '102', guestName: 'Alex Morgan' },
                      { roomNumber: '201', guestName: 'David Lee' },
                      { roomNumber: '301', guestName: 'Sarah Jenkins' },
                    ]
              }
              onNavigateToModule={setCurrentModule}
              activeOrdersCount={orders.filter((o) => o.kitchenStatus !== 'DELIVERED').length}
            />
          ) : currentModule === 'kds' ? (
            /* Live Kitchen Display System */
            <KitchenDisplayView
              orders={orders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onNavigateToRoomService={() => setCurrentModule('room-service')}
            />
          ) : currentModule === 'room-service' ? (
            /* In-Room Dining & Room Service Dispatch */
            <RoomServiceView
              orders={orders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onNavigateToMenu={() => setCurrentModule('restaurant')}
            />
          ) : currentModule === 'pos' ? (
            /* Restaurant POS & Floor Table Map */
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/80 px-2 py-0.5 rounded-full border border-blue-200/60 dark:border-blue-800">
                    F&B POS Engine
                  </span>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">The Spice Pavilion (Main Dining)</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Floor Table Management & Kitchen Order Tickets (KOT)</p>
                </div>
                <button
                  onClick={() => {
                    const checkedIn = reservations.find((r) => r.status === 'CHECKED_IN');
                    if (checkedIn) {
                      setSelectedGuest(checkedIn);
                      setIsPostChargeModalOpen(true);
                    } else {
                      addToast('info', 'No In-House Guests', 'Check in a guest first to settle to room folio.');
                    }
                  }}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors"
                >
                  Settle to Room Folio
                </button>
              </div>

              {/* Table Map Layout */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {[
                  { id: 'T-01', cap: 2, status: 'AVAILABLE', covers: 0, server: '-', amount: 0 },
                  { id: 'T-02', cap: 4, status: 'AVAILABLE', covers: 0, server: '-', amount: 0 },
                  { id: 'T-03', cap: 4, status: 'AVAILABLE', covers: 0, server: '-', amount: 0 },
                  { id: 'T-04', cap: 6, status: 'AVAILABLE', covers: 0, server: '-', amount: 0 },
                  { id: 'T-05', cap: 8, status: 'AVAILABLE', covers: 0, server: '-', amount: 0 },
                ].map((table) => (
                  <div
                    key={table.id}
                    className="p-4 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-800 text-slate-900 dark:text-white hover:border-blue-500 dark:hover:border-blue-400 transition-all shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-base font-mono">{table.id}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800">
                        {table.status}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">Capacity: {table.cap} Seats</div>
                  </div>
                ))}
              </div>
            </div>
          ) : currentModule === 'housekeeping' ? (
            <HousekeepingView />
          ) : currentModule === 'laundry' ? (
            <LaundryView />
          ) : currentModule === 'inventory' ? (
            <InventoryView />
          ) : currentModule === 'procurement' ? (
            <ProcurementView />
          ) : currentModule === 'finance' ? (
            <FinanceView />
          ) : currentModule === 'employees' ? (
            <EmployeeView />
          ) : currentModule === 'shifts' ? (
            <ShiftsView />
          ) : currentModule === 'maintenance' ? (
            <MaintenanceView />
          ) : currentModule === 'banquets' ? (
            <BanquetsView />
          ) : currentModule === 'reports' ? (
            <ReportsView />
          ) : currentModule === 'notifications' ? (
            <NotificationsView />
          ) : currentModule === 'property' ? (
            <PropertyView />
          ) : currentModule === 'users' ? (
            <UsersView />
          ) : currentModule === 'rbac' ? (
            <RbacView />
          ) : currentModule === 'settings' ? (
            <SettingsView />
          ) : null}
        </main>
      </div>

      {/* 2-Phase Reception Hub Modal */}
      <ReceptionHubModal
        isOpen={isReceptionHubOpen}
        onClose={() => setIsReceptionHubOpen(false)}
        onSelectModule={(mod) => setCurrentModule(mod)}
        onOpenRoomBookingSession={() => {
          setIsReceptionHubOpen(false);
          setCurrentModule('reception-booking');
        }}
        onOpenPostCharge={() => {
          setIsReceptionHubOpen(false);
          setIsPostChargeModalOpen(true);
        }}
      />

      {/* Quick Check-in & Booking Modal */}
      <QuickCheckInModal
        isOpen={isCheckInModalOpen}
        onClose={() => setIsCheckInModalOpen(false)}
        onSubmit={handleCreateReservation}
      />

      {/* Post Charge to Folio Modal */}
      <PostFolioChargeModal
        isOpen={isPostChargeModalOpen}
        onClose={() => setIsPostChargeModalOpen(false)}
        guest={selectedGuest}
        onSubmitCharge={handlePostFolioCharge}
      />

      {/* Guest Folio Statement Ledger Modal */}
      <GuestFolioModal
        isOpen={isFolioModalOpen}
        onClose={() => setIsFolioModalOpen(false)}
        guest={selectedGuest}
        onAddCharge={() => {
          setIsPostChargeModalOpen(true);
        }}
      />
    </div>
  );
}
