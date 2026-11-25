import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const PERMISSIONS = [
  // Organisation & Masters
  { key: 'org.view', module: 'ORGANISATION', action: 'VIEW', description: 'View tenant and organisation details' },
  { key: 'org.manage', module: 'ORGANISATION', action: 'MANAGE', description: 'Manage organisation structure' },
  { key: 'property.view', module: 'PROPERTY', action: 'VIEW', description: 'View property details' },
  { key: 'property.manage', module: 'PROPERTY', action: 'MANAGE', description: 'Manage properties' },
  { key: 'masters.manage', module: 'MASTERS', action: 'MANAGE', description: 'Manage system master data' },

  // Reservations & Front Desk
  { key: 'reservations.view', module: 'RESERVATIONS', action: 'VIEW', description: 'View reservations' },
  { key: 'reservations.create', module: 'RESERVATIONS', action: 'CREATE', description: 'Create bookings' },
  { key: 'reservations.update', module: 'RESERVATIONS', action: 'UPDATE', description: 'Modify reservations' },
  { key: 'reservations.cancel', module: 'RESERVATIONS', action: 'CANCEL', description: 'Cancel reservations' },
  { key: 'reservations.check_in', module: 'RESERVATIONS', action: 'CHECK_IN', description: 'Perform guest check-in' },
  { key: 'reservations.check_out', module: 'RESERVATIONS', action: 'CHECK_OUT', description: 'Perform guest check-out' },
  { key: 'reservations.room_move', module: 'RESERVATIONS', action: 'ROOM_MOVE', description: 'Execute room moves' },

  // Folios
  { key: 'folios.view', module: 'FOLIOS', action: 'VIEW', description: 'View guest room folios' },
  { key: 'folios.charge', module: 'FOLIOS', action: 'CHARGE', description: 'Post charges to room folio' },
  { key: 'folios.settle', module: 'FOLIOS', action: 'SETTLE', description: 'Settle and close folios' },
  { key: 'folios.split', module: 'FOLIOS', action: 'SPLIT', description: 'Split folios between guests/companies' },
  { key: 'folios.refund', module: 'FOLIOS', action: 'REFUND', description: 'Process folio refunds' },

  // POS
  { key: 'pos.order.create', module: 'POS', action: 'CREATE', description: 'Open orders and punch items' },
  { key: 'pos.order.update', module: 'POS', action: 'UPDATE', description: 'Amend open orders' },
  { key: 'pos.order.void', module: 'POS', action: 'VOID', description: 'Void order items' },
  { key: 'pos.order.discount', module: 'POS', action: 'DISCOUNT', description: 'Apply bill and item discounts' },
  { key: 'pos.order.reopen', module: 'POS', action: 'REOPEN', description: 'Reopen settled orders' },
  { key: 'pos.bill.settle', module: 'POS', action: 'SETTLE', description: 'Settle bills with tender methods' },
  { key: 'pos.bill.split', module: 'POS', action: 'SPLIT', description: 'Split bills by item or seat' },
  { key: 'pos.bill.reprint', module: 'POS', action: 'REPRINT', description: 'Reprint closed receipts' },
  { key: 'pos.drawer.manage', module: 'POS', action: 'DRAWER', description: 'Perform cash drops and float in' },
  { key: 'pos.shift.close', module: 'POS', action: 'SHIFT_CLOSE', description: 'Close shift and print X/Z reports' },

  // KDS
  { key: 'kds.view', module: 'KDS', action: 'VIEW', description: 'View kitchen display screens' },
  { key: 'kds.bump', module: 'KDS', action: 'BUMP', description: 'Mark items or tickets ready' },
  { key: 'kds.hold', module: 'KDS', action: 'HOLD', description: 'Hold course preparation' },
  { key: 'kds.recall', module: 'KDS', action: 'RECALL', description: 'Recall completed tickets' },

  // Membership
  { key: 'membership.view', module: 'MEMBERSHIP', action: 'VIEW', description: 'View member profiles and cards' },
  { key: 'membership.issue', module: 'MEMBERSHIP', action: 'ISSUE', description: 'Issue new memberships' },
  { key: 'membership.renew', module: 'MEMBERSHIP', action: 'RENEW', description: 'Renew memberships' },
  { key: 'membership.freeze', module: 'MEMBERSHIP', action: 'FREEZE', description: 'Freeze or unfreeze membership' },
  { key: 'membership.cancel', module: 'MEMBERSHIP', action: 'CANCEL', description: 'Cancel membership' },
  { key: 'membership.refund', module: 'MEMBERSHIP', action: 'REFUND', description: 'Process membership refunds' },
  { key: 'membership.points.earn', module: 'MEMBERSHIP', action: 'EARN', description: 'Earn loyalty points' },
  { key: 'membership.points.redeem', module: 'MEMBERSHIP', action: 'REDEEM', description: 'Redeem loyalty points' },
  { key: 'membership.points.adjust', module: 'MEMBERSHIP', action: 'ADJUST', description: 'Manual points adjustment' },
  { key: 'membership.benefits.redeem', module: 'MEMBERSHIP', action: 'BENEFIT', description: 'Redeem member benefits' },

  // Operations
  { key: 'housekeeping.tasks.view', module: 'HOUSEKEEPING', action: 'VIEW', description: 'View housekeeping tasks' },
  { key: 'housekeeping.tasks.update', module: 'HOUSEKEEPING', action: 'UPDATE', description: 'Update room clean status' },
  { key: 'housekeeping.inspect', module: 'HOUSEKEEPING', action: 'INSPECT', description: 'Inspect cleaned rooms' },
  { key: 'laundry.manage', module: 'LAUNDRY', action: 'MANAGE', description: 'Manage laundry orders' },

  // Inventory
  { key: 'inventory.view', module: 'INVENTORY', action: 'VIEW', description: 'View stock balances' },
  { key: 'inventory.adjust', module: 'INVENTORY', action: 'ADJUST', description: 'Adjust stock quantities' },
  { key: 'inventory.transfer', module: 'INVENTORY', action: 'TRANSFER', description: 'Transfer stock between stores' },
  { key: 'procurement.requisition', module: 'PROCUREMENT', action: 'REQ', description: 'Create purchase requisitions' },
  { key: 'procurement.po.create', module: 'PROCUREMENT', action: 'PO_CREATE', description: 'Create purchase orders' },
  { key: 'procurement.po.approve', module: 'PROCUREMENT', action: 'PO_APPROVE', description: 'Approve purchase orders' },
  { key: 'procurement.grn.receive', module: 'PROCUREMENT', action: 'GRN', description: 'Receive goods at store' },

  // Finance & HR
  { key: 'finance.invoices.view', module: 'FINANCE', action: 'VIEW', description: 'View tax invoices' },
  { key: 'finance.invoices.create', module: 'FINANCE', action: 'CREATE', description: 'Issue tax invoices' },
  { key: 'finance.night_audit.run', module: 'FINANCE', action: 'NIGHT_AUDIT', description: 'Execute night audit roll' },
  { key: 'finance.reports.view', module: 'FINANCE', action: 'REPORTS', description: 'View financial reports' },
  { key: 'finance.reports.export', module: 'FINANCE', action: 'EXPORT', description: 'Export sensitive reports' },
  { key: 'maintenance.view', module: 'MAINTENANCE', action: 'VIEW', description: 'View maintenance issues' },
  { key: 'maintenance.workorder.create', module: 'MAINTENANCE', action: 'CREATE', description: 'Create work orders' },
  { key: 'maintenance.workorder.resolve', module: 'MAINTENANCE', action: 'RESOLVE', description: 'Resolve work orders' },
  { key: 'maintenance.room.block', module: 'MAINTENANCE', action: 'BLOCK', description: 'Place room in OOO/Blocked' },
];

