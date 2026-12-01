import './build-pages.mjs';
import {readdir,cp} from 'node:fs/promises';
const out=new URL('../pages-dist/',import.meta.url),root=new URL('../',import.meta.url);
for(const name of await readdir(out))await cp(new URL(name,out),new URL(name,root),{recursive:true});
console.log('Updated the prebuilt GitHub Pages files at the repository root. Commit them to publish through a branch source.');
