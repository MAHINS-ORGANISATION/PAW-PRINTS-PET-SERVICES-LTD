import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Alert, Platform } from 'react-native';

import {
  APP_NAME,
  COMPANY_EMAIL,
  LEGAL_NAME,
  PDF_THANK_YOU,
  SECTOR,
  WELCOME_MESSAGE,
} from '@/constants/company';
import type { OrderLine } from '@/types/order';
import type { UserProfile } from '@/types/profile';

const escapeHtml = (text: string): string => {
  if (!text) return '';
  const map: { [key: string]: string } = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m] ?? m);
};

const refNo = (prefix: string) => {
  const d = new Date();
  return `${prefix}-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${String(d.getTime()).slice(-4)}`;
};

const unitOf = (l: OrderLine) => escapeHtml(l.unit?.trim() || 'ea');

const linesToRows = (lines: OrderLine[]) =>
  lines
    .map(
      (l, i) => `
      <tr>
        <td style="padding:6px 0;border-bottom:1px solid #e8e0d6;">${i + 1}</td>
        <td style="padding:6px 0;border-bottom:1px solid #e8e0d6;">${escapeHtml(l.kind === 'product' ? 'Product' : 'Service')}</td>
        <td style="padding:6px 0;border-bottom:1px solid #e8e0d6;">${escapeHtml(l.name)}</td>
        <td style="padding:6px 0;border-bottom:1px solid #e8e0d6;">${escapeHtml(l.quantity)}</td>
        <td style="padding:6px 0;border-bottom:1px solid #e8e0d6;">${unitOf(l)}</td>
        <td style="padding:6px 0;border-bottom:1px solid #e8e0d6;">${escapeHtml(l.detail ?? '—')}</td>
      </tr>`
    )
    .join('');

