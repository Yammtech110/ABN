/**
 * Writes public/legal/*.html and public/delete-account/index.html from legalContent.ts
 * Run: npx tsx scripts/generate-legal-html.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DELETE_ACCOUNT_PATH,
  LEGAL_DOCS,
  LEGAL_EFFECTIVE_DATE,
  LEGAL_PATHS,
  LegalBlock,
  LegalDocId,
  SUPPORT_EMAIL,
  SUPPORT_LOCATION,
  SUPPORT_PHONE,
} from '../src/data/legalContent';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const legalDir = join(root, 'public', 'legal');

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function linkify(text: string): string {
  const escaped = escapeHtml(text);
  return escaped
    .replaceAll(
      escapeHtml(SUPPORT_EMAIL),
      `<a href="mailto:${SUPPORT_EMAIL}">${escapeHtml(SUPPORT_EMAIL)}</a>`,
    )
    .replaceAll(
      escapeHtml(SUPPORT_PHONE),
      `<a href="tel:+15713689413">${escapeHtml(SUPPORT_PHONE)}</a>`,
    )
    .replace(
      /(https?:\/\/[^\s<]+)/g,
      '<a href="$1">$1</a>',
    );
}

function renderBlocks(blocks: LegalBlock[]): string {
  return blocks
    .map((block) => {
      if ('p' in block) return `<p>${linkify(block.p)}</p>`;
      return `<ul>${block.ul.map((item) => `<li>${linkify(item)}</li>`).join('')}</ul>`;
    })
    .join('\n');
}

function pageShell(title: string, body: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)} — ABN</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #0D0906; color: #F4E3D7; margin: 0 auto; padding: 24px; max-width: 720px; line-height: 1.55; }
    h1 { color: #FFA048; font-size: 1.4rem; }
    h2 { color: #fff; font-size: 1rem; margin: 1.2rem 0 0.4rem; }
    p, li { color: #CFCFCF; font-size: 0.95rem; }
    ul { padding-left: 1.2rem; }
    a { color: #FFA048; }
    .meta { color: #888; font-size: 0.85rem; }
    nav a { margin-right: 0.75rem; }
  </style>
</head>
<body>
${body}
</body>
</html>
`;
}

mkdirSync(legalDir, { recursive: true });

const nav = `<p><a href="/legal/index.html">All policies</a> · <a href="/">ABN app</a></p>`;

for (const [id, path] of Object.entries(LEGAL_PATHS) as [LegalDocId, string][]) {
  const doc = LEGAL_DOCS[id];
  const sections = doc.sections
    .map((s) => `<h2>${escapeHtml(s.heading)}</h2>\n${renderBlocks(s.blocks)}`)
    .join('\n');
  const html = pageShell(
    doc.title,
    `  <h1>${escapeHtml(doc.title)}</h1>
  <p class="meta">Ahlebait Network (ABN) · Effective ${escapeHtml(LEGAL_EFFECTIVE_DATE)}</p>
  ${sections}
  ${nav}`,
  );
  writeFileSync(join(root, 'public', path.replace(/^\//, '')), html);
}

const indexLinks = (Object.entries(LEGAL_PATHS) as [LegalDocId, string][])
  .map(([id, path]) => `<li><a href="${path}">${escapeHtml(LEGAL_DOCS[id].title)}</a></li>`)
  .join('\n');

writeFileSync(
  join(legalDir, 'index.html'),
  pageShell(
    'Legal & Help',
    `  <h1>Ahlebait Network — Legal &amp; Help</h1>
  <p class="meta">Effective ${escapeHtml(LEGAL_EFFECTIVE_DATE)}</p>
  <ul>
${indexLinks}
    <li><a href="${DELETE_ACCOUNT_PATH}">Delete your account</a></li>
  </ul>
  <p>Support: <a href="mailto:${SUPPORT_EMAIL}">${escapeHtml(SUPPORT_EMAIL)}</a> · ${escapeHtml(SUPPORT_PHONE)}</p>
  <p><a href="/">← Back to ABN</a></p>`,
  ),
);

writeFileSync(
  join(legalDir, 'disclaimers.html'),
  pageShell(
    'Business & Job Disclaimers',
    `  <h1>Business &amp; Job Disclaimers</h1>
  <p class="meta">This page has been split into two documents.</p>
  <ul>
    <li><a href="/legal/business-terms.html">Business &amp; Service Provider Terms</a></li>
    <li><a href="/legal/job-disclaimer.html">Job Disclaimer</a></li>
  </ul>
  ${nav}`,
  ),
);

const deleteDir = join(root, 'public', 'delete-account');
mkdirSync(deleteDir, { recursive: true });
writeFileSync(
  join(deleteDir, 'index.html'),
  pageShell(
    'Delete Your ABN Account',
    `  <h1>Delete Your ABN Account</h1>
  <p class="meta">Ahlebait Network (ABN) · Effective ${escapeHtml(LEGAL_EFFECTIVE_DATE)}</p>
  <p>You can permanently delete your ABN account in the app or by emailing us from the address on the account.</p>
  <h2>In the app</h2>
  <ol>
    <li>Open ABN and sign in.</li>
    <li>Go to <strong>Profile</strong> (Account).</li>
    <li>Tap <strong>Delete Account</strong>.</li>
    <li>Type <strong>DELETE</strong> to confirm.</li>
  </ol>
  <h2>By email</h2>
  <p>Send a request from your ABN account email to <a href="mailto:${SUPPORT_EMAIL}?subject=Delete%20ABN%20Account">${escapeHtml(SUPPORT_EMAIL)}</a> with the subject <strong>Delete ABN Account</strong>.</p>
  <p>Include your registered name and a short confirmation that you want the account permanently deleted.</p>
  <h2>What is deleted</h2>
  <ul>
    <li>Your user account and public profile.</li>
    <li>Associated business or service-provider listings.</li>
    <li>Associated personal data, deleted or anonymized as appropriate.</li>
    <li>User-generated content, deleted or anonymized where required.</li>
  </ul>
  <p>ABN may retain limited records where reasonably necessary for legal, security, fraud-prevention, tax, accounting, or dispute obligations.</p>
  <h2>Subscriptions</h2>
  <p>Deleting your ABN account does <strong>not</strong> automatically cancel an Apple App Store or Google Play subscription. Cancel the subscription in the applicable store first.</p>
  <h2>Contact</h2>
  <p>Ahlebait Network (ABN)<br/>${escapeHtml(SUPPORT_LOCATION)}<br/>
  Phone: <a href="tel:+15713689413">${escapeHtml(SUPPORT_PHONE)}</a><br/>
  Email: <a href="mailto:${SUPPORT_EMAIL}">${escapeHtml(SUPPORT_EMAIL)}</a></p>
  ${nav}`,
  ),
);
writeFileSync(join(root, 'public', 'delete-account.html'), readFileSync(join(deleteDir, 'index.html')));

console.log('Wrote public/legal/*.html and public/delete-account/index.html');
