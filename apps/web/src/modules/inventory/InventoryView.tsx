import { useState } from 'react';
import { PackageCheck, Search, AlertCircle, Plus, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { StockItemRecord } from '../../types';

const INITIAL_STOCK: StockItemRecord[] = [
  { id: 'stk-1', code: 'RAW-001', name: 'Fresh Chilean Seabass Fillet', category: 'FOOD_RAW', uom: 'KG', quantityOnHand: 42.5, reorderLevel: 20.0, unitCost: 22.0, store: 'Central Kitchen Pantry' },
  { id: 'stk-2', code: 'BEV-001', name: 'Makers Mark Bourbon 750ml', category: 'BEVERAGE', uom: 'BOTTLE', quantityOnHand: 18, reorderLevel: 10, unitCost: 32.5, store: 'The Vintage Cellar' },
  { id: 'stk-3', code: 'LIN-001', name: 'Egyptian Cotton King Sheet 400TC', category: 'LINEN', uom: 'PCS', quantityOnHand: 8, reorderLevel: 25, unitCost: 45.0, store: 'Linen Master Store' },
  { id: 'stk-4', code: 'AMN-001', name: 'Luxury Organic Body Wash 50ml', category: 'AMENITIES', uom: 'BOTTLE', quantityOnHand: 480, reorderLevel: 200, unitCost: 1.8, store: 'Central Store' },
  { id: 'stk-5', code: 'RAW-002', name: 'Arborio Truffle Risotto Rice', category: 'FOOD_RAW', uom: 'KG', quantityOnHand: 14.0, reorderLevel: 15.0, unitCost: 8.5, store: 'Central Kitchen Pantry' },
];

export const InventoryView = () => {
  const [stock, setStock] = useState<StockItemRecord[]>(INITIAL_STOCK);
  const [search, setSearch] = useState('');

  const filteredStock = stock.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.code.toLowerCase().includes(search.toLowerCase()) ||
      s.store.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
            Supply Chain & Storage
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white dark:text-white mt-1">Inventory Management & Multi-Store Stock Ledger</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">FIFO/FEFO valuation, recipe auto-drawdown, reorder levels, and internal transfers</p>
        </div>
        <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 shadow-2xs">
          + Add Stock Item
        </button>
      </div>

      {/* Low Stock Warning Banner */}
      <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 flex items-center justify-between gap-3 text-xs text-amber-950">
        <div className="flex items-center gap-2.5">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
          <span>
            <strong>2 Stock Items</strong> have fallen below safety reorder threshold (Egyptian Cotton Sheets, Arborio Rice). Purchase requisition suggested.
          </span>
        </div>
        <button className="px-3 py-1.5 bg-amber-600 text-white font-bold rounded-lg shrink-0 hover:bg-amber-700">
          Auto-Create Requisition
        </button>
      </div>

      {/* Stock Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Current Stock On Hand ({stock.length} SKUs)</h3>
          <div className="relative w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search stock code, item..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/75 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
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
                  <tr key={item.id} className="hover:bg-slate-50/60">
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">{item.name}</div>
                      <div className="text-[11px] font-mono text-slate-400">{item.code}</div>
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-600 font-medium">{item.store}</td>
                    <td className="py-3 px-3 font-mono">
                      <span className={`font-bold ${isLow ? 'text-rose-600' : 'text-slate-900'}`}>
                        {item.quantityOnHand} {item.uom}
                      </span>
                      {isLow && (
                        <span className="ml-1.5 text-[10px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.2 rounded">
                          LOW
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 font-mono text-slate-500">
                      {item.reorderLevel} {item.uom}
                    </td>
                    <td className="py-3 px-3 font-bold font-mono text-emerald-700">
                      ${item.unitCost.toFixed(2)}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button className="text-emerald-700 font-bold hover:underline">Adjust Stock</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
