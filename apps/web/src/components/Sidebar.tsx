import React from 'react';
import {
  LayoutDashboard,
  CalendarClock,
  BedDouble,
  SlidersHorizontal,
  Users2,
  UtensilsCrossed,
  ChefHat,
  ConciergeBell,
  CreditCard,
  UserCheck,
  Sparkles,
  Shirt,
  Wrench,
  PartyPopper,
  PackageCheck,
  Truck,
  FileSpreadsheet,
  BarChart3,
  Users,
  Clock,
  Building2,
  UserCog,
  ShieldAlert,
  Sliders,
  Bell,
  X,
} from 'lucide-react';
import { ModuleId } from '../types';

interface SidebarProps {
  currentModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
  isOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  id: ModuleId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
  badgeColor?: string;
}

const NAV_GROUPS: { group: string; items: NavItem[] }[] = [
  {
    group: 'Front Office & Rooms',
    items: [
      { id: 'dashboard', label: 'Executive Dashboard', icon: LayoutDashboard },
      { id: 'reception-portal', label: 'Reception Desk (View Only)', icon: ConciergeBell, badge: 'VIEW', badgeColor: 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800' },
      { id: 'reception-booking', label: 'Room Booking & Reception', icon: CalendarClock, badge: 'FIFO', badgeColor: 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800' },
      { id: 'frontdesk', label: 'Front Desk & Room Rack', icon: BedDouble, badge: '0%', badgeColor: 'bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300' },
      { id: 'rooms', label: 'Rooms & Rate Plans', icon: SlidersHorizontal },
      { id: 'crm', label: 'Guest 360 CRM', icon: Users2 },
    ],
  },
  {
    group: 'Food & Beverage',
    items: [
      { id: 'restaurant', label: 'Restaurant & Dining', icon: UtensilsCrossed },
      { id: 'room-service', label: 'Room Service (In-Room)', icon: ConciergeBell, badge: 'LIVE', badgeColor: 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300' },
      { id: 'kds', label: 'Kitchen Display (KDS)', icon: ChefHat },
    ],
  },
  {
    group: 'Membership & Loyalty',
    items: [
      { id: 'membership', label: 'Membership Programs', icon: CreditCard },
      { id: 'portal', label: 'Member Self-Portal', icon: UserCheck, badge: 'PWA', badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300' },
    ],
  },
  {
    group: 'Hotel Operations',
    items: [
      { id: 'housekeeping', label: 'Housekeeping Tasks', icon: Sparkles },
      { id: 'laundry', label: 'Laundry Management', icon: Shirt },
      { id: 'maintenance', label: 'Maintenance & Assets', icon: Wrench },
      { id: 'banquets', label: 'Banquets & Events (BEO)', icon: PartyPopper },
    ],
  },
  {
    group: 'Supply Chain & Inventory',
    items: [
      { id: 'inventory', label: 'Inventory & Stock Stores', icon: PackageCheck },
      { id: 'procurement', label: 'Procurement & Suppliers', icon: Truck },
    ],
  },
  {
    group: 'Finance & Analytics',
    items: [
      { id: 'finance', label: 'Finance & GST Invoices', icon: FileSpreadsheet },
      { id: 'reports', label: 'Reports & Revenue KPIs', icon: BarChart3 },
    ],
  },
  {
    group: 'Human Resources',
    items: [
      { id: 'employees', label: 'Employee Directory', icon: Users },
      { id: 'shifts', label: 'Shifts & Attendance', icon: Clock },
    ],
  },
  {
    group: 'Platform Administration',
    items: [
      { id: 'property', label: 'Property Management', icon: Building2 },
      { id: 'users', label: 'User Management', icon: UserCog },
      { id: 'rbac', label: 'Dynamic RBAC & Roles', icon: ShieldAlert },
      { id: 'settings', label: 'System Admin Settings', icon: Sliders },
      { id: 'notifications', label: 'Notifications & Bridge', icon: Bell },
    ],
  },
];

export const Sidebar: React.FC<SidebarProps> = ({
  currentModule,
  onSelectModule,
  isOpen,
  onClose,
}) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-white dark:bg-slate-900 border-r border-slate-200/90 dark:border-slate-800 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-10 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand / Logo Header */}
        <div className="h-16 px-5 border-b border-slate-200/90 dark:border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-base shadow-md shadow-indigo-500/20">
              A
            </div>
            <div>
              <div className="font-bold text-slate-900 dark:text-white tracking-tight text-sm leading-tight">
                AURAStays
              </div>
              <div className="text-[10px] text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider">
                Hospitality OS v1.1
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.group} className="space-y-1">
              <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {group.group}
              </div>

              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentModule === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectModule(item.id);
                      onClose();
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 font-bold shadow-2xs border border-blue-200/80 dark:border-blue-800/80'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/70 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </div>

                    {item.badge && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-md font-semibold ${
                          item.badgeColor || 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Property Status Footer */}
        <div className="p-3 border-t border-slate-200/90 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 m-2 rounded-xl border border-slate-200/90 dark:border-slate-800 shrink-0">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Night Audit</span>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-700 dark:text-blue-400 bg-blue-100/80 dark:bg-blue-950/80 px-1.5 py-0.5 rounded">
              Ready
            </span>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
            17 Nov 2026 &bull; 25 Modules Active
          </p>
        </div>
      </aside>
    </>
  );
};
