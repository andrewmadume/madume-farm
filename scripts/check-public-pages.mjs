import assert from 'node:assert/strict';
const base='https://andrewmadume.github.io/madume-farm/';
for(const route of ['','about/','products/','farming/','gallery/','wholesale/','contact/']){
let response,html;
for(let attempt=0;attempt<6;attempt++){response=await fetch(base+route,{cache:'no-store'});html=await response.text();if(response.ok&&html.includes('data-hosting="github-pages"'))break;await new Promise(r=>setTimeout(r,5000))}
assert.equal(response.status,200,'Public page must load: '+route);
assert.ok(html.includes('data-hosting="github-pages"'),'Public page must show the built website: '+route);
console.log('PASS: public page '+base+route);
if(route===''){const assets=[...html.matchAll(/(?:src|href)="(\/madume-farm\/assets\/[^"]+)"/g)].map(m=>m[1]);assert.ok(assets.length>=2,'Compiled CSS and JavaScript must be linked');for(const asset of assets){const r=await fetch('https://andrewmadume.github.io'+asset);assert.equal(r.status,200,'Asset must load: '+asset)}console.log('PASS: public CSS and JavaScript assets')}
}
