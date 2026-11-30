import { useState, useEffect } from 'react';
import { FileSpreadsheet, CheckCircle2, Calendar, Lock, AlertCircle, Plus, Printer, X, Eye } from 'lucide-react';
import { InvoiceRecord } from '../../types';

const INITIAL_INVOICES: InvoiceRecord[] = [
  { id: 'inv-1', invoiceNumber: 'INV-202611-0081', customerName: 'Eleanor Vance', gstin: '29ABCDE1234F1Z5', type: 'ROOM_FOLIO', subtotal: 18500.0, cgst: 462.5, sgst: 462.5, grandTotal: 19425.0, date: '2026-11-17', status: 'PAID' },
  { id: 'inv-2', invoiceNumber: 'INV-POS-202611-0092', customerName: 'Table T-04 (The Spice Pavilion)', type: 'RESTAURANT', subtotal: 2680.0, cgst: 67.0, sgst: 67.0, grandTotal: 2814.0, date: '2026-11-17', status: 'PAID' },
  { id: 'inv-3', invoiceNumber: 'INV-EVT-202611-0014', customerName: 'Apex Tech Annual Gala', gstin: '33AABCT9921D1ZZ', type: 'BANQUET', subtotal: 84000.0, cgst: 2100.0, sgst: 2100.0, grandTotal: 88200.0, date: '2026-11-16', status: 'PAID' },
];

