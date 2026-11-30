export type ModuleId =
  | 'dashboard'
  | 'reception-booking'
  | 'reception-portal'
  | 'property'
  | 'rooms'
  | 'reservations'
  | 'frontdesk'
  | 'crm'
  | 'membership'
  | 'restaurant'
  | 'pos'
  | 'kds'
  | 'room-service'
  | 'housekeeping'
  | 'laundry'
  | 'inventory'
  | 'procurement'
  | 'finance'
  | 'employees'
  | 'shifts'
  | 'maintenance'
  | 'banquets'
  | 'reports'
  | 'notifications'
  | 'users'
  | 'rbac'
  | 'settings'
  | 'portal';

// Restaurant & F&B Order Types
export interface OrderItem {
  id: string;
  name: string;
  code: string;
  price: number;
  quantity: number;
  type: 'VEG' | 'NON_VEG';
  station: string;
  category: string;
}

export type OrderServiceType = 'ROOM_SERVICE' | 'DINE_IN' | 'TAKEAWAY';
export type OrderKitchenStatus = 'PENDING' | 'PREPARING' | 'READY' | 'DISPATCHED' | 'DELIVERED';

export interface RestaurantOrder {
  id: string; // e.g. "ORD-261121-1001"
  kotNumber: string; // e.g. "KOT-1042"
  serviceType: OrderServiceType;
  roomNumber?: string; // e.g. "101"
  guestName?: string; // e.g. "harsha"
  tableNumber?: string; // e.g. "T-02"
  items: OrderItem[];
  subtotal: number;
  cgst: number; // 2.5%
  sgst: number; // 2.5%
  totalGst: number; // 5%
  grandTotal: number;
  paymentMethod: 'FOLIO' | 'CASH' | 'CARD' | 'UPI';
  paymentStatus: 'CHARGED_TO_ROOM' | 'PAID' | 'PENDING';
  kitchenStatus: OrderKitchenStatus;
  createdAt: string; // ISO string
  notes?: string;
}

export type ReservationFilter = 'all' | 'CHECKED_IN' | 'CONFIRMED' | 'DUE_OUT' | 'VIP';

export interface ReservationRecord {
  id: string;
  bookingReference: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  isVip: boolean;
  memberTier?: 'SILVER' | 'GOLD' | 'PLATINUM';
  roomNumber: string;
  roomType: string;
  checkInDate: string;
  checkOutDate: string;
  status: 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED';
  folioBalance: number;
  totalAmount: number;
  paymentStatus: 'PAID' | 'PARTIAL' | 'UNPAID';
  specialRequests?: string;
}

export interface RoomStatusSummary {
  vacantClean: number;
  vacantDirty: number;
  occupied: number;
  inspected: number;
  outOfOrder: number;
  totalRooms: number;
}

export interface MetricData {
  occupancyRate: number;
  occupancyChange: number;
  adr: number;
  adrChange: number;
  revPar: number;
  revParChange: number;
  dailyRevenue: number;
  revenueChange: number;
  inHouseGuests: number;
  arrivalsToday: number;
  departuresToday: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
}

// Module Specific Interfaces
export interface RoomItem {
  id: string;
  number: string;
  type: string;
  category?: string;
  floor: number;
  status: 'VACANT_CLEAN' | 'VACANT_DIRTY' | 'OCCUPIED' | 'INSPECTED' | 'OUT_OF_ORDER';
  price: number;
  currency?: string;
  features: string[];
  maxOccupancy?: number;
  bedType?: string;
}

export interface RoomSubtypeDefinition {
  id: string;
  subLetter?: string; // 'a', 'b', 'c', 'd'
  name: string; // 'Standard Room', 'Deluxe Room', etc.
  fullName: string; // 'Single Room - Standard Room'
  basePriceINR: number;
  basePriceUSD: number;
  bedType: string;
  maxGuests: number;
  amenities: string[];
}

export interface RoomCategoryDefinition {
  id: string;
  categoryNumber: number; // 1 to 6
  name: string; // 'Single Room', 'Double Room', etc.
  description: string;
  maxGuests: number;
  subtypes?: RoomSubtypeDefinition[];
  basePriceINR?: number;
  basePriceUSD?: number;
  bedType?: string;
  amenities?: string[];
}

export interface MemberRecord {
  id: string;
  memberNumber: string;
  name: string;
  email: string;
  phone: string;
  tier: 'SILVER' | 'GOLD' | 'PLATINUM';
  plan: string;
  pointsBalance: number;
  status: 'ACTIVE' | 'FROZEN' | 'EXPIRED';
  expiryDate: string;
  vouchersCount: number;
}

export interface HousekeepingTask {
  id: string;
  roomNumber: string;
  type: 'CHECKOUT_CLEAN' | 'STAYOVER' | 'DEEP_CLEAN' | 'TURNDOWN';
  priority: 'NORMAL' | 'HIGH' | 'URGENT';
  status: 'PENDING' | 'IN_PROGRESS' | 'INSPECTED' | 'COMPLETED';
  assignedTo: string;
  dueTime: string;
}

