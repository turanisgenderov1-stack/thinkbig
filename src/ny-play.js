// Yeni il bloku: Tibi hədiyyə kisəsi ilə yuxarıdan enir, qara düşür və bir dəfə əl yelləyir. Üzərinə gələndə və ya toxunanda təkrar olunur
const box=document.getElementById('nym'),sec=box.closest('section'),sv=document.createElementNS(NS,'svg');
sv.setAttribute('viewBox','-265.3 -524 461.3 539.3');sv.setAttribute('aria-hidden','true');box.append(sv);
const q=new Pen(sv),END={...D0,Rx:88,Ry:-74,rb:26,ra:14,Lx:-72,Ly:34,lb:16,la:-168,lh:'fist',mo:.6,sm:1,b1:10,b2:10,lean:2,hr:3};
const EA={i:k=>k*k,o:k=>1-Math.pow(1-k,3),s:k=>k*k*(3-2*k),b:k=>1+Math.pow(2,-9*k)*Math.sin((k*9-.75)*2.094)*-(k<1?1:0)};
const AIR={rot:-7,sq:1.08,Rx:92,Ry:-120,ra:16,rb:10,Lx:-76,Ly:12,la:-150,f1x:-8,f1y:-26,f2x:14,f2y:-44,mo:1,mw:1.25,b1:26,b2:26,eye:1.12,hr:-6,hy:0,lid:0,ly:.7};
const W=[[34,104,-70],[-20,64,-86],[34,104,-70],[-20,64,-86],[34,104,-70],[-12,70,-84]];
// [an, poza, keçid]
const K=[[0,AIR,'s'],[.5,{rot:6,Rx:104,Ry:-104,ra:34,f1y:-44,f2y:-24},'s'],[.95,{rot:0,Rx:90,Ry:-122,ra:10,f1x:-6,f2x:6,f1y:-8,f2y:-8,sq:1.12},'s'],
 [1.07,{sq:.66,f1y:0,f2y:0,f1x:-14,f2x:14,Rx:84,Ry:18,ra:96,rb:20,Ly:44,mo:.1,lid:.75,hy:10,ly:0,b1:0,b2:0},'o'],
 [1.32,{sq:1.13,f1x:0,f2x:0,Rx:92,Ry:-96,ra:10,rb:22,Ly:26,mo:.9,lid:0,hy:-6,b1:20,b2:20,eye:1.08},'o'],[1.72,{sq:1,hy:0,rot:0,Ly:34},'b'],
 ...W.map(([ra,Rx,Ry],i)=>[1.9+i*.2,{ra,Rx,Ry,hr:i%2?-3:5,mo:.75},'s']),[3.35,{...END},'s']];
const N=Object.keys(D0).filter(k=>typeof D0[k]=='number'),T=K.at(-1)[0];
const F=K.reduce((a,[t,p,e])=>[...a,[t,{...(a.at(-1)?.[1]||END),...p},e]],[]);
const at=t=>{let i=F.findIndex(f=>f[0]>=t);if(i<1)return i?F.at(-1)[1]:F[0][1];const[a,A]=F[i-1],[b,B,e]=F[i],k=EA[e]((t-a)/(b-a)),o={...B};for(const n of N)o[n]=mix(A[n],B[n],k);return o};
const LAND=.97;let H=900,t0=0,run=false;
const draw=t=>{const p=at(t),k=Math.min(1,t/LAND),y=-H*(1-Math.pow(k,1.25)),s=t-LAND-.07;
 // kisə: havada bir az geri qalır, yerə dəyəndə yastılanır
 const sy=t<LAND?y+Math.sin(t*9)*7:0,ss=s>0?1+Math.exp(-s*7)*-.26*Math.cos(s*17):1.03;
 q.push(`translate(0 ${r1(sy)}) scale(${r1(100/Math.sqrt(ss))/100} ${r1(ss*1000)/1000})`);q.push(`rotate(${r1(t<LAND?Math.sin(t*7)*6:0)} -90 -150)`);sack(q);q.pop();q.pop();
 p.y=y;p.lh='fist';p.rh='open';tibi(q,p,{b:[0,0],h:[Math.max(-8,Math.min(8,(t-1.2)*-10*Math.exp(-Math.max(0,t-1.2)*3)*(t>1.2?1:0))),0],t});
 // qar tozu
 const d=(t-LAND)/.75;if(d>0&&d<1)for(const[x,v,r]of[[-250,-70,24],[-120,-40,30],[60,46,30],[130,86,24]])q.p(ell(x+v*d,-4-30*Math.sin(d*Math.PI),r*(.6+d*.6),r*(.5+d*.4)),'#f4f9fb',0,0,{opacity:r1((1-d)*10)/10});
 q.end()};
const step=n=>{const t=Math.max(0,(n-t0)/1000);draw(Math.min(t,T));if(t<T)requestAnimationFrame(step);else run=false};
const play=()=>{if(run)return;run=true;const a=sv.getBoundingClientRect(),z=a.height/539.3||.5;H=(a.bottom-sec.getBoundingClientRect().top)/z+30;t0=performance.now()+60;requestAnimationFrame(step)};
new IntersectionObserver((e,o)=>{if(e.at(-1).isIntersecting){o.disconnect();play();box.addEventListener('pointerenter',e=>e.pointerType=='mouse'&&play());box.addEventListener('click',play)}},{threshold:.7}).observe(box);
