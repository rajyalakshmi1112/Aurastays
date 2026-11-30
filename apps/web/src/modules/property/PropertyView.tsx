import { useState, useEffect } from 'react';
import { Building2, Plus, Calendar, Globe, Clock, CheckCircle2, X } from 'lucide-react';

interface PropertyItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  status: 'ACTIVE' | 'CONFIGURED';
  legalEntity: string;
  gstin: string;
  timezone: string;
  checkInOut: string;
  totalKeys: number;
}

const INITIAL_PROPERTIES: PropertyItem[] = [
  {
    id: 'prop-1',
    code: 'PROP-01',
    name: 'AURAStays Resort & Spa',
    subtitle: 'Primary Luxury Hotel & Convention Center',
    status: 'ACTIVE',
    legalEntity: 'AURAStays Hospitality Pvt Ltd',
    gstin: '29ABCDE1234F1Z5',
    timezone: 'Asia/Kolkata (IST +5:30)',
    checkInOut: '14:00 In • 11:00 Out',
    totalKeys: 48,
  },
  {
    id: 'prop-2',
    code: 'PROP-02',
    name: 'The Heritage Boutique Villas',
    subtitle: 'Luxury Beachfront Retreat & Private Suites',
    status: 'CONFIGURED',
    legalEntity: 'Heritage Coastal Retreats LLP',
    gstin: '33AABCT9921D1ZZ',
    timezone: 'Asia/Kolkata (IST +5:30)',
    checkInOut: '15:00 In • 12:00 Out',
    totalKeys: 24,
  },
];

export const PropertyView = () => {
  const [properties, setProperties] = useState<PropertyItem[]>(() => {
    const saved = localStorage.getItem('aurastays_properties');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return INITIAL_PROPERTIES;
  });

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [legalEntity, setLegalEntity] = useState('');
  const [gstin, setGstin] = useState('');
  const [totalKeys, setTotalKeys] = useState(30);

  useEffect(() => {
    localStorage.setItem('aurastays_properties', JSON.stringify(properties));
  }, [properties]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleCreateProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !code.trim()) {
      showToast('Please enter Property Name and Code');
      return;
    }

    const newProp: PropertyItem = {
      id: `prop-${Date.now()}`,
      code: code.trim().toUpperCase(),
      name: name.trim(),
      subtitle: subtitle.trim() || 'Hotel & Resort Property',
      status: 'CONFIGURED',
      legalEntity: legalEntity.trim() || 'AURAStays Enterprise Ltd',
      gstin: gstin.trim().toUpperCase() || '29ABCDE9999F1Z1',
      timezone: 'Asia/Kolkata (IST +5:30)',
      checkInOut: '14:00 In • 11:00 Out',
      totalKeys: Number(totalKeys),
    };

    setProperties((prev) => [...prev, newProp]);
    setIsAddModalOpen(false);
    showToast(`Property ${newProp.name} (${newProp.code}) added successfully!`);

    setName('');
    setCode('');
    setSubtitle('');
    setLegalEntity('');
    setGstin('');
    setTotalKeys(30);
  };

  return (
    <div className="space-y-6">
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 bg-slate-900 dark:bg-slate-800 text-white rounded-xl shadow-2xl border border-blue-500/30 text-xs font-semibold animate-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-800">
            Enterprise Multi-Tenant
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">Property Setup & Legal Entity Configuration</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Timezones, operating business dates, check-in/out hours, tax rules, and legal entity mappings</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add New Property</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {properties.map((prop) => (
          <div
            key={prop.id}
            className={`bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-4 ${
              prop.status !== 'ACTIVE' ? 'opacity-90' : ''
            }`}
          >
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">{prop.name}</h3>
                <div className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold">
                  Code: {prop.code} • {prop.subtitle}
                </div>
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  prop.status === 'ACTIVE'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                }`}
              >
                {prop.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl">
                <span className="text-slate-400 block text-[11px]">Legal Entity</span>
                <span className="font-bold text-slate-900 dark:text-white truncate block">{prop.legalEntity}</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl">
                <span className="text-slate-400 block text-[11px]">GSTIN / Tax ID</span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">{prop.gstin}</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl">
                <span className="text-slate-400 block text-[11px]">Timezone</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{prop.timezone}</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl">
                <span className="text-slate-400 block text-[11px]">Total Keys & Schedule</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {prop.totalKeys} Keys • {prop.checkInOut}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Property Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Building2 className="w-5 h-5 text-blue-600" />
                Configure New Hotel / Resort Property
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProperty} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Property Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. AURAStays Palace"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Property Code *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. PROP-03"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Tagline / Subtitle</label>
                <input
                  type="text"
                  placeholder="e.g. Heritage Luxury Mountain View"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Legal Operating Entity</label>
                  <input
                    type="text"
                    placeholder="e.g. AURAStays Heritage LLP"
                    value={legalEntity}
                    onChange={(e) => setLegalEntity(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">GSTIN Number</label>
                  <input
                    type="text"
                    placeholder="e.g. 29ABCDE1234F1Z5"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Total Room Keys</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={totalKeys}
                  onChange={(e) => setTotalKeys(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-xs transition-colors"
                >
                  Register Property
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
