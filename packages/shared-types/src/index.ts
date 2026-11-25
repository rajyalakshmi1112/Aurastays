/**
 * Shared Type Definitions for Hotel Management System (HMS & POS)
 * Version 1.1 Specification
 */

// ============================================================================
// 1. DYNAMIC RBAC & PERMISSION KEYS
// ============================================================================

export type PermissionKey =
  // Property & Organization
  | 'org.view'
  | 'org.manage'
  | 'property.view'
  | 'property.manage'
  | 'masters.manage'
  // Reservations & Front Office
  | 'reservations.view'
  | 'reservations.create'
  | 'reservations.update'
  | 'reservations.cancel'
  | 'reservations.check_in'
  | 'reservations.check_out'
  | 'reservations.room_move'
  | 'folios.view'
  | 'folios.charge'
  | 'folios.settle'
  | 'folios.split'
  | 'folios.refund'
  // Restaurant & POS
  | 'pos.order.create'
  | 'pos.order.update'
  | 'pos.order.void'
  | 'pos.order.discount'
  | 'pos.order.reopen'
  | 'pos.bill.settle'
  | 'pos.bill.split'
  | 'pos.bill.reprint'
  | 'pos.drawer.manage'
  | 'pos.shift.close'
  // Kitchen (KDS)
  | 'kds.view'
  | 'kds.bump'
  | 'kds.hold'
  | 'kds.recall'
  // Membership Management
  | 'membership.view'
  | 'membership.issue'
  | 'membership.renew'
  | 'membership.freeze'
  | 'membership.cancel'
  | 'membership.refund'
  | 'membership.points.earn'
  | 'membership.points.redeem'
  | 'membership.points.adjust'
  | 'membership.benefits.redeem'
  // Operations (Housekeeping & Laundry)
  | 'housekeeping.tasks.view'
  | 'housekeeping.tasks.update'
  | 'housekeeping.inspect'
  | 'laundry.manage'
  // Inventory & Supply Chain
  | 'inventory.view'
  | 'inventory.adjust'
  | 'inventory.transfer'
  | 'procurement.requisition'
  | 'procurement.po.create'
  | 'procurement.po.approve'
  | 'procurement.grn.receive'
  // Finance & Accounting
  | 'finance.invoices.view'
  | 'finance.invoices.create'
  | 'finance.night_audit.run'
  | 'finance.reports.view'
  | 'finance.reports.export'
  // Maintenance & Assets
  | 'maintenance.view'
  | 'maintenance.workorder.create'
  | 'maintenance.workorder.resolve'
  | 'maintenance.room.block';

export interface UserContext {
  id: string;
  email: string;
  fullName: string;
  isSuperAdmin: boolean;
  roles: string[];
  permissions: PermissionKey[];
  propertyIds: string[];
}

// ============================================================================
// 2. DOMAIN STATUS ENUMS & VALUES
// ============================================================================

export type OutletType =
  | 'RESTAURANT'
  | 'BAR'
  | 'ROOM_SERVICE'
  | 'BANQUET'
  | 'SPA'
  | 'RETAIL'
  | 'POOLSIDE';

export type HousekeepingStatus =
  | 'VACANT_CLEAN'
  | 'VACANT_DIRTY'
  | 'OCCUPIED'
  | 'INSPECTED'
  | 'CLEANING_IN_PROGRESS';

export type MaintenanceStatus =
  | 'OPERATIONAL'
  | 'OUT_OF_SERVICE'
  | 'OUT_OF_ORDER'
  | 'BLOCKED';

export type ReservationStatus =
  | 'ENQUIRY'
  | 'TENTATIVE'
  | 'CONFIRMED'
  | 'WAITLISTED'
  | 'CHECKED_IN'
  | 'CHECKED_OUT'
  | 'CANCELLED'
  | 'NO_SHOW';

export type FolioStatus = 'OPEN' | 'SETTLED' | 'CLOSED';

export type MemberStatus =
  | 'APPLICATION'
  | 'PENDING_VERIFICATION'
  | 'APPROVED'
  | 'ACTIVE'
  | 'SUSPENDED'
  | 'FROZEN'
  | 'EXPIRED'
  | 'CANCELLED';

export type TableStatus =
  | 'AVAILABLE'
  | 'OCCUPIED'
  | 'RESERVED'
  | 'BILLING'
  | 'CLEANING';

export type OrderType =
  | 'DINE_IN'
  | 'TAKEAWAY'
  | 'ROOM_SERVICE'
  | 'BANQUET';

export type OrderStatus = 'OPEN' | 'BILLED' | 'SETTLED' | 'VOIDED';

export type OrderLineStatus =
  | 'PENDING'
  | 'SENT_TO_KITCHEN'
  | 'PREPARING'
  | 'READY'
  | 'SERVED'
  | 'VOIDED';

export type BillStatus =
  | 'UNPAID'
  | 'PARTIALLY_PAID'
  | 'PAID'
  | 'POSTED_TO_ROOM'
  | 'VOIDED';

export type PaymentMethod =
  | 'CASH'
  | 'CREDIT_CARD'
  | 'UPI'
  | 'ROOM_FOLIO'
  | 'CITY_LEDGER'
  | 'MEMBER_POINTS';

export type KOTStatus = 'QUEUED' | 'IN_PREPARATION' | 'READY' | 'COMPLETED';

// ============================================================================
// 3. API RESPONSE CONTRACTS
// ============================================================================

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}
