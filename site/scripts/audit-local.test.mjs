import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read = route => readFile(`dist/${route}/index.html`,'utf8');
function faqs(html) {
  const nodes = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(m=>JSON.parse(m[1]));
  return nodes.flatMap(n=>n['@graph']||n).filter(n=>n['@type']==='FAQPage');
}
test('booking FAQ structured answers are visible to visitors in both booking languages',async()=>{
  for(const route of ['it/prenota','en/book']) {
    const html=await read(route);const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
    assert.equal(faqs(html).length,1);
    for(const q of faqs(html)[0].mainEntity) {
      assert.ok(main.includes(q.name),route+': hidden question');
      assert.ok(main.includes(q.acceptedAnswer.text),route+': hidden answer');
    }
  }
});
test('Autumnia retains three archive pages with reciprocal language links and past dates',async()=>{
  for(const [lang,folder,word] of [['it','guide','conclusa'],['en','guides','ended'],['de','reisefuehrer','abgeschlossen']]) {
    const html=await read(`${lang}/${folder}/autumnia-figline-valdarno-2026`);
    assert.ok(html.includes(word));
    assert.ok(html.includes('2026-11-21'));
    assert.doesNotMatch(html,/EventScheduled|non sono ancora stati pubblicati|have not yet been published|noch nicht veröffentlicht/);
    for(const code of ['it','en','de']) assert.ok(html.includes(`hreflang="${code}"`));
  }
});
test('landing questions use one visible and structured source',async()=>{
  const html=await read('it/casa-vacanze-vicino-firenze');
  assert.equal(faqs(html).length,1);
  for(const q of faqs(html)[0].mainEntity) {
    const visibleQuestions = [...html.matchAll(/<summary\b[^>]*>(.*?)<\/summary>/g)].map(m => m[1]);
    assert.ok(visibleQuestions.includes(q.name));
    assert.ok(html.includes(q.acceptedAnswer.text));
  }
});
