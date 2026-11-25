import { useState } from 'react';
import { Bell, Printer, Smartphone, Mail, CheckCircle2, Wifi, RefreshCw } from 'lucide-react';

const NOTIFICATIONS = [
  { id: '1', channel: 'WHATSAPP', recipient: '+1 (555) 234-8901 (Eleanor Vance)', template: 'Booking Confirmation & Digital Key', status: 'DELIVERED', time: '10 mins ago' },
  { id: '2', channel: 'SMS', recipient: '+44 7700 900142 (Marcus Sterling)', template: 'Airport Limousine Driver Details', status: 'DELIVERED', time: '2 hours ago' },
  { id: '3', channel: 'EMAIL', recipient: 'purchase@grandheritage.com', template: 'PO-042 Supplier Approval Required', status: 'SENT', time: '3 hours ago' },
];

export const NotificationsView = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
            Omnichannel & Peripherals
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white dark:text-white mt-1">Notifications, Messaging & Hardware Bridge</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Automated SMS/Email/WhatsApp guest alerts, ESC/POS thermal printers, and IoT cash drawers</p>
        </div>
      </div>

      {/* Hardware Bridge Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <Printer className="w-4 h-4 text-emerald-600" />
              Kitchen KOT Printer
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              ONLINE
            </span>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">192.168.1.201:9100 (TCP Raw)</div>
          <div className="text-[11px] text-slate-400">Station: Hot Kitchen & Grill</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <Printer className="w-4 h-4 text-emerald-600" />
              Bar Receipt Printer
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              ONLINE
            </span>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">192.168.1.202:9100 (TCP Raw)</div>
          <div className="text-[11px] text-slate-400">Connected to RJ11 Cash Drawer</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <Wifi className="w-4 h-4 text-emerald-600" />
              Local Hardware Daemon
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              CONNECTED
            </span>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">localhost:8989 (WebSocket Bridge)</div>
          <div className="text-[11px] text-slate-400">Zero-latency raw ESC/POS buffer feed</div>
        </div>
      </div>

      {/* Notifications Log */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Recent Automated Notification Triggers</h3>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {NOTIFICATIONS.map((n) => (
            <div key={n.id} className="py-3 flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-slate-900">{n.template}</div>
                <div className="text-slate-500">{n.recipient} • Via {n.channel}</div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                  {n.status}
                </span>
                <div className="text-[11px] text-slate-400 mt-0.5">{n.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
