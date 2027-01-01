/* Base común: bloquea la red externa y exige que no haya errores de JavaScript ni peticiones fuera del sitio */
import{test as t,expect}from'@playwright/test';import fs from'node:fs';
export const test=t.extend({page:async({page},use)=>{const err=[],fuera=[];page.on('pageerror',e=>err.push(e.message));page.on('console',c=>{if(c.type()==='error'&&!/net::ERR|Failed to load resource/.test(c.text()))err.push(c.text())});page.on('response',r=>{if(r.status()>=400)err.push(r.status()+' '+r.url())});
 await page.route(u=>!/^(localhost|127\.0\.0\.1)$/.test(u.hostname)&&/^https?:$/.test(u.protocol),r=>{const u=r.request().url();if(/fonts\.(googleapis|gstatic)\.com/.test(u))return r.fulfill({status:200,contentType:'text/css',body:''});fuera.push(u);return r.abort()});await use(page);expect(err,'errores de JavaScript').toEqual([]);expect(fuera,'peticiones a otros sitios').toEqual([])}});
export{expect};
export const abre=async(page,h='')=>{await page.goto('./'+(h?'#'+h:''));await page.waitForFunction(()=>document.body.classList.contains('lista'))};
export const listo=(page,x={})=>page.waitForFunction(()=>document.querySelector('#mod')?.dataset.listo==='1',null,x);
export const baja=async(page,f)=>{const[d]=await Promise.all([page.waitForEvent('download'),f()]);return{nombre:d.suggestedFilename(),texto:fs.readFileSync(await d.path(),'utf8')}};
export const desborde=page=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
export const caja=(page,k)=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),k);
