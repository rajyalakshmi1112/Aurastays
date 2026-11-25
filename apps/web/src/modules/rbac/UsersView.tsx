import React, { useState, useEffect } from 'react';
import {
  UserCog,
  Plus,
  ShieldCheck,
  Mail,
  Lock,
  Search,
  CheckCircle2,
  X,
  Edit2,
  Trash2,
  Building,
  KeyRound,
  ShieldAlert,
  Send,
} from 'lucide-react';
import { UserAccount } from '../../types';

const INITIAL_USERS: UserAccount[] = [
  {
    id: 'usr-1',
    email: 'admin@aurastays.com',
    fullName: 'Sarah Jenkins',
    role: 'SUPER_ADMIN',
    employeeCode: 'EMP-001',
    isActive: true,
    propertyAccess: ['PROP-01', 'PROP-02'],
  },
  {
    id: 'usr-2',
    email: 'frontdesk@aurastays.com',
    fullName: 'Carlos Santana',
    role: 'FRONT_DESK_MGR',
    employeeCode: 'EMP-002',
    isActive: true,
    propertyAccess: ['PROP-01'],
  },
  {
    id: 'usr-3',
    email: 'fnb@aurastays.com',
    fullName: 'Elena Rostova',
    role: 'RESTAURANT_MGR',
    employeeCode: 'EMP-003',
    isActive: true,
    propertyAccess: ['PROP-01'],
  },
  {
    id: 'usr-4',
    email: 'chef@aurastays.com',
    fullName: 'Vikram Batra',
    role: 'CHEF_KDS',
    employeeCode: 'EMP-004',
    isActive: true,
    propertyAccess: ['PROP-01'],
  },
];

const ROLES_LIST = [
  { code: 'SUPER_ADMIN', label: 'Super Admin (Full Access)' },
  { code: 'GENERAL_MGR', label: 'General Manager' },
  { code: 'FRONT_DESK_MGR', label: 'Front Desk Manager' },
  { code: 'RESTAURANT_MGR', label: 'Restaurant & F&B Manager' },
  { code: 'CHEF_KDS', label: 'Kitchen Chef (KDS Routing)' },
  { code: 'HOUSEKEEPING_SUP', label: 'Housekeeping Supervisor' },
  { code: 'FINANCE_CONTROLLER', label: 'Finance Controller & GST' },
  { code: 'CASHIER', label: 'POS Cashier' },
];

