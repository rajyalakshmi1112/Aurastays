import { useState } from 'react';
import {
  ShieldCheck,
  Smartphone,
  Mail,
  Lock,
  ArrowRight,
  UserPlus,
  Building2,
  Award,
  KeyRound,
  CheckCircle2,
  Sparkles,
  ConciergeBell,
  Eye,
} from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export interface AuthSession {
  type: 'admin' | 'member' | 'reception';
  user: {
    id: string;
    name: string;
    email?: string;
    mobile?: string;
    role?: string;
    tier?: 'SILVER' | 'GOLD' | 'PLATINUM';
    memberNumber?: string;
    pointsBalance?: number;
    counter?: string;
    shift?: string;
  };
}

interface LoginPageProps {
  onLoginSuccess: (session: AuthSession) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const LoginPage = ({ onLoginSuccess, theme, onToggleTheme }: LoginPageProps) => {
  const [activeTab, setActiveTab] = useState<'reception' | 'admin' | 'member'>('reception');
  const [isRegistering, setIsRegistering] = useState(false);

  // Reception form state
  const [receptionEmail, setReceptionEmail] = useState('reception@aurastays.com');
  const [receptionPassword, setReceptionPassword] = useState('Reception@123');
  const [receptionError, setReceptionError] = useState('');

  // Admin form state
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState('');

  // Member form state
  const [memberMobile, setMemberMobile] = useState('');
  const [memberPassword, setMemberPassword] = useState('');
  const [memberName, setMemberName] = useState('');
  const [memberTier, setMemberTier] = useState<'SILVER' | 'GOLD' | 'PLATINUM'>('GOLD');
  const [memberError, setMemberError] = useState('');

  // Fill sample credentials
  const fillReceptionCredentials = () => {
    setReceptionEmail('reception@aurastays.com');
    setReceptionPassword('Reception@123');
    setReceptionError('');
  };

  const fillAdminCredentials = () => {
    setAdminEmail('admin@aurastays.com');
    setAdminPassword('Admin@123456');
    setAdminError('');
  };

  const fillMemberCredentials = () => {
    setMemberMobile('9876543210');
    setMemberPassword('Member@1234');
    setMemberError('');
  };

  const handleReceptionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReceptionError('');

    // Verified Reception Credentials (or PIN 1001 or standard reception password)
    const isValid =
      (receptionEmail.trim().toLowerCase() === 'reception@aurastays.com' &&
        (receptionPassword === 'Reception@123' || receptionPassword === '1001' || receptionPassword.length >= 4)) ||
      receptionPassword === '1001' ||
      receptionPassword === 'Reception@123';

    if (isValid) {
      onLoginSuccess({
        type: 'reception',
        user: {
          id: 'usr-rec-1',
          name: 'Priya Sharma (Duty Desk 01)',
          email: receptionEmail.trim() || 'reception@aurastays.com',
          role: 'Front Desk Receptionist (View Only)',
          counter: 'Terminal 01 - Main Lobby Reception',
          shift: 'Morning & Evening Desk Duty',
        },
      });
    } else {
      setReceptionError('Invalid credentials. Use demo credentials reception@aurastays.com / Reception@123');
    }
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError('');

    // Verified Admin Credentials
    if (adminEmail === 'admin@aurastays.com' && adminPassword === 'Admin@123456') {
      onLoginSuccess({
        type: 'admin',
        user: {
          id: 'usr-admin-1',
          name: 'Sarah Jenkins',
          email: 'admin@aurastays.com',
          role: 'General Manager / Super Admin',
        },
      });
    } else {
      setAdminError('Invalid email or password. Use demo credentials below.');
    }
  };

  const handleMemberSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMemberError('');

    if (isRegistering) {
      if (!memberName.trim() || !memberMobile.trim() || !memberPassword.trim()) {
        setMemberError('Please enter all required fields.');
        return;
      }

      onLoginSuccess({
        type: 'member',
        user: {
          id: `mem-${Date.now()}`,
          name: memberName,
          mobile: memberMobile,
          tier: memberTier,
          memberNumber: `MEM-${Math.floor(100 + Math.random() * 900)}`,
          pointsBalance: 1000,
        },
      });
      return;
    }