export interface LaundryOrderRecord {
  id: string;
  roomNumber: string;
  guestName: string;
  serviceType: 'WASH_AND_FOLD' | 'DRY_CLEAN' | 'EXPRESS' | 'PRESSING';
  itemCount: number;
  amount: number;
  status: 'COLLECTED' | 'IN_PROCESS' | 'READY' | 'DELIVERED';
  folioPosted: boolean;
}

export interface StockItemRecord {
  id: string;
  code: string;
  name: string;
  category: 'FOOD_RAW' | 'BEVERAGE' | 'LINEN' | 'CLEANING' | 'AMENITIES';
  uom: string;
  quantityOnHand: number;
  reorderLevel: number;
  unitCost: number;
  store: string;
}

export interface PurchaseOrderRecord {
  id: string;
  poNumber: string;
  supplier: string;
  date: string;
  totalAmount: number;
  status: 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'RECEIVED' | 'CANCELLED';
  itemCount: number;
}

export interface EmployeeRecord {
  id: string;
  empCode: string;
  fullName: string;
  department: string;
  designation: string;
  shift: string;
  status: 'ON_DUTY' | 'OFF_DUTY' | 'ON_LEAVE';
  phone: string;
}

export interface AssetWorkOrder {
  id: string;
  assetCode: string;
  assetName: string;
  location: string;
  issue: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY' | 'CRITICAL';
  status: 'OPEN' | 'IN_PROGRESS' | 'WAITING_PARTS' | 'RESOLVED';
  assignedTech: string;
  roomBlocked?: string;
}

export interface BanquetEventRecord {
  id: string;
  eventNumber: string;
  clientName: string;
  eventName: string;
  hallName: string;
  eventDate: string;
  guestCount: number;
  totalAmount: number;
  depositPaid: number;
  status: 'INQUIRY' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED';
}

export interface InvoiceRecord {
  id: string;
  invoiceNumber: string;
  customerName: string;
  gstin?: string;
  type: 'ROOM_FOLIO' | 'RESTAURANT' | 'BANQUET';
  subtotal: number;
  cgst: number;
  sgst: number;
  grandTotal: number;
  date: string;
  status: 'PAID' | 'UNPAID' | 'REVERSED';
}

export interface UserAccount {
  id: string;
  email: string;
  fullName: string;
  role: string;
  employeeCode: string;
  isActive: boolean;
  propertyAccess: string[];
  // Extended fields for Staff Onboarding & Admin Work Decisions
  phone?: string;
  department?: string;
  designation?: string;
  joiningDate?: string;
  employmentType?: 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'TRAINEE';
  assignedDuty?: string; // Exact work / task assignment decided by Admin
  dutyStation?: string; // Station/counter/floor where assigned
  assignedShift?: string; // Shift schedule decided by Admin
  shiftTiming?: string; // e.g. "06:00 AM - 02:30 PM"
  dutyPriority?: 'NORMAL' | 'HIGH' | 'CRITICAL';
  dutyNotes?: string; // Special instructions from Admin
  workChecklist?: string[]; // Specific daily work milestones
  dutyStatus?: 'ON_DUTY' | 'STANDBY' | 'ON_LEAVE' | 'OFF_DUTY' | 'ONBOARDING';
  emergencyContact?: string;
  idProofType?: string;
  permissions?: string[];
  password?: string;
  credentialsEmailSent?: boolean;
  credentialsSentAt?: string;
}

// Room Booking & Reception Management (FIFO)
export type BookingSlotStatus = 'Available' | 'Pending' | 'Confirmed' | 'Waiting' | 'Cancelled' | 'Completed';
export type CustomerType = 'MEMBERSHIP' | 'NEW_CUSTOMER';

export interface RoomSlotItem {
  slotId: string;
  roomNumber: string;
  roomName: string;
  roomType: string;
  floor: number;
  baseRate: number;
  timeSlotId: string;
  timeSlotLabel: string;
  inTime?: string;
  outTime?: string;
  bookingDate: string;
  status: BookingSlotStatus;
  currentBookingId?: string;
  customerName?: string;
  customerCategory?: CustomerType;
  membershipId?: string;
  customerPhone?: string;
  bookingRef?: string;
  requestTimestamp?: number;
  waitingCount: number;
}

export interface ReceptionBookingRecord {
  id: string;
  bookingRef: string;
  customerType: CustomerType;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  membershipId?: string;
  membershipTier?: 'SILVER' | 'GOLD' | 'PLATINUM';
  pointsBalance?: number;
  roomNumber: string;
  roomName: string;
  roomType: string;
  timeSlotId: string;
  timeSlotLabel: string;
  inTime?: string;
  outTime?: string;
  bookingDate: string;
  rate: number;
  status: BookingSlotStatus;
  requestTimestamp: number;
  queuePosition: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReceptionDashboardStats {
  totalRooms: number;
  activeDemoRooms: number;
  availableRooms: number;
  bookedRooms: number;
  pendingRequests: number;
  waitingQueue: number;
  membershipBookings: number;
  newCustomerBookings: number;
  totalActiveBookings: number;
}
