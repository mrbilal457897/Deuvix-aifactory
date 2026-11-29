const fs = require('fs');
let content = fs.readFileSync('src/app/layout.tsx', 'utf8');

// 1. Add CSS deferral script after the theme script
const oldJs = `</Script>
        {/* Flash-of-unstyled-logo guard`;
const newBlock = `</Script>
        {/* Defer CSS loading to avoid render-blocking: load as print media, then apply on load. */}
        <Script strategy="afterInteractive">
          {(function(){var links=document.querySelectorAll('link[rel="stylesheet"]');links.forEach(function(l){if(l.media!=='print'){l.media='print';l.onload=function(){this.media='all';}}});})();}
        </Script>
        {/* Flash-of-unstyled-logo guard`;

if (!content.includes(oldJs)) {
  console.error('Could not find insertion point in layout.tsx');
  process.exit(1);
}
content = content.replace(oldJs, newBlock);

// 2. Reduce raleway font weights from 5 to 2
const oldFonts = 'const raleway = Raleway({\n  weight: ["200", "300", "600", "700", "800"],';
const newFonts = 'const raleway = Raleway({\n  weight: ["400", "700"],';

if (!content.includes(oldFonts)) {
  console.error('Could not find raleway font config');
  process.exit(1);
}
content = content.replace(oldFonts, newFonts);

fs.writeFileSync('src/app/layout.tsx', content);
console.log('layout.tsx updated successfully');
console.log('- Added CSS deferral script');
console.log('- Reduced raleway weights to 400,700');