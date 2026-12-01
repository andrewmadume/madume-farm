import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {fileURLToPath} from 'node:url';
export default defineConfig({root:fileURLToPath(new URL('./github-pages',import.meta.url)),base:'/madume-farm/',publicDir:'../public',plugins:[react()],build:{outDir:'../pages-dist',emptyOutDir:true},server:{host:'127.0.0.1',port:5199,strictPort:true}});
