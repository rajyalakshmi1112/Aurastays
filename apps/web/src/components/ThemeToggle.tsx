import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  onToggle?: () => void;
  onToggleTheme?: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  theme,
  onToggle,
  onToggleTheme,
}) => {
  const isDark = theme === 'dark';

  const triggerToggle = () => {
    if (onToggle) onToggle();
    else if (onToggleTheme) onToggleTheme();
  };

  const handleSetLight = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isDark) triggerToggle();
  };

  const handleSetDark = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isDark) triggerToggle();
  };

  return (
    <div
      className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-2xs select-none"
      role="radiogroup"
      aria-label="Theme selector"
    >
      <button
        type="button"
        role="radio"
        aria-checked={!isDark}
        onClick={handleSetLight}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
          !isDark
            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs font-bold ring-1 ring-blue-500/30'
            : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
        }`}
        title="Switch to Royal Light Mode"
      >
        <Sun className="w-3.5 h-3.5 text-amber-400" />
        <span className="text-[11px]">Light</span>
      </button>

      <button
        type="button"
        role="radio"
        aria-checked={isDark}
        onClick={handleSetDark}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
          isDark
            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs font-bold ring-1 ring-blue-500/30'
            : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
        }`}
        title="Switch to Sapphire Dark Mode"
      >
        <Moon className="w-3.5 h-3.5 text-blue-200" />
        <span className="text-[11px]">Dark</span>
      </button>
    </div>
  );
};
