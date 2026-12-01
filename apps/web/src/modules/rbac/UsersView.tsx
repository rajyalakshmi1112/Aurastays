import React, { useState, useEffect, useRef } from 'react';
import {
  UserCog,
  Plus,
  ShieldCheck,
  Mail,
  Search,
  CheckCircle2,
  X,
  Edit2,
  Trash2,
  Phone,
  Briefcase,
  Calendar,
  Clock,
  MapPin,
  CheckSquare,
  Sparkles,
  RefreshCw,
  Building2,
  AlertTriangle,
  UserCheck,
  ClipboardList,
  Lock,
  KeyRound,
  Copy,
  Send,
  ExternalLink,
  Check,
  Eye,
  Shield,
  Layers,
} from 'lucide-react';
import { UserAccount } from '../../types';
import { copyToClipboard } from '../../utils/clipboard';

export const AVAILABLE_PERMISSIONS = [
  {
    id: 'ACTIVITY_LOGS',
    label: 'All Activity Logs & Guest Movement Audit Trail',
    desc: 'View live customer coming & going logs, arrival timestamps, keycard logs, and check-in audit trails.',
    badge: 'PRIORITY',
  },
  {
    id: 'RECEPTION_INTAKE',
    label: 'Front Desk Reception & Room Allocations',
    desc: 'Permits room reservation intake, guest check-in, keycard generation, and 110-room status management.',
    badge: 'CORE',
  },
  {
    id: 'BILLING_VIEW',
    label: 'Guest Folio, Room Charges & Billing View',
    desc: 'View live guest folios, KOT charges, GST tax computation, and checkout settlement.',
    badge: 'FINANCE',
  },
  {
    id: 'FNB_ORDERS',
    label: 'Room Service & Kitchen Display Orders',
    desc: 'Place and view in-room dining orders, monitor real-time KDS preparation status.',
    badge: 'F&B',
  },
  {
    id: 'GUEST_CRM',
    label: 'Guest 360 CRM & VIP Membership Directory',
    desc: 'View guest past stay logs, membership tiers, points balances, and VIP preferences.',
    badge: 'CRM',
  },
  {
    id: 'HOUSEKEEPING_LOGS',
    label: 'Housekeeping & Room Readiness Matrix',
    desc: 'Inspect clean, dirty, inspected, and out-of-order room status across all floors.',
    badge: 'OPS',
  },
];

