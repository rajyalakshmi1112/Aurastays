import { ReceptionBookingRecord } from '../types';

/**
 * Generates and triggers high-contrast, professional hotel room booking voucher printout.
 * Uses an isolated hidden iframe to guarantee exact 1-page A4 printing without multi-page spills,
 * modal dialog chrome, or dark-mode color washouts.
 */
export function printBookingVoucher(booking: ReceptionBookingRecord) {
  // Format current date & time
  const now = new Date();
  const printTimestamp = now.toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const isMember = booking.customerType === 'MEMBERSHIP';
  const memberLabel = isMember
    ? `Membership Loyalty (${booking.membershipId || 'Registered'}${booking.membershipTier ? ` • ${booking.membershipTier}` : ''})`
    : 'New Customer (Direct Intake)';

  const formattedInTime = booking.inTime || '14:00';
  const formattedOutTime = booking.outTime || '11:00';

  const voucherHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>AURAStays Booking Voucher - ${booking.bookingRef}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 12mm 15mm 12mm 15mm;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      font-size: 12px;
      line-height: 1.45;
    }
    .voucher-card {
      border: 2px solid #0f172a;
      border-radius: 10px;
      padding: 24px 28px;
      background: #ffffff;
      max-width: 720px;
      margin: 0 auto;
    }
    /* Header Section */
    .header-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 16px;
      border-bottom: 2px solid #0f172a;
      padding-bottom: 14px;
    }
    .brand-title {
      font-size: 22px;
      font-weight: 800;
      letter-spacing: -0.5px;
      color: #064e3b;
      margin: 0;
      line-height: 1.1;
    }
    .brand-subtitle {
      font-size: 11px;
      font-weight: 600;
      color: #475569;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-top: 2px;
    }
    .property-meta {
      font-size: 10px;
      color: #64748b;
      margin-top: 4px;
      line-height: 1.35;
    }
    .voucher-badge-box {
      text-align: right;
      vertical-align: top;
    }
    .doc-title {
      font-size: 14px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #0f172a;
      margin-bottom: 4px;
    }
    .ref-pill {
      display: inline-block;
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      padding: 4px 10px;
      border-radius: 6px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 13px;
      font-weight: 700;
      color: #0f172a;
    }
    .status-badge {
      display: inline-block;
      margin-top: 6px;
      background: #ecfdf5;
      color: #065f46;
      border: 1px solid #a7f3d0;
      padding: 3px 8px;
      border-radius: 9999px;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    /* Key Value Grid */
    .section-title {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: #475569;
      margin: 14px 0 6px 0;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 4px;
    }
    .info-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 12px;
    }
    .info-table td {
      padding: 6px 8px;
      vertical-align: top;
      border-bottom: 1px solid #f1f5f9;
    }
    .info-label {
      width: 25%;
      font-size: 10.5px;
      color: #64748b;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.3px;
    }
    .info-value {
      width: 25%;
      font-size: 12px;
      color: #0f172a;
      font-weight: 700;
    }
    .info-highlight {
      color: #047857;
      font-weight: 800;
    }
    .time-chip {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px;
      font-weight: 800;
    }

    /* Financial Summary Box */
    .tariff-box {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 12px 16px;
      margin: 14px 0;
    }
    .tariff-table {
      width: 100%;
      border-collapse: collapse;
    }
    .tariff-table td {
      padding: 4px 0;
      font-size: 12px;
    }
    .total-row td {
      border-top: 1.5px solid #0f172a;
      padding-top: 8px;
      font-size: 15px;
      font-weight: 800;
      color: #064e3b;
    }

    /* Terms & Policies */
    .policies {
      background: #ffffff;
      border: 1px dashed #cbd5e1;
      border-radius: 6px;
      padding: 10px 14px;
      margin: 14px 0;
      font-size: 9.5px;
      color: #475569;
      line-height: 1.4;
    }
    .policies ol {
      margin: 4px 0 0 16px;
      padding: 0;
    }
    .policies li {
      margin-bottom: 2px;
    }

    /* Signature Blocks */
    .sign-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 26px;
      padding-top: 10px;
    }
    .sign-table td {
      width: 50%;
      vertical-align: bottom;
      padding: 0 16px;
    }
    .sign-line {
      border-top: 1px solid #0f172a;
      padding-top: 4px;
      font-size: 10.5px;
      font-weight: 600;
      color: #334155;
      text-align: center;
    }
    .sign-role {
      font-size: 9px;
      color: #64748b;
      text-align: center;
    }

    /* Footer & Barcode */
    .footer-section {
      margin-top: 18px;
      padding-top: 10px;
      border-top: 1px solid #e2e8f0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 9px;
      color: #94a3b8;
    }
    .barcode {
      font-family: "Courier New", Courier, monospace;
      letter-spacing: 4px;
      font-size: 14px;
      font-weight: 900;
      color: #1e293b;
    }
  </style>
