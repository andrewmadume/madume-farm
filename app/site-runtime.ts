const pages=typeof document!=='undefined'&&document.documentElement.dataset.hosting==='github-pages';
export const API_BASE=pages?(document.documentElement.dataset.apiBase||'https://madume-farm.the-tasseoma-1204.chatgpt.site'):'';
export function apiUrl(url:string){return API_BASE+url}
export function pageUrl(url:string){if(!pages||!url.startsWith('/'))return url;if(url==='/admin')return API_BASE+'/admin';const [pathname,...query]=url.split('?');return '/madume-farm'+(pathname==='/'?'/':pathname.replace(/\/$/,'')+'/')+(query.length?'?'+query.join('?'):'')}
