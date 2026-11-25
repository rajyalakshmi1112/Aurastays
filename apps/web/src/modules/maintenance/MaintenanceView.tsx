import { useState } from 'react';
import { Wrench, Plus, AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { AssetWorkOrder } from '../../types';

const INITIAL_WORK_ORDERS: AssetWorkOrder[] = [
  { id: 'wo-1', assetCode: 'AST-HVAC-02', assetName: 'Daikin VRV Chiller Unit #2', location: 'Floor 2 (Rooms 201-206)', issue: 'Refrigerant sensor alarm tripping', priority: 'HIGH', status: 'IN_PROGRESS', assignedTech: 'James Miller', roomBlocked: '202' },
  { id: 'wo-2', assetCode: 'AST-KIT-01', assetName: 'Rational iCombi Pro Oven', location: 'Central Kitchen', issue: 'Door seal gasket replacement', priority: 'MEDIUM', status: 'WAITING_PARTS', assignedTech: 'External Service Rep' },
  { id: 'wo-3', assetCode: 'AST-LIFT-A', assetName: 'Otis Panoramic Guest Elevator A', location: 'Main Lobby Atrium', issue: 'Annual load calibration & inspection', priority: 'LOW', status: 'RESOLVED', assignedTech: 'Otis Field Engineer' },
];

export const MaintenanceView = () => {
  const [orders, setOrders] = useState<AssetWorkOrder[]>(INITIAL_WORK_ORDERS);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
            Engineering & Assets
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white dark:text-white mt-1">Maintenance, Asset Registry & Work Orders</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Preventive schedules, breakdown tickets, asset service logs, and automatic room blocking</p>
        </div>
        <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 shadow-2xs">
          + Create Work Order
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Active Corrective & Preventive Work Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/75 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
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
              {orders.map((wo) => (
                <tr key={wo.id} className="hover:bg-slate-50/60">
                  <td className="py-3 px-3">
                    <span className="font-bold text-slate-900">{wo.assetName}</span>
                    <div className="text-[11px] font-mono text-slate-400">{wo.assetCode}</div>
                  </td>
                  <td className="py-3 px-3 text-slate-600">{wo.location}</td>
                  <td className="py-3 px-3 font-medium text-slate-800">
                    {wo.issue}
                    {wo.roomBlocked && (
                      <span className="ml-1 text-[10px] font-bold text-rose-700 bg-rose-50 px-1.5 py-0.2 rounded border border-rose-200">
                        Room {wo.roomBlocked} OOO
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        wo.priority === 'HIGH' ? 'bg-rose-100 text-rose-800' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {wo.priority}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-700 font-medium">{wo.assignedTech}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        wo.status === 'RESOLVED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : wo.status === 'IN_PROGRESS'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {wo.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button className="text-emerald-700 font-bold hover:underline">Manage</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
