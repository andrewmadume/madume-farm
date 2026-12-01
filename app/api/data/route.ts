import {customerJson,preflight} from '../customer-access';
import {env} from 'cloudflare:workers';
import {initialProducts,initialGallery,initialSettings} from '../../config';
export async function GET(r:Request){try{const rows=await env.DB!.prepare('SELECT key,value FROM content').all();const data=Object.fromEntries(rows.results.map((r:any)=>[r.key,JSON.parse(r.value)]));return customerJson(r,{products:data.products??initialProducts,gallery:data.gallery??initialGallery,settings:data.settings??initialSettings,emailNotifications:!!((env as any).RESEND_API_KEY&&(env as any).EMAIL_FROM&&(data.settings??initialSettings).email!=="EMAIL_TO_BE_PROVIDED"&&(data.settings??initialSettings).email)});}catch{return customerJson(r,{error:'The catalogue could not be loaded. Please try again.'},{status:503});}}
export const OPTIONS=preflight;