// Initial Pre-Loaded Staff Members across all hotel operational wings
const INITIAL_STAFF_MEMBERS: UserAccount[] = [
  {
    id: 'usr-1',
    email: 'admin@aurastays.com',
    fullName: 'Sarah Jenkins',
    role: 'SUPER_ADMIN',
    employeeCode: 'AS-EMP-001',
    isActive: true,
    propertyAccess: ['PROP-01', 'PROP-02'],
    phone: '+91 98450 11223',
    department: 'General Administration',
    designation: 'General Manager & Super Admin',
    joiningDate: '2024-01-15',
    employmentType: 'FULL_TIME',
    assignedDuty: 'Overall Resort Governance, Revenue Optimization & Departmental P&L Oversight',
    dutyStation: 'Executive Management Suite (Office 101)',
    assignedShift: 'General Operations',
    shiftTiming: '08:30 AM - 05:30 PM',
    dutyPriority: 'CRITICAL',
    dutyNotes: 'Conduct 09:00 AM daily executive briefing and review occupancy & ADR figures.',
    workChecklist: ['Review daily financial ledger', 'Approve departmental purchase requisitions', 'Lead morning HOD alignment meeting'],
    dutyStatus: 'ON_DUTY',
    emergencyContact: '+91 98450 99887 (Spouse)',
  },
  {
    id: 'usr-2',
    email: 'priya.sharma@aurastays.com',
    fullName: 'Priya Sharma',
    role: 'FRONT_DESK_MGR',
    employeeCode: 'AS-EMP-002',
    isActive: true,
    propertyAccess: ['PROP-01'],
    phone: '+91 98765 43211',
    department: 'Reception',
    designation: 'Front Desk Receptionist & Shift Lead',
    joiningDate: '2024-02-01',
    employmentType: 'FULL_TIME',
    assignedDuty: 'VIP Guest Welcome, Express Check-In, Keycard Allocation & Lobby Guest Flow',
    dutyStation: 'Terminal 01 - Main Lobby Reception',
    assignedShift: 'Morning Shift',
    shiftTiming: '06:00 AM - 02:30 PM',
    dutyPriority: 'HIGH',
    dutyNotes: 'Ensure all Platinum & Gold members receive complimentary welcome beverage.',
    workChecklist: ['Inspect departure folios by 10:00 AM', 'Reconcile keycard inventory', 'Audit arrivals queue against FIFO ledger'],
    dutyStatus: 'ON_DUTY',
    emergencyContact: '+91 98765 11220 (Father)',
  },
  {
    id: 'usr-3',
    email: 'carlos.santana@aurastays.com',
    fullName: 'Carlos Santana',
    role: 'FRONT_DESK_MGR',
    employeeCode: 'AS-EMP-003',
    isActive: true,
    propertyAccess: ['PROP-01'],
    phone: '+91 98112 33445',
    department: 'Front Office',
    designation: 'Head Concierge & Valet Supervisor',
    joiningDate: '2024-02-10',
    employmentType: 'FULL_TIME',
    assignedDuty: 'Airport Chauffeur Coordination, VIP Valet Oversight & City Excursion Booking',
    dutyStation: 'Lobby Concierge & Valet Desk',
    assignedShift: 'Evening Shift',
    shiftTiming: '02:00 PM - 10:30 PM',
    dutyPriority: 'NORMAL',
    dutyNotes: 'Ensure fleet of 4 luxury transfer vehicles are fueled, sanitized, and ready.',
    workChecklist: ['Schedule 8 airport transfer pickups', 'Review luggage storage log', 'Confirm private sunset yacht bookings'],
    dutyStatus: 'ON_DUTY',
    emergencyContact: '+91 98112 88990 (Brother)',
  },
  {
    id: 'usr-4',
    email: 'elena.rostova@aurastays.com',
    fullName: 'Elena Rostova',
    role: 'HOUSEKEEPING_SUP',
    employeeCode: 'AS-EMP-004',
    isActive: true,
    propertyAccess: ['PROP-01'],
    phone: '+91 97223 44556',
    department: 'Housekeeping',
    designation: 'Executive Housekeeper',
    joiningDate: '2024-03-12',
    employmentType: 'FULL_TIME',
    assignedDuty: 'Daily Floor Audit, Turndown Quality Inspections & Chemical Sanitization Protocol',
    dutyStation: 'Central Housekeeping Control Hub',
    assignedShift: 'Morning Shift',
    shiftTiming: '06:00 AM - 02:30 PM',
    dutyPriority: 'HIGH',
    dutyNotes: 'Zero-tolerance audit for VIP suites on Floors 4 and 5 before 14:00 check-in rush.',
    workChecklist: ['Verify 28 departure cleans', 'Audit linen counts in laundry dispatch', 'Check minibar restock lists'],
    dutyStatus: 'ON_DUTY',
    emergencyContact: '+91 97223 99001 (Sister)',
  },
  {
    id: 'usr-5',
    email: 'ramesh.kumar@aurastays.com',
    fullName: 'Ramesh Kumar',
    role: 'HOUSEKEEPING_SUP',
    employeeCode: 'AS-EMP-005',
    isActive: true,
    propertyAccess: ['PROP-01'],
    phone: '+91 96554 11223',
    department: 'Housekeeping',
    designation: 'Senior Floor Steward',
    joiningDate: '2024-04-01',
    employmentType: 'FULL_TIME',
    assignedDuty: 'Room Makeovers, Premium Linen Replacement & Floor 2 Amenities Replenishment',
    dutyStation: 'Floor 2 Service Pantry & Linen Depot',
    assignedShift: 'Morning Shift',
    shiftTiming: '06:00 AM - 02:30 PM',
    dutyPriority: 'NORMAL',
    dutyNotes: 'Complete turndown service for Rooms 201 through 222 by 13:30.',
    workChecklist: ['Clean 14 checkout rooms', 'Restock luxury toiletry kits', 'Report plumbing work orders to maintenance'],
    dutyStatus: 'ON_DUTY',
    emergencyContact: '+91 96554 44332 (Mother)',
  },
  {
    id: 'usr-6',
    email: 'vikram.batra@aurastays.com',
    fullName: 'Vikram Batra',
    role: 'CHEF_KDS',
    employeeCode: 'AS-EMP-006',
    isActive: true,
    propertyAccess: ['PROP-01'],
    phone: '+91 99110 55667',
    department: 'Culinary & Kitchen',
    designation: 'Executive Chef',
    joiningDate: '2024-03-20',
    employmentType: 'FULL_TIME',
    assignedDuty: 'KDS Order Dispatch, Master Menu Creation, Food Safety & Banquet Buffet Operations',
    dutyStation: 'Central Production Kitchen - Hot Line',
    assignedShift: 'Evening Shift',
    shiftTiming: '02:00 PM - 10:30 PM',
    dutyPriority: 'CRITICAL',
    dutyNotes: 'Supervise dinner service across Amber Dine and In-Room Dining KDS stations.',
    workChecklist: ['Audit cold room temperature logs', 'Inspect fresh produce deliveries', 'Expedite room service orders under 20 mins'],
    dutyStatus: 'ON_DUTY',
    emergencyContact: '+91 99110 99881 (Spouse)',
  },
  {
    id: 'usr-7',
    email: 'anita.desai@aurastays.com',
    fullName: 'Anita Desai',
    role: 'CHEF_KDS',
    employeeCode: 'AS-EMP-007',
    isActive: true,
    propertyAccess: ['PROP-01'],
    phone: '+91 98221 66778',
    department: 'Culinary & Kitchen',
    designation: 'Pastry & Bakery Chef',
    joiningDate: '2024-05-15',
    employmentType: 'FULL_TIME',
    assignedDuty: 'Morning Bakery Production, Artisan Breads, High-Tea Confectionery & Desserts',
    dutyStation: 'Pastry & Bakery Studio (Kitchen B)',
    assignedShift: 'Morning Shift',
    shiftTiming: '06:00 AM - 02:30 PM',
    dutyPriority: 'NORMAL',
    dutyNotes: 'Prepare 150 signature croissants, sourdough loaves, and afternoon dessert spreads.',
    workChecklist: ['Bake morning breakfast viennoiserie', 'Assemble banquet dessert buffet', 'Restock gourmet chocolate amenities'],
    dutyStatus: 'ON_DUTY',
    emergencyContact: '+91 98221 77665 (Father)',
  },
  {
    id: 'usr-8',
    email: 'rajesh.nair@aurastays.com',
    fullName: 'Rajesh Nair',
    role: 'RESTAURANT_MGR',
    employeeCode: 'AS-EMP-008',
    isActive: true,
    propertyAccess: ['PROP-01'],
    phone: '+91 97334 77889',
    department: 'Food & Beverage',
    designation: 'Restaurant General Manager',
    joiningDate: '2024-04-05',
    employmentType: 'FULL_TIME',
    assignedDuty: 'Floor Table Management, POS Folio Settlement, Beverage Program & Service Quality',
    dutyStation: 'The Amber Dine Restaurant Main Floor',
    assignedShift: 'Evening Shift',
    shiftTiming: '02:00 PM - 10:30 PM',
    dutyPriority: 'HIGH',
    dutyNotes: 'Ensure table turn time stays below 45 minutes during 19:30 - 21:30 dinner peak.',
    workChecklist: ['Audit POS card & UPI batch settlement', 'Check wine cellar inventory', 'Brief 8 floor stewards before dinner'],
    dutyStatus: 'ON_DUTY',
    emergencyContact: '+91 97334 88776 (Spouse)',
  },
  {
    id: 'usr-9',
    email: 'kavita.reddy@aurastays.com',
    fullName: 'Kavita Reddy',
    role: 'RESTAURANT_MGR',
    employeeCode: 'AS-EMP-009',
    isActive: true,
    propertyAccess: ['PROP-01'],
    phone: '+91 96445 88990',
    department: 'Food & Beverage',
    designation: 'In-Room Dining Shift Supervisor',
    joiningDate: '2024-06-10',
    employmentType: 'FULL_TIME',
    assignedDuty: '24/7 Room Service Dispatch, Night Kitchen Logistics & Folio Posting Reconciliation',
    dutyStation: 'In-Room Dining Station (Room Service Wing)',
    assignedShift: 'Night Shift',
    shiftTiming: '10:00 PM - 06:30 AM',
    dutyPriority: 'NORMAL',
    dutyNotes: 'Ensure midnight snack deliveries take less than 18 minutes to guest rooms.',
    workChecklist: ['Clear guest room corridors of trays', 'Restock night beverage stores', 'Verify folio room charges with Front Desk'],
    dutyStatus: 'ON_DUTY',
    emergencyContact: '+91 96445 11992 (Mother)',
  },
  {
    id: 'usr-10',
    email: 'amitabh.verma@aurastays.com',
    fullName: 'Amitabh Verma',
    role: 'SUPER_ADMIN',
    employeeCode: 'AS-EMP-010',
    isActive: true,
    propertyAccess: ['PROP-01', 'PROP-02'],
    phone: '+91 95556 99001',
    department: 'Engineering & Maintenance',
    designation: 'Chief Engineering Officer',
    joiningDate: '2024-02-15',
    employmentType: 'FULL_TIME',
    assignedDuty: 'Chiller Plant HVAC Governance, Diesel Generator Standby & Asset Work Orders',
    dutyStation: 'Basement Engineering Workshop & MEP Plant',
    assignedShift: 'General Operations',
    shiftTiming: '09:00 AM - 06:00 PM',
    dutyPriority: 'CRITICAL',
    dutyNotes: 'Conduct weekly boiler pressure testing and certify backup power generators.',
    workChecklist: ['Check HVAC chilled water flow rates', 'Inspect lift motors in Towers A & B', 'Sign off on open plumbing work orders'],
    dutyStatus: 'ON_DUTY',
    emergencyContact: '+91 95556 33221 (Spouse)',
  },
  {
    id: 'usr-11',
    email: 'devendra.singh@aurastays.com',
    fullName: 'Devendra Singh',
    role: 'SUPER_ADMIN',
    employeeCode: 'AS-EMP-011',
    isActive: true,
    propertyAccess: ['PROP-01'],
    phone: '+91 94667 00112',
    department: 'Engineering & Maintenance',
    designation: 'Senior Facility & Pool Technician',
    joiningDate: '2024-07-01',
    employmentType: 'FULL_TIME',
    assignedDuty: 'Infinity Pool Filtration Servicing, Guest Room Electrical Checks & AC Thermostats',
    dutyStation: 'Pool Filtration Room & Maintenance Mobile Unit',
    assignedShift: 'Morning Shift',
    shiftTiming: '06:00 AM - 02:30 PM',
    dutyPriority: 'NORMAL',
    dutyNotes: 'Maintain pool chlorine and pH balance at 7.4. Repair room 305 AC fan speed coil.',
    workChecklist: ['Test swimming pool water chemistry', 'Replace corridor LED drivers on Floor 4', 'Service ice dispenser machines'],
    dutyStatus: 'STANDBY',
    emergencyContact: '+91 94667 55443 (Brother)',
  },
  {
    id: 'usr-12',
    email: 'meera.iyer@aurastays.com',
    fullName: 'Meera Iyer',
    role: 'FINANCE_CONTROLLER',
    employeeCode: 'AS-EMP-012',
    isActive: true,
    propertyAccess: ['PROP-01', 'PROP-02'],
    phone: '+91 93778 11223',
    department: 'Finance & Accounts',
    designation: 'Financial Controller & Tax Auditor',
    joiningDate: '2024-03-01',
    employmentType: 'FULL_TIME',
    assignedDuty: 'Night Audit Ledger Balancing, GST Tax Invoicing, Vendor Accounts & Bank Reconciliations',
    dutyStation: 'Finance & Accounts Suite (Room 104)',
    assignedShift: 'General Operations',
    shiftTiming: '09:30 AM - 06:30 PM',
    dutyPriority: 'CRITICAL',
    dutyNotes: 'File GSTR-1 returns, audit daily room cash deposits, and verify vendor PO payouts.',
    workChecklist: ['Balance daily room and F&B revenues', 'Generate and sign tax invoices', 'Reconcile merchant card gateway settlements'],
    dutyStatus: 'ON_DUTY',
    emergencyContact: '+91 93778 44556 (Spouse)',
  },
  {
    id: 'usr-13',
    email: 'sunil.chauhan@aurastays.com',
    fullName: 'Sunil Chauhan',
    role: 'SUPER_ADMIN',
    employeeCode: 'AS-EMP-013',
    isActive: true,
    propertyAccess: ['PROP-01'],
    phone: '+91 92889 22334',
    department: 'Security & Surveillance',
    designation: 'Head of Property Security',
    joiningDate: '2024-04-10',
    employmentType: 'FULL_TIME',
    assignedDuty: 'CCTV Perimeter Monitoring, Parking Boom Barrier Control & Night Patrol Safety',
    dutyStation: 'Main Security Gate & CCTV Control Post',
    assignedShift: 'Night Shift',
    shiftTiming: '10:00 PM - 06:30 AM',
    dutyPriority: 'HIGH',
    dutyNotes: 'Conduct perimeter security rounds every 90 minutes. Log all late-night arrivals.',
    workChecklist: ['Monitor 48 surveillance feeds', 'Check emergency exit doors and stairwells', 'Inspect fire alarm panel status'],
    dutyStatus: 'ON_DUTY',
    emergencyContact: '+91 92889 66778 (Brother)',
  },
  {
    id: 'usr-14',
    email: 'pooja.hegde@aurastays.com',
    fullName: 'Pooja Hegde',
    role: 'FRONT_DESK_MGR',
    employeeCode: 'AS-EMP-014',
    isActive: true,
    propertyAccess: ['PROP-01'],
    phone: '+91 91990 33445',
    department: 'Banquets & Events',
    designation: 'Banquet Sales & Event Director',
    joiningDate: '2024-08-18',
    employmentType: 'FULL_TIME',
    assignedDuty: 'Banquet Event Order (BEO) Drafting, Wedding Hall Layouts & Client Coordination',
    dutyStation: 'Opal Grand Ballroom Sales Office',
    assignedShift: 'General Operations',
    shiftTiming: '10:00 AM - 07:00 PM',
    dutyPriority: 'HIGH',
    dutyNotes: 'Finalize audio-visual test and catering menu for upcoming weekend corporate gala.',
    workChecklist: ['Review BEO contract for TechCon 2026', 'Confirm ballroom seating for 350 guests', 'Schedule food tasting with wedding clients'],
    dutyStatus: 'ON_DUTY',
    emergencyContact: '+91 91990 88991 (Mother)',
  },
  {
    id: 'usr-15',
    email: 'rajimadhavi777@gmail.com',
    fullName: 'rajyalakshmi',
    role: 'RECEPTIONIST',
    employeeCode: 'AS-EMP-015',
    isActive: true,
    propertyAccess: ['PROP-01'],
    phone: '7993277179',
    department: 'Reception',
    designation: 'Front Desk Receptionist',
    joiningDate: '2026-11-30',
    employmentType: 'FULL_TIME',
    assignedDuty: 'Handle guest registrations, issue RFID keycards, and verify guest identity at check-in.',
    dutyStation: 'Terminal 01 - Main Lobby Reception',
    assignedShift: 'Morning Shift',
    shiftTiming: '06:00 AM - 02:30 PM',
    dutyPriority: 'HIGH',
    dutyNotes: 'Handle guest registrations, issue RFID keycards, and verify guest identity at check-in.',
    workChecklist: [
      'Monitor real-time guest coming & going logs',
      'Verify photo ID and register arrivals in FIFO queue',
      'Issue contactless keycards and balance daily counter intake',
    ],
    dutyStatus: 'ON_DUTY',
    emergencyContact: '7993277179 (Self)',
    permissions: [
      'ACTIVITY_LOGS',
      'RECEPTION_INTAKE',
      'BILLING_VIEW',
      'FNB_ORDERS',
      'GUEST_CRM',
      'HOUSEKEEPING_LOGS',
    ],
    password: 'Reception@123',
    credentialsEmailSent: true,
    credentialsSentAt: 'Today, 07:38 AM IST',
  },
];

const ROLES_LIST = [
  { code: 'SUPER_ADMIN', label: 'Super Admin / Executive Manager' },
  { code: 'GENERAL_MGR', label: 'General Manager' },
  { code: 'RECEPTIONIST', label: 'Front Desk Receptionist (View & Intake)' },
  { code: 'FRONT_DESK_MGR', label: 'Front Desk Lead / Supervisor' },
  { code: 'RESTAURANT_MGR', label: 'Restaurant & F&B Manager' },
  { code: 'CHEF_KDS', label: 'Executive Chef (KDS Routing)' },
  { code: 'HOUSEKEEPING_SUP', label: 'Housekeeping Supervisor' },
  { code: 'FINANCE_CONTROLLER', label: 'Finance Controller & GST Auditor' },
  { code: 'CASHIER', label: 'Front Office & POS Cashier' },
];

const DEPARTMENTS = [
  'All Departments',
  'Reception',
  'Front Office',
  'General Administration',
  'Housekeeping',
  'Food & Beverage',
  'Culinary & Kitchen',
  'Engineering & Maintenance',
  'Finance & Accounts',
  'Security & Surveillance',
  'Banquets & Events',
];

const SHIFTS = [
  { name: 'All Shifts', timing: '' },
  { name: 'Morning Shift', timing: '06:00 AM - 02:30 PM' },
  { name: 'Evening Shift', timing: '02:00 PM - 10:30 PM' },
  { name: 'Night Shift', timing: '10:00 PM - 06:30 AM' },
  { name: 'General Operations', timing: '09:00 AM - 06:00 PM' },
];

