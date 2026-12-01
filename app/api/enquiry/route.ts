import {env} from 'cloudflare:workers';
import {z} from 'zod';
import {initialSettings} from '../../config';
import {limited} from '../security';
import {allowedCustomer,customerJson,preflight} from '../customer-access';
const enquirySchema=z.object({name:z.string().trim().min(1).max(120),email:z.string().email().max(200),phone:z.string().trim().min(3).max(50),company:z.string().max(160).optional(),type:z.enum(['General Enquiry','Wholesale Supply','Retail Purchase','Bulk Agricultural Produce','Product Availability','Business Partnership','Other']),location:z.string().max(250).optional(),message:z.string().trim().min(1).max(5000),consent:z.literal(true),website:z.string().max(0),started:z.number().finite(),items:z.array(z.object({id:z.string().min(1).max(100),name:z.string().max(120),quantity:z.number().finite().positive().max(10000000),unit:z.enum(['kg','tonnes','units']),packaging:z.string().max(120)})).max(50)});
export async function POST(r:Request){if(!allowedCustomer(r))return customerJson(r,{error:'Invalid origin'},{status:403});try{
const raw=await r.text();if(raw.length>30000)return customerJson(r,{error:'Message is too long.'},{status:413});
let input;try{input=JSON.parse(raw)}catch{return customerJson(r,{error:'Invalid enquiry.'},{status:400})}
const result=enquirySchema.safeParse(input);if(!result.success)return customerJson(r,{error:'Please check your required contact details, positive quantities and message.'},{status:400});const b=result.data;
if(Date.now()-b.started<2000)return customerJson(r,{error:'Please wait a moment and try again.'},{status:400});
if(['Wholesale Supply','Bulk Agricultural Produce'].includes(b.type)&&!b.items.length)return customerJson(r,{error:'Please add at least one product and quantity to your quotation request.'},{status:400});
if(await limited(r,'enquiry',12))return customerJson(r,{error:'Too many enquiries. Please try again in an hour.'},{status:429});
const id=crypto.randomUUID();const {started,website,consent,...record}=b;await env.DB!.prepare('INSERT INTO enquiries(id,data,created) VALUES(?,?,?)').bind(id,JSON.stringify(record),new Date().toISOString()).run();
let notification='not-configured';
try{const row=await env.DB!.prepare("SELECT value FROM content WHERE key='settings'").first<any>();const settings=row?JSON.parse(row.value):initialSettings;const runtime=env as any;
if(runtime.RESEND_API_KEY&&runtime.EMAIL_FROM&&settings.email&&settings.email!=='EMAIL_TO_BE_PROVIDED'){
const sent=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+runtime.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':id},body:JSON.stringify({from:runtime.EMAIL_FROM,to:[settings.email],reply_to:b.email,subject:'Madume Farm enquiry: '+b.type,text:'Reference: '+id+'\n\n'+JSON.stringify(record,null,2)}),signal:AbortSignal.timeout(8000)});notification=sent.ok?'sent':'failed';
}}catch{notification='failed'}
return customerJson(r,{ok:true,id,message:'Your enquiry has been recorded securely. '+(notification==='sent'?'The farm has been notified by email.':notification==='failed'?'Email notification was unavailable; your request is safely stored for the farm to review.':'Email notifications are not configured yet; the farm can review your request in its administration area.')});
}catch{return customerJson(r,{error:'Your enquiry was not recorded. Please try again.'},{status:503});}}
export const OPTIONS=preflight;
