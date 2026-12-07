import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const menuFile = fileURLToPath(new URL('../src/data/menuData.ts', import.meta.url));
const homeFile = fileURLToPath(new URL('../src/pages/HomePage.tsx', import.meta.url));
const source = await readFile(menuFile, 'utf8');
const homeSource = await readFile(homeFile, 'utf8');

function readImageMap(name) {
  const start = source.indexOf(`const ${name}: Record<string, string> = {`);
  if (start < 0) throw new Error(`Could not find ${name}`);
  const end = source.indexOf('\n};', start);
  if (end < 0) throw new Error(`Could not parse ${name}`);
  const block = source.slice(start, end + 3);
  return [...block.matchAll(/^\s*'([^']+)': '([^']+)',?$/gm)]
    .map((match) => ({ id: match[1], url: match[2] }));
}

function readImagePairs() {
  const start = source.indexOf('const PRODUCT_IMAGE_PAIRS:');
  if (start < 0) return [];
  const end = source.indexOf('\n};', start);
  if (end < 0) throw new Error('Could not parse PRODUCT_IMAGE_PAIRS');
  const block = source.slice(start, end + 3);
  const entries = [];
  for (const match of block.matchAll(/^\s*'([^']+)': \[\s*'([^']+)',\s*'([^']+)'/gm)) {
    entries.push({ id: `${match[1]} (image 1)`, url: match[2] });
    entries.push({ id: `${match[1]} (image 2)`, url: match[3] });
  }
  return entries;
}


function readStandaloneImages() {
  return source.split(/\r?\n/).flatMap((line) => {
    const match = line.match(/^export const ([A-Z0-9_]+_IMAGE) = '([^']+)';$/);
    return match ? [{ id: `banner: ${match[1]}`, url: match[2] }] : [];
  });
}

const heroStart = homeSource.indexOf('const HERO_SLIDES = [');
const heroEnd = homeSource.indexOf('];', heroStart);
if (heroStart < 0 || heroEnd < 0) throw new Error('Could not parse homepage hero slides');
const heroBlock = homeSource.slice(heroStart, heroEnd + 2);
const heroEntries = [...heroBlock.matchAll(/image: '([^']+)'/g)].map((match, index) => ({ id: `homepage hero slide ${index + 1}`, url: match[1] }));
const entries = [
  ...readImageMap('VERIFIED_PRODUCT_IMAGES'),
  ...readImagePairs(),
  ...readStandaloneImages(),
  ...heroEntries,
];
if (entries.length === 0) throw new Error('No menu image URLs were found.');

const concurrency = 5;
const results = new Array(entries.length);
let nextIndex = 0;

async function checkImage(entry) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(entry.url, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'user-agent': 'Soranix-McDonalds-Menu-Image-Checker/1.0' },
    });
    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    const reader = response.body?.getReader();
    const firstChunk = reader ? await reader.read() : { value: null };
    if (reader) await reader.cancel().catch(() => {});

    const hasBody = Boolean(firstChunk.value?.byteLength);
    const isImage = contentType.startsWith('image/');
    const ok = response.ok && isImage && hasBody;
    return {
      id: entry.id,
      ok,
      status: response.status,
      contentType: contentType || '(missing)',
      finalUrl: response.url,
      reason: !response.ok
        ? `HTTP ${response.status}`
        : !isImage
          ? `not an image content-type: ${contentType || '(missing)'}`
          : !hasBody
            ? 'empty response body'
            : 'OK',
    };
  } catch (error) {
    return {
      id: entry.id,
      ok: false,
      status: 0,
      contentType: '(request failed)',
      finalUrl: entry.url,
      reason: error?.name === 'AbortError' ? 'timed out after 20s' : String(error),
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function worker() {
  while (true) {
    const index = nextIndex++;
    if (index >= entries.length) return;
    results[index] = await checkImage(entries[index]);
  }
}

await Promise.all(Array.from({ length: Math.min(concurrency, entries.length) }, worker));

for (const result of results) {
  const label = result.ok ? 'PASS' : 'FAIL';
  console.log(`${label} | ${result.id} | HTTP ${result.status} | ${result.contentType} | ${result.reason}`);
}

const passed = results.filter((result) => result.ok).length;
const failed = results.length - passed;
console.log('');
console.log(`Checked ${results.length} image URLs: ${passed} passed, ${failed} failed.`);

if (failed > 0) {
  console.error('Broken or unverified menu image URLs were found. Fix them before merging.');
  process.exitCode = 1;
}
