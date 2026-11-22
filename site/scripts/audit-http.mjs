import {readFileSync,writeFileSync} from 'node:fs';
const base = process.argv[2] || 'http://127.0.0.1:4321';
const paths = [...readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
const results = [];
for(const path of paths) {
  try { const r = await fetch(base+path,{signal:AbortSignal.timeout(5000)}); results.push({path,status:r.status}); }
  catch(e) { results.push({path,error:e.message}); }
}
const missing = await fetch(base+'/audit-nonexistent-page/',{signal:AbortSignal.timeout(5000)});
writeFileSync('audit-local-http.json',JSON.stringify({base,pages:results,missingStatus:missing.status},null,2));
const failures = results.filter(r=>r.status!==200);
console.log(JSON.stringify({tested:results.length,failures,missingStatus:missing.status}));
if(failures.length || missing.status!==404) process.exitCode=1;