const DEFAULT_ROLES = [
  { code: 'SUPER_ADMIN', name: 'Super Admin / Owner', isSystem: true, allPermissions: true },
  { code: 'HOTEL_GM', name: 'General Manager', isSystem: true, allPermissions: true },
  {
    code: 'FRONT_DESK_MGR',
    name: 'Front Office Manager',
    isSystem: true,
    permissions: ['reservations.view', 'reservations.create', 'reservations.update', 'reservations.cancel', 'reservations.check_in', 'reservations.check_out', 'reservations.room_move', 'folios.view', 'folios.charge', 'folios.settle', 'folios.split', 'folios.refund', 'finance.night_audit.run'],
  },
  {
    code: 'RECEPTIONIST',
    name: 'Front Desk Receptionist',
    isSystem: true,
    permissions: ['reservations.view', 'reservations.create', 'reservations.update', 'reservations.check_in', 'reservations.check_out', 'reservations.room_move', 'folios.view', 'folios.charge', 'folios.settle'],
  },
  {
    code: 'RESTAURANT_MGR',
    name: 'Restaurant Manager',
    isSystem: true,
    permissions: ['pos.order.create', 'pos.order.update', 'pos.order.void', 'pos.order.discount', 'pos.order.reopen', 'pos.bill.settle', 'pos.bill.split', 'pos.bill.reprint', 'pos.drawer.manage', 'pos.shift.close', 'kds.view', 'membership.benefits.redeem'],
  },
  {
    code: 'CASHIER_POS',
    name: 'Cashier / POS Operator',
    isSystem: true,
    permissions: ['pos.order.create', 'pos.order.update', 'pos.bill.settle', 'pos.bill.split', 'pos.bill.reprint', 'pos.drawer.manage', 'pos.shift.close', 'folios.charge', 'membership.benefits.redeem', 'membership.points.earn', 'membership.points.redeem'],
  },
  {
    code: 'WAITER_CAPTAIN',
    name: 'Waiter / Captain',
    isSystem: true,
    permissions: ['pos.order.create', 'pos.order.update', 'membership.view', 'membership.benefits.redeem'],
  },
  {
    code: 'CHEF_KDS',
    name: 'Kitchen Chef / Expediter',
    isSystem: true,
    permissions: ['kds.view', 'kds.bump', 'kds.hold', 'kds.recall'],
  },
  {
    code: 'MEMBERSHIP_MGR',
    name: 'Membership Manager',
    isSystem: true,
    permissions: ['membership.view', 'membership.issue', 'membership.renew', 'membership.freeze', 'membership.cancel', 'membership.refund', 'membership.points.earn', 'membership.points.redeem', 'membership.points.adjust', 'membership.benefits.redeem'],
  },
];

