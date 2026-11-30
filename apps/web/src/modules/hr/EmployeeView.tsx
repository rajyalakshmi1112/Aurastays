import React, { useState, useEffect } from 'react';
import {
  Users,
  UserPlus,
  Search,
  ShieldCheck,
  Phone,
  Clock,
  Calendar,
  CheckCircle2,
  X,
  Edit2,
  Trash2,
  Printer,
  Sparkles,
  Filter,
  Briefcase,
  Building2,
  AlertCircle,
  UserCheck,
  UserX,
} from 'lucide-react';
import { EmployeeRecord } from '../../types';

const INITIAL_EMPLOYEES: EmployeeRecord[] = [
  {
    id: 'emp-1',
    empCode: 'EMP-001',
    fullName: 'Sarah Jenkins',
    department: 'General Management',
    designation: 'General Manager',
    shift: 'General (09:00 - 18:00)',
    status: 'ON_DUTY',
    phone: '+1 555-102-9901',
  },
  {
    id: 'emp-2',
    empCode: 'EMP-002',
    fullName: 'Carlos Santana',
    department: 'Front Office',
    designation: 'Front Desk Receptionist',
    shift: 'Morning (07:00 - 15:30)',
    status: 'ON_DUTY',
    phone: '+1 555-102-9902',
  },
  {
    id: 'emp-3',
    empCode: 'EMP-003',
    fullName: 'Elena Rostova',
    department: 'Food & Beverage',
    designation: 'Head Sommelier / Bartender',
    shift: 'Evening (16:00 - 00:30)',
    status: 'ON_DUTY',
    phone: '+1 555-102-9903',
  },
  {
    id: 'emp-4',
    empCode: 'EMP-004',
    fullName: 'Chef Vikram Batra',
    department: 'Kitchen & Culinary',
    designation: 'Executive Sous Chef',
    shift: 'Split Shift (10:00 - 14:00, 18:00 - 22:00)',
    status: 'ON_DUTY',
    phone: '+91 98765 12004',
  },
  {
    id: 'emp-5',
    empCode: 'EMP-005',
    fullName: 'Maria Gomez',
    department: 'Housekeeping',
    designation: 'Floor Supervisor',
    shift: 'Morning (07:00 - 15:30)',
    status: 'ON_DUTY',
    phone: '+1 555-102-9905',
  },
  {
    id: 'emp-6',
    empCode: 'EMP-006',
    fullName: 'Rajesh Sharma',
    department: 'Maintenance & Engineering',
    designation: 'Chief HVAC Engineer',
    shift: 'Morning (07:00 - 15:30)',
    status: 'OFF_DUTY',
    phone: '+91 98765 12006',
  },
  {
    id: 'emp-7',
    empCode: 'EMP-007',
    fullName: 'Priya Nair',
    department: 'Finance & Accounts',
    designation: 'Night Auditor & Cashier',
    shift: 'Night (23:00 - 07:30)',
    status: 'ON_LEAVE',
    phone: '+91 98765 12007',
  },
];

const DEPARTMENTS = [
  'Reception',
  'Front Office',
  'Food & Beverage',
  'Kitchen & Culinary',
  'Housekeeping',
  'Maintenance & Engineering',
  'Finance & Accounts',
  'General Management',
  'Security & Safety',
  'Spa & Wellness',
];

const SHIFT_OPTIONS = [
  'Morning (07:00 - 15:30)',
  'Evening (15:00 - 23:30)',
  'Night (23:00 - 07:30)',
  'General (09:00 - 18:00)',
  'Split Shift (10:00 - 14:00, 18:00 - 22:00)',
];

const COMMON_ROLES_BY_DEPT: Record<string, string[]> = {
  'Reception': ['Front Desk Receptionist', 'Chief Reception Officer', 'Lobby Greeter', 'Night Receptionist', 'VIP Desk Lead'],
  'Front Office': ['Front Desk Receptionist', 'Duty Manager', 'Concierge Lead', 'Guest Relations Officer', 'Night Auditor'],
  'Food & Beverage': ['F&B Captain', 'Head Sommelier / Bartender', 'Senior Steward', 'Room Service Lead', 'Barista'],
  'Kitchen & Culinary': ['Executive Chef', 'Executive Sous Chef', 'Line Cook', 'Pastry Chef', 'Commis Chef'],
  'Housekeeping': ['Floor Supervisor', 'Room Attendant', 'Linen Master', 'Public Area Cleaner'],
  'Maintenance & Engineering': ['Chief HVAC Engineer', 'Maintenance Electrician', 'Plumber', 'General Technician'],
  'Finance & Accounts': ['Financial Controller', 'Cost Auditor', 'General Cashier', 'Accounts Receivable'],
  'General Management': ['General Manager', 'Assistant General Manager', 'Operations Director', 'HR Manager'],
  'Security & Safety': ['Chief Security Officer', 'CCTV Monitor', 'Gate Security Lead'],
  'Spa & Wellness': ['Lead Therapist', 'Spa Receptionist', 'Fitness Trainer'],
};