export async function shareOrderPdf(params: {
  profile: UserProfile;
  lines: OrderLine[];
  orderNotes: string;
}): Promise<void> {
  const { profile, lines, orderNotes } = params;
  const generatedAt = new Date();
  const formattedDate = escapeHtml(
    generatedAt.toLocaleString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  );
  const reference = refNo('P3');
  const notesBlock = orderNotes.trim()
    ? `<div class="notes">${escapeHtml(orderNotes).replace(/\n/g, '<br>')}</div>`
    : '';

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${APP_NAME} — Order</title>
  <style>
    * { margin:0; padding:0; box-sizing:border-box; }
    @page { margin: 15mm; size: A4; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      color: #1a1814;
      background: #fffdf9;
      line-height: 1.5;
      font-size: 11px;
    }
    .header-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
      padding-bottom: 14px;
      border-bottom: 2px solid #0f4c5c;
      margin-bottom: 16px;
    }
    h1 { font-size: 22px; color: #0f4c5c; font-weight: 700; }
    .sub { color: #6a5344; font-size: 9px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600; margin-top: 4px; }
    .meta {
      min-width: 200px;
      background: #f3ebe4;
      border: 1px solid #d9cfc4;
      border-radius: 8px;
      padding: 10px 12px;
    }
    .meta-row { display:flex; justify-content:space-between; margin-bottom:6px; gap:8px; }
    .meta-row:last-child { margin-bottom:0; }
    .m-label { font-size:8px; font-weight:600; color: #3d4f55; text-transform: uppercase; }
    .m-val { font-size:10px; font-weight:700; color: #0f4c5c; text-align:right; }
    h2 { font-size: 15px; color: #1a1814; margin: 18px 0 8px; font-weight: 600; }
    p { color: #3d3830; font-size: 10.5px; line-height: 1.55; }
    .card {
      border: 1px solid #e0d6ce;
      border-radius: 10px;
      padding: 14px 16px;
      margin-top: 12px;
      background: #fffefa;
    }
    .card h3 {
      font-size: 12px; color: #0f4c5c; font-weight: 600;
      border-bottom: 1px solid #e0d6ce; padding-bottom: 8px; margin-bottom: 10px;
    }
    table { width: 100%; border-collapse: collapse; font-size: 10px; }
    th { text-align: left; color: #5c534a; font-size: 8px; text-transform: uppercase; padding-bottom: 6px; }
    .footer {
      margin-top: 22px; padding-top: 12px; border-top: 1px solid #e0d6ce;
      text-align: center; color: #6a5344; font-size: 9px; line-height: 1.45;
    }
    .profile-foot {
      display: flex; gap: 12px; margin-top: 8px; align-items: center;
    }
    .emoji { font-size: 28px; }
    .notes {
      background: #fff3e0;
      border-left: 3px solid #c67b4e;
      padding: 10px 12px;
      font-size: 10px; margin-top: 8px; line-height: 1.5; color: #3d2e1f;
    }
  </style>
</head>
<body>
  <div class="header-top">
    <div>
      <h1>${escapeHtml(LEGAL_NAME)}</h1>
      <div class="sub">${escapeHtml(APP_NAME)} · ${escapeHtml(SECTOR)}</div>
    </div>
    <div class="meta">
      <div class="meta-row"><span class="m-label">Reference</span><span class="m-val">${escapeHtml(reference)}</span></div>
      <div class="meta-row"><span class="m-label">Prepared on</span><span class="m-val">${formattedDate}</span></div>
    </div>
  </div>

  <h2>Welcome</h2>
  <p>${escapeHtml(WELCOME_MESSAGE)}</p>

  <div class="card">
    <h3>Company information</h3>
    <p><strong>Legal name:</strong> ${escapeHtml(LEGAL_NAME)}</p>
    <p style="margin-top:4px"><strong>Trade focus:</strong> ${escapeHtml(SECTOR)}</p>
    <p style="margin-top:4px"><strong>Enquiries email:</strong> ${escapeHtml(COMPANY_EMAIL)}</p>
  </div>

  <h2>Order summary</h2>
  <div class="card" style="margin-top:0">
    <h3>Requested lines</h3>
    <table>
      <thead>
        <tr>
          <th>#</th><th>Type</th><th>Description</th><th>Qty</th><th>Unit</th><th>Line notes</th>
        </tr>
      </thead>
      <tbody>
        ${lines.length ? linesToRows(lines) : '<tr><td colspan="6" style="padding:8px 0">No line items (please add before confirming).</td></tr>'}
      </tbody>
    </table>
    ${notesBlock}
  </div>

  <h2>Thank you</h2>
  <p>${escapeHtml(PDF_THANK_YOU)}</p>

  <div class="card">
    <h3>Order placed by (profile on device)</h3>
    <div class="profile-foot">
      <div class="emoji">${escapeHtml(profile.avatarEmoji || '🧑')}</div>
      <div>
        <p><strong>${escapeHtml(profile.displayName || '—')}</strong></p>
        <p style="margin-top:2px">Email: ${escapeHtml(profile.email || '—')}</p>
        <p style="margin-top:2px">Phone: ${escapeHtml(profile.phone || '—')}</p>
        <p style="margin-top:2px">Company: ${escapeHtml(profile.company || '—')}</p>
        <p style="margin-top:2px">Address: ${escapeHtml(profile.addressLine || '—')}</p>
      </div>
    </div>
  </div>

  <div class="footer">
    <p>Generated from ${escapeHtml(APP_NAME)}. This document was created on your device. Pricing and commercial terms are agreed outside the app.</p>
  </div>
</body>
</html>`;

  const printOptions = {
    html,
    base64: Platform.OS === 'web',
    width: 595,
    height: 842,
  } satisfies Parameters<typeof Print.printToFileAsync>[0];

  const result = await Print.printToFileAsync(printOptions);

  if (Platform.OS === 'web' && result.base64 && typeof document !== 'undefined') {
    const link = document.createElement('a');
    link.href = `data:application/pdf;base64,${result.base64}`;
    link.download = `P3_Services_order_${new Date().toISOString().split('T')[0]}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    Alert.alert('Success', 'PDF download started');
    return;
  }

  try {
    const canShare = await Sharing.isAvailableAsync();
    if (canShare) {
      await Sharing.shareAsync(result.uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Save or share your order PDF',
        UTI: 'com.adobe.pdf',
      });
    } else {
      Alert.alert('PDF ready', `Saved on device: ${result.uri}`);
    }
  } catch (shareErr) {
    const msg = shareErr instanceof Error ? shareErr.message : 'Sharing was interrupted.';
    Alert.alert('PDF created', `Your PDF was generated, but sharing did not complete. ${msg}`);
  }
}
