import { RestaurantOrder } from '../types';

/**
 * Generates and prints an isolated, professional hotel GST food bill / KOT invoice.
 * Uses a dedicated hidden iframe so that ONLY the bill is sent to the printer,
 * completely excluding the website screen, dark mode backgrounds, or navigation chrome.
 */
export function printRestaurantBill(order: RestaurantOrder) {
  const now = new Date(order.createdAt || Date.now());
  const formattedDate = now.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const formattedTime = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const isRoomService = order.serviceType === 'ROOM_SERVICE';

  const billHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>AURAStays GST Bill - ${order.id}</title>
  <style>
    @page {
      size: 80mm auto; /* Standard POS thermal or compact receipt page */
      margin: 4mm 5mm 6mm 5mm;
    }
    @media print {
      body {
        margin: 0;
        padding: 0;
        background: #ffffff !important;
        color: #000000 !important;
      }
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Courier New", monospace;
      color: #0f172a;
      background: #ffffff;
      font-size: 11px;
      line-height: 1.35;
      padding: 6px;
      max-width: 320px;
      margin: 0 auto;
    }
    .receipt-container {
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 12px 14px;
      background: #ffffff;
    }
    .header {
      text-align: center;
      border-bottom: 1px dashed #64748b;
      padding-bottom: 8px;
      margin-bottom: 8px;
    }
    .hotel-name {
      font-size: 15px;
      font-weight: 800;
      letter-spacing: -0.3px;
      color: #0f172a;
      text-transform: uppercase;
      margin: 0;
    }
    .outlet-name {
      font-size: 10px;
      font-weight: 600;
      color: #475569;
      margin-top: 1px;
    }
    .gstin {
      font-size: 9px;
      font-family: monospace;
      color: #64748b;
      margin-top: 2px;
    }
    .tax-badge {
      display: inline-block;
      font-size: 9px;
      font-weight: 800;
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      padding: 2px 6px;
      border-radius: 4px;
      margin-top: 4px;
      text-transform: uppercase;
    }
    .meta-grid {
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      margin-bottom: 6px;
      padding-bottom: 6px;
      border-bottom: 1px dashed #cbd5e1;
    }
    .meta-col {
      line-height: 1.4;
    }
    .dest-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 5px 8px;
      margin-bottom: 8px;
      font-size: 10px;
    }
    .dest-title {
      font-weight: 800;
      color: #1e293b;
      font-size: 11px;
    }
    .items-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 10.5px;
      margin-bottom: 8px;
    }
    .items-table th {
      text-align: left;
      border-bottom: 1px solid #94a3b8;
      padding: 4px 0;
      font-size: 9px;
      text-transform: uppercase;
      color: #475569;
    }
    .items-table td {
      padding: 4px 0;
      border-bottom: 1px dotted #e2e8f0;
      vertical-align: top;
    }
    .qty-col {
      width: 28px;
      font-weight: 700;
      text-align: left;
    }
    .price-col {
      text-align: right;
      width: 52px;
      font-family: monospace;
      font-weight: 700;
    }
    .item-desc {
      font-weight: 600;
      color: #0f172a;
    }
    .item-station {
      font-size: 8.5px;
      color: #64748b;
      display: block;
    }
    .totals-box {
      border-top: 1px dashed #64748b;
      padding-top: 6px;
      margin-top: 4px;
      font-size: 10px;
    }
    .calc-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 3px;
      color: #334155;
    }
    .calc-row.grand-total {
      border-top: 1px solid #0f172a;
      border-bottom: 1px solid #0f172a;
      padding: 4px 0;
      margin-top: 4px;
      font-size: 13px;
      font-weight: 800;
      color: #0f172a;
    }
    .payment-badge {
      margin-top: 8px;
      padding: 4px 6px;
      background: #f1f5f9;
      border-radius: 4px;
      font-size: 9.5px;
      text-align: center;
      font-weight: 700;
      color: #1e293b;
    }
    .notes-box {
      margin-top: 6px;
      font-size: 9px;
      font-style: italic;
      color: #475569;
      background: #fffbeb;
      border: 1px solid #fef3c7;
      padding: 4px 6px;
      border-radius: 4px;
    }
    .signature-area {
      margin-top: 16px;
      padding-top: 8px;
      border-top: 1px dotted #cbd5e1;
      display: flex;
      justify-content: space-between;
      font-size: 8.5px;
      color: #64748b;
    }
    .footer {
      text-align: center;
      font-size: 8.5px;
      color: #64748b;
      margin-top: 12px;
      border-top: 1px dashed #cbd5e1;
      padding-top: 6px;
    }
  </style>
