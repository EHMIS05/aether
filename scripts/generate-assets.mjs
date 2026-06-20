import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const outDir = new URL('../src/assets/', import.meta.url);
await mkdir(outDir, { recursive: true });
const outPath = fileURLToPath(outDir);

const products = [
  {
    file: 'aether-core.png',
    title: 'CORE',
    subtitle: 'PERSONAL AI HUB',
    accent: '#7DD3FC',
    secondary: '#A78BFA',
    body: '<rect x="260" y="118" width="280" height="500" rx="86" fill="url(#device)" stroke="rgba(255,255,255,.42)" stroke-width="2"/><rect x="302" y="160" width="196" height="416" rx="58" fill="rgba(255,255,255,.045)" stroke="rgba(125,211,252,.36)"/><circle cx="400" cy="360" r="90" fill="none" stroke="url(#ring)" stroke-width="18" opacity=".92"/><circle cx="400" cy="360" r="28" fill="#7DD3FC" opacity=".95"/>',
  },
  {
    file: 'aether-link.png',
    title: 'LINK',
    subtitle: 'NEURAL AUDIO',
    accent: '#A78BFA',
    secondary: '#7DD3FC',
    body: '<path d="M277 270c0-84 56-148 132-148 60 0 108 44 108 104 0 78-60 126-124 126h-28c-34 0-62-26-62-60 0-32 22-56 54-56h56" fill="none" stroke="url(#ring)" stroke-width="34" stroke-linecap="round"/><rect x="272" y="368" width="256" height="96" rx="48" fill="url(#device)" stroke="rgba(255,255,255,.34)"/><circle cx="330" cy="416" r="22" fill="#7DD3FC"/><circle cx="470" cy="416" r="22" fill="#A78BFA"/>',
  },
  {
    file: 'aether-vision.png',
    title: 'VISION',
    subtitle: 'AR SMART GLASSES',
    accent: '#7DD3FC',
    secondary: '#A78BFA',
    body: '<path d="M146 338c48-72 132-108 254-108s206 36 254 108" fill="none" stroke="rgba(255,255,255,.36)" stroke-width="28" stroke-linecap="round"/><rect x="154" y="296" width="218" height="116" rx="48" fill="url(#lens)" stroke="rgba(125,211,252,.45)" stroke-width="2"/><rect x="428" y="296" width="218" height="116" rx="48" fill="url(#lens)" stroke="rgba(167,139,250,.42)" stroke-width="2"/><path d="M370 352c18-18 42-18 60 0" stroke="rgba(255,255,255,.58)" stroke-width="12" stroke-linecap="round"/><path d="M224 338h78M498 338h78" stroke="white" stroke-opacity=".42" stroke-width="8" stroke-linecap="round"/>',
  },
  {
    file: 'aether-flow.png',
    title: 'FLOW',
    subtitle: 'FOCUS ENHANCEMENT',
    accent: '#A78BFA',
    secondary: '#7DD3FC',
    body: '<path d="M196 398c34-124 112-210 204-210s170 86 204 210" fill="none" stroke="url(#ring)" stroke-width="42" stroke-linecap="round"/><path d="M226 412c46 58 104 88 174 88s128-30 174-88" fill="none" stroke="rgba(255,255,255,.42)" stroke-width="28" stroke-linecap="round"/><circle cx="400" cy="336" r="86" fill="rgba(255,255,255,.045)" stroke="rgba(255,255,255,.22)"/><path d="M350 338c26-34 74-34 100 0-26 34-74 34-100 0Z" fill="url(#lens)"/>',
  },
];

