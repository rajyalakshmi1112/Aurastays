import { useState, useEffect } from 'react';
import {
  Wrench,
  Plus,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  X,
  Search,
  Filter,
  User,
  Clock,
  Building,
  Check,
  Edit2,
  Settings,
  Flame,
} from 'lucide-react';
import { AssetWorkOrder } from '../../types';

const INITIAL_WORK_ORDERS: AssetWorkOrder[] = [
  {
    id: 'wo-1',
    assetCode: 'AST-HVAC-02',
    assetName: 'Daikin VRV Chiller Unit #2',
    location: 'Floor 2 (Rooms 201-206)',
    issue: 'Refrigerant sensor alarm tripping',
    priority: 'HIGH',
    status: 'IN_PROGRESS',
    assignedTech: 'James Miller',
    roomBlocked: '202',
  },
  {
    id: 'wo-2',
    assetCode: 'AST-KIT-01',
    assetName: 'Rational iCombi Pro Oven',
    location: 'Central Kitchen',
    issue: 'Door seal gasket replacement',
    priority: 'MEDIUM',
    status: 'WAITING_PARTS',
    assignedTech: 'External Service Rep',
  },
  {
    id: 'wo-3',
    assetCode: 'AST-LIFT-A',
    assetName: 'Otis Panoramic Guest Elevator A',
    location: 'Main Lobby Atrium',
    issue: 'Annual load calibration & inspection',
    priority: 'LOW',
    status: 'RESOLVED',
    assignedTech: 'Otis Field Engineer',
  },
  {
    id: 'wo-4',
    assetCode: 'AST-PLUMB-104',
    assetName: 'Kohler Hydro-Therapy Rain Shower',
    location: 'Room 104 Suite',
    issue: 'Thermostatic valve mixing leak',
    priority: 'EMERGENCY',
    status: 'OPEN',
    assignedTech: 'Suresh Kumar (Plumbing)',
    roomBlocked: '104',
  },
];

const TECHNICIANS = [
  'Rajesh Sharma (Chief HVAC)',
  'James Miller (Senior Electrician)',
  'Suresh Kumar (Plumbing Specialist)',
  'External Service Rep',
  'Otis Field Engineer',
];