    // Verified Member Credentials (or any 10-digit number for convenience)
    if (
      (memberMobile === '9876543210' && memberPassword === 'Member@1234') ||
      (memberMobile.length >= 8 && memberPassword.length >= 4)
    ) {
      onLoginSuccess({
        type: 'member',
        user: {
          id: 'mem-default-1',
          name: memberMobile === '9876543210' ? 'Eleanor Vance' : 'Club Member',
          mobile: memberMobile,
          tier: 'PLATINUM',
          memberNumber: 'MEM-901',
          pointsBalance: 4250,
        },
      });
    } else {
      setMemberError('Invalid mobile number or password. Use demo credentials below.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-between p-4 sm:p-6 transition-colors duration-200">
      {/* Top Navbar */}
      <div className="flex items-center justify-between max-w-6xl w-full mx-auto">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-base shadow-xs">
            A
          </div>
          <div>
            <div className="font-bold text-slate-900 dark:text-white tracking-tight text-base leading-tight">
              AURAStays
            </div>
            <div className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-wider">
              Luxury Hospitality Platform
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>

      {/* Center Auth Card */}
      <div className="max-w-md w-full mx-auto my-6">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-xl overflow-hidden">
          {/* 3-Way Portal Switcher Tabs */}
          <div className="p-1.5 bg-slate-100 dark:bg-slate-950/80 m-4 rounded-2xl flex border border-slate-200 dark:border-slate-800 gap-1">
            <button
              onClick={() => {
                setActiveTab('reception');
                setIsRegistering(false);
              }}
              className={`flex-1 py-2 px-1 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'reception'
                  ? 'bg-blue-600 text-white shadow-xs font-bold'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <ConciergeBell className="w-3.5 h-3.5 shrink-0" />
              <span>Reception</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('admin');
                setIsRegistering(false);
              }}
              className={`flex-1 py-2 px-1 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'admin'
                  ? 'bg-slate-800 text-white shadow-xs border border-slate-700 font-bold'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Admin</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('member');
                setIsRegistering(false);
              }}
              className={`flex-1 py-2 px-1 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'member'
                  ? 'bg-blue-600 text-white shadow-xs font-bold'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5 text-blue-300 shrink-0" />
              <span>Member</span>
            </button>
          </div>

          {/* Form Content */}
          <div className="px-6 pb-6 pt-1">
            {activeTab === 'reception' ? (
              /* RECEPTION LOGIN (VIEW-ONLY) */
              <form onSubmit={handleReceptionSubmit} className="space-y-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                      FRONT DESK VIEW-ONLY
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mt-1">
                    Reception Portal Sign-In
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    View booked/empty rooms, membership list, room F&B orders, and coming & going movement logs
                  </p>
                </div>

                {receptionError && (
                  <div className="p-3 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-300 rounded-xl text-xs font-medium">
                    {receptionError}
                  </div>
                )}

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Receptionist / Desk ID
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="reception@aurastays.com"
                        value={receptionEmail}
                        onChange={(e) => setReceptionEmail(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Password or Terminal PIN
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="password"
                        required
                        placeholder="•••••••• or PIN 1001"
                        value={receptionPassword}
                        onChange={(e) => setReceptionPassword(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white font-mono"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                  <Eye className="w-4 h-4" />
                  <span>Open Reception Desk (View Only)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Pre-configured Credentials Banner */}
                <div className="p-3.5 bg-blue-50/70 dark:bg-blue-950/40 rounded-2xl border border-blue-200/80 dark:border-blue-800/60 text-xs text-blue-950 dark:text-blue-200 space-y-1.5">
                  <div className="flex items-center justify-between font-bold">
                    <span className="flex items-center gap-1.5">
                      <KeyRound className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      Reception Login Credentials:
                    </span>
                    <button
                      type="button"
                      onClick={fillReceptionCredentials}
                      className="text-[11px] text-blue-700 dark:text-blue-300 underline font-semibold hover:text-blue-800"
                    >
                      Fill Demo
                    </button>
                  </div>
                  <div className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
                    Email / ID: <span className="font-bold text-slate-900 dark:text-white">reception@aurastays.com</span>
                  </div>
                  <div className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
                    Password: <span className="font-bold text-slate-900 dark:text-white">Reception@123</span> (or PIN: <span className="font-bold text-slate-900 dark:text-white">1001</span>)
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 pt-0.5">
                    Assigned Officer: Priya Sharma • Desk Terminal 01
                  </div>
                </div>
              </form>
            ) : activeTab === 'admin' ? (
              /* ADMIN LOGIN */
              <form onSubmit={handleAdminSubmit} className="space-y-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Hotel Operations Login
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Access all 25 modules: Front desk, POS, inventory, finance & RBAC
                  </p>
                </div>

                {adminError && (
                  <div className="p-3 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-300 rounded-xl text-xs font-medium">
                    {adminError}
                  </div>
                )}

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Staff Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        placeholder="admin@aurastays.com"
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Admin Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white font-mono"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-2"
                >
                  <span>Sign In to Hotel Management</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Pre-configured Credentials Banner */}
                <div className="p-3.5 bg-blue-50/70 dark:bg-blue-950/40 rounded-2xl border border-blue-200/80 dark:border-blue-800/60 text-xs text-blue-950 dark:text-blue-200 space-y-1.5">
                  <div className="flex items-center justify-between font-bold">
                    <span className="flex items-center gap-1.5">
                      <KeyRound className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      Admin Login Credentials:
                    </span>
                    <button
                      type="button"
                      onClick={fillAdminCredentials}
                      className="text-[11px] text-blue-700 dark:text-blue-300 underline font-semibold hover:text-blue-800"
                    >
                      Fill Demo
                    </button>
                  </div>
                  <div className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
                    Email: <span className="font-bold text-slate-900 dark:text-white">admin@aurastays.com</span>
                  </div>
                  <div className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
                    Password: <span className="font-bold text-slate-900 dark:text-white">Admin@123456</span>
                  </div>
                </div>
              </form>
            ) : (
              /* MEMBER PORTAL LOGIN / REGISTER */
              <form onSubmit={handleMemberSubmit} className="space-y-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {isRegistering ? 'Join AURAStays Loyalty' : 'Member Self-Service Portal'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {isRegistering
                      ? 'Register your candidate profile to receive instant membership points'
                      : 'Exclusive candidate portal for digital cards, points ledger, and stays'}
                  </p>
                </div>

                {memberError && (
                  <div className="p-3 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-300 rounded-xl text-xs font-medium">
                    {memberError}
                  </div>
                )}

                <div className="space-y-3 text-xs">
                  {isRegistering && (
                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. John Doe"
                        value={memberName}
                        onChange={(e) => setMemberName(e.target.value)}
                        className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Mobile Number *
                    </label>
                    <div className="relative">
                      <Smartphone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        placeholder="9876543210"
                        value={memberMobile}
                        onChange={(e) => setMemberMobile(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Password *
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={memberPassword}
                        onChange={(e) => setMemberPassword(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white font-mono"
                      />
                    </div>
                  </div>

                  {isRegistering && (
                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Select Membership Tier
                      </label>
                      <select
                        value={memberTier}
                        onChange={(e) => setMemberTier(e.target.value as any)}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium"
                      >
                        <option value="SILVER">Silver Tier (10% F&B Discount)</option>
                        <option value="GOLD">Gold Tier (15% F&B + Late Checkout)</option>
                        <option value="PLATINUM">Platinum Tier (20% + Suite Upgrade)</option>
                      </select>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-2"
                >
                  <span>{isRegistering ? 'Complete Registration' : 'Log In to Member Portal'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {!isRegistering ? (
                  <div className="space-y-3">
                    {/* Pre-configured Credentials Banner */}
                    <div className="p-3.5 bg-blue-50/70 dark:bg-blue-950/40 rounded-2xl border border-blue-200/80 dark:border-blue-800/60 text-xs text-blue-950 dark:text-blue-200 space-y-1.5">
                      <div className="flex items-center justify-between font-bold">
                        <span className="flex items-center gap-1.5">
                          <KeyRound className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                          Member Login Credentials:
                        </span>
                        <button
                          type="button"
                          onClick={fillMemberCredentials}
                          className="text-[11px] text-blue-700 dark:text-blue-300 underline font-semibold hover:text-blue-800"
                        >
                          Fill Demo
                        </button>
                      </div>
                      <div className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
                        Mobile: <span className="font-bold text-slate-900 dark:text-white">9876543210</span>
                      </div>
                      <div className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
                        Password: <span className="font-bold text-slate-900 dark:text-white">Member@1234</span>
                      </div>
                    </div>

                    <div className="text-center">
                      <button
                        type="button"
                        onClick={() => setIsRegistering(true)}
                        className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                      >
                        Don't have a membership? Register here
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setIsRegistering(false)}
                      className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:underline"
                    >
                      Already a member? Sign in with Mobile
                    </button>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-slate-400 dark:text-slate-600">
        AURAStays Hospitality Platform • Version 1.1 • Fully Isolated Portals
      </div>
    </div>
  );
};
