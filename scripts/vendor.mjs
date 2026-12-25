// Bundles the animation libraries into /public/js so the site does not depend on outside CDNs.
import fs from 'fs';
const nm = 'node_modules';
const parts = [`${nm}/gsap/dist/gsap.min.js`, `${nm}/gsap/dist/ScrollTrigger.min.js`, `${nm}/lenis/dist/lenis.min.js`];
fs.mkdirSync('public/js', { recursive: true });
fs.writeFileSync('public/js/vendor.js', parts.map(p => fs.readFileSync(p, 'utf8')).join('\n;\n'));
fs.copyFileSync(`${nm}/gsap/dist/Flip.min.js`, 'public/js/flip.js');
console.log('vendor.js written');