export async function seed() {
  console.log('🌱 [Seeder] Starting system initialization...');

  // 1. Seed Permissions
  console.log('🔐 [Seeder] Upserting permissions...');
  for (const perm of PERMISSIONS) {
    await prisma.permission.upsert({
      where: { key: perm.key },
      update: { module: perm.module, action: perm.action, description: perm.description },
      create: perm,
    });
  }

  // 2. Seed Roles & Assign Permissions
  console.log('👥 [Seeder] Upserting roles and permission mappings...');
  const allPerms = await prisma.permission.findMany();
  const permMap = new Map(allPerms.map((p) => [p.key, p.id]));

  for (const roleDef of DEFAULT_ROLES) {
    const role = await prisma.role.upsert({
      where: { code: roleDef.code },
      update: { name: roleDef.name },
      create: { code: roleDef.code, name: roleDef.name, isSystem: roleDef.isSystem },
    });

    const targetPermIds = roleDef.allPermissions
      ? allPerms.map((p) => p.id)
      : (roleDef.permissions || []).map((k) => permMap.get(k)).filter(Boolean) as string[];

    for (const permId of targetPermIds) {
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId: role.id, permissionId: permId } },
        update: {},
        create: { roleId: role.id, permissionId: permId },
      });
    }
  }

  // 3. Seed Default Tenant & Legal Entity
  console.log('🏢 [Seeder] Upserting default Tenant & Legal Entity...');
  const tenant = await prisma.tenant.upsert({
    where: { code: 'AURASTAYS_HOSPITALITY' },
    update: {},
    create: { code: 'AURASTAYS_HOSPITALITY', name: 'AURAStays Hospitality Group' },
  });

  const legalEntity = await prisma.legalEntity.upsert({
    where: { id: '00000000-0000-0000-0000-000000000001' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      tenantId: tenant.id,
      name: 'AURAStays Hotels Pvt Ltd',
      taxNumber: '29ABCDE1234F1Z5',
      currency: 'INR',
      countryCode: 'IN',
    },
  });

  // 4. Seed Primary Property
  console.log('🏨 [Seeder] Upserting primary property...');
  const property = await prisma.property.upsert({
    where: { code: 'PROP-01' },
    update: {},
    create: {
      code: 'PROP-01',
      name: 'AURAStays Resort & Spa',
      tenantId: tenant.id,
      legalEntityId: legalEntity.id,
      currentBusinessDate: new Date('2026-11-17'),
      timezone: 'Asia/Kolkata',
      currency: 'INR',
    },
  });

  // 5. Seed Outlets (Restaurant, Bar, Room Service)
  console.log('🍽️ [Seeder] Upserting F&B Outlets...');
  const mainDining = await prisma.outlet.upsert({
    where: { propertyId_code: { propertyId: property.id, code: 'OUT-REST-01' } },
    update: {},
    create: {
      propertyId: property.id,
      code: 'OUT-REST-01',
      name: 'The Spice Pavilion (Main Dining)',
      type: 'RESTAURANT',
    },
  });

  await prisma.outlet.upsert({
    where: { propertyId_code: { propertyId: property.id, code: 'OUT-BAR-01' } },
    update: {},
    create: {
      propertyId: property.id,
      code: 'OUT-BAR-01',
      name: 'The Vintage Cellar & Lounge',
      type: 'BAR',
    },
  });

  await prisma.outlet.upsert({
    where: { propertyId_code: { propertyId: property.id, code: 'OUT-IRD-01' } },
    update: {},
    create: {
      propertyId: property.id,
      code: 'OUT-IRD-01',
      name: 'In-Room Dining (Room Service)',
      type: 'ROOM_SERVICE',
    },
  });

  // 6. Seed Dining Area & Tables for Main Dining
  const diningArea = await prisma.diningArea.create({
    data: {
      outletId: mainDining.id,
      name: 'Ground Floor Dining Hall',
      tables: {
        create: [
          { tableNumber: 'T-01', capacity: 2 },
          { tableNumber: 'T-02', capacity: 4 },
          { tableNumber: 'T-03', capacity: 4 },
          { tableNumber: 'T-04', capacity: 6 },
          { tableNumber: 'T-05', capacity: 8 },
        ],
      },
    },
  });

  // 7. Seed Super Admin User
  console.log('👤 [Seeder] Creating Super Admin user...');
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash('Admin@123456', salt);

  const superAdminRole = await prisma.role.findUnique({ where: { code: 'SUPER_ADMIN' } });

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@aurastays.com' },
    update: {},
    create: {
      email: 'admin@aurastays.com',
      fullName: 'System Administrator',
      passwordHash,
      isSuperAdmin: true,
      employeeCode: 'EMP-001',
      userRoles: {
        create: { roleId: superAdminRole!.id },
      },
      propertyScopes: {
        create: { propertyId: property.id },
      },
    },
  });

  console.log('✅ [Seeder] Database seeding completed successfully!');
  console.log(`🔑 Super Admin login: admin@aurastays.com / Admin@123456`);
}

seed()
  .catch((e) => {
    console.error('❌ [Seeder] Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
