// PDF aus einer HTML-Vorlage erzeugen: node scripts/arbeitsblatt-pdf.cjs <quelle.html> <ziel.pdf>
// Beispiel: node scripts/arbeitsblatt-pdf.cjs $PWD/materialien/ki-treppe-arbeitsblatt.html $PWD/public/blog/ki-treppe-arbeitsblatt.pdf
const { chromium } = require('playwright');
(async () => {
  const [src, out, shots] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + src); await p.waitForLoadState('networkidle');
  await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="font-size:8px;width:100%;text-align:center;font-family:sans-serif">Meine KI-Treppe · Arbeitsblatt · Seite <span class="pageNumber"></span> von <span class="totalPages"></span></div>' });
  await b.close();
})();