export const EmployeeView: React.FC = () => {
  const [employees, setEmployees] = useState<EmployeeRecord[]>(() => {
    const saved = localStorage.getItem('aurastays_employees');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse aurastays_employees from localStorage', e);
      }
    }
    return INITIAL_EMPLOYEES;
  });

  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeRecord | null>(null);
  const [editingEmployee, setEditingEmployee] = useState<EmployeeRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New Employee Form State
  const [formData, setFormData] = useState({
    fullName: '',
    department: 'Front Office',
    designation: 'Front Desk Receptionist',
    shift: 'Morning (07:00 - 15:30)',
    status: 'ON_DUTY' as 'ON_DUTY' | 'OFF_DUTY' | 'ON_LEAVE',
    phone: '',
    customCode: '',
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('aurastays_employees', JSON.stringify(employees));
  }, [employees]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const getNextEmpCode = () => {
    const numbers = employees
      .map((e) => {
        const match = e.empCode.match(/EMP-(\d+)/);
        return match ? parseInt(match[1], 10) : 0;
      })
      .filter((n) => !isNaN(n));
    const max = numbers.length > 0 ? Math.max(...numbers) : 0;
    return `EMP-${String(max + 1).padStart(3, '0')}`;
  };

  const handleOpenAddModal = () => {
    const nextCode = getNextEmpCode();
    setFormData({
      fullName: '',
      department: 'Front Office',
      designation: 'Front Desk Receptionist',
      shift: 'Morning (07:00 - 15:30)',
      status: 'ON_DUTY',
      phone: '',
      customCode: nextCode,
    });
    setIsAddModalOpen(true);
  };

  const handleDepartmentChange = (dept: string) => {
    const roles = COMMON_ROLES_BY_DEPT[dept] || [];
    setFormData((prev) => ({
      ...prev,
      department: dept,
      designation: roles[0] || 'Staff Member',
    }));
  };

  const handleCreateEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim()) {
      showToast('⚠️ Please enter employee full name');
      return;
    }

    const code = formData.customCode.trim() || getNextEmpCode();
    const newEmp: EmployeeRecord = {
      id: `emp-${Date.now()}`,
      empCode: code,
      fullName: formData.fullName.trim(),
      department: formData.department,
      designation: formData.designation.trim() || 'Staff Associate',
      shift: formData.shift,
      status: formData.status,
      phone: formData.phone.trim() || '+91 98000 00000',
    };

    setEmployees((prev) => [newEmp, ...prev]);
    setIsAddModalOpen(false);
    showToast(`✅ Employee enrolled: ${newEmp.fullName} (${newEmp.empCode})`);
  };

  const handleToggleStatus = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setEmployees((prev) =>
      prev.map((emp) => {
        if (emp.id === id) {
          let nextStatus: 'ON_DUTY' | 'OFF_DUTY' | 'ON_LEAVE' = 'ON_DUTY';
          if (emp.status === 'ON_DUTY') nextStatus = 'OFF_DUTY';
          else if (emp.status === 'OFF_DUTY') nextStatus = 'ON_LEAVE';
          else nextStatus = 'ON_DUTY';

          showToast(`Updated ${emp.fullName}'s status to ${nextStatus.replace('_', ' ')}`);
          return { ...emp, status: nextStatus };
        }
        return emp;
      })
    );

    // If modal is open for this employee, update it too
    if (selectedEmployee && selectedEmployee.id === id) {
      setSelectedEmployee((prev) => {
        if (!prev) return null;
        let nextStatus: 'ON_DUTY' | 'OFF_DUTY' | 'ON_LEAVE' = 'ON_DUTY';
        if (prev.status === 'ON_DUTY') nextStatus = 'OFF_DUTY';
        else if (prev.status === 'OFF_DUTY') nextStatus = 'ON_LEAVE';
        else nextStatus = 'ON_DUTY';
        return { ...prev, status: nextStatus };
      });
    }
  };

  const handleDeleteEmployee = (id: string, name: string) => {
    if (confirm(`Are you sure you want to remove ${name} from the staff directory?`)) {
      setEmployees((prev) => prev.filter((e) => e.id !== id));
      if (selectedEmployee?.id === id) setSelectedEmployee(null);
      if (editingEmployee?.id === id) setEditingEmployee(null);
      showToast(`Removed employee: ${name}`);
    }
  };

  const handleUpdateEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEmployee) return;

    setEmployees((prev) =>
      prev.map((emp) => (emp.id === editingEmployee.id ? editingEmployee : emp))
    );
    setSelectedEmployee(editingEmployee);
    setEditingEmployee(null);
    showToast(`Updated ${editingEmployee.fullName}'s profile`);
  };

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.fullName.toLowerCase().includes(search.toLowerCase()) ||
      emp.empCode.toLowerCase().includes(search.toLowerCase()) ||
      emp.department.toLowerCase().includes(search.toLowerCase()) ||
      emp.designation.toLowerCase().includes(search.toLowerCase()) ||
      emp.phone.toLowerCase().includes(search.toLowerCase());

    const matchesDept = selectedDept === 'ALL' || emp.department === selectedDept;
    const matchesStatus = selectedStatus === 'ALL' || emp.status === selectedStatus;

    return matchesSearch && matchesDept && matchesStatus;
  });

  const onDutyCount = employees.filter((e) => e.status === 'ON_DUTY').length;
  const offDutyCount = employees.filter((e) => e.status === 'OFF_DUTY').length;
  const onLeaveCount = employees.filter((e) => e.status === 'ON_LEAVE').length;

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 bg-slate-900 dark:bg-slate-800 text-white rounded-xl shadow-2xl border border-blue-500/30 text-xs font-semibold animate-in slide-in-from-top-2">
          <Sparkles className="w-4 h-4 text-blue-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-900/60">
              Human Resources & Staff
            </span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              AURAStays Workforce
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1.5 flex items-center gap-2">
            Staff Directory & Department Allocations
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage employee rosters, active shift assignments, duty statuses, and department allocations.
          </p>
        </div>

        {/* Action Button styled in Royal Sapphire & Modern Indigo */}
        <button
          onClick={handleOpenAddModal}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl text-xs shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
        >
          <UserPlus className="w-4 h-4" />
          <span>+ Add Employee</span>
        </button>
      </div>

      {/* Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Total Roster
            </span>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
              {employees.length}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/40">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              On Duty Now
            </span>
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
              {onDutyCount}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/40">
            <UserCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Off Duty
            </span>
            <div className="text-2xl font-black text-slate-600 dark:text-slate-300 mt-0.5">
              {offDutyCount}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              On Leave
            </span>
            <div className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-0.5">
              {onLeaveCount}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 flex items-center justify-center text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-900/40">
            <Calendar className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Roster Table Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        {/* Controls: Search & Filters */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, ID, department, or role..."
              className="w-full pl-9 pr-8 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Department Filter */}
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
            >
              <option value="ALL">All Departments</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>

            {/* Status Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
            >
              <option value="ALL">All Statuses</option>
              <option value="ON_DUTY">On Duty</option>
              <option value="OFF_DUTY">Off Duty</option>
              <option value="ON_LEAVE">On Leave</option>
            </select>
          </div>
        </div>

        {/* Table Title and Count */}
        <div className="flex items-center justify-between pt-1">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>Hospitality Staff Roster</span>
            <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
              ({filteredEmployees.length} matching)
            </span>
          </h3>
          <span className="text-[11px] text-slate-400">
            Tip: Click duty badge to toggle status quickly
          </span>
        </div>

        {/* Staff Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-800">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-semibold">
                <th className="py-3 px-3.5">Emp ID</th>
                <th className="py-3 px-3.5">Full Name</th>
                <th className="py-3 px-3.5">Department</th>
                <th className="py-3 px-3.5">Designation</th>
                <th className="py-3 px-3.5">Active Shift</th>
                <th className="py-3 px-3.5">Contact</th>
                <th className="py-3 px-3.5 text-center">Duty Status</th>
                <th className="py-3 px-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    <UserX className="w-8 h-8 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
                    <p className="font-semibold text-slate-600 dark:text-slate-300 text-sm">
                      No employees match your search criteria
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Try adjusting the search query or department filter
                    </p>
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((emp) => (
                  <tr
                    key={emp.id}
                    className="hover:bg-blue-50/40 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3 px-3.5 font-mono font-bold text-blue-600 dark:text-blue-400">
                      {emp.empCode}
                    </td>
                    <td className="py-3 px-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                          {emp.fullName.charAt(0)}
                        </div>
                        <span className="font-bold text-slate-900 dark:text-white">
                          {emp.fullName}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-3.5">
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {emp.department}
                      </span>
                    </td>
                    <td className="py-3 px-3.5 font-medium text-slate-800 dark:text-slate-200">
                      {emp.designation}
                    </td>
                    <td className="py-3 px-3.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {emp.shift}
                    </td>
                    <td className="py-3 px-3.5 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                      {emp.phone}
                    </td>
                    <td className="py-3 px-3.5 text-center">
                      <button
                        type="button"
                        onClick={(e) => handleToggleStatus(emp.id, e)}
                        title="Click to toggle status (On Duty / Off Duty / On Leave)"
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full cursor-pointer transition-all border ${
                          emp.status === 'ON_DUTY'
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100'
                            : emp.status === 'OFF_DUTY'
                            ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-200'
                            : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800 hover:bg-amber-100'
                        }`}
                      >
                        {emp.status === 'ON_DUTY' && '● ON DUTY'}
                        {emp.status === 'OFF_DUTY' && '○ OFF DUTY'}
                        {emp.status === 'ON_LEAVE' && '✈ ON LEAVE'}
                      </button>
                    </td>
                    <td className="py-3 px-3.5 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedEmployee(emp)}
                          className="px-2.5 py-1 rounded-lg font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:underline transition-colors"
                        >
                          View Profile
                        </button>
                        <button
                          onClick={() => handleDeleteEmployee(emp.id, emp.fullName)}
                          title="Remove Employee"
                          className="p-1 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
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

      {/* =========================================================================
          MODAL 1: ADD EMPLOYEE MODAL (Triggered by + Add Employee Button)
         ========================================================================= */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/40">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-sm shadow-blue-500/30">
                  <UserPlus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">
                    Enroll New Employee
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Assign staff code, department, role, and roster shift
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleCreateEmployee} className="p-6 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                {/* Employee ID Code */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Employee ID Code
                  </label>
                  <input
                    type="text"
                    value={formData.customCode}
                    onChange={(e) => setFormData({ ...formData, customCode: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono font-bold text-blue-600 dark:text-blue-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
                    placeholder="EMP-008"
                    required
                  />
                </div>

                {/* Initial Duty Status */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Duty Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        status: e.target.value as 'ON_DUTY' | 'OFF_DUTY' | 'ON_LEAVE',
                      })
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
                  >
                    <option value="ON_DUTY">On Duty (Active)</option>
                    <option value="OFF_DUTY">Off Duty (Resting)</option>
                    <option value="ON_LEAVE">On Leave (Absent)</option>
                  </select>
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  autoFocus
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Ramesh Kulkarni or Chloe Dupont"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                  required
                />
              </div>

              {/* Department */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Department
                </label>
                <select
                  value={formData.department}
                  onChange={(e) => handleDepartmentChange(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              {/* Designation / Role */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Designation / Role Title
                </label>
                <input
                  type="text"
                  value={formData.designation}
                  onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                  placeholder="e.g. Front Desk Receptionist, Sous Chef, etc."
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
                />
                {/* Quick suggestions based on dept */}
                {COMMON_ROLES_BY_DEPT[formData.department] && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {COMMON_ROLES_BY_DEPT[formData.department].map((role) => (
                      <button
                        type="button"
                        key={role}
                        onClick={() => setFormData({ ...formData, designation: role })}
                        className={`text-[10px] px-2 py-0.5 rounded-md font-medium transition-colors ${
                          formData.designation === role
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Active Shift */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Assigned Shift & Working Hours
                </label>
                <select
                  value={formData.shift}
                  onChange={(e) => setFormData({ ...formData, shift: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono font-medium text-slate-800 dark:text-slate-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
                >
                  {SHIFT_OPTIONS.map((sh) => (
                    <option key={sh} value={sh}>
                      {sh}
                    </option>
                  ))}
                </select>
              </div>

              {/* Contact Phone */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Contact Phone (10 Digits)
                  </label>
                  <span className={`text-[10px] font-mono ${formData.phone.length === 10 ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-400'}`}>
                    {formData.phone.length}/10 digits
                  </span>
                </div>
                <input
                  type="tel"
                  maxLength={10}
                  inputMode="numeric"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono font-medium text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              {/* Modal Actions */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl text-xs shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
                >
                  Enroll Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 2: VIEW / EDIT EMPLOYEE PROFILE MODAL
         ========================================================================= */}
      {selectedEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full shadow-2xl overflow-hidden flex flex-col">
            {/* Header / Banner */}
            <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600 p-6 text-white relative">
              <button
                onClick={() => {
                  setSelectedEmployee(null);
                  setEditingEmployee(null);
                }}
                className="absolute top-4 right-4 text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-2xl font-black text-white shadow-inner">
                  {selectedEmployee.fullName.charAt(0)}
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-blue-200 bg-white/10 px-2 py-0.5 rounded-full">
                    {selectedEmployee.empCode}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1">
                    {selectedEmployee.fullName}
                  </h3>
                  <p className="text-xs text-blue-100 font-medium">
                    {selectedEmployee.designation}
                  </p>
                </div>
              </div>
            </div>

            {/* Content Body */}
            {editingEmployee ? (
              /* Edit Mode */
              <form onSubmit={handleUpdateEmployee} className="p-6 space-y-3.5">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={editingEmployee.fullName}
                    onChange={(e) =>
                      setEditingEmployee({ ...editingEmployee, fullName: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Department
                  </label>
                  <select
                    value={editingEmployee.department}
                    onChange={(e) =>
                      setEditingEmployee({ ...editingEmployee, department: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-white"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Designation
                  </label>
                  <input
                    type="text"
                    value={editingEmployee.designation}
                    onChange={(e) =>
                      setEditingEmployee({ ...editingEmployee, designation: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Shift
                  </label>
                  <select
                    value={editingEmployee.shift}
                    onChange={(e) =>
                      setEditingEmployee({ ...editingEmployee, shift: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono font-medium text-slate-900 dark:text-white"
                  >
                    {SHIFT_OPTIONS.map((sh) => (
                      <option key={sh} value={sh}>
                        {sh}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase">
                      Contact Phone (10 Digits)
                    </label>
                    <span className={`text-[10px] font-mono ${editingEmployee.phone.length === 10 ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-400'}`}>
                      {editingEmployee.phone.length}/10
                    </span>
                  </div>
                  <input
                    type="tel"
                    maxLength={10}
                    inputMode="numeric"
                    value={editingEmployee.phone}
                    onChange={(e) =>
                      setEditingEmployee({ ...editingEmployee, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono text-slate-900 dark:text-white"
                    required
                  />
                </div>
                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingEmployee(null)}
                    className="px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              /* View Mode */
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-3 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                      Department
                    </span>
                    <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                      {selectedEmployee.department}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                      Duty Status
                    </span>
                    <div className="mt-0.5">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full inline-block ${
                          selectedEmployee.status === 'ON_DUTY'
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                            : selectedEmployee.status === 'OFF_DUTY'
                            ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                            : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                        }`}
                      >
                        {selectedEmployee.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                      Contact Phone
                    </span>
                    <p className="text-xs font-mono font-medium text-slate-800 dark:text-slate-200 mt-0.5">
                      {selectedEmployee.phone}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                      Shift Hours
                    </span>
                    <p className="text-xs font-mono text-slate-600 dark:text-slate-400 mt-0.5">
                      {selectedEmployee.shift}
                    </p>
                  </div>
                </div>

                {/* Quick Status Switcher */}
                <div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2">
                    Quick Duty Status Switcher:
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(selectedEmployee.id)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-bold hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
                    >
                      Cycle Status
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingEmployee({ ...selectedEmployee })}
                      className="px-2.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/40 text-[11px] font-bold hover:bg-blue-100 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit Info</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        window.print();
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold hover:bg-slate-200 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print ID</span>
                    </button>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      handleDeleteEmployee(selectedEmployee.id, selectedEmployee.fullName)
                    }
                    className="text-xs font-bold text-red-600 hover:text-red-700 hover:underline flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove from Roster</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedEmployee(null)}
                    className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
