const GH=__GH__;
// Qiymətlər və əlaqə məlumatı: C0 saytın içindəki dəyərlərdir, admin paneldə saxlananlar onların üstünə yazılır
const C0=__C__,CNT=__CNT__,STR=['phone','ig','fb','li'];let C={...C0},V={},calcReady=false;
const rn=x=>Math.floor(x+.5),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),https=u=>{try{const x=new URL(u);return x.protocol=='https:'?x.href:''}catch{return''}};
const clean=d=>{const o={};for(const k in C0){const v=d?.[k];if(k=='phone'){if(/^994\d{9}$/.test(v))o[k]=v}else if(STR.includes(k)){if(typeof v=='string')o[k]=https(v)}else if(typeof v=='number'&&isFinite(v)&&v>=0&&v<1e6)o[k]=v}return o};
const derive=c=>{const v={...c};CNT.forEach((k,i)=>{const n=i+1;v['s'+n]=rn(Object.keys(k).reduce((a,x)=>a+c[x]*k[x],0));v['v'+n]=rn(v['s'+n]-c['p'+n]);v['d'+n]=rn(c['p'+n]/30)});v.us=c.site+c.p2;v.places=c.on?c.places:0;return v};
const val=e=>{const[k,m]=e.split('*');return m?rn(V[k]*m):V[k]},num=e=>{const x=val(e);return Number.isInteger(x)?String(x).replace(/\B(?=(\d{3})+$)/g,'.'):String(x).replace('.',',')},fill=s=>s.replace(/\[\[(.+?)\]\]/g,(_,e)=>num(e));
const applyC=()=>{V=derive(C);LIM=C.lim;PCT=C.pct;PK=['Start','Standart','Premium'].map((n,i)=>[n,C['p'+(i+1)],CNT[i]]);
 document.querySelectorAll('[data-ta]').forEach(e=>{e.dataset.az=fill(e.dataset.ta);e.dataset.ru=fill(e.dataset.tr);e.innerHTML=e.dataset[ln]});
 document.querySelectorAll('[data-n]').forEach(e=>e.textContent=num(e.dataset.n));document.querySelectorAll('[data-cx]').forEach(e=>e.dataset.c=val(e.dataset.cx));
 document.querySelectorAll('[data-if]').forEach(e=>e.hidden=!(V[e.dataset.if]>0));const o3=$('pak').querySelector('[value="3"]');o3.hidden=o3.disabled=!V.places;
 const show=C.phone.replace(/^994(..)(...)(..)(..)$/,'0$1 $2 $3 $4');document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a=>a.href=a.href.replace(/me\/\d+/,'me/'+C.phone));document.querySelectorAll('a[href^="tel:"]').forEach(a=>{a.href='tel:+'+C.phone;(a.querySelector('span')||a).textContent=show});
 const w=[];document.querySelectorAll('[data-s]').forEach(e=>{const u=C[e.dataset.s],n=document.createElement(u?'a':'span');n.dataset.s=e.dataset.s;n.setAttribute('aria-label',e.getAttribute('aria-label'));if(u){n.href=u;n.target='_blank';n.rel='noopener'}else{n.setAttribute('role','img');w.push(e.getAttribute('aria-label'))}n.innerHTML=e.innerHTML;e.replaceWith(n)});
 const p=document.querySelector('.soon');if(p){p.hidden=!w.length;p.dataset.az=w.join(', ')+': tezliklə.';p.dataset.ru=w.join(', ')+': скоро.';p.innerHTML=p.dataset[ln]}
 if(calcReady)calc()};applyC();calcReady=true;
