import { useState, useEffect } from 'react';
import { PackageCheck, Search, AlertCircle, Plus, Edit2, CheckCircle2, X } from 'lucide-react';
import { StockItemRecord } from '../../types';

const INITIAL_STOCK: StockItemRecord[] = [
  { id: 'stk-1', code: 'RAW-001', name: 'Fresh Chilean Seabass Fillet', category: 'FOOD_RAW', uom: 'KG', quantityOnHand: 42.5, reorderLevel: 20.0, unitCost: 1800.0, store: 'Central Kitchen Pantry' },
  { id: 'stk-2', code: 'BEV-001', name: 'Makers Mark Bourbon 750ml', category: 'BEVERAGE', uom: 'BOTTLE', quantityOnHand: 18, reorderLevel: 10, unitCost: 2800.0, store: 'The Vintage Cellar' },
  { id: 'stk-3', code: 'LIN-001', name: 'Egyptian Cotton King Sheet 400TC', category: 'LINEN', uom: 'PCS', quantityOnHand: 8, reorderLevel: 25, unitCost: 3500.0, store: 'Linen Master Store' },
  { id: 'stk-4', code: 'AMN-001', name: 'Luxury Organic Body Wash 50ml', category: 'AMENITIES', uom: 'BOTTLE', quantityOnHand: 480, reorderLevel: 200, unitCost: 120.0, store: 'Central Store' },
  { id: 'stk-5', code: 'RAW-002', name: 'Arborio Truffle Risotto Rice', category: 'FOOD_RAW', uom: 'KG', quantityOnHand: 14.0, reorderLevel: 15.0, unitCost: 650.0, store: 'Central Kitchen Pantry' },
];

export const InventoryView = () => {
  const [stock, setStock] = useState<StockItemRecord[]>(() => {
    const saved = localStorage.getItem('aurastays_inventory');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return INITIAL_STOCK;
  });

  const [search, setSearch] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [adjustingItem, setAdjustingItem] = useState<StockItemRecord | null>(null);
  const [adjustQty, setAdjustQty] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New Item Form
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<'FOOD_RAW' | 'BEVERAGE' | 'LINEN' | 'AMENITIES'>('FOOD_RAW');
  const [uom, setUom] = useState('KG');
  const [quantityOnHand, setQuantityOnHand] = useState(25);
  const [reorderLevel, setReorderLevel] = useState(10);
  const [unitCost, setUnitCost] = useState(500);
  const [store, setStore] = useState('Central Kitchen Pantry');

  useEffect(() => {
    localStorage.setItem('aurastays_inventory', JSON.stringify(stock));
  }, [stock]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !code.trim()) {
      showToast('Please enter SKU and Item Name');
      return;
    }

    const newItem: StockItemRecord = {
      id: `stk-${Date.now()}`,
      code: code.trim().toUpperCase(),
      name: name.trim(),
      category,
      uom,
      quantityOnHand: Number(quantityOnHand),
      reorderLevel: Number(reorderLevel),
      unitCost: Number(unitCost),
      store,
    };

    setStock((prev) => [newItem, ...prev]);
    setIsAddModalOpen(false);
    showToast(`Added ${newItem.name} (${newItem.code}) to inventory!`);

    setCode('');
    setName('');
    setQuantityOnHand(25);
    setUnitCost(500);
  };

  const handleAdjustStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adjustingItem) return;

    setStock((prev) =>
      prev.map((item) =>
        item.id === adjustingItem.id
          ? { ...item, quantityOnHand: Math.max(0, item.quantityOnHand + Number(adjustQty)) }
          : item
      )
    );
    showToast(`Stock updated for ${adjustingItem.name}`);
    setAdjustingItem(null);
    setAdjustQty(0);
  };

  const handleAutoRequisition = () => {
    const lowItems = stock.filter((s) => s.quantityOnHand <= s.reorderLevel);
    showToast(`Auto-requisition created for ${lowItems.length} low-stock SKUs! Sent to Procurement.`);
  };

  const filteredStock = stock.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.code.toLowerCase().includes(search.toLowerCase()) ||
      s.store.toLowerCase().includes(search.toLowerCase())
  );

  const lowStockCount = stock.filter((s) => s.quantityOnHand <= s.reorderLevel).length;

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
          <span className="text-xs font-bold text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950 px-2 py-0.5 rounded-full border border-teal-200 dark:border-teal-800">
            Supply Chain & Storage
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">Inventory Management & Multi-Store Stock Ledger</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">FIFO/FEFO valuation, recipe auto-drawdown, reorder levels, and internal transfers</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add Stock Item</span>
        </button>
      </div>

      {/* Low Stock Warning Banner */}
      {lowStockCount > 0 && (
        <div className="p-4 bg-amber-50 dark:bg-amber-950/40 rounded-2xl border border-amber-200 dark:border-amber-800 flex items-center justify-between gap-3 text-xs text-amber-950 dark:text-amber-200">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>
              <strong>{lowStockCount} Stock Item(s)</strong> have fallen below safety reorder threshold. Purchase requisition suggested.
            </span>
          </div>
          <button
            onClick={handleAutoRequisition}
            className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg shrink-0 transition-colors"
          >
            Auto-Create Requisition
          </button>
        </div>
      )}

      {/* Stock Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Current Stock On Hand ({stock.length} SKUs)</h3>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search stock code, item..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/75 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-semibold">
                <th className="py-2.5 px-3">SKU & Item Name</th>
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3">Store Location</th>
                <th className="py-2.5 px-3">Stock on Hand</th>
                <th className="py-2.5 px-3">Reorder Point</th>
                <th className="py-2.5 px-3">Unit Valuation</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredStock.map((item) => {
                const isLow = item.quantityOnHand <= item.reorderLevel;
                return (
                  <tr key={item.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900 dark:text-white">{item.name}</div>
                      <div className="text-[11px] font-mono text-slate-400">{item.code}</div>
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-400 font-medium">{item.store}</td>
                    <td className="py-3 px-3 font-mono">
                      <span className={`font-bold ${isLow ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-white'}`}>
                        {item.quantityOnHand} {item.uom}
                      </span>
                      {isLow && (
                        <span className="ml-1.5 text-[10px] font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950 px-1.5 py-0.2 rounded border border-rose-200 dark:border-rose-900">
                          LOW
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 font-mono text-slate-500 dark:text-slate-400">
                      {item.reorderLevel} {item.uom}
                    </td>
                    <td className="py-3 px-3 font-bold font-mono text-emerald-600 dark:text-emerald-400">
                      ₹{item.unitCost.toLocaleString()}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        onClick={() => {
                          setAdjustingItem(item);
                          setAdjustQty(0);
                        }}
                        className="text-blue-600 dark:text-blue-400 font-bold hover:underline inline-flex items-center gap-1"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Adjust Stock</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Item Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <PackageCheck className="w-5 h-5 text-teal-600" />
                Add New Inventory Stock SKU
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddItem} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">SKU Code *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. RAW-009"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono uppercase"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Item Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium"
                  >
                    <option value="FOOD_RAW">Food Raw Ingredients</option>
                    <option value="BEVERAGE">Beverages & Spirits</option>
                    <option value="LINEN">Linen & Textiles</option>
                    <option value="AMENITIES">Guest Room Amenities</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Item Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Extra Virgin Olive Oil 5L"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Unit (UOM)</label>
                  <input
                    type="text"
                    required
                    value={uom}
                    onChange={(e) => setUom(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Initial Qty</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={quantityOnHand}
                    onChange={(e) => setQuantityOnHand(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Reorder Level</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={reorderLevel}
                    onChange={(e) => setReorderLevel(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Unit Cost (₹)</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={unitCost}
                    onChange={(e) => setUnitCost(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Storage Location</label>
                  <select
                    value={store}
                    onChange={(e) => setStore(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium"
                  >
                    <option>Central Kitchen Pantry</option>
                    <option>The Vintage Cellar</option>
                    <option>Linen Master Store</option>
                    <option>Central Store</option>
                  </select>
                </div>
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
                  Save Stock Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Adjust Stock Modal */}
      {adjustingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-sm w-full p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Adjust Stock: {adjustingItem.name}
              </h3>
              <button onClick={() => setAdjustingItem(null)} className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdjustStock} className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl flex justify-between">
                <span className="text-slate-500">Current Balance:</span>
                <strong className="font-mono text-slate-900 dark:text-white">{adjustingItem.quantityOnHand} {adjustingItem.uom}</strong>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Quantity Adjustment (+ Add, - Deduct)
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. +10 or -5"
                  value={adjustQty}
                  onChange={(e) => setAdjustQty(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono"
                />
              </div>

              <div className="p-3 bg-blue-50 dark:bg-blue-950/40 rounded-xl flex justify-between text-blue-900 dark:text-blue-300">
                <span>New Balance:</span>
                <strong className="font-mono">{Math.max(0, adjustingItem.quantityOnHand + Number(adjustQty))} {adjustingItem.uom}</strong>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAdjustingItem(null)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-xs transition-colors"
                >
                  Confirm Adjustment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
