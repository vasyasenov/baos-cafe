import {ALL} from './render.js';
const $=q=>document.querySelector(q),el=(t,x,c)=>{const e=document.createElement(t);if(x!==undefined)e.textContent=x;if(c)e.className=c;return e};
const orig=await (await fetch('content.json')).json();let d=structuredClone(orig),cur=0;
try{const s=JSON.parse(localStorage.getItem('baos-draft'));if(s?.menu)d=s}catch{}
const msg=t=>{$('#msg').textContent=t};
const field=(lab,obj,k,o={})=>{const l=el('label',lab),i=el('input');i.value=obj[k]??'';Object.assign(i,o);i.oninput=()=>{obj[k]=i.value.trim();msg('Not saved yet');o.after?.()};l.append(i);return l};
const PR={pattern:'\\+?\\d{1,3}\\.\\d{2}',inputMode:'decimal',title:'For example 12.80'};
function hours(){$('#hrs').replaceChildren(...[['open','Opens'],['close','Closes'],['kitchen','Kitchen closes']].map(([k,n])=>field(n,d.hours,k,{type:'time',required:true})))}
const boxes=o=>{const a=el('div',undefined,'ax');a.append(el('span','Contains:'));for(const[k,n]of Object.entries(ALL)){const l=el('label'),i=el('input');i.type='checkbox';i.checked=(o.a||'').includes(k);i.onchange=()=>{o.a=Object.keys(ALL).filter(x=>x===k?i.checked:(o.a||'').includes(x)).join('');msg('Not saved yet')};l.append(i,n[1]);a.append(l)}return a};
function list(open=-1){const s=d.menu[cur];$('#list').replaceChildren(...s.items.map((x,n)=>{const t=el('details'),h=el('summary'),b=el('b'),p=el('span'),head=()=>{b.textContent=(x.n||'New item')+(x.off?' (hidden)':'');p.textContent=x.p||''};head();h.append(b,p);const f=el('div',undefined,'fs');
 f.append(field('Name in German',x,'n',{after:head,required:true}),field('Name in English, if different',x,'en'),field('Description in German',x,'d'),field('Description in English',x,'den'));if(x.p!==undefined)f.append(field('Price, €',x,'p',{...PR,required:true,after:head}));
 for(const y of x.x||[])f.append(field(`${y.en||y.n}, €`,y,'p',{...PR,after:head}));f.append(boxes(x));
 const o=el('label',undefined,'on'),i=el('input');i.type='checkbox';i.checked=!x.off;i.onchange=()=>{x.off=!i.checked;head();msg('Not saved yet')};o.append(i,'Show on the menu');f.append(o);t.append(h,f);t.open=n===open;return t}))}
$('#sec').append(...d.menu.map((s,i)=>{const o=el('option',s.ten||s.t);o.value=i;return o}));$('#sec').onchange=e=>{cur=+e.target.value;list()};
$('#add').onclick=()=>{d.menu[cur].items.push({n:'',en:'',d:'',den:'',p:'',a:''});list(d.menu[cur].items.length-1);msg('Not saved yet');$('#list details:last-child input').focus()};
const bad=()=>{for(const[i,s]of d.menu.entries())for(const[n,x]of s.items.entries())if(!x.n||x.p!==undefined&&!/^\+?\d{1,3}\.\d{2}$/.test(x.p)||(x.x||[]).some(y=>!/^\+?\d{1,3}\.\d{2}$/.test(y.p)))return[i,n];return null};
$('#save').onclick=()=>{if(!(d.hours.open<d.hours.kitchen&&d.hours.kitchen<=d.hours.close))return msg('Check the opening hours: open, then kitchen, then close.');const b=bad();if(b){cur=b[0];$('#sec').value=cur;list(b[1]);$('#list details[open] input:invalid')?.focus();return msg('This item needs a name and a price like 12.80.')}
 try{localStorage.setItem('baos-draft',JSON.stringify(d));msg('Saved. Open the menu to see it.')}catch{msg('This browser does not allow saving.')}};
$('#reset').onclick=()=>{localStorage.removeItem('baos-draft');d=structuredClone(orig);hours();list();msg('Back to the original menu.')};
$('#diff').innerHTML=[['trüffel nuss mix','none listed','nuts (h)'],['gegrillte sauerteig-sticks','labaneh: gluten, milk (a, g)','tofulabneh: gluten, soy (a, f)'],['tomato no.1','labaneh: gluten, milk (a, g)','tofulabneh: gluten, soy (a, f)'],['bao’s yuzu pancakes','gluten, egg, milk, sesame (a, c, g, k)','gluten, sesame (a, k)'],['bao’s avo pancakes 3.0','gluten, egg, soy, milk (a, c, f, g)','gluten, milk, egg (a, g, c)']].map(([a,b,c])=>`<tr><th scope="row">${a}</th><td data-l="Computer">${b}</td><td data-l="Phone">${c}</td></tr>`).join('');
hours();list();
