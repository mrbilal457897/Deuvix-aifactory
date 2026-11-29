const fs = require('fs');

// 1. Fix layout.tsx - add CSS deferral script and reduce fonts
let content = fs.readFileSync('src/app/layout.tsx', 'utf8');

// Add CSS deferral script after the theme script block
const oldBlock = `        </Script>
        {/* Flash-of-unstyled-logo guard`;

const newBlock = `        </Script>
        {/* Defer CSS loading to avoid render-blocking: load as print media, then apply on load. */}
        <Script strategy="afterInteractive">
          {(function(){var links=document.querySelectorAll('link[rel="stylesheet"]');links.forEach(function(l){if(l.media!=='print'){l.media='print';l.onload=function(){this.media='all';}}});})();}
        </Script>
        {/* Flash-of-unstyled-logo guard`;

if (!content.includes(insertPoint)) {
  console.error('Could not find insertion point in layout.tsx');
  process.exit(1);
}
content = content.replace(insertPoint, insertPoint + '\n        ' + cssDeferralBlock);

fs.writeFileSync('src/app/layout.tsx', newContent);
console.log('CSS deferral script added to layout.tsx');

// 2. Reduce raleway font weights
const ralewayOld = 'const raleway = Raleway({\n  weight: ["200", "300", "600", "700", "800"],';
const ralewayNew = 'const raleway = Raleway({\n  weight: ["400", "700"],';

if (!content.includes(ralewayOld)) {
  console.error('Could not find raleway font config');
  process.exit(1);
}
content = content.replace(ralewayOld, ralewayNew);
fs.writeFileSync('src/app/layout.tsx', content);
console.log('Reduced raleway font weights');

console.log('All layout.tsx changes applied successfully');