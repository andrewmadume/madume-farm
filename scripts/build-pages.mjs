import {build} from 'vite';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
await build({configFile:new URL('../vite.pages.config.ts',import.meta.url).pathname.replace(/^\/([A-Za-z]:)/,'$1')});
const out=new URL('../pages-dist/',import.meta.url);
const html=await readFile(new URL('index.html',out),'utf8');
const titles={about:'About Us',products:'Our Produce Catalogue',farming:'Farming & Production',gallery:'Agricultural Gallery',wholesale:'Wholesale Produce Enquiries',contact:'Contact Us'};
for(const [route,title] of Object.entries(titles)){await mkdir(new URL(route+'/',out),{recursive:true});await writeFile(new URL(route+'/index.html',out),html.replace(/<title>.*?<\/title>/,'<title>'+title+' | Madume Farm, Marondera</title>').replace('href="https://andrewmadume.github.io/madume-farm/"','href="https://andrewmadume.github.io/madume-farm/'+route+'/"'))}
await writeFile(new URL('.nojekyll',out),'');
await writeFile(new URL('404.html',out),html);
await writeFile(new URL('robots.txt',out),'User-agent: *\nAllow: /madume-farm/\nSitemap: https://andrewmadume.github.io/madume-farm/sitemap.xml\n');
await writeFile(new URL('sitemap.xml',out),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['',...Object.keys(titles)].map(p=>'<url><loc>https://andrewmadume.github.io/madume-farm/'+(p?p+'/':'')+'</loc></url>').join('')+'</urlset>');
console.log('GitHub Pages website built in pages-dist');