</head>
<body>
  <div class="receipt-container">
    <!-- Header -->
    <div class="header">
      <div class="hotel-name">AURAStays Resort & Spa</div>
      <div class="outlet-name">
        ${isRoomService ? 'In-Room Dining (Room Service)' : 'The Spice Pavilion • Main Dining'}
      </div>
      <div class="gstin">GSTIN: 36AAAAA0000A1Z5 • FSSAI: 10019042000123</div>
      <div class="tax-badge">TAX INVOICE / GUEST BILL</div>
    </div>

    <!-- Meta Details -->
    <div class="meta-grid">
      <div class="meta-col">
        <div><strong>Bill #:</strong> ${order.id}</div>
        <div><strong>KOT #:</strong> ${order.kotNumber}</div>
      </div>
      <div class="meta-col" style="text-align: right;">
        <div><strong>Date:</strong> ${formattedDate}</div>
        <div><strong>Time:</strong> ${formattedTime}</div>
      </div>
    </div>

    <!-- Service Destination Box -->
    <div class="dest-box">
      ${
        isRoomService
          ? `<div class="dest-title">🛎️ ROOM SERVICE • ROOM ${order.roomNumber || '101'}</div>
             <div>Guest: <strong>${order.guestName || 'In-House Guest'}</strong></div>
             <div>Settlement: <strong>Room Folio Billing</strong></div>`
          : `<div class="dest-title">🍽️ DINE-IN • TABLE ${order.tableNumber || 'T-01'}</div>
             <div>Guest: <strong>${order.guestName || 'Walk-In Guest'}</strong></div>
             <div>Settlement: <strong>${order.paymentMethod || 'Direct Cash/Card'}</strong></div>`
      }
    </div>

    <!-- Items Table -->
    <table class="items-table">
      <thead>
        <tr>
          <th class="qty-col">QTY</th>
          <th>ITEM / PREP</th>
          <th class="price-col">AMOUNT</th>
        </tr>
      </thead>
      <tbody>
        ${order.items
          .map(
            (item) => `
          <tr>
            <td class="qty-col">${item.quantity}x</td>
            <td>
              <span class="item-desc">${item.name}</span>
              <span class="item-station">${item.station}</span>
            </td>
            <td class="price-col">₹${(item.price * item.quantity).toFixed(2)}</td>
          </tr>`
          )
          .join('')}
      </tbody>
    </table>

    <!-- Financials & GST -->
    <div class="totals-box">
      <div class="calc-row">
        <span>Items Subtotal:</span>
        <span style="font-family: monospace;">₹${order.subtotal.toFixed(2)}</span>
      </div>
      <div class="calc-row">
        <span>CGST (2.5%):</span>
        <span style="font-family: monospace;">₹${order.cgst.toFixed(2)}</span>
      </div>
      <div class="calc-row">
        <span>SGST (2.5%):</span>
        <span style="font-family: monospace;">₹${order.sgst.toFixed(2)}</span>
      </div>
      <div class="calc-row" style="font-weight: 700; color: #1e293b;">
        <span>Total Tax (5.0% GST):</span>
        <span style="font-family: monospace;">₹${order.totalGst.toFixed(2)}</span>
      </div>

      <div class="calc-row grand-total">
        <span>NET PAYABLE:</span>
        <span style="font-family: monospace;">₹${order.grandTotal.toFixed(2)}</span>
      </div>
    </div>

    <!-- Payment Badge -->
    <div class="payment-badge">
      ${
        order.paymentMethod === 'FOLIO'
          ? `POSTED TO ROOM ${order.roomNumber || '101'} FOLIO • TO BE SETTLED AT CHECKOUT`
          : `PAID VIA ${order.paymentMethod} • THANK YOU`
      }
    </div>

    ${
      order.notes
        ? `<div class="notes-box"><strong>Instructions:</strong> ${order.notes}</div>`
        : ''
    }

    <!-- Signature Area -->
    <div class="signature-area">
      <div>Server / Dispatch: ________________</div>
      <div>Guest Signature: ________________</div>
    </div>

    <!-- Footer -->
    <div class="footer">
      Thank you for dining with AURAStays!<br>
      For guest assistance, dial <strong>0</strong> from your room phone.
    </div>
  </div>
</body>
</html>`;

  // Create isolated invisible iframe to avoid printing screen/dark dashboard
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.style.visibility = 'hidden';

  document.body.appendChild(iframe);

  const doc = iframe.contentWindow?.document;
  if (!doc) {
    document.body.removeChild(iframe);
    return;
  }

  doc.open();
  doc.write(billHtml);
  doc.close();

  // Wait for resources to load, print ONLY the bill, then remove iframe
  setTimeout(() => {
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    setTimeout(() => {
      if (document.body.contains(iframe)) {
        document.body.removeChild(iframe);
      }
    }, 1500);
  }, 250);
}
