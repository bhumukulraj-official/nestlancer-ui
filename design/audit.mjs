// Usage: node audit.mjs <url> [light|dark]
// From ui-design-guide.md, step 12, with a colour scheme option added.
// Writes critique/<width>.png into the folder you run it from.
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';

const url = process.argv[2];
const colorScheme = process.argv[3] === 'dark' ? 'dark' : 'light';
if (!url) { console.error('Usage: node audit.mjs <url> [light|dark]'); process.exit(2); }
const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
mkdirSync('critique', { recursive: true });

const found = new Map();
const add = (level, id, detail) => found.set(id, { level, detail });

const browser = await chromium.launch();
for (const width of [1440, 768, 390]) {
  const page = await browser.newPage({
    viewport: { width, height: width < 700 ? 844 : 900 },
    colorScheme,
    reducedMotion: 'reduce', // so full-page screenshots are not half empty
    bypassCSP: true,
  });
  page.on('pageerror', (e) => add('FAIL', 'script-error', e.message));
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `critique/${width}.png`, fullPage: true });

  const overflow = await page.evaluate(() =>
    document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (overflow > 1) add('FAIL', `overflow-${width}`, `page is ${overflow}px too wide`);

  await page.evaluate(axe);
  const { violations } = await page.evaluate(() =>
    axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag22aa'] }));
  for (const v of violations) add('FAIL', `a11y-${v.id}`, `${v.nodes.length} at ${width}px: ${v.help}`);

  if (width === 1440) {
    for (const tell of await page.evaluate(findTells)) add(...tell);
  }
  await page.close();
}
await browser.close();

for (const [id, { level, detail }] of found) console.log(`${level}  ${id}  ${detail}`);
const fails = [...found.values()].filter((f) => f.level === 'FAIL').length;
console.log(`\n${fails} to fix, ${found.size - fails} to think about. Screenshots are in critique/`);
process.exit(fails ? 1 : 0);

function findTells() {
  const out = [];
  const all = [...document.body.querySelectorAll('*')].filter((e) => e.getClientRects().length);
  const css = (e) => getComputedStyle(e);
  const text = (e) => (e.innerText || '').trim();
  const rgb = (value) => {
    const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    c.fillStyle = value; c.fillRect(0, 0, 1, 1);
    return [...c.getImageData(0, 0, 1, 1).data];
  };
  const isPurple = (value) => {
    const [r, g, b, a] = rgb(value);
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    if (a < 128 || max - min < 60 || max !== b) return false;
    const hue = 60 * (4 + (r - g) / (max - min));
    return hue > 235 && hue < 290;
  };

  const h1s = all.filter((e) => e.tagName === 'H1');
  if (h1s.length !== 1) out.push(['FAIL', 'h1-count', `${h1s.length} h1 elements, need 1`]);
  const h1 = h1s[0];

  if (h1) {
    const size = parseFloat(css(h1).fontSize), body = parseFloat(css(document.body).fontSize);
    if (size / body < 3) out.push(['WARN', 'timid-type', `h1 is only ${(size / body).toFixed(1)}x body size`]);
    if (css(h1).textAlign === 'center') out.push(['WARN', 'centered-hero', 'headline is centered']);
    if (/^["']?(inter|roboto|arial|geist|space grotesk|instrument serif|fraunces)\b/i.test(css(h1).fontFamily))
      out.push(['WARN', 'default-font', `${css(h1).fontFamily.split(',')[0]}: chosen, or just the default?`]);
    const box = h1.getBoundingClientRect();
    const badge = all.find((e) => {
      const b = e.getBoundingClientRect();
      return text(e) && text(e).length < 40 && parseFloat(css(e).borderRadius) > 10
        && b.height < 44 && b.bottom <= box.top + 2 && box.top - b.bottom < 60;
    });
    if (badge) out.push(['WARN', 'badge-over-headline', `"${text(badge)}"`]);
  }

  if (all.some((e) => css(e).webkitBackgroundClip === 'text' && css(e).backgroundImage.includes('gradient')))
    out.push(['WARN', 'gradient-text', 'text filled with a gradient']);
  if (all.some((e) => /^(A|BUTTON)$/.test(e.tagName) && (isPurple(css(e).backgroundColor)
      || (css(e).backgroundImage.match(/(rgb|oklch|oklab|color)\([^)]*\)/g) || []).some(isPurple))))
    out.push(['WARN', 'default-purple', 'indigo or violet button']);

  const cards = all.filter((parent) => {
    const kids = [...parent.children];
    if (kids.length < 3) return false;
    const look = (k) => [k.tagName, Math.round(k.getBoundingClientRect().width), css(k).borderRadius].join();
    return new Set(kids.map(look)).size === 1 && parseFloat(css(kids[0]).borderRadius) > 4
      && kids.every((k) => k.querySelector('h2,h3,h4') && k.getBoundingClientRect().height > 100)
      && kids[0].getBoundingClientRect().top === kids[1].getBoundingClientRect().top;
  });
  if (cards.length) out.push(['WARN', 'identical-cards', `${cards.length} row(s) of matching cards`]);

  const labels = all.filter((e) => !e.children.length && text(e).length > 2 && text(e).length < 40
    && css(e).textTransform === 'uppercase' && parseFloat(css(e).fontSize) < 15);
  if (labels.length > 3) out.push(['WARN', 'small-caps-labels', `${labels.length} tiny uppercase labels`]);

  if (all.some((e) => parseFloat(css(e).borderLeftWidth) >= 3 && parseFloat(css(e).borderTopWidth) < 2
      && parseFloat(css(e).borderRadius) > 3))
    out.push(['WARN', 'side-stripe', 'rounded card with a colored left edge']);
  if (all.some((e) => /^(H1|H2|H3|BUTTON)$/.test(e.tagName) && /\p{Extended_Pictographic}/u.test(text(e))))
    out.push(['WARN', 'emoji-icons', 'emoji in a heading or button']);

  const page = text(document.body);
  const left = page.match(/lorem ipsum|\[NEED[^\]]*\]|jane doe|john doe|acme/i);
  if (left) out.push(['FAIL', 'placeholder', `"${left[0]}" is still on the page`]);
  const words = page.match(/\b(seamless(ly)?|effortless(ly)?|unlock|elevate|empower|supercharge|cutting-edge|game-chang\w+)\b/gi);
  if (words) out.push(['WARN', 'empty-words', [...new Set(words.map((w) => w.toLowerCase()))].join(', ')]);
  return out;
}