function svgShell({ title, subtitle, accent, secondary, body }) {
  return `
  <svg width="800" height="800" viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="bg" cx="50%" cy="45%" r="72%">
        <stop offset="0" stop-color="${accent}" stop-opacity=".22"/>
        <stop offset=".46" stop-color="${secondary}" stop-opacity=".12"/>
        <stop offset="1" stop-color="#050505" stop-opacity="1"/>
      </radialGradient>
      <linearGradient id="device" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#f7fbff" stop-opacity=".82"/>
        <stop offset=".38" stop-color="#8191a6" stop-opacity=".38"/>
        <stop offset="1" stop-color="#111318" stop-opacity=".92"/>
      </linearGradient>
      <linearGradient id="ring" x1="0" x2="1">
        <stop offset="0" stop-color="${accent}"/>
        <stop offset="1" stop-color="${secondary}"/>
      </linearGradient>
      <linearGradient id="lens" x1="0" x2="1">
        <stop offset="0" stop-color="${accent}" stop-opacity=".52"/>
        <stop offset=".5" stop-color="#ffffff" stop-opacity=".11"/>
        <stop offset="1" stop-color="${secondary}" stop-opacity=".44"/>
      </linearGradient>
      <filter id="glow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="22" result="blur"/>
        <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0.49 0 0 0 0 0.83 0 0 0 0 0.99 0 0 0 .58 0"/>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <rect width="800" height="800" fill="#050505"/>
    <rect width="800" height="800" fill="url(#bg)"/>
    <path d="M0 602C178 534 328 528 452 584s228 48 348-32v248H0Z" fill="rgba(255,255,255,.035)"/>
    <g opacity=".34">
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${100 + i * 76} 96v608" stroke="white" stroke-opacity=".045"/>`).join('')}
      ${Array.from({ length: 8 }, (_, i) => `<path d="M96 ${128 + i * 72}h608" stroke="white" stroke-opacity=".04"/>`).join('')}
    </g>
    <g filter="url(#glow)">${body}</g>
    <text x="64" y="676" fill="white" font-family="Inter, Arial, sans-serif" font-size="46" font-weight="700" letter-spacing="6">${title}</text>
    <text x="66" y="718" fill="rgba(255,255,255,.62)" font-family="Inter, Arial, sans-serif" font-size="18" letter-spacing="5">${subtitle}</text>
  </svg>`;
}

for (const product of products) {
  await sharp(Buffer.from(svgShell(product))).png().toFile(join(outPath, product.file));
}

const poster = `
<svg width="1920" height="1080" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="main" cx="50%" cy="46%" r="48%">
      <stop offset="0" stop-color="#7DD3FC" stop-opacity=".24"/>
      <stop offset=".44" stop-color="#A78BFA" stop-opacity=".14"/>
      <stop offset="1" stop-color="#050505"/>
    </radialGradient>
    <linearGradient id="line" x1="0" x2="1">
      <stop stop-color="#7DD3FC" stop-opacity="0"/>
      <stop offset=".5" stop-color="#EAF8FF" stop-opacity=".72"/>
      <stop offset="1" stop-color="#A78BFA" stop-opacity="0"/>
    </linearGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="18"/></filter>
  </defs>
  <rect width="1920" height="1080" fill="#050505"/>
  <rect width="1920" height="1080" fill="url(#main)"/>
  <g opacity=".18">
    ${Array.from({ length: 18 }, (_, i) => `<path d="M${i * 118} 0v1080" stroke="white" stroke-opacity=".08"/>`).join('')}
    ${Array.from({ length: 10 }, (_, i) => `<path d="M0 ${i * 120}h1920" stroke="white" stroke-opacity=".06"/>`).join('')}
  </g>
  <ellipse cx="960" cy="518" rx="360" ry="360" fill="none" stroke="url(#line)" stroke-width="2" opacity=".7"/>
  <ellipse cx="960" cy="518" rx="520" ry="134" fill="none" stroke="url(#line)" stroke-width="2" opacity=".55"/>
  <ellipse cx="960" cy="518" rx="180" ry="180" fill="none" stroke="url(#line)" stroke-width="4" opacity=".74"/>
  <circle cx="960" cy="518" r="74" fill="#7DD3FC" opacity=".16" filter="url(#soft)"/>
  <circle cx="960" cy="518" r="16" fill="#EAF8FF" opacity=".9"/>
  <path d="M240 760c264-128 493-144 688-48s444 78 752-54" stroke="url(#line)" stroke-width="3" fill="none" opacity=".4"/>
</svg>`;

await sharp(Buffer.from(poster)).jpeg({ quality: 92 }).toFile(join(outPath, 'hero-poster.jpg'));

console.log('Generated AETHER visual assets.');
