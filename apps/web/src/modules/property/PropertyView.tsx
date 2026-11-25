import { useState } from 'react';
import { Building2, Plus, Calendar, DollarSign, Globe, Clock } from 'lucide-react';

export const PropertyView = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
            Enterprise Multi-Tenant
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white dark:text-white mt-1">Property Setup & Legal Entity Configuration</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Timezones, operating business dates, check-in/out hours, tax rules, and legal entity mappings</p>
        </div>
        <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 shadow-2xs">
          + Add New Property
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <div>
              <h3 className="font-bold text-slate-900 text-base">AURAStays Resort & Spa</h3>
              <div className="text-xs font-mono text-emerald-700">Code: PROP-01 (Primary Luxury Hotel)</div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              ACTIVE
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-400 block text-[11px]">Legal Entity</span>
              <span className="font-bold text-slate-900">AURAStays Hospitality Pvt Ltd</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-400 block text-[11px]">GSTIN / Tax ID</span>
              <span className="font-mono font-bold text-slate-900">29ABCDE1234F1Z5</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-400 block text-[11px]">Timezone</span>
              <span className="font-medium text-slate-800">Asia/Kolkata (IST +5:30)</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-400 block text-[11px]">Standard Check-In / Out</span>
              <span className="font-medium text-slate-800">14:00 In • 11:00 Out</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-4 opacity-75">
          <div className="flex items-center justify-between border-b pb-3">
            <div>
              <h3 className="font-bold text-slate-900 text-base">The Heritage Boutique Villas</h3>
              <div className="text-xs font-mono text-slate-500">Code: PROP-02 (Luxury Beachfront)</div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
              CONFIGURED
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-400 block text-[11px]">Legal Entity</span>
              <span className="font-bold text-slate-900">Heritage Coastal Retreats LLP</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-400 block text-[11px]">Total Keys</span>
              <span className="font-bold text-slate-900">24 Luxury Villas</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
