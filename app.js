import {menuHTML,status,hhmm} from './render.js';
const l=document.documentElement.lang,r=document.body.dataset.r,$=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],en=l==='en';
let saved=null;try{saved=JSON.parse(localStorage.getItem('baos-draft'))}catch{}
// правки со страницы edit.html видны только в этом браузере
if(saved?.menu&&$('#menu'))$('#menu').innerHTML=menuHTML(saved,l);
if(saved?.hours)for(const e of $$('[data-h]'))e.textContent=hhmm(saved.hours[e.dataset.h],l);
const hours=saved?.hours||{open:'09:30',close:'18:00',kitchen:'16:00'};
const tick=()=>{const s=status(hours,l);for(const e of $$('[data-status]')){e.textContent=s.text;e.classList.toggle('on',s.open)}for(const e of $$('.shop')){e.classList.toggle('on',s.open);e.querySelector('.door').textContent=s.open?(en?'open':'offen'):(en?'closed':'zu')}};tick();setInterval(tick,30000);
const nb=$('#nb');nb.onclick=()=>{const o=nb.getAttribute('aria-expanded')!=='true';nb.setAttribute('aria-expanded',o);$('#nav').classList.toggle('open',o)};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nb.getAttribute('aria-expanded')==='true'){nb.click();nb.focus()}});
// фильтр аллергенов: скрываем блюдо, если аллерген в основе; добавку скрываем отдельно
const boxes=$$('.mh input');function filter(){const no=boxes.filter(b=>b.checked).map(b=>b.value);let n=0;
 for(const li of $$('#menu .sec>ul>li')){const has=x=>no.some(a=>(x.dataset.a||'').includes(a)),sub=[...li.querySelectorAll('.x>li')];for(const s of sub)s.hidden=has(s);li.hidden=has(li)||(sub.length>0&&!li.querySelector(':scope>.row .p')&&sub.every(s=>s.hidden))||(no.length>0&&'ask'in li.dataset);if(li.hidden)n++}
 for(const s of $$('#menu .sec'))s.hidden=[...s.querySelectorAll(':scope>ul>li')].every(x=>x.hidden);
 $('#fr').textContent=!no.length?(en?'nothing hidden':'nichts ausgeblendet'):en?`${n} hidden. extras are hidden too, please ask us about them.`:`${n} ausgeblendet. extras auch, frag uns bitte direkt danach.`}
for(const b of boxes)b.onchange=filter;
for(const b of $$('.flt button'))b.onclick=()=>{for(const x of $$('.flt button'))x.setAttribute('aria-pressed',x===b);for(const g of $$('.grid button'))g.hidden=!!b.dataset.g&&g.dataset.g!==b.dataset.g};
if($('.grid')){const d=document.createElement('dialog');d.innerHTML=`<img alt=""><form method="dialog"><button>${en?'close':'schließen'}</button></form>`;document.body.append(d);d.onclick=e=>{if(e.target===d)d.close()};for(const g of $$('.grid button'))g.onclick=()=>{const i=g.querySelector('img');d.querySelector('img').src=i.getAttribute('src');d.querySelector('img').alt=i.alt;d.showModal()}}
const m=$('#map');if(m)m.querySelector('button').onclick=()=>{const f=document.createElement('iframe');f.title='Google Maps';f.referrerPolicy='no-referrer-when-downgrade';f.src='https://www.google.com/maps?q='+encodeURIComponent('Diesterwegstraße 10, 60594 Frankfurt am Main')+'&output=embed&hl='+l;m.replaceChildren(f)};