export const UsersView: React.FC = () => {
  const [users, setUsers] = useState<UserAccount[]>(() => {
    const saved = localStorage.getItem('aurastays_users');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_USERS;
  });

  const [search, setSearch] = useState('');
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserAccount | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('FRONT_DESK_MGR');
  const [employeeCode, setEmployeeCode] = useState('');
  const [prop01, setProp01] = useState(true);
  const [prop02, setProp02] = useState(false);

  useEffect(() => {
    localStorage.setItem('aurastays_users', JSON.stringify(users));
  }, [users]);

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const openInviteModal = () => {
    setEditingUser(null);
    setFullName('');
    setEmail('');
    setRole('FRONT_DESK_MGR');
    setEmployeeCode(`EMP-00${users.length + 1}`);
    setProp01(true);
    setProp02(false);
    setIsInviteModalOpen(true);
  };

  const openEditModal = (u: UserAccount) => {
    setEditingUser(u);
    setFullName(u.fullName);
    setEmail(u.email);
    setRole(u.role);
    setEmployeeCode(u.employeeCode);
    setProp01(u.propertyAccess.includes('PROP-01'));
    setProp02(u.propertyAccess.includes('PROP-02'));
    setIsInviteModalOpen(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;

    const propertyAccess: string[] = [];
    if (prop01) propertyAccess.push('PROP-01');
    if (prop02) propertyAccess.push('PROP-02');
    if (propertyAccess.length === 0) propertyAccess.push('PROP-01');

    if (editingUser) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingUser.id
            ? {
                ...u,
                fullName,
                email,
                role,
                employeeCode: employeeCode || u.employeeCode,
                propertyAccess,
              }
            : u
        )
      );
      showNotification(`User credentials for "${fullName}" updated successfully!`);
    } else {
      const newUser: UserAccount = {
        id: `usr-${Date.now()}`,
        email,
        fullName,
        role,
        employeeCode: employeeCode || `EMP-00${users.length + 1}`,
        isActive: true,
        propertyAccess,
      };
      setUsers((prev) => [newUser, ...prev]);
      showNotification(`Invitation sent to ${email}! User account created with access to ${propertyAccess.join(', ')}.`);
    }

    setIsInviteModalOpen(false);
  };

  const handleToggleActive = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, isActive: !u.isActive } : u))
    );
  };

  const handleDeleteUser = (id: string, name: string) => {
    if (window.confirm(`Revoke access and remove user "${name}"?`)) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
      showNotification(`User "${name}" has been revoked from the system.`);
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.fullName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase()) ||
      u.employeeCode.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Banner Header */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/80 px-2.5 py-0.5 rounded-full border border-blue-200/80 dark:border-blue-800">
              Identity & Access Management (IAM)
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              • Scoped Property Access
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            System User Accounts & Credentials
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage staff credentials, role-based authorizations, property scopes, and active system invitations
          </p>
        </div>

        {/* Working Invite New User Button */}
        <button
          onClick={openInviteModal}
          className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-500/20 transition-all flex items-center gap-2 active:scale-[0.98] shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Invite New User</span>
        </button>
      </div>

      {/* User Accounts Table Container */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Active User Accounts
            </h3>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              {users.length} accounts
            </span>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search user, email, role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-slate-800">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/90 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                <th className="py-3 px-3.5">USER & EMAIL</th>
                <th className="py-3 px-3">ASSIGNED ROLE</th>
                <th className="py-3 px-3">EMPLOYEE CODE</th>
                <th className="py-3 px-3">PROPERTY SCOPE</th>
                <th className="py-3 px-3">STATUS</th>
                <th className="py-3 px-3.5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-slate-400 text-xs">
                    No user accounts match "{search}".
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => (
                  <tr
                    key={u.id}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3 px-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold flex items-center justify-center text-xs">
                          {u.fullName.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <span className="font-bold text-slate-900 dark:text-white block">
                            {u.fullName}
                          </span>
                          <span className="text-[11px] text-slate-400 dark:text-slate-500 font-mono">
                            {u.email}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-3">
                      <span className="font-bold font-mono px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[10px] border border-blue-200/80 dark:border-blue-800">
                        {u.role}
                      </span>
                    </td>

                    <td className="py-3 px-3 font-mono font-medium text-slate-600 dark:text-slate-300">
                      {u.employeeCode}
                    </td>

                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        {u.propertyAccess.map((p) => (
                          <span
                            key={p}
                            className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono text-[10px] border border-slate-200 dark:border-slate-700"
                          >
                            {p === 'PROP-01' ? 'Resort (PROP-01)' : 'Palm Beach (PROP-02)'}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="py-3 px-3">
                      <button
                        onClick={() => handleToggleActive(u.id)}
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full transition-colors ${
                          u.isActive
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                        }`}
                        title="Click to toggle status"
                      >
                        {u.isActive ? 'ACTIVE' : 'SUSPENDED'}
                      </button>
                    </td>

                    <td className="py-3 px-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => openEditModal(u)}
                          className="px-2.5 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/60 rounded-lg transition-colors flex items-center gap-1"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>

                        <button
                          onClick={() => handleDeleteUser(u.id, u.fullName)}
                          className="p-1 text-slate-400 hover:text-rose-600 rounded-md transition-colors"
                          title="Revoke User"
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
      </div>

      {/* Invite / Edit User Modal */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/50">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-xs">
                  <UserCog className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {editingUser ? 'Edit Staff Credentials & Access' : 'Invite New System User'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {editingUser ? `Editing ${editingUser.fullName}` : 'Grant operational role and property scope'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsInviteModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveUser} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alexander Wright"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Corporate Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@aurastays.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Employee Code
                  </label>
                  <input
                    type="text"
                    placeholder="EMP-005"
                    value={employeeCode}
                    onChange={(e) => setEmployeeCode(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  System Role & RBAC Permissions
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  {ROLES_LIST.map((r) => (
                    <option key={r.code} value={r.code}>
                      {r.label} ({r.code})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Scoped Property Access
                </label>
                <div className="space-y-2 p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prop01}
                      onChange={(e) => setProp01(e.target.checked)}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      PROP-01: AURAStays Resort & Spa (Primary)
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prop02}
                      onChange={(e) => setProp02(e.target.checked)}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      PROP-02: AURAStays Palm Beach Hotel & Suites
                    </span>
                  </label>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  Password setup link sent automatically via email
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsInviteModalOpen(false)}
                    className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-bold shadow-md shadow-indigo-500/20 transition-all flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{editingUser ? 'Save Credentials' : 'Send Invite & Create'}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
