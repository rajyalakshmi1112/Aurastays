import React from 'react';
import {
  Building2,
  Calendar,
  Search,
  Bell,
  ChevronDown,
  Receipt,
  Menu,
  LogOut,
  ConciergeBell,
} from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  onToggleSidebar: () => void;
  onOpenNewReservation: () => void;
  onOpenPostCharge: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onLogout: () => void;
  userName?: string;
  userRole?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleSidebar,
  onOpenNewReservation,
  onOpenPostCharge,
  searchQuery,
  onSearchChange,
  theme,
  onToggleTheme,
  onLogout,
  userName = 'Sarah Jenkins',
  userRole = 'General Manager',
}) => {
  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200/90 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between gap-4 transition-colors shadow-2xs">
      {/* Left: Mobile Toggle & Property Info */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Toggle menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Property Selector */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-xs">
            <Building2 className="w-5 h-5" />
          </div>
          <div className="hidden sm:block">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm text-slate-900 dark:text-white tracking-tight">
                AURAStays Resort & Spa
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1 font-semibold text-blue-700 dark:text-blue-300 bg-blue-50/80 dark:bg-blue-950/80 px-1.5 py-0.2 rounded border border-blue-200/70 dark:border-blue-800/80">
                <Calendar className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                Audit Date: 17 Nov 2026
              </span>
              <span className="text-slate-300 dark:text-slate-600">&bull;</span>
              <span>Prop ID: PROP-01</span>
            </div>
          </div>
        </div>
      </div>

      {/* Middle: Universal Search */}
      <div className="flex-1 max-w-md mx-2 hidden md:block">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search guests, room 101, booking ref, or folio..."
            className="w-full pl-9 pr-12 py-1.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 hover:bg-slate-100/70 focus:bg-white dark:focus:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-800 dark:text-white placeholder:text-slate-400 shadow-2xs"
          />
          <kbd className="hidden lg:inline-flex items-center absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded shadow-2xs">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Theme Toggle Button */}
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />

        {/* Quick Action: Post Folio Charge */}
        <button
          onClick={onOpenPostCharge}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-700 transition-all shadow-2xs"
        >
          <Receipt className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          <span>Post Charge</span>
        </button>

        {/* Primary Action: Reception Hub */}
        <button
          onClick={onOpenNewReservation}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 active:scale-[0.98] rounded-xl shadow-md shadow-indigo-500/20 transition-all"
        >
          <ConciergeBell className="w-4 h-4" />
          <span className="hidden xs:inline">Reception</span>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500 ring-2 ring-white dark:ring-slate-900"></span>
          </button>
        </div>

        {/* User Profile Avatar & Role */}
        <div className="flex items-center gap-2.5 pl-2 sm:pl-3 border-l border-slate-200 dark:border-slate-800">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs ring-2 ring-indigo-500/20">
            {userName.split(' ').map((n) => n[0]).join('')}
          </div>
          <div className="hidden xl:block text-left">
            <div className="text-xs font-semibold text-slate-800 dark:text-white leading-tight">{userName}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-tight">{userRole}</div>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          title="Sign Out"
          className="p-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-xl transition-colors ml-1"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