</head>
<body>
  <div class="voucher-card">
    <!-- Header -->
    <table class="header-table">
      <tr>
        <td style="vertical-align: top;">
          <h1 class="brand-title">AURAStays Resort & Spa</h1>
          <div class="brand-subtitle">Luxury Hospitality & POS Platform</div>
          <div class="property-meta">
            100 Marina Bay Boulevard, Oceanfront Enclave • Phone: +91 98765 43210<br>
            Email: reservations@aurastays.com • GSTIN: 29AAACA0123M1Z • Property ID: PROP-01
          </div>
        </td>
        <td class="voucher-badge-box">
          <div class="doc-title">Room Booking Slip</div>
          <div class="ref-pill">${booking.bookingRef}</div>
          <div>
            <span class="status-badge">Confirmed • FIFO Priority #1</span>
          </div>
        </td>
      </tr>
    </table>

    <!-- Guest Information Section -->
    <div class="section-title">1. Guest & Customer Registration</div>
    <table class="info-table">
      <tr>
        <td class="info-label">Customer Name:</td>
        <td class="info-value" style="font-size: 13px;">${booking.customerName}</td>
        <td class="info-label">Customer Category:</td>
        <td class="info-value info-highlight">${memberLabel}</td>
      </tr>
      <tr>
        <td class="info-label">Mobile Phone:</td>
        <td class="info-value">${booking.customerPhone || 'Not Provided'}</td>
        <td class="info-label">Email Address:</td>
        <td class="info-value">${booking.customerEmail || 'counter.intake@aurastays.com'}</td>
      </tr>
      <tr>
        <td class="info-label">Allocation Engine:</td>
        <td class="info-value">Strict FIFO Priority Queue</td>
        <td class="info-label">Queue Timestamp:</td>
        <td class="info-value" style="font-size: 10.5px;">${new Date(booking.requestTimestamp).toLocaleString()}</td>
      </tr>
    </table>

    <!-- Stay & Room Schedule Section -->
    <div class="section-title">2. Stay Schedule & Room Allocation</div>
    <table class="info-table">
      <tr>
        <td class="info-label">Allocated Room:</td>
        <td class="info-value" style="font-size: 13px; color: #047857;">Room ${booking.roomNumber}</td>
        <td class="info-label">Room Type:</td>
        <td class="info-value">${booking.roomType} (${booking.roomName})</td>
      </tr>
      <tr>
        <td class="info-label">Booking Date:</td>
        <td class="info-value" style="font-size: 13px;">${booking.bookingDate}</td>
        <td class="info-label">Session Slot:</td>
        <td class="info-value">${booking.timeSlotLabel}</td>
      </tr>
      <tr style="background: #f8fafc;">
        <td class="info-label" style="color: #1e40af;">In Time (Check-In):</td>
        <td class="info-value time-chip" style="color: #1d4ed8; font-size: 13px;">${formattedInTime}</td>
        <td class="info-label" style="color: #b45309;">Out Time (Check-Out):</td>
        <td class="info-value time-chip" style="color: #b45309; font-size: 13px;">${formattedOutTime}</td>
      </tr>
    </table>

    <!-- Financial Tariff Summary -->
    <div class="tariff-box">
      <table class="tariff-table">
        <tr>
          <td style="color: #475569;">12-Hour Room Stay Tariff (Strict FIFO Guaranteed)</td>
          <td style="text-align: right; font-weight: 700;">₹${Number(booking.rate || 1000).toFixed(2)}</td>
        </tr>
        <tr>
          <td style="color: #64748b; font-size: 11px;">Applicable Taxes (CGST / SGST Included)</td>
          <td style="text-align: right; color: #64748b;">₹0.00</td>
        </tr>
        <tr class="total-row">
          <td>Total Tariff Payable</td>
          <td style="text-align: right;">₹${Number(booking.rate || 1000).toFixed(2)}</td>
        </tr>
        <tr>
          <td colspan="2" style="font-size: 10px; color: #64748b; padding-top: 6px;">
            Billing Account: Room Folio FOL-${booking.roomNumber}-102 • Settle at Reception Counter / Checkout
          </td>
        </tr>
      </table>
    </div>

    <!-- Hotel Stay Policy -->
    <div class="policies">
      <strong>Important Terms & Check-In Conditions:</strong>
      <ol>
        <li><strong>Identity Proof:</strong> Valid government-issued photo ID (Passport / Aadhaar / Driver's License) is mandatory during check-in.</li>
        <li><strong>Strict Check-Out:</strong> Room slot must be vacated strictly by <strong>${formattedOutTime}</strong> to allow housekeeping prep for the next FIFO slot.</li>
        <li><strong>Strict FIFO Allocation:</strong> This reservation is allocated according to strict FIFO order and is non-transferable.</li>
        <li><strong>Incidental Charges:</strong> All dining, restaurant POS, laundry, and minibar orders will post directly to Room Folio FOL-${booking.roomNumber}.</li>
      </ol>
    </div>

    <!-- Guest & Duty Manager Signatures -->
    <table class="sign-table">
      <tr>
        <td>
          <div class="sign-line">Guest Signature</div>
          <div class="sign-role">I accept the stay terms & schedule</div>
        </td>
        <td>
          <div class="sign-line">Duty Receptionist / Front Desk Officer</div>
          <div class="sign-role">AURAStays Reception Desk • Verified</div>
        </td>
      </tr>
    </table>

    <!-- Footer & Verification Barcode -->
    <div class="footer-section">
      <div>
        <span class="barcode">||| | | |||| || | |||||| | |||</span><br>
        <span style="font-family: monospace; font-size: 9px; color: #475569;">*${booking.bookingRef}*</span>
      </div>
      <div style="text-align: right;">
        AURAStays Reception Management Engine &bull; Strict FIFO Verified<br>
        Printed on ${printTimestamp}
      </div>
    </div>
  </div>
</body>
</html>`;

  // Hidden IFrame print trigger (isolated, crisp, exact 1-page A4)
  try {
    let iframe = document.getElementById('aurastays-print-iframe') as HTMLIFrameElement;
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'aurastays-print-iframe';
      iframe.style.position = 'fixed';
      iframe.style.right = '0';
      iframe.style.bottom = '0';
      iframe.style.width = '0';
      iframe.style.height = '0';
      iframe.style.border = '0';
      iframe.style.visibility = 'hidden';
      document.body.appendChild(iframe);
    }

    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(voucherHtml);
      doc.close();

      setTimeout(() => {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      }, 350);
      return;
    }
  } catch (err) {
    console.warn('IFrame printing encountered an issue, falling back to popup window:', err);
  }

  // Fallback: Open clean popup window
  const printWindow = window.open('', '_blank', 'width=780,height=900');
  if (printWindow) {
    printWindow.document.open();
    printWindow.document.write(voucherHtml);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 400);
  } else {
    // Last resort fallback
    window.print();
  }
}
