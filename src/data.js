// MƏLUMAT QATI. D: yaddaşdan gələn sənədlər; ilk dəyərlər saytın içinə yazılıb (baza.json), ona görə sayt bazasız da işləyir
const X=(az,ru)=>{const s=document.createElement('span');s.dataset.az=esc(az);s.dataset.ru=esc(ru);s.textContent=ln=='ru'?ru:az;return s},el=(tag,cls,...ch)=>{const e=document.createElement(tag);if(cls)e.className=cls;e.append(...ch);return e},say=(e,az,ru,bad)=>{e.textContent='';e.append(X(az,ru));e.classList.toggle('bad',!!bad)};
const BZ=__BAZA__,D={site:[],works:BZ.works,reviews:BZ.reviews,leads:[],trash:[]},ready={},paint={};
const two=(az,ru)=>[az||ru||'',ru||az||''],ord=l=>[...l].sort((a,b)=>(b.at||0)-(a.at||0));
let fileURL=()=>'';const media=id=>/^pf\/[\w.-]+$/.test(id||'')?id:/^[\w.-]{8,80}$/.test(id||'')?fileURL(id):'';
// Yaddaş: Claude daxilində claudeStore, GitHub Pages-də githubStore (github.js). Hər ikisinin eyni metodları var
const claudeStore=async()=>{const use=n=>window.claude?.use?Promise.race([window.claude.use(n),new Promise(r=>setTimeout(r,70000,null))]).catch(()=>null):Promise.resolve(null);
 fileURL=id=>'/_blob/'+id;const me=use('user').then(u=>u?.isOwner()).then(x=>x===true).catch(()=>false),db=await use('db');if(!db)return null;
 return{kind:'claude',owner:me,extras:async()=>({files:await use('assets'),dl:await use('downloads')}),
  watch:(c,f,err)=>db.collection(c).onSnapshot(s=>f(s.docs.map(d=>({id:d.id,...d.data()})),!s.metadata.fromCache),err),
  save:(c,id,d)=>(id?db.collection(c).doc(id):db.collection(c).doc()).set(d),del:(c,id)=>db.collection(c).doc(id).delete()}};
/*GITHUB*/
const lang2=(tag,cls,a,b)=>{const[x,y]=two(a,b),e=el(tag,cls);e.dataset.az=esc(x);e.dataset.ru=esc(y);e.textContent=ln=='ru'?y:x;return e};
paint.site=()=>{C={...C0,...clean(D.site.find(d=>d.id=='config'))};applyC()};
paint.works=()=>{document.querySelectorAll('.x').forEach(e=>e.remove());for(const w of ord(D.works).reverse()){const p=$('w-'+(['web','smm','mob'].includes(w.tab)?w.tab:'web')),a=el('article','work x'),t=el('div','',lang2('h2','',w.az,w.ru),lang2('p','',w.taz,w.tru)),u=https(w.link),m=media(w.file);
 if(u){const l=el('a','pill',X('Baxın','Посмотреть'));l.href=u;l.target='_blank';l.rel='noopener';t.append(l)}a.append(t);
 if(m){const f=document.createElement(w.vid?'video':'img');if(w.vid){f.controls=true;f.playsInline=true;f.preload='metadata'}else{f.loading='lazy';f.alt=w.az||w.ru||''}f.src=m;a.append(el('div','xm',f))}p.prepend(a)}};
paint.reviews=()=>{$('rl')?.remove();const l=ord(D.reviews),z=$('rv0');if(z)z.style.display=l.length?'none':'';if(!l.length||!z)return;const u=el('ul','grid rl');u.id='rl';for(const r of l){const n=el('h3'),h=https(r.link);if(h){const a=el('a','',r.name||'');a.href=h;a.target='_blank';a.rel='noopener';n.append(a)}else n.textContent=r.name||'';u.append(el('li','',lang2('p','',r.az,r.ru),n,el('p','',r.biz||'')))}z.after(u)};
if(BZ.works.length)paint.works();if(BZ.reviews.length)paint.reviews();
const gate=(a,r)=>say($('a-gate'),a,r);gate('Yoxlanılır...','Проверяем доступ...');let refresh=null;
const store=(__STORE__)().catch(()=>null);
store.then(async s=>{const no=()=>GH?gate('Admin panel hələ qoşulmayıb: məlumat bazası yoxdur.','Админ-панель ещё не подключена: нет базы данных.'):gate('Bu bölmə yalnız saytın sahibi üçündür. Sahibsinizsə, saytı Claude tətbiqində öz hesabınızla açın.','Этот раздел только для владельца сайта. Если вы владелец, откройте сайт в приложении Claude под своим аккаунтом.');if(!s)return no();
 const w=c=>s.watch(c,(l,sure)=>{D[c]=l;if(sure)ready[c]=true;paint[c]?.();refresh?.(c)},e=>{ready[c]=false;const m=GH&&e?.message||'';if(refresh)gate((['leads','trash'].includes(c)?'Müraciətlər və səbət açılmadı. ':'Məlumat yaddaşı ilə əlaqə kəsildi. ')+(m||'Səhifəni yeniləyin.'),(['leads','trash'].includes(c)?'Заявки и корзина недоступны. ':'Связь с хранилищем прервалась. ')+(m||'Обновите страницу.'))});
 ['site','works','reviews'].forEach(w);
 if(!await s.owner)return s.signIn?s.signIn($('a-body'),gate):no();
 document.querySelector('.adl').hidden=false;s={...s,...await s.extras()};
 // admin.js yalnız sahib üçün yüklənir, ziyarətçilər onu endirmir
 const f=document.createElement('script');f.src='admin.js';f.onerror=()=>gate('Panel yüklənmədi. Səhifəni yeniləyin.','Панель не загрузилась. Обновите страницу.');
 f.onload=()=>{refresh=self.tbAdmin({$,X,el,say,esc,https,derive,ord,D,ready,C0,BZ,clean,media,s,get C(){return C},get ln(){return ln}});['leads','trash'].forEach(w)};document.body.append(f)});
