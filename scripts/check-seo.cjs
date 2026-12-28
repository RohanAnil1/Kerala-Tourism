// Search-engine and sharing checks. With --http, also verifies the running production server.
const assert = require('node:assert/strict');
const { load } = require('./catalog-loader.cjs');
const { catalog, collectionPaths } = load('src/lib/catalog.ts');
const { SITE_URL, shortDescription } = load('src/lib/seo.ts');
const { destinations } = load('src/data/destinations.ts');
const { prepare, searchCatalog } = load('src/lib/site-search.ts');

const hrefs = catalog.map(item => item.href);
assert.equal(new Set(hrefs).size, hrefs.length, 'Every catalogue page needs its own address');
const unverified = destinations.filter(place => place.locationReview?.status === 'unverified').map(place => `/destinations/${place.slug}`);
assert.ok(unverified.length && unverified.every(path => catalog.find(item => item.href === path)?.indexable === false), 'Unverified places stay out of the sitemap');
assert.ok(shortDescription('word '.repeat(80)).length <= 160);

const entries = prepare(catalog.map(item => [item.type, item.title, item.place, item.href, item.keywords, shortDescription(item.summary, 120)]));
const first = query => searchCatalog(entries, query).results[0]?.[1];
assert.equal(first('munnar'), 'Munnar');
assert.match(first('avial'), /Avial/);
assert.match(first('അവിയൽ'), /Avial/, 'Malayalam dish names are searchable');
assert.ok(searchCatalog(entries, 'alleppey').total >= searchCatalog(entries, 'alappuzha').total, 'Older place names find current ones');
assert.equal(searchCatalog(entries, 'zzqx').total, 0);
assert.equal(searchCatalog(entries, 'a').total, 0);
for (const item of catalog) assert.ok(searchCatalog(entries, item.title, 500).results.some(row => row[3] === item.href), `Searchable by its own name: ${item.title}`);
console.log(`Search and catalogue checks passed: ${catalog.length} items, ${unverified.length} unverified places withheld from search engines.`);

if (process.argv.includes('--http')) (async () => {
  const origin = process.env.SITE_CHECK_ORIGIN || 'http://localhost:3000';
  const failures = [];
  const decode = text => text.replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
  const tag = (html, pattern) => { const match = pattern.exec(html); return match ? decode(match[1]) : ''; };
  const xml = await (await fetch(`${origin}/sitemap.xml`)).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => decode(match[1]));
  const expected = [...collectionPaths, ...catalog.filter(item => item.indexable).map(item => item.href)];
  assert.deepEqual([...urls].sort(), expected.map(path => new URL(path, SITE_URL).toString()).sort());
  const robots = await (await fetch(`${origin}/robots.txt`)).text();
  assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
  const titles = new Map(), previews = new Set();
  const pages = [...urls.map(url => ({ url, index: true })), ...[...unverified, '/saved'].map(path => ({ url: new URL(path, SITE_URL).toString(), index: false }))];
  const pool = async (items, size, work) => { let next = 0; await Promise.all(Array.from({ length: size }, async () => { while (next < items.length) await work(items[next++]); })); };
  await pool(pages, 6, async ({ url, index }) => {
    const path = url.slice(SITE_URL.length) || '/';
    try {
      const response = await fetch(origin + path, { redirect: 'manual', signal: AbortSignal.timeout(30000) });
      const html = await response.text();
      const title = tag(html, /<title>([^<]*)<\/title>/), canonical = tag(html, /<link rel="canonical" href="([^"]*)"/), preview = tag(html, /<meta property="og:image" content="([^"]*)"/);
      if (response.status !== 200) failures.push([path, `status ${response.status}`]);
      if (!title || titles.has(title)) failures.push([path, `title repeated with ${titles.get(title)}: ${title}`]);
      titles.set(title, path);
      if (canonical.replace(/\/$/, '') !== url.replace(/\/$/, '')) failures.push([path, `canonical ${canonical}`]);
      if (!tag(html, /<meta name="description" content="([^"]*)"/)) failures.push([path, 'description missing']);
      if (!preview.startsWith(SITE_URL)) failures.push([path, `preview ${preview}`]); else previews.add(preview.slice(SITE_URL.length));
      if (/<meta name="robots" content="[^"]*noindex/.test(html) === index) failures.push([path, 'robots tag does not match']);
      for (const match of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(match[1]);
    } catch (error) { failures.push([path, error.message]); }
  });
  await pool([...previews], 4, async path => {
    try {
      const response = await fetch(origin + path, { signal: AbortSignal.timeout(45000) });
      const size = (await response.arrayBuffer()).byteLength;
      if (!response.ok || !response.headers.get('content-type')?.startsWith('image/') || size < 1000) failures.push([path, `preview ${response.status}`]);
    } catch (error) { failures.push([path, error.message]); }
  });
  const rows = await (await fetch(`${origin}/search-index.json`)).json();
  assert.deepEqual(rows.map(row => row[3]), hrefs, 'Search covers exactly the catalogue');
  const admin = await fetch(`${origin}/admin`);
  if (admin.status !== 404) failures.push(['/admin', admin.status]);
  console.log(JSON.stringify({ pages: pages.length, uniqueTitles: titles.size, previewImages: previews.size, searchRows: rows.length, failures }, null, 2));
  if (failures.length) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });
