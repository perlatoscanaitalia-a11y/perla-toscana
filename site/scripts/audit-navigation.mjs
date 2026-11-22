import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';
const root = 'dist';
const site = 'https://perla-toscana.it';
async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, {withFileTypes:true})) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await walk(path));
    else if (entry.name.endsWith('.html')) out.push(path);
  }
  return out;
}
const pages = new Map();
for (const file of await walk(root)) {
  const route = '/' + relative(root,file).replaceAll('\\','/').replace(/index\.html$/,'');
  pages.set(route, await readFile(file,'utf8'));
}
const broken = [], phones = {}, whatsapp = {}, badWhatsApp = [];
for (const [route,html] of pages) {
  for (const [,href] of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const url = new URL(href.replaceAll('&amp;','&'),site+route);
    if (url.protocol === 'tel:') (phones[url.pathname] ||= []).push(route);
    if (url.hostname === 'wa.me' || url.hostname === 'api.whatsapp.com') {
      const number = url.hostname === 'wa.me' ? url.pathname.slice(1) : url.searchParams.get('phone');
      (whatsapp[number] ||= []).push(route);
      if (number !== '393248632353') badWhatsApp.push({route,href});
    }
    if (url.origin !== site) continue;
    const target = pages.get(url.pathname) ?? pages.get(url.pathname + '/');
    if (target === undefined) {
      try { await stat(join(root,decodeURIComponent(url.pathname))); }
      catch { broken.push({route,href,reason:'missing path'}); }
    } else if (url.hash && !target.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`)) {
      broken.push({route,href,reason:'missing anchor'});
    }
  }
}
const unique = values => [...new Set(values)];
const result = {pages:pages.size,broken,phones:Object.fromEntries(Object.entries(phones).map(([n,r])=>[n,unique(r)])),whatsapp:Object.fromEntries(Object.entries(whatsapp).map(([n,r])=>[n,unique(r)])),badWhatsApp};
await writeFile('audit-navigation-results.json',JSON.stringify(result,null,2));
console.log(JSON.stringify({pages:result.pages,broken,phoneNumbers:Object.keys(phones),whatsappNumbers:Object.keys(whatsapp),badWhatsApp},null,2));
if (broken.length || badWhatsApp.length) process.exitCode = 1;