export const MaintenanceView = () => {
  const [orders, setOrders] = useState<AssetWorkOrder[]>(() => {
    const saved = localStorage.getItem('aurastays_maintenance');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_WORK_ORDERS;
  });

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [managingWO, setManagingWO] = useState<AssetWorkOrder | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'OPEN' | 'IN_PROGRESS' | 'WAITING_PARTS' | 'RESOLVED'>('ALL');

  // New Work Order Form State
  const [assetCode, setAssetCode] = useState('');
  const [assetName, setAssetName] = useState('');
  const [location, setLocation] = useState('');
  const [issue, setIssue] = useState('');
  const [priority, setPriority] = useState<AssetWorkOrder['priority']>('MEDIUM');
  const [assignedTech, setAssignedTech] = useState('Rajesh Sharma (Chief HVAC)');
  const [roomBlocked, setRoomBlocked] = useState('');

  // Manage Modal Form State
  const [manageStatus, setManageStatus] = useState<AssetWorkOrder['status']>('IN_PROGRESS');
  const [manageTech, setManageTech] = useState('');
  const [managePriority, setManagePriority] = useState<AssetWorkOrder['priority']>('MEDIUM');
  const [manageRoomBlocked, setManageRoomBlocked] = useState('');
  const [manageNotes, setManageNotes] = useState('');

  useEffect(() => {
    localStorage.setItem('aurastays_maintenance', JSON.stringify(orders));
  }, [orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleOpenAddModal = () => {
    setAssetCode('');
    setAssetName('');
    setLocation('');
    setIssue('');
    setPriority('MEDIUM');
    setAssignedTech('Rajesh Sharma (Chief HVAC)');
    setRoomBlocked('');
    setIsAddModalOpen(true);
  };

  const handleCreateWorkOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assetName.trim() || !issue.trim()) {
      showToast('Please fill all required work order fields');
      return;
    }

    const newWO: AssetWorkOrder = {
      id: `wo-${Date.now()}`,
      assetCode: assetCode.trim().toUpperCase() || `AST-${Math.floor(100 + Math.random() * 900)}`,
      assetName: assetName.trim(),
      location: location.trim() || 'Hotel Premises',
      issue: issue.trim(),
      priority,
      status: 'OPEN',
      assignedTech,
      roomBlocked: roomBlocked.trim() || undefined,
    };

    setOrders((prev) => [newWO, ...prev]);
    setIsAddModalOpen(false);
    showToast(`Work Order ${newWO.assetCode} created for ${newWO.assetName}! Assigned to ${assignedTech}.`);

    setAssetCode('');
    setAssetName('');
    setLocation('');
    setIssue('');
    setRoomBlocked('');
  };

  const handleOpenManage = (wo: AssetWorkOrder) => {
    setManagingWO(wo);
    setManageStatus(wo.status);
    setManageTech(wo.assignedTech);
    setManagePriority(wo.priority);
    setManageRoomBlocked(wo.roomBlocked || '');
    setManageNotes('');
  };

  const handleSaveManage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!managingWO) return;

    setOrders((prev) =>
      prev.map((wo) => {
        if (wo.id === managingWO.id) {
          return {
            ...wo,
            status: manageStatus,
            assignedTech: manageTech,
            priority: managePriority,
            roomBlocked: manageRoomBlocked.trim() || undefined,
          };
        }
        return wo;
      })
    );

    showToast(`Work Order ${managingWO.assetCode} updated successfully (${manageStatus})!`);
    setManagingWO(null);
  };

  const handleQuickResolve = (id: string) => {
    setOrders((prev) =>
      prev.map((wo) => {
        if (wo.id === id) {
          showToast(`Work Order ${wo.assetCode} marked as RESOLVED!`);
          return { ...wo, status: 'RESOLVED', roomBlocked: undefined };
        }
        return wo;
      })
    );
    if (managingWO?.id === id) {
      setManagingWO(null);
    }
  };

  const filteredOrders = orders.filter((wo) => {
    if (statusFilter !== 'ALL' && wo.status !== statusFilter) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        wo.assetCode.toLowerCase().includes(q) ||
        wo.assetName.toLowerCase().includes(q) ||
        wo.location.toLowerCase().includes(q) ||
        wo.issue.toLowerCase().includes(q) ||
        wo.assignedTech.toLowerCase().includes(q) ||
        (wo.roomBlocked && wo.roomBlocked.includes(q))
      );
    }
    return true;
  });

  const openCount = orders.filter((o) => o.status === 'OPEN' || o.status === 'IN_PROGRESS').length;
  const oooCount = orders.filter((o) => o.roomBlocked && o.status !== 'RESOLVED').length;

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 bg-slate-900 dark:bg-slate-800 text-white rounded-xl shadow-2xl border border-blue-500/30 text-xs font-semibold animate-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Banner */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950 px-2 py-0.5 rounded-full border border-rose-200 dark:border-rose-800">
            Engineering & Assets
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            Maintenance, Asset Registry & Work Orders
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Preventive schedules, breakdown tickets, asset service logs, and automatic room blocking
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            id="create-work-order-btn"
            data-testid="create-work-order-btn"
            onClick={handleOpenAddModal}
            className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>+ Create Work Order</span>
          </button>
        </div>
      </div>

      {/* Engineering Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 flex items-center justify-center shrink-0">
            <Wrench className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Active Work Orders</div>
            <div className="text-xl font-bold font-mono text-slate-900 dark:text-white">{openCount} In Progress</div>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950 text-rose-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Rooms Blocked (OOO)</div>
            <div className="text-xl font-bold font-mono text-rose-600 dark:text-rose-400">{oooCount} Out of Order</div>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Total Resolved</div>
            <div className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
              {orders.filter((o) => o.status === 'RESOLVED').length} Tickets
            </div>
          </div>
        </div>
      </div>

      {/* Orders Table Container */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        {/* Controls: Search & Status Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Wrench className="w-4 h-4 text-blue-600" />
            <span>Active Corrective & Preventive Work Orders ({filteredOrders.length})</span>
          </h3>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search asset, issue, room..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-48"
              />
            </div>

            <div className="flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
              {(['ALL', 'OPEN', 'IN_PROGRESS', 'WAITING_PARTS', 'RESOLVED'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    statusFilter === st
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {st === 'ALL' ? 'All' : st.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/75 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-semibold">
                <th className="py-2.5 px-3">Asset Code & Description</th>
                <th className="py-2.5 px-3">Location</th>
                <th className="py-2.5 px-3">Issue Summary</th>
                <th className="py-2.5 px-3">Priority</th>
                <th className="py-2.5 px-3">Assigned Technician</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 dark:text-slate-500">
                    <div className="space-y-2">
                      <p>No work orders found matching the filter criteria.</p>
                      <button
                        type="button"
                        onClick={handleOpenAddModal}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>+ Create Work Order</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((wo) => (
                  <tr key={wo.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-3">
                      <span className="font-bold text-slate-900 dark:text-white">{wo.assetName}</span>
                      <div className="text-[11px] font-mono text-slate-400">{wo.assetCode}</div>
                    </td>
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-400">{wo.location}</td>
                    <td className="py-3 px-3 font-medium text-slate-800 dark:text-slate-200">
                      {wo.issue}
                      {wo.roomBlocked && (
                        <span className="ml-1.5 text-[10px] font-bold text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950 px-1.5 py-0.2 rounded border border-rose-200 dark:border-rose-900">
                          Room {wo.roomBlocked} OOO
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          wo.priority === 'CRITICAL' || wo.priority === 'EMERGENCY'
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-300'
                            : wo.priority === 'HIGH'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {wo.priority}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-700 dark:text-slate-300 font-medium">
                      {wo.assignedTech}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          wo.status === 'RESOLVED'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : wo.status === 'IN_PROGRESS'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                            : wo.status === 'WAITING_PARTS'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {wo.status.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <div className="inline-flex items-center gap-1.5 justify-end">
                        <button
                          type="button"
                          id={`manage-wo-${wo.id}`}
                          data-testid={`manage-wo-${wo.id}`}
                          onClick={() => handleOpenManage(wo)}
                          className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs shadow-xs transition-colors cursor-pointer inline-flex items-center gap-1"
                        >
                          <Settings className="w-3 h-3" />
                          <span>Manage</span>
                        </button>

                        {wo.status !== 'RESOLVED' && (
                          <button
                            type="button"
                            onClick={() => handleQuickResolve(wo.id)}
                            className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950 dark:hover:bg-emerald-900 text-emerald-700 dark:text-emerald-300 font-semibold rounded-lg text-[11px] transition-colors cursor-pointer"
                            title="Quick Resolve"
                          >
                            Resolve
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE WORK ORDER MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Wrench className="w-5 h-5 text-rose-600" />
                <span>Log Maintenance Work Order</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateWorkOrder} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Asset Code</label>
                  <input
                    type="text"
                    placeholder="e.g. AST-HVAC-05"
                    value={assetCode}
                    onChange={(e) => setAssetCode(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono uppercase focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Asset Description *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Master Chiller Compressor"
                    value={assetName}
                    onChange={(e) => setAssetName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Location / Zone *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Floor 2 Plant Room"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Priority Level
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-semibold focus:outline-none"
                  >
                    <option value="LOW">Low (Routine Check)</option>
                    <option value="MEDIUM">Medium (Needs Attention)</option>
                    <option value="HIGH">High (Urgent Repair)</option>
                    <option value="EMERGENCY">Emergency (Guest Impact)</option>
                    <option value="CRITICAL">Critical (Safety / Outage)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Issue Summary & Symptoms *
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="Describe the malfunction, error codes, or preventive maintenance tasks..."
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Assign Technician
                  </label>
                  <select
                    value={assignedTech}
                    onChange={(e) => setAssignedTech(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none"
                  >
                    {TECHNICIANS.map((tech) => (
                      <option key={tech} value={tech}>
                        {tech}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Block Guest Room (OOO)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 202 (optional)"
                    value={roomBlocked}
                    onChange={(e) => setRoomBlocked(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
                >
                  Dispatch Work Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MANAGE WORK ORDER DRAWER / MODAL */}
      {managingWO && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 flex items-center justify-center">
                  <Settings className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    Manage Work Order: {managingWO.assetCode}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{managingWO.assetName}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setManagingWO(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-400">Location:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{managingWO.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Reported Issue:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{managingWO.issue}</span>
              </div>
            </div>

            <form onSubmit={handleSaveManage} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Work Order Status
                  </label>
                  <select
                    value={manageStatus}
                    onChange={(e) => setManageStatus(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-bold focus:outline-none"
                  >
                    <option value="OPEN">OPEN</option>
                    <option value="IN_PROGRESS">IN PROGRESS</option>
                    <option value="WAITING_PARTS">WAITING PARTS</option>
                    <option value="RESOLVED">RESOLVED</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Priority Level
                  </label>
                  <select
                    value={managePriority}
                    onChange={(e) => setManagePriority(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-semibold focus:outline-none"
                  >
                    <option value="LOW">Low (Routine)</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High (Urgent)</option>
                    <option value="EMERGENCY">Emergency</option>
                    <option value="CRITICAL">Critical</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Assigned Technician
                  </label>
                  <select
                    value={manageTech}
                    onChange={(e) => setManageTech(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium focus:outline-none"
                  >
                    {TECHNICIANS.map((tech) => (
                      <option key={tech} value={tech}>
                        {tech}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Room Blocked (OOO)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 202 or leave blank"
                    value={manageRoomBlocked}
                    onChange={(e) => setManageRoomBlocked(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Service Notes / Parts Used
                </label>
                <textarea
                  rows={2}
                  placeholder="Record calibration values, replaced parts, or testing observations..."
                  value={manageNotes}
                  onChange={(e) => setManageNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => handleQuickResolve(managingWO.id)}
                  className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-xs transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Mark Resolved</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setManagingWO(null)}
                    className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
                  >
                    Save Changes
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
