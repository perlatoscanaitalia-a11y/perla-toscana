import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

async function htmlPages(dir = 'dist') {
  const pages = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) pages.push(...await htmlPages(path));
    else if (entry.name.endsWith('.html')) pages.push(path);
  }
  return pages;
}

test('booking buttons use localized WhatsApp requests and the retired engine is absent', async () => {
  const languages = new Set();
  const words = { it: /disponibilità e prezzi/, en: /availability and prices/, de: /Verfügbarkeit und Preise/ };
  for (const path of await htmlPages()) {
    const html = await readFile(path, 'utf8');
    assert.doesNotMatch(html, /avaibook|cod_alojamiento|nueva_reserva/i, path);
    const lang = html.match(/<html[^>]*lang="(it|en|de)"/)?.[1];
    for (const [, tag] of html.matchAll(/(<a\b[^>]*(?:data-track="availability_click"|class="header-book")[^>]*>)/g)) {
      const href = tag.match(/href="([^"]+)"/)?.[1];
      const url = new URL(href.replaceAll('&amp;', '&'));
      assert.equal(url.origin, 'https://wa.me', path);
      assert.equal(url.pathname, '/393270034324', path);
      assert.match(url.searchParams.get('text'), words[lang], path);
      languages.add(lang);
    }
  }
  assert.deepEqual([...languages].sort(), ['de', 'en', 'it']);
});

test('each existing Airbnb testimonial links to the confirmed listing', async () => {
  for (const lang of ['it', 'en']) {
    const html = await readFile(`dist/${lang}/index.html`, 'utf8');
    const cards = [...html.matchAll(/<article class="guest-review-card"[^>]*>([\s\S]*?)<\/article>/g)];
    assert.equal(cards.length, 6);
    for (const [, card] of cards) {
      assert.match(card, /href="https:\/\/www\.airbnb\.it\/rooms\/1321967839226753505"/);
      assert.doesNotMatch(card, /aggregateRating|reviewCount|<time\b/);
    }
  }
});

test('archives do not attach unsupported single driving estimates to guide destinations', async () => {
  for (const route of ['guide', 'it/guide', 'en/guides']) {
    const html = await readFile(`dist/${route}/index.html`, 'utf8');
    const details = [...html.matchAll(/<div class="card-details"[^>]*>([\s\S]*?)<\/div>/g)];
    assert.ok(details.length > 0, route);
    for (const [, detail] of details) assert.doesNotMatch(detail, /\d+(?:\.\d+)? km\s*•\s*\d+ min/, route);
  }
});