export const FinanceView = () => {
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(() => {
    const saved = localStorage.getItem('aurastays_invoices');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return INITIAL_INVOICES;
  });

  const [isAuditing, setIsAuditing] = useState(false);
  const [auditSuccess, setAuditSuccess] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New Invoice Form
  const [customerName, setCustomerName] = useState('');
  const [gstin, setGstin] = useState('');
  const [type, setType] = useState<'ROOM_FOLIO' | 'RESTAURANT' | 'BANQUET'>('ROOM_FOLIO');
  const [subtotal, setSubtotal] = useState(5000);

  useEffect(() => {
    localStorage.setItem('aurastays_invoices', JSON.stringify(invoices));
  }, [invoices]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const runNightAudit = () => {
    setIsAuditing(true);
    setTimeout(() => {
      setIsAuditing(false);
      setAuditSuccess(true);
      showToast('Night audit completed successfully. Daily revenue reconciled.');
    }, 1200);
  };

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      showToast('Please enter customer or company name');
      return;
    }

    const net = Number(subtotal);
    const taxRate = type === 'RESTAURANT' ? 0.025 : 0.06; // 5% F&B vs 12% Hotel Room
    const cgst = net * taxRate;
    const sgst = net * taxRate;
    const grandTotal = net + cgst + sgst;

    const newInv: InvoiceRecord = {
      id: `inv-${Date.now()}`,
      invoiceNumber: `INV-${new Date().toISOString().slice(0, 7).replace('-', '')}-${Math.floor(100 + Math.random() * 900)}`,
      customerName: customerName.trim(),
      gstin: gstin.trim().toUpperCase() || undefined,
      type,
      subtotal: net,
      cgst,
      sgst,
      grandTotal,
      date: new Date().toISOString().split('T')[0],
      status: 'PAID',
    };

    setInvoices((prev) => [newInv, ...prev]);
    setIsAddModalOpen(false);
    showToast(`Tax Invoice ${newInv.invoiceNumber} created for ₹${grandTotal.toLocaleString()}!`);

    setCustomerName('');
    setGstin('');
    setSubtotal(5000);
  };

  const printInvoice = (inv: InvoiceRecord) => {
    setSelectedInvoice(inv);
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
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
            Accounting & Statutory
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">Finance, GST Tax Invoices & Night Audit</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            India-ready GSTIN/HSN/SAC breakups (CGST/SGST/IGST), cash book reconciliation, and EOD business date roll
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            id="issue-tax-invoice-btn"
            data-testid="issue-tax-invoice-btn"
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>+ Issue Tax Invoice</span>
          </button>
          <button
            onClick={runNightAudit}
            disabled={isAuditing}
            className="px-4 py-2 bg-slate-900 dark:bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-800 dark:hover:bg-slate-700 shadow-xs flex items-center gap-1.5 transition-colors"
          >
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>{isAuditing ? 'Executing Night Audit...' : 'Execute Night Audit Roll'}</span>
          </button>
        </div>
      </div>

      {auditSuccess && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-3 text-xs text-emerald-950 dark:text-emerald-200 animate-in fade-in">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              <strong>Night Audit Successful:</strong> Room revenue (₹2,24,500.00) and POS sales (₹59,700.00) reconciled. Business date rolled to <strong>18 Nov 2026</strong>.
            </span>
          </div>
          <button onClick={() => setAuditSuccess(false)} className="text-emerald-700 dark:text-emerald-400 font-bold hover:underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Tax Registry Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Statutory GST Tax Invoices ({invoices.length} Registered)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/75 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-semibold">
                <th className="py-2.5 px-3">Invoice Number</th>
                <th className="py-2.5 px-3">Customer / Folio</th>
                <th className="py-2.5 px-3">GSTIN / Place of Supply</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Taxable (Net)</th>
                <th className="py-2.5 px-3">CGST / SGST</th>
                <th className="py-2.5 px-3">Grand Total</th>
                <th className="py-2.5 px-3 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-3">
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{inv.invoiceNumber}</span>
                  </td>
                  <td className="py-3 px-3 font-medium text-slate-800 dark:text-slate-200">{inv.customerName}</td>
                  <td className="py-3 px-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">{inv.gstin || 'B2C Retail (Default)'}</td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium text-[10px]">
                      {inv.type}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono font-bold text-slate-900 dark:text-white">₹{inv.subtotal.toLocaleString()}</td>
                  <td className="py-3 px-3 font-mono text-slate-500 dark:text-slate-400">
                    ₹{inv.cgst.toFixed(2)} + ₹{inv.sgst.toFixed(2)}
                  </td>
                  <td className="py-3 px-3 font-bold font-mono text-emerald-600 dark:text-emerald-400">₹{inv.grandTotal.toLocaleString()}</td>
                  <td className="py-3 px-3 text-right">
                    <button
                      type="button"
                      id={`print-tax-pdf-${inv.id}`}
                      data-testid={`print-tax-pdf-${inv.id}`}
                      onClick={() => printInvoice(inv)}
                      className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/70 dark:hover:bg-blue-900 text-blue-700 dark:text-blue-300 font-bold rounded-lg text-xs transition-colors cursor-pointer inline-flex items-center gap-1.5 active:scale-95"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print Tax PDF</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Invoice Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
                Issue Statutory GST Tax Invoice
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateInvoice} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Customer / Guest / Corporate Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Eleanor Vance / Acme Corp"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Customer GSTIN (Optional B2B)</label>
                <input
                  type="text"
                  placeholder="e.g. 29ABCDE1234F1Z5"
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono uppercase"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Invoice Category</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-medium"
                  >
                    <option value="ROOM_FOLIO">Hotel Room Stay Folio (12% GST)</option>
                    <option value="RESTAURANT">F&B Dining & Room Service (5% GST)</option>
                    <option value="BANQUET">Banquet & Event Order (18% GST)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Net Taxable Amount (₹) *</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={subtotal}
                    onChange={(e) => setSubtotal(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white font-mono"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl space-y-1">
                <div className="flex justify-between text-slate-500">
                  <span>Net Taxable:</span>
                  <span className="font-mono">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>GST Breakup (CGST + SGST):</span>
                  <span className="font-mono">
                    ₹{((subtotal * (type === 'RESTAURANT' ? 0.05 : 0.12))).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-slate-900 dark:text-white border-t pt-1 dark:border-slate-800">
                  <span>Estimated Total:</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400">
                    ₹{((subtotal * (1 + (type === 'RESTAURANT' ? 0.05 : 0.12)))).toLocaleString()}
                  </span>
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
                  Generate Tax Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Invoice Print Preview Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  STATUTORY TAX INVOICE
                </span>
                <h3 className="font-bold text-base text-slate-900 dark:text-white mt-1">
                  AURAStays Luxury Hotels & Resorts
                </h3>
              </div>
              <button onClick={() => setSelectedInvoice(null)} className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Invoice Number:</span>
                <strong className="font-mono text-slate-900 dark:text-white">{selectedInvoice.invoiceNumber}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date of Supply:</span>
                <span className="font-mono text-slate-800 dark:text-slate-200">{selectedInvoice.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Customer Name:</span>
                <strong className="text-slate-900 dark:text-white">{selectedInvoice.customerName}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">GSTIN / Tax ID:</span>
                <span className="font-mono text-slate-800 dark:text-slate-200">{selectedInvoice.gstin || 'B2C Retail Customer'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Category:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedInvoice.type}</span>
              </div>
            </div>

            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200 dark:border-emerald-800 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-emerald-950 dark:text-emerald-200">Taxable Net Amount:</span>
                <span className="font-mono font-bold">₹{selectedInvoice.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-950 dark:text-emerald-200">Central GST (CGST):</span>
                <span className="font-mono">₹{selectedInvoice.cgst.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-950 dark:text-emerald-200">State GST (SGST):</span>
                <span className="font-mono">₹{selectedInvoice.sgst.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-emerald-200 dark:border-emerald-800 text-sm font-bold text-emerald-950 dark:text-emerald-200">
                <span>Total Invoice Value:</span>
                <span className="font-mono text-emerald-700 dark:text-emerald-400">₹{selectedInvoice.grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                onClick={() => {
                  window.print();
                  setSelectedInvoice(null);
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>Print PDF Invoice</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
