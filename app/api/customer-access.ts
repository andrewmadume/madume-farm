import {sameOrigin} from './security';
const customerOrigin='https://andrewmadume.github.io';
export function allowedCustomer(r:Request){const origin=r.headers.get('origin');return sameOrigin(r)||origin===customerOrigin||(new URL(r.url).hostname==='127.0.0.1'&&origin==='http://127.0.0.1:5199')}
function cors(r:Request){const headers=new Headers({'Vary':'Origin','Cache-Control':'no-store'});if(allowedCustomer(r)){headers.set('Access-Control-Allow-Origin',r.headers.get('origin')!);headers.set('Access-Control-Allow-Methods','GET, POST, OPTIONS');headers.set('Access-Control-Allow-Headers','Content-Type');headers.set('Access-Control-Max-Age','600')}return headers}
export function customerJson(r:Request,data:unknown,init:ResponseInit={}){return Response.json(data,{...init,headers:cors(r)})}
export function preflight(r:Request){return new Response(null,{status:allowedCustomer(r)?204:403,headers:cors(r)})}