export const UsersView: React.FC = () => {
  const [users, setUsers] = useState<UserAccount[]>(() => {
    const saved = localStorage.getItem('aurastays_staff_members');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Ensure Priya Sharma and rajyalakshmi are present
          const hasRajya = parsed.some((u: any) => u.email === 'rajimadhavi777@gmail.com');
          let updated = parsed.map((u: UserAccount) =>
            u.id === 'usr-2' && (u.department === 'Front Office' || !u.department)
              ? { ...u, department: 'Reception' }
              : u
          );
          if (!hasRajya) {
            updated = [INITIAL_STAFF_MEMBERS[INITIAL_STAFF_MEMBERS.length - 1], ...updated];
          }
          return updated;
        }
      } catch (e) {}
    }
    return INITIAL_STAFF_MEMBERS;
  });

  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('All Departments');
  const [selectedShift, setSelectedShift] = useState('All Shifts');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [viewMode, setViewMode] = useState<'TABLE' | 'CARDS'>('TABLE');

  // Modals
  const [isOnboardModalOpen, setIsOnboardModalOpen] = useState(false);
  const [isAssignDutyModalOpen, setIsAssignDutyModalOpen] = useState(false);
  const [selectedStaffForDuty, setSelectedStaffForDuty] = useState<UserAccount | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Email Dispatch Confirmation Voucher Modal
  const [dispatchedEmailModal, setDispatchedEmailModal] = useState<{
    recipient: string;
    fullName: string;
    password: string;
    loginUrl: string;
    role: string;
    department: string;
    dutyStation: string;
    permissions: string[];
    timestamp: string;
  } | null>(null);

  // Onboard Form State (Admin decides who joins)
  const [newFullName, setNewFullName] = useState('rajyalakshmi');
  const [newEmail, setNewEmail] = useState('rajimadhavi777@gmail.com');
  const [newPhone, setNewPhone] = useState('7993277179');
  const [newDepartment, setNewDepartment] = useState('Reception');
  const [newDesignation, setNewDesignation] = useState('Front Desk Receptionist');
  const [newEmployeeCode, setNewEmployeeCode] = useState('AS-EMP-015');
  const [newRole, setNewRole] = useState('RECEPTIONIST');
  const [newJoiningDate, setNewJoiningDate] = useState(new Date().toISOString().slice(0, 10));
  const [newEmploymentType, setNewEmploymentType] = useState<'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'TRAINEE'>('FULL_TIME');
  const [newAssignedDuty, setNewAssignedDuty] = useState('Handle guest registrations, issue RFID keycards, and verify guest identity at check-in.');
  const [newDutyStation, setNewDutyStation] = useState('Terminal 01 - Main Lobby Reception');
  const [newAssignedShift, setNewAssignedShift] = useState('Morning Shift');
  const [newProp01, setNewProp01] = useState(true);
  const [newProp02, setNewProp02] = useState(false);

  // Granular Permissions & Password for Onboarding
  const [newPermissions, setNewPermissions] = useState<string[]>([
    'ACTIVITY_LOGS',
    'RECEPTION_INTAKE',
    'BILLING_VIEW',
    'FNB_ORDERS',
    'GUEST_CRM',
    'HOUSEKEEPING_LOGS',
  ]);
  const [newPassword, setNewPassword] = useState('Reception@123');
  const [newSendEmail, setNewSendEmail] = useState(true);

  // Assign Duty Form State (Admin decides their exact work)
  const [dutyWorkScope, setDutyWorkScope] = useState('');
  const [dutyStation, setDutyStation] = useState('');
  const [dutyShift, setDutyShift] = useState('Morning Shift');
  const [dutyTiming, setDutyTiming] = useState('06:00 AM - 02:30 PM');
  const [dutyPriority, setDutyPriority] = useState<'NORMAL' | 'HIGH' | 'CRITICAL'>('NORMAL');
  const [dutyStatus, setDutyStatus] = useState<'ON_DUTY' | 'STANDBY' | 'ON_LEAVE' | 'OFF_DUTY'>('ON_DUTY');
  const [dutyNotes, setDutyNotes] = useState('');
  const [checklistInput, setChecklistInput] = useState('');

  const hasHydratedStaffRef = useRef(false);

  // Hydrate shared staff directory from backend API for cross-browser parity
  useEffect(() => {
    let active = true;
    fetch('/api/v1/reception/staff')
      .then((res) => (res.ok ? res.json() : null))
      .then((d) => {
        if (!active) return;
        if (d?.success && Array.isArray(d.data) && d.data.length > 0) {
          setUsers(d.data);
          try {
            localStorage.setItem('aurastays_staff_members', JSON.stringify(d.data));
          } catch {}
        } else {
          // Seed server with initial/local roster for other browsers
          fetch('/api/v1/reception/staff', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ staff: users }),
          }).catch(() => {});
        }
        hasHydratedStaffRef.current = true;
      })
      .catch(() => {
        hasHydratedStaffRef.current = true;
      });
    return () => {
      active = false;
    };
  }, []);

  // Persist to localStorage and sync to backend whenever users change
  useEffect(() => {
    try {
      localStorage.setItem('aurastays_staff_members', JSON.stringify(users));
    } catch {}
    if (hasHydratedStaffRef.current) {
      fetch('/api/v1/reception/staff', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ staff: users }),
      }).catch(() => {});
    }
  }, [users]);

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const resetToSampleRoster = () => {
    if (window.confirm('Reset staff directory to verified hotel team members across all departments?')) {
      setUsers(INITIAL_STAFF_MEMBERS);
      localStorage.setItem('aurastays_staff_members', JSON.stringify(INITIAL_STAFF_MEMBERS));
      showNotification('Staff directory re-synchronized with all team members.');
    }
  };

  // Open Onboard Modal
  const openOnboardModal = () => {
    const nextCode = `AS-EMP-${String(users.length + 1).padStart(3, '0')}`;
    setNewFullName('rajyalakshmi');
    setNewEmail('rajimadhavi777@gmail.com');
    setNewPhone('7993277179');
    setNewDepartment('Reception');
    setNewDesignation('Front Desk Receptionist');
    setNewEmployeeCode(nextCode);
    setNewRole('RECEPTIONIST');
    setNewJoiningDate(new Date().toISOString().slice(0, 10));
    setNewEmploymentType('FULL_TIME');
    setNewAssignedDuty('Handle guest registrations, issue RFID keycards, and verify guest identity at check-in.');
    setNewDutyStation('Terminal 01 - Main Lobby Reception');
    setNewAssignedShift('Morning Shift');
    setNewPermissions([
      'ACTIVITY_LOGS',
      'RECEPTION_INTAKE',
      'BILLING_VIEW',
      'FNB_ORDERS',
      'GUEST_CRM',
      'HOUSEKEEPING_LOGS',
    ]);
    setNewPassword('Reception@123');
    setNewSendEmail(true);
    setNewProp01(true);
    setNewProp02(false);
    setIsOnboardModalOpen(true);
  };

  // Handle Onboard Form Submit (Admin creates new staff member and decides their initial work)
  const handleOnboardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFullName.trim() || !newEmail.trim()) return;

    const shiftMap: Record<string, string> = {
      'Morning Shift': '06:00 AM - 02:30 PM',
      'Evening Shift': '02:00 PM - 10:30 PM',
      'Night Shift': '10:00 PM - 06:30 AM',
      'General Operations': '09:00 AM - 06:00 PM',
    };

    const propertyAccess: string[] = [];
    if (newProp01) propertyAccess.push('PROP-01');
    if (newProp02) propertyAccess.push('PROP-02');
    if (propertyAccess.length === 0) propertyAccess.push('PROP-01');

    const newStaff: UserAccount = {
      id: `usr-${Date.now()}`,
      fullName: newFullName.trim(),
      email: newEmail.trim(),
      phone: newPhone.trim() || '+91 98000 00000',
      department: newDepartment,
      designation: newDesignation,
      employeeCode: newEmployeeCode.trim() || `AS-EMP-${String(users.length + 1).padStart(3, '0')}`,
      role: newRole,
      isActive: true,
      propertyAccess,
      joiningDate: newJoiningDate,
      employmentType: newEmploymentType,
      assignedDuty: newAssignedDuty.trim() || 'General departmental duties as assigned by Admin',
      dutyStation: newDutyStation.trim() || 'Terminal 01 - Main Lobby Reception',
      assignedShift: newAssignedShift,
      shiftTiming: shiftMap[newAssignedShift] || '06:00 AM - 02:30 PM',
      dutyPriority: 'HIGH',
      dutyNotes: `Onboarded on ${newJoiningDate}. Full Activity Logs and Reception privileges authorized by Admin.`,
      workChecklist: [
        'Monitor real-time guest coming & going logs',
        'Verify photo ID and register arrivals in FIFO queue',
        'Issue contactless keycards and balance daily counter intake',
      ],
      dutyStatus: 'ON_DUTY',
      permissions: newPermissions,
      password: newPassword.trim() || 'Reception@123',
      credentialsEmailSent: newSendEmail,
      credentialsSentAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ' IST',
    };

    setUsers((prev) => [newStaff, ...prev.filter((u) => u.email.toLowerCase() !== newStaff.email.toLowerCase())]);
    setIsOnboardModalOpen(false);

    if (newSendEmail) {
      setDispatchedEmailModal({
        recipient: newStaff.email,
        fullName: newStaff.fullName,
        password: newStaff.password || 'Reception@123',
        loginUrl: window.location.origin,
        role: newStaff.designation || 'Front Desk Receptionist',
        department: newStaff.department || 'Reception',
        dutyStation: newStaff.dutyStation || 'Terminal 01 - Main Lobby Reception',
        permissions: newStaff.permissions || [],
        timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      });
      showNotification(`Login credentials & Activity Logs permissions dispatched to ${newStaff.email}!`);
    } else {
      showNotification(`Staff member "${newStaff.fullName}" onboarded successfully!`);
    }
  };

  // Open Credentials & Share Modal
  const openCredentialsModal = (staff: UserAccount) => {
    setDispatchedEmailModal({
      recipient: staff.email,
      fullName: staff.fullName,
      password: staff.password || 'Reception@123',
      loginUrl: window.location.origin,
      role: staff.designation || staff.role,
      department: staff.department || 'Hospitality',
      dutyStation: staff.dutyStation || 'Main Operations Base',
      permissions: staff.permissions || ['ACTIVITY_LOGS', 'RECEPTION_INTAKE'],
      timestamp: staff.credentialsSentAt || 'Active',
    });
  };

  // Open "Assign Work / Decide Duties" Modal for a staff member
  const openAssignDutyModal = (staff: UserAccount) => {
    setSelectedStaffForDuty(staff);
    setDutyWorkScope(staff.assignedDuty || 'Guest services and operational fulfillment as directed by Admin');
    setDutyStation(staff.dutyStation || 'Main Lobby Reception');
    setDutyShift(staff.assignedShift || 'Morning Shift');
    setDutyTiming(staff.shiftTiming || '06:00 AM - 02:30 PM');
    setDutyPriority(staff.dutyPriority || 'NORMAL');
    setDutyStatus(staff.dutyStatus === 'STANDBY' ? 'STANDBY' : staff.dutyStatus === 'ON_LEAVE' ? 'ON_LEAVE' : staff.dutyStatus === 'OFF_DUTY' ? 'OFF_DUTY' : 'ON_DUTY');
    setDutyNotes(staff.dutyNotes || '');
    setChecklistInput(staff.workChecklist ? staff.workChecklist.join('\n') : '');
    setIsAssignDutyModalOpen(true);
  };

  // Save the Admin's Work Decision
  const handleSaveDutyAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStaffForDuty) return;

    const parsedChecklist = checklistInput
      .split('\n')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === selectedStaffForDuty.id) {
          return {
            ...u,
            assignedDuty: dutyWorkScope.trim(),
            dutyStation: dutyStation.trim(),
            assignedShift: dutyShift,
            shiftTiming: dutyTiming,
            dutyPriority,
            dutyStatus,
            dutyNotes: dutyNotes.trim(),
            workChecklist: parsedChecklist.length > 0 ? parsedChecklist : u.workChecklist,
          };
        }
        return u;
      })
    );

    setIsAssignDutyModalOpen(false);
    showNotification(`Work allocation updated for "${selectedStaffForDuty.fullName}": Stationed at "${dutyStation}".`);
  };

  // Toggle active/suspended
  const handleToggleActive = (id: string, name: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const nextActive = !u.isActive;
          showNotification(`Staff access for "${name}" has been ${nextActive ? 'activated' : 'suspended'}.`);
          return { ...u, isActive: nextActive };
        }
        return u;
      })
    );
  };

  // Remove staff member
  const handleDeleteStaff = (id: string, name: string) => {
    if (window.confirm(`Revoke credentials and remove staff member "${name}" from hotel records?`)) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
      showNotification(`Staff member "${name}" removed from the system.`);
    }
  };

  // Filtered staff list
  const filteredStaff = users.filter((u) => {
    const matchesSearch =
      u.fullName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.employeeCode.toLowerCase().includes(search.toLowerCase()) ||
      (u.department && u.department.toLowerCase().includes(search.toLowerCase())) ||
      (u.designation && u.designation.toLowerCase().includes(search.toLowerCase())) ||
      (u.assignedDuty && u.assignedDuty.toLowerCase().includes(search.toLowerCase())) ||
      (u.dutyStation && u.dutyStation.toLowerCase().includes(search.toLowerCase()));

    const matchesDept = selectedDept === 'All Departments' || u.department === selectedDept;
    const matchesShift = selectedShift === 'All Shifts' || u.assignedShift === selectedShift;
    const matchesStatus =
      selectedStatus === 'ALL' ||
      (selectedStatus === 'ON_DUTY' && u.dutyStatus === 'ON_DUTY') ||
      (selectedStatus === 'STANDBY' && u.dutyStatus === 'STANDBY') ||
      (selectedStatus === 'ON_LEAVE' && u.dutyStatus === 'ON_LEAVE');

    return matchesSearch && matchesDept && matchesShift && matchesStatus;
  });

  // Calculate live summary metrics
  const totalStaffCount = users.length;
  const onDutyCount = users.filter((u) => u.dutyStatus === 'ON_DUTY' && u.isActive).length;
  const standbyCount = users.filter((u) => u.dutyStatus === 'STANDBY').length;
  const departmentsCount = new Set(users.map((u) => u.department)).size;

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Banner Header: Admin Staff Governance */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/80 px-2.5 py-0.5 rounded-full border border-blue-200/80 dark:border-blue-800 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              ADMIN STAFF GOVERNANCE
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              • Complete Authority on Onboarding & Duty Assignments
            </span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight mt-1.5">
            Staff Onboarding & Work Assignment Hub
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
            The Admin holds sole authority over who joins the hotel team and decides their exact work allocation, duty station, shift schedule, and daily task checklist across all hotel divisions.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          <button
            onClick={resetToSampleRoster}
            title="Reset to 14 verified hotel staff across all wings"
            className="px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/70 dark:hover:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset 14 Staff Roster</span>
          </button>

          <button
            onClick={openOnboardModal}
            className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-500/20 transition-all flex items-center gap-2 active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            <span>+ Onboard New Staff</span>
          </button>
        </div>
      </div>

      {/* 4 Executive KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1 */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 border border-blue-200/60 dark:border-blue-900">
            <UserCog className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Total Onboarded Staff
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              {totalStaffCount} Personnel
            </div>
            <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
              <CheckCircle2 className="w-3 h-3" />
              <span>100% Admin Authorized</span>
            </div>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-200/60 dark:border-emerald-900">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Active on Duty Today
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              {onDutyCount} Stationed
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold mt-0.5">
              {standbyCount} on Standby • 0 Absent
            </div>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-purple-50 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0 border border-purple-200/60 dark:border-purple-900">
            <ClipboardList className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Work Allocations Assigned
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              100% Complete
            </div>
            <div className="text-[10px] text-purple-600 dark:text-purple-400 font-semibold mt-0.5">
              All duties decided by Admin
            </div>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 border border-amber-200/60 dark:border-amber-900">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Departments Covered
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              {departmentsCount} Hotel Wings
            </div>
            <div className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold mt-0.5">
              Front Office, Kitchen, Ops & MEP
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search Controls */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs space-y-4">
        {/* Department Quick Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
          {DEPARTMENTS.map((dept) => {
            const count = dept === 'All Departments' ? users.length : users.filter((u) => u.department === dept).length;
            const isSelected = selectedDept === dept;
            return (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span>{dept}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isSelected
                      ? 'bg-blue-500/80 text-white'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Sub-Filters Row */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by staff name, code, station, or assigned duty..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Shift Filter */}
            <select
              value={selectedShift}
              onChange={(e) => setSelectedShift(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              {SHIFTS.map((s) => (
                <option key={s.name} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>

            {/* Duty Status Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="ALL">All Duty Statuses</option>
              <option value="ON_DUTY">Active On Duty</option>
              <option value="STANDBY">On Standby</option>
              <option value="ON_LEAVE">On Leave</option>
            </select>

            {/* View Mode Switcher */}
            <div className="p-0.5 bg-slate-100 dark:bg-slate-800 rounded-xl flex border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setViewMode('TABLE')}
                className={`px-2.5 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                  viewMode === 'TABLE'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                }`}
              >
                Table View
              </button>
              <button
                onClick={() => setViewMode('CARDS')}
                className={`px-2.5 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                  viewMode === 'CARDS'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                }`}
              >
                Duty Board Cards
              </button>
            </div>
          </div>
        </div>

        {/* Content View: Table Mode */}
        {viewMode === 'TABLE' ? (
          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50/90 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                  <th className="py-3.5 px-3.5">STAFF MEMBER & DOSSIER</th>
                  <th className="py-3.5 px-3">DEPARTMENT & ROLE</th>
                  <th className="py-3.5 px-3 min-w-[280px]">ADMIN-DECIDED WORK & STATION</th>
                  <th className="py-3.5 px-3">ASSIGNED SHIFT</th>
                  <th className="py-3.5 px-3">STATUS</th>
                  <th className="py-3.5 px-3.5 text-right">ADMIN WORK ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredStaff.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-slate-400 text-xs">
                      No staff members match your search or filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredStaff.map((staff) => (
                    <tr
                      key={staff.id}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      {/* Staff Member & Dossier */}
                      <td className="py-3 px-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold flex items-center justify-center text-xs shadow-xs shrink-0">
                            {staff.fullName.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                              <span>{staff.fullName}</span>
                              <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-1.5 py-0.2 rounded font-semibold border border-blue-200/60 dark:border-blue-900">
                                {staff.employeeCode}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-400 dark:text-slate-500 font-mono flex items-center gap-2 mt-0.5">
                              <span>{staff.email}</span>
                              {staff.phone && (
                                <span className="text-slate-500 dark:text-slate-400 font-sans">
                                  • {staff.phone}
                                </span>
                              )}
                            </div>
                            <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                              <Calendar className="w-3 h-3 text-slate-400" />
                              <span>Joined: {staff.joiningDate || '2024-01-15'}</span>
                              <span>• {staff.employmentType || 'FULL_TIME'}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Department & Role */}
                      <td className="py-3 px-3">
                        <div>
                          <span className="font-semibold text-slate-800 dark:text-slate-200 block text-xs">
                            {staff.department || 'Hospitality Operations'}
                          </span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                            {staff.designation || staff.role}
                          </span>
                          <div className="flex flex-wrap items-center gap-1 mt-1">
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                              {staff.role}
                            </span>
                            {staff.permissions && staff.permissions.includes('ACTIVITY_LOGS') && (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900 flex items-center gap-0.5">
                                <Eye className="w-2.5 h-2.5" />
                                <span>Activity Logs</span>
                              </span>
                            )}
                            {staff.credentialsEmailSent && (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900 flex items-center gap-0.5">
                                <Mail className="w-2.5 h-2.5" />
                                <span>Emailed</span>
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Admin Decided Work & Station */}
                      <td className="py-3 px-3">
                        <div className="space-y-1">
                          <div className="font-medium text-slate-900 dark:text-slate-100 text-xs flex items-start gap-1.5">
                            <Briefcase className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                            <span className="line-clamp-2 leading-tight">
                              {staff.assignedDuty || 'General front of house operations assigned by Admin'}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                            <MapPin className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            <span className="font-semibold text-slate-700 dark:text-slate-300">
                              {staff.dutyStation || 'Main Operations Desk'}
                            </span>
                          </div>
                          {staff.workChecklist && staff.workChecklist.length > 0 && (
                            <div className="text-[10px] text-blue-600 dark:text-blue-400 font-medium flex items-center gap-1">
                              <CheckSquare className="w-3 h-3 shrink-0" />
                              <span>{staff.workChecklist.length} daily task checklist items</span>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Shift & Timing */}
                      <td className="py-3 px-3">
                        <div>
                          <span className="font-bold text-slate-800 dark:text-slate-200 text-xs block">
                            {staff.assignedShift || 'Morning Shift'}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono block mt-0.5">
                            {staff.shiftTiming || '06:00 AM - 02:30 PM'}
                          </span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-3">
                        <button
                          onClick={() => handleToggleActive(staff.id, staff.fullName)}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full transition-colors flex items-center gap-1 w-fit ${
                            staff.dutyStatus === 'ON_DUTY'
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                              : staff.dutyStatus === 'STANDBY'
                              ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                          }`}
                          title="Click to toggle active status"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          <span>{staff.dutyStatus || 'ON_DUTY'}</span>
                        </button>
                      </td>

                      {/* Admin Work Decision Action */}
                      <td className="py-3 px-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => openCredentialsModal(staff)}
                            className="px-2.5 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/80 hover:bg-emerald-100 dark:hover:bg-emerald-900 border border-emerald-200 dark:border-emerald-800 rounded-xl transition-all flex items-center gap-1 shadow-2xs"
                            title="View login passcode, email details, and copy credentials"
                          >
                            <KeyRound className="w-3.5 h-3.5" />
                            <span>Login Passcode</span>
                          </button>

                          <button
                            onClick={() => openAssignDutyModal(staff)}
                            className="px-2.5 py-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/80 hover:bg-blue-100 dark:hover:bg-blue-900 border border-blue-200 dark:border-blue-800 rounded-xl transition-all flex items-center gap-1 shadow-2xs"
                            title="Decide and change work duties for this staff member"
                          >
                            <ClipboardList className="w-3.5 h-3.5" />
                            <span>Assign Work</span>
                          </button>

                          <button
                            onClick={() => handleDeleteStaff(staff.id, staff.fullName)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-lg transition-colors"
                            title="Revoke and delete staff"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : (
          /* Content View: Duty Board Cards Mode */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredStaff.length === 0 ? (
              <div className="col-span-full text-center py-12 text-slate-400 text-xs">
                No staff members match the selected criteria.
              </div>
            ) : (
              filteredStaff.map((staff) => (
                <div
                  key={staff.id}
                  className="bg-slate-50 dark:bg-slate-950/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3.5 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold flex items-center justify-center text-sm shadow-xs shrink-0">
                        {staff.fullName.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white text-sm">
                          {staff.fullName}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {staff.designation || staff.role}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-950 px-2 py-0.5 rounded font-bold border border-blue-200 dark:border-blue-900 shrink-0">
                      {staff.employeeCode}
                    </span>
                  </div>

                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800/80 space-y-2">
                    <div className="flex items-start gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          Admin Decided Duty:
                        </div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                          {staff.assignedDuty}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 pt-1.5 border-t border-slate-100 dark:border-slate-800 text-xs">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span className="text-slate-600 dark:text-slate-300 font-medium">
                        {staff.dutyStation}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] pt-1 text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {staff.assignedShift}
                      </span>
                      <span className="font-mono">{staff.shiftTiming}</span>
                    </div>

                    {staff.permissions && staff.permissions.length > 0 && (
                      <div className="flex items-center gap-1 flex-wrap pt-1.5 border-t border-slate-100 dark:border-slate-800">
                        {staff.permissions.includes('ACTIVITY_LOGS') && (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900 flex items-center gap-0.5">
                            <Eye className="w-2.5 h-2.5" />
                            <span>Activity Logs</span>
                          </span>
                        )}
                        <span className="text-[9px] text-slate-500 font-medium">
                          +{staff.permissions.length - (staff.permissions.includes('ACTIVITY_LOGS') ? 1 : 0)} perms
                        </span>
                        {staff.credentialsEmailSent && (
                          <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-0.5 ml-auto">
                            <Mail className="w-2.5 h-2.5" />
                            <span>Emailed</span>
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        staff.dutyStatus === 'ON_DUTY'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                          : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                      }`}
                    >
                      {staff.dutyStatus || 'ON_DUTY'}
                    </span>

                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => openCredentialsModal(staff)}
                        className="px-2.5 py-1.5 bg-emerald-50 dark:bg-emerald-950/80 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-2xs"
                        title="View employee login credentials, passcode, and sharing options"
                      >
                        <KeyRound className="w-3.5 h-3.5" />
                        <span>Passcode</span>
                      </button>

                      <button
                        onClick={() => openAssignDutyModal(staff)}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5"
                      >
                        <ClipboardList className="w-3.5 h-3.5" />
                        <span>Decide Work</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* MODAL 1: Admin Decides Work & Duty Station */}
      {isAssignDutyModalOpen && selectedStaffForDuty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-xl w-full overflow-hidden max-h-[92vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/50 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-xs">
                  <ClipboardList className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Decide & Assign Work Duties
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Allocating work for <strong>{selectedStaffForDuty.fullName}</strong> ({selectedStaffForDuty.employeeCode} • {selectedStaffForDuty.department})
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsAssignDutyModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveDutyAssignment} className="p-6 space-y-4 text-xs overflow-y-auto flex-1">
              {/* Duty Station / Location */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Assigned Duty Station / Work Location *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Terminal 01 - Main Lobby Reception Desk"
                    value={dutyStation}
                    onChange={(e) => setDutyStation(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-400 flex-wrap">
                  <span>Quick pick:</span>
                  <button
                    type="button"
                    onClick={() => setDutyStation('Terminal 01 - Main Lobby Reception')}
                    className="hover:underline text-blue-600"
                  >
                    Main Reception
                  </button>
                  •
                  <button
                    type="button"
                    onClick={() => setDutyStation('Floor 3 Service Pantry & Turndown Dep')}
                    className="hover:underline text-blue-600"
                  >
                    Floor 3 Pantry
                  </button>
                  •
                  <button
                    type="button"
                    onClick={() => setDutyStation('Central Production Kitchen - Hot Line')}
                    className="hover:underline text-blue-600"
                  >
                    Central Kitchen
                  </button>
                  •
                  <button
                    type="button"
                    onClick={() => setDutyStation('The Amber Dine Restaurant Floor')}
                    className="hover:underline text-blue-600"
                  >
                    Restaurant Floor
                  </button>
                </div>
              </div>

              {/* Exact Work Scope & Description decided by Admin */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Specific Work Assignment & Task Scope (Decided by Admin) *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Detail the exact daily responsibilities and operational expectations for this staff member..."
                  value={dutyWorkScope}
                  onChange={(e) => setDutyWorkScope(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              {/* Shift Schedule & Timing */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Assigned Shift Schedule
                  </label>
                  <select
                    value={dutyShift}
                    onChange={(e) => {
                      const val = e.target.value;
                      setDutyShift(val);
                      if (val === 'Morning Shift') setDutyTiming('06:00 AM - 02:30 PM');
                      else if (val === 'Evening Shift') setDutyTiming('02:00 PM - 10:30 PM');
                      else if (val === 'Night Shift') setDutyTiming('10:00 PM - 06:30 AM');
                      else if (val === 'General Operations') setDutyTiming('09:00 AM - 06:00 PM');
                    }}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="Morning Shift">Morning Shift (06:00 - 14:30)</option>
                    <option value="Evening Shift">Evening Shift (14:00 - 22:30)</option>
                    <option value="Night Shift">Night Shift (22:00 - 06:30)</option>
                    <option value="General Operations">General Operations (09:00 - 18:00)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Working Hours Timing
                  </label>
                  <input
                    type="text"
                    value={dutyTiming}
                    onChange={(e) => setDutyTiming(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              {/* Priority & Duty Status */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Assignment Priority
                  </label>
                  <select
                    value={dutyPriority}
                    onChange={(e) => setDutyPriority(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="NORMAL">Normal Standard Duty</option>
                    <option value="HIGH">High Priority (VIP / Rush Service)</option>
                    <option value="CRITICAL">Critical Escalation / Audit Duty</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Current Duty Status
                  </label>
                  <select
                    value={dutyStatus}
                    onChange={(e) => setDutyStatus(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="ON_DUTY">Active On Duty</option>
                    <option value="STANDBY">On Standby / Available</option>
                    <option value="ON_LEAVE">Approved Leave</option>
                    <option value="OFF_DUTY">Off Duty / Rest Day</option>
                  </select>
                </div>
              </div>

              {/* Daily Checklist Tasks */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Daily Work Checklist (One task per line)
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g.&#10;Inspect departure folios by 10:00 AM&#10;Reconcile keycard inventory&#10;Audit arrivals queue"
                  value={checklistInput}
                  onChange={(e) => setChecklistInput(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono text-[11px] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              {/* Special Admin Directives */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Special Admin Directives & Notes
                </label>
                <input
                  type="text"
                  placeholder="e.g. Coordinate with Banquet Director regarding evening wedding guests"
                  value={dutyNotes}
                  onChange={(e) => setDutyNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              {/* Modal Action Buttons */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  Duty assignments take effect immediately across all system modules
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAssignDutyModalOpen(false)}
                    className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-bold shadow-md shadow-indigo-500/20 transition-all flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Confirm & Assign Work</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Admin Decides Who Joins / + Onboard New Staff */}
      {isOnboardModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-2xl w-full overflow-hidden max-h-[92vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/50 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-xs">
                  <UserCog className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Onboard New Staff Member
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Admin creates the staff dossier and decides their initial work assignment upon joining
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOnboardModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleOnboardSubmit} className="p-6 space-y-4 text-xs overflow-y-auto flex-1">
              {/* Personal Info */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Arjun Kapoor"
                    value={newFullName}
                    onChange={(e) => setNewFullName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Corporate Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. arjun@aurastays.com"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              {/* Phone & Employee Code */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Mobile Phone Number
                  </label>
                  <input
                    type="text"
                    placeholder="+91 98765 43210"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Employee Code (Auto-Assigned)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="AS-EMP-015"
                    value={newEmployeeCode}
                    onChange={(e) => setNewEmployeeCode(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              {/* Department & Designation */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Department
                  </label>
                  <select
                    value={newDepartment}
                    onChange={(e) => {
                      const dept = e.target.value;
                      setNewDepartment(dept);
                      if (dept === 'Reception') {
                        setNewDesignation('Front Desk Receptionist');
                        setNewDutyStation('Terminal 01 - Main Lobby Reception');
                        setNewAssignedDuty('Handle guest registrations, issue RFID keycards, and verify guest identity at check-in.');
                        setNewRole('RECEPTIONIST');
                      }
                    }}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    {DEPARTMENTS.filter((d) => d !== 'All Departments').map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Official Designation / Role Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Front Desk Associate"
                    value={newDesignation}
                    onChange={(e) => setNewDesignation(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              {/* Joining Date & Employment Type */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Joining Date
                  </label>
                  <input
                    type="date"
                    required
                    value={newJoiningDate}
                    onChange={(e) => setNewJoiningDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Employment Type
                  </label>
                  <select
                    value={newEmploymentType}
                    onChange={(e) => setNewEmploymentType(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="FULL_TIME">Full-Time Permanent</option>
                    <option value="CONTRACT">Contract Staff</option>
                    <option value="TRAINEE">Management Trainee / Intern</option>
                    <option value="PART_TIME">Part-Time Associate</option>
                  </select>
                </div>
              </div>

              {/* ADMIN DECIDES THEIR WORK: Initial Assignment */}
              <div className="p-4 bg-blue-50/70 dark:bg-blue-950/40 rounded-2xl border border-blue-200/80 dark:border-blue-800/60 space-y-3">
                <div className="flex items-center gap-1.5 font-bold text-blue-950 dark:text-blue-200">
                  <ClipboardList className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Admin Work Allocation on Joining:</span>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Initial Assigned Duty (Decided by Admin) *
                  </label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Enter the specific work assignment they will be in charge of upon joining..."
                    value={newAssignedDuty}
                    onChange={(e) => setNewAssignedDuty(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Initial Duty Station
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Terminal 02 - Front Desk Counter"
                      value={newDutyStation}
                      onChange={(e) => setNewDutyStation(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Assigned Shift
                    </label>
                    <select
                      value={newAssignedShift}
                      onChange={(e) => setNewAssignedShift(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    >
                      <option value="Morning Shift">Morning Shift (06:00 - 14:30)</option>
                      <option value="Evening Shift">Evening Shift (14:00 - 22:30)</option>
                      <option value="Night Shift">Night Shift (22:00 - 06:30)</option>
                      <option value="General Operations">General Operations (09:00 - 18:00)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* System RBAC Role */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  System RBAC Permission Role
                </label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  {ROLES_LIST.map((r) => (
                    <option key={r.code} value={r.code}>
                      {r.label} ({r.code})
                    </option>
                  ))}
                </select>
              </div>

              {/* Granular Permissions & All Activity Logs Access */}
              <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-950/80 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span className="font-bold text-slate-900 dark:text-white text-xs">
                      Role Permissions & Feature Access Scope
                    </span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                    ALL ACTIVITY LOGS VIEWABLE
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Select which operations this receptionist can execute and view. Enabling "All Activity Logs" grants real-time visibility into customer arrivals, keycard issuance, and movement history.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {AVAILABLE_PERMISSIONS.map((perm) => {
                    const isChecked = newPermissions.includes(perm.id);
                    return (
                      <label
                        key={perm.id}
                        className={`p-3 rounded-xl border flex items-start gap-2.5 cursor-pointer transition-all ${
                          isChecked
                            ? 'bg-white dark:bg-slate-900 border-blue-500/50 shadow-xs ring-1 ring-blue-500/20'
                            : 'bg-white/50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-70'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setNewPermissions((prev) => [...prev, perm.id]);
                            } else {
                              setNewPermissions((prev) => prev.filter((p) => p !== perm.id));
                            }
                          }}
                          className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-bold text-slate-900 dark:text-white text-[11px] leading-tight">
                              {perm.label}
                            </span>
                            <span
                              className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                                perm.id === 'ACTIVITY_LOGS'
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                              }`}
                            >
                              {perm.badge}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                            {perm.desc}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Login Credentials & Email Dispatch */}
              <div className="space-y-3 p-4 bg-gradient-to-br from-blue-50/80 to-indigo-50/60 dark:from-blue-950/40 dark:to-indigo-950/30 rounded-2xl border border-blue-200/80 dark:border-blue-800/60">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span className="font-bold text-blue-950 dark:text-blue-100 text-xs">
                    Login Credentials & Email Transmission
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Staff Portal Password (Dispatched to Email) *
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Reception@123"
                        className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-center">
                    <label className="flex items-center gap-2 cursor-pointer mt-4 sm:mt-0 p-2 rounded-xl hover:bg-white/60 dark:hover:bg-slate-900/60 transition-colors">
                      <input
                        type="checkbox"
                        checked={newSendEmail}
                        onChange={(e) => setNewSendEmail(e.target.checked)}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="font-semibold text-slate-800 dark:text-slate-200 text-[11px]">
                        Dispatch credentials to <strong className="text-blue-600 dark:text-blue-400">{newEmail || 'Corporate Email'}</strong> upon saving
                      </span>
                    </label>
                  </div>
                </div>

                <div className="p-2.5 bg-blue-100/60 dark:bg-blue-900/40 rounded-xl text-[10px] text-blue-900 dark:text-blue-200 flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <span>
                    When the receptionist logs in with these credentials, the system automatically authenticates their profile and directly launches the <strong>Reception Desk Page</strong> with full Activity Logs enabled.
                  </span>
                </div>
              </div>

              {/* Property Scope */}
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Scoped Property Authorization
                </label>
                <div className="space-y-2 p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newProp01}
                      onChange={(e) => setNewProp01(e.target.checked)}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      PROP-01: AURAStays Resort & Spa (Primary)
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newProp02}
                      onChange={(e) => setNewProp02(e.target.checked)}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      PROP-02: AURAStays Palm Beach Hotel & Suites
                    </span>
                  </label>
                </div>
              </div>

              {/* Modal Action Buttons */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  Staff credentials and duty allocation will be established immediately
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsOnboardModalOpen(false)}
                    className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-bold shadow-md shadow-indigo-500/20 transition-all flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Authorize Onboarding & Assign Work</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* MODAL 3: Email Dispatch Confirmation & Credentials Voucher */}
      {dispatchedEmailModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <Mail className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold leading-tight">Welcome Email & Credentials Dispatched!</h3>
                  <p className="text-[11px] text-blue-100">Transmitted via SMTP Dispatch Gateway</p>
                </div>
              </div>
              <button
                onClick={() => setDispatchedEmailModal(null)}
                className="text-white/80 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Email Voucher Body */}
            <div className="p-6 space-y-4 text-xs">
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800 text-[11px]">
                  <span className="text-slate-400">Recipient:</span>
                  <span className="font-bold text-slate-900 dark:text-white font-mono">
                    {dispatchedEmailModal.fullName} &lt;{dispatchedEmailModal.recipient}&gt;
                  </span>
                </div>

                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-sans">Portal URL:</span>
                    <span className="text-blue-600 dark:text-blue-400 font-semibold">{dispatchedEmailModal.loginUrl}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-sans">Login Username / ID:</span>
                    <span className="font-bold text-slate-900 dark:text-white">{dispatchedEmailModal.recipient}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-sans">Password:</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{dispatchedEmailModal.password}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-sans">Assigned Station:</span>
                    <span className="text-slate-700 dark:text-slate-300 font-sans">{dispatchedEmailModal.dutyStation}</span>
                  </div>
                </div>

                {/* Granted Permissions List */}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Granted Feature Permissions ({dispatchedEmailModal.permissions.length}):
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {dispatchedEmailModal.permissions.map((p) => (
                      <span
                        key={p}
                        className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900"
                      >
                        ✓ {p === 'ACTIVITY_LOGS' ? 'All Activity Logs' : p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Offline notice */}
              <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-200 dark:border-amber-800 text-[11px] text-amber-900 dark:text-amber-200">
                <div className="font-bold flex items-center gap-1.5 mb-1 text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Offline Development Server Notice</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                  In this local dev environment (localhost), external SMTP relay (e.g. Gmail API / SendGrid) is simulated. Real email delivery to external inboxes requires an outbound mail server. However, <strong>these login credentials are fully active right now in the portal!</strong>
                </p>
              </div>

              {/* Step-by-Step Login Instructions */}
              <div className="p-3.5 bg-slate-100 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700/80 text-xs space-y-2">
                <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <ExternalLink className="w-4 h-4 text-blue-600" />
                  <span>How {dispatchedEmailModal.fullName} logs in right now:</span>
                </div>
                <ol className="list-decimal list-inside space-y-1 text-slate-600 dark:text-slate-300 font-medium text-[11px]">
                  <li>Open the portal at <span className="font-mono text-blue-600 dark:text-blue-400 font-bold">{dispatchedEmailModal.loginUrl}</span></li>
                  <li>Click on the <strong className="text-slate-900 dark:text-white">Staff / Operations</strong> tab</li>
                  <li>Enter Email: <code className="bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded text-blue-600 dark:text-blue-400 font-bold">{dispatchedEmailModal.recipient}</code></li>
                  <li>Enter Password: <code className="bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded text-emerald-600 dark:text-emerald-400 font-bold">{dispatchedEmailModal.password}</code></li>
                  <li>Click <strong className="text-slate-900 dark:text-white">Sign In to Hotel Management</strong> &rarr; Reception Page opens instantly!</li>
                </ol>
              </div>

              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 rounded-xl border border-emerald-200 dark:border-emerald-800 text-[11px] text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>
                  When <strong>{dispatchedEmailModal.fullName}</strong> signs in with these credentials, the system will directly open the <strong>Reception Operations Page</strong> with All Activity Logs enabled!
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-2 flex-wrap gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={async () => {
                      const copied = await copyToClipboard(
                        `🏨 AURAStays Hotel Management Portal Credentials\n\n` +
                        `👤 Name: ${dispatchedEmailModal.fullName}\n` +
                        `🌐 Portal URL: ${dispatchedEmailModal.loginUrl}\n` +
                        `📧 Username: ${dispatchedEmailModal.recipient}\n` +
                        `🔑 Password: ${dispatchedEmailModal.password}\n` +
                        `🏷️ Role: ${dispatchedEmailModal.role}\n` +
                        `📍 Assigned Station: ${dispatchedEmailModal.dutyStation}\n` +
                        `⚡ Direct Login Tab: Staff / Operations\n`
                      );
                      showNotification(copied ? 'Credentials copied to clipboard!' : 'Copy failed — please copy manually.');
                    }}
                    className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </button>

                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                      `🏨 *AURAStays Hotel Portal Login*\n\n` +
                      `Hello ${dispatchedEmailModal.fullName},\nYour staff credentials have been created by Admin:\n\n` +
                      `• *Portal:* ${dispatchedEmailModal.loginUrl}\n` +
                      `• *Login Tab:* Staff / Operations\n` +
                      `• *Email:* ${dispatchedEmailModal.recipient}\n` +
                      `• *Password:* ${dispatchedEmailModal.password}\n` +
                      `• *Designation:* ${dispatchedEmailModal.role}\n` +
                      `• *Duty Station:* ${dispatchedEmailModal.dutyStation}\n\n` +
                      `_Please sign in to access your Reception desk & activity logs._`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-2xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Share via WhatsApp</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setDispatchedEmailModal(null)}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors ml-auto"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
