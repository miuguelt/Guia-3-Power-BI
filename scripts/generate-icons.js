const fs = require('fs');
const path = require('path');

// SVG base con el logo NovaTech (N amarillo)
const generateSVG = (size) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#F59E0B;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#D97706;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="128" fill="url(#grad)"/>
  <text x="256" y="340" font-family="Inter, system-ui, sans-serif" font-size="280" font-weight="900" fill="white" text-anchor="middle">N</text>
</svg>`;

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const publicDir = path.join(__dirname, '..', 'public');

console.log('Generando iconos PWA...');

sizes.forEach(size => {
  const svg = generateSVG(size);
  const filename = path.join(publicDir, `icon-${size}x${size}.svg`);
  fs.writeFileSync(filename, svg);
  console.log(`✓ icon-${size}x${size}.svg`);
});

console.log('\nIconos generados en /public/');
console.log('Nota: Para producción, convierte estos SVG a PNG usando:');
console.log('  npx svg2png public/icon-*.svg --output=public/');
