const fs = require('fs');
const content = fs.readFileSync('src/app/layout.tsx', 'utf8');

// Insert CSS deferral script right after the theme script's closing </Script>
const insertPoint = '        </Script>\r\n        {/* Site-wide structured data \u2014 server-rendered so crawlers see it in the raw HTML. */}';

if (!content.includes(insertPoint)) {
  console.error('Could not find insertion point');
  process.exit(1);
}

// Build the CSS deferral script using plain string concatenation
const cssDeferralLine1 = '        {/* Defer CSS loading to avoid render-blocking: load as print media, then apply on load. */}';
const cssDeferralLine2 = '        <Script strategy="afterInteractive">';
const cssDeferralLine3 = '          {(function(){var links=document.querySelectorAll(\'link[rel="stylesheet"]\');links.forEach(function(l){if(l.media!==\'print\'){l.media=\'print\';l.onload=function(){this.media=\'all\';}}});})();}';
const cssDeferralLine4 = '        </Script>';

const cssDeferralBlock = [cssDeferralLine1, cssDeferralLine2, cssDeferralLine3, cssDeferralLine4].join('\n');

const newContent = content.replace(insertPoint, insertPoint + '\n        ' + cssDeferralBlock);

fs.writeFileSync('src/app/layout.tsx', newContent);
console.log('CSS deferral script added successfully');