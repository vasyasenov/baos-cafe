// Меню из content.json. Одна и та же функция работает при сборке и в браузере после правки.
export const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export const ALL={a:['gluten','gluten'],c:['ei','egg'],d:['fisch','fish'],f:['soja','soy'],g:['milch','milk'],h:['nüsse','nuts'],k:['sesam','sesame'],l:['sulfite','sulphites']};
export const T={de:{food:'essen',drinks:'getränke',al:'enthält',add:'zusatzstoffe',free:'kostenlos',l:'l'},en:{food:'food',drinks:'drinks',al:'contains',add:'additives',free:'no extra charge',l:'l'}};
const i=l=>l==='en'?1:0;
export const nm=(x,l)=>l==='en'&&x.en||x.n;
export const allergens=(a,l)=>[...(a||'')].filter(k=>ALL[k]).map(k=>ALL[k][i(l)]);
const price=(p,l)=>p?`<span class="p">${p==='0.00'?T[l].free:esc(p)}</span>`:'';
const tag=(x,l)=>{const a=allergens(x.a,l);return a.length?`<small>${T[l].al} ${a.join(', ')}</small>`:''};
const item=(x,l)=>`<li data-a="${esc(x.a||'')}${esc(x.h||'')}"${x.ask?' data-ask':''}><div class="row"><h3>${esc(nm(x,l))}${x.v?` <span class="v">${esc(x.v)} l</span>`:''}</h3>${price(x.p,l)}</div>${x.s?`<p class="hand">${esc(x.s[l])}</p>`:''}${x.d?`<p>${esc(l==='en'&&x.den||x.d)}</p>`:''}${tag(x,l)}${x.c?`<small class="c">${T[l].add} ${esc(x.c)}</small>`:''}${x.x?`<ul class="x">${x.x.map(y=>`<li data-a="${esc(y.a||'')}"><div class="row"><span>${esc(nm(y,l))}</span>${price(y.p,l)}</div>${tag(y,l)}</li>`).join('')}</ul>`:''}</li>`;
export const menuHTML=(d,l)=>['food','drinks'].map(g=>`<section class="group ${g}" id="${g}" aria-labelledby="t-${g}"><h2 id="t-${g}">${T[l][g]}</h2><div class="secs">${d.menu.filter(s=>s.g===g).map(s=>{const it=s.items.filter(x=>!x.off);return it.length?`<section class="sec s-${s.id}"><h3 class="st">${esc(l==='en'&&s.ten||s.t)}</h3>${s.note?`<p class="hand">${esc(s.note[l])}</p>`:''}<ul>${it.map(x=>item(x,l)).join('')}</ul></section>`:''}).join('')}</div></section>`).join('');
export const hhmm=(t,l)=>l==='en'?t:t.replace(/^0/,'');
// Время во Франкфурте, а не на устройстве гостя
export function status(h,l,now=new Date()){const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',hour:'2-digit',minute:'2-digit',hour12:false}).format(now),de=l!=='en',f=t=>hhmm(t,l);
 if(p<h.open)return{open:false,text:de?`noch zu, wir öffnen um ${f(h.open)}`:`closed, we open at ${f(h.open)}`};
 if(p>=h.close)return{open:false,text:de?`zu, morgen wieder ab ${f(h.open)}`:`closed, back tomorrow at ${f(h.open)}`};
 return{open:true,text:p<h.kitchen?(de?`offen bis ${f(h.close)}, küche bis ${f(h.kitchen)}`:`open until ${f(h.close)}, kitchen until ${f(h.kitchen)}`):(de?`offen bis ${f(h.close)}, küche ist zu`:`open until ${f(h.close)}, kitchen is closed`)}}
