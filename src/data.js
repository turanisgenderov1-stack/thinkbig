// MƏLUMAT QATI. D: yaddaşdan gələn sənədlər; ilk dəyərlər saytın içinə yazılıb (baza.json), ona görə sayt bazasız da işləyir
const X=(az,ru)=>{const s=document.createElement('span');s.dataset.az=esc(az);s.dataset.ru=esc(ru);s.textContent=ln=='ru'?ru:az;return s},el=(tag,cls,...ch)=>{const e=document.createElement(tag);if(cls)e.className=cls;e.append(...ch);return e},say=(e,az,ru,bad)=>{e.textContent='';e.append(X(az,ru));e.classList.toggle('bad',!!bad)};
const BZ=__BAZA__,D={site:[],works:BZ.works,reviews:BZ.reviews,leads:[],trash:[],priv:[]},ready={},fail={},paint={};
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
paint.site=()=>{C={...C0,...clean(D.site.find(d=>d.id=='config'))};applyC();counter();srvGo()};
// Hədiyyə sayğacı: site/count yalnız təsdiqlənmiş basışların sayı və son qalibdir. Düymə şəxsi linklə (?sira=KOD) açılır; kodu sahib paneldə yoxlayır
let SIRA=(new URLSearchParams(location.search).get('sira')||(()=>{try{return localStorage.getItem('tb-sira')}catch{}})()||'').toUpperCase().match(/^[A-HJ-KM-NP-Z2-9]{6}$/)?.[0]||'';
// server/kod.gs (Google Apps Script): basış dərhal sayılır. Ünvanı paneldə qoşulur (site/srv); qoşulmayıbsa, köhnə yol: kod WhatsApp-a gedir
let SV=null,srvU='',mine='';const srvAsk=async o=>{const r=await fetch(srvU,o?{method:'POST',body:JSON.stringify(o),credentials:'omit'}:{credentials:'omit'});if(!r.ok)throw Error(r.status);const j=await r.json(),s=j.s||(o?null:j);if(s&&Number.isInteger(s.n)){SV=s}return j};
const srvGo=()=>{const u=D.site.find(d=>d.id=='srv')?.url||'';if(!GH||u==srvU||!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u))return;srvU=u;if(SIRA){mine='wait';counter()}(SIRA?srvAsk({op:'check',code:SIRA}).then(j=>{mine=j.st||'none';try{if(j.st)localStorage.setItem('tb-sira',SIRA);else{localStorage.removeItem('tb-sira');if(!/[?&]sira=/.test(location.search))SIRA=''}}catch{}return j.s||srvAsk()}):srvAsk()).catch(()=>{if(mine=='wait')mine='open'}).then(counter)};
$('pb')?.addEventListener('click',()=>{const b=$('pb'),no=()=>{b.classList.remove('no');void b.offsetWidth;b.classList.add('no')};if(!SIRA||mine=='none'){no();return}if(!srvU){$('gft').click();return}if(mine!='open'&&mine!='fail')return;mine='send';navigator.vibrate?.(35);counter();
 srvAsk({op:'press',code:SIRA}).then(j=>{mine=j.st=='done'?(j.win?'win':j.again?'done':'ok'):j.err=='none'?'none':'fail'}).catch(()=>{mine='fail'}).then(()=>{counter();if(mine=='win')$('ctr').scrollIntoView({block:'center',behavior:still?'auto':'smooth'})})});
const MINE={wait:['Kodunuz yoxlanılır...','Проверяем ваш код...','Yoxlanılır','Проверка'],send:['Basışınız yazılır...','Записываем нажатие...','Yazılır','Запись'],
 open:['Düymə sizin üçün açıqdır. Basın, sayğac dərhal dəyişəcək. Hər müştəri bir dəfə basır. Düyməyə basmaqla razılaşırsınız ki, qalib olsanız, adınız və soyadınız saytda göstərilsin.','Кнопка открыта для вас. Нажмите, и счётчик сразу изменится. Каждый клиент нажимает один раз. Нажимая кнопку, вы соглашаетесь, что в случае выигрыша ваши имя и фамилия будут показаны на сайте.','Bas','Нажми'],
 ok:['Qəbul olundu, sayğac dəyişdi. Təşəkkür edirik!','Принято, счётчик изменился. Спасибо!','Basıldı','Нажата'],win:['Təbrik edirik, siz qazandınız! Sayt hədiyyəsi üçün sizinlə əlaqə saxlayacağıq.','Поздравляем, вы выиграли! Мы свяжемся с вами насчёт сайта в подарок.','Qalib!','Победа!'],
 done:['Siz artıq basmısınız. Hər müştəri bir dəfə sayılır.','Вы уже нажимали. Каждый клиент считается один раз.','Basılıb','Нажата'],fail:['Alınmadı. İnterneti yoxlayın və yenidən basın.','Не получилось. Проверьте интернет и нажмите ещё раз.','Yenidən bas','Нажми ещё раз'],none:['Bu link hazırda aktiv deyil. Paketiniz varsa, bizə yazın, yoxlayaq.','Эта ссылка сейчас не активна. Если у вас есть пакет, напишите нам, мы проверим.','Bağlıdır','Закрыта']};
// Hər dövrənin əvvəlində Think Big-in hədiyyə etdiyi addımlar (config: gift) 10 saniyə sonra özü dolur və həmişə ayrıca işarələnir; qalanı yalnız müştəri basışıdır
let gf={r:-1,v:0},look=false;const grow=()=>{clearTimeout(gf.t);if(!look)return;const step=()=>{if(gf.v>=V.gift)return;gf.v++;gf.nw=gf.v;counter();gf.nw=0;gf.t=setTimeout(step,350)};gf.t=setTimeout(step,10000)};
if($('ctr'))new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();look=true;grow()}},{threshold:.3}).observe($('ctr'));
const counter=()=>{const x=$('ctr'),n=V.every,tx=(e,a,r)=>{e.dataset.az=a;e.dataset.ru=r;e.innerHTML=e.dataset[ln]};if(!x||!n)return;const c=SV||D.site.find(d=>d.id=='count')||{},N=Math.max(0,Math.floor(+c.n||0)),k=n-N%n,w=k%100>10&&k%100<15?'клиентов':k%10==1?'клиент':k%10>1&&k%10<5?'клиента':'клиентов',W=c.win;
 tx($('ctr-t'),k==1?'<b>Növbəti basan müştəri</b> saytı hədiyyə alır':`Hədiyyəyə qalıb: <b>${k}</b> müştəri`,k==1?'<b>Следующий нажавший клиент</b> получает сайт в подарок':`До подарка осталось: <b>${k}</b> ${w}`);
 const R=Math.floor(N/n),real=N%n;if(gf.r!=R){clearTimeout(gf.t);gf={r:R,v:real?V.gift:0};grow()}else if(real)gf.v=V.gift;
 $('ctr-b').innerHTML=V.cells>20?'':Array.from({length:V.cells},(_,i)=>i<gf.v?`<i class="g${gf.nw==i+1?' nw':''}"></i>`:i<gf.v+real?'<i class="f"></i>':'<i></i>').join('');
 const G=V.gift;tx($('ctr-g'),(G?`<span class="g">İlk ${G} addım Think Big-dən hədiyyədir</span>`:'')+`<span>Müştərilər: ${real}/${n}</span>`,(G?`<span class="g">${G==1?'Первый шаг дарит':`Первые ${G} ${G<5?'шага':'шагов'} дарит`} Think Big</span>`:'')+`<span>Клиенты: ${real} из ${n}</span>`);
 const no=+W?.no||0,g=$('tibi');$('tb').hidden=!!no;$('bd').hidden=!no;
 if(no){tx($('bd-t'),'Qalib','Победитель');tx($('bd-n'),W.name?esc(W.name):`${no}-${nth(no)} müştəri`,W.name?esc(W.name):`${no}-й клиент`);tx($('bd-p'),'Təbrik edirik! Sayt hədiyyəsi sizindir.','Поздравляем! Сайт в подарок ваш.');$('bd').querySelectorAll('img').forEach(i=>{i.src||=i.dataset.t1})}
 else{tx($('ctr-w'),'Salam, mən Tibiyəm. Qalibin adını burada tabloda göstərəcəyəm.','Привет, я Тиби. Имя победителя покажу здесь на табло.');g.src||=g.dataset.t0}
 const mv=no?$('bd'):g;if(!mv.io&&'IntersectionObserver'in self){mv.io=new IntersectionObserver(e=>mv.classList.toggle('go',e[0].isIntersecting),{threshold:.6});mv.io.observe(mv)}
 // düymə: qırmızı = bağlı, yaşıl = bu müştəri üçün açıq, basılı = sayılıb
 const st=SIRA?srvU?mine:'open':'',Y=MINE[st],b=$('pb'),dn=['send','ok','win','done'].includes(st),gr=dn||st=='open'||st=='fail';b.classList.toggle('gr',gr);b.classList.toggle('dn',dn);b.setAttribute('aria-disabled',!gr||dn);$('gft').classList.toggle('off',gr||st=='wait');$('ctr-p').setAttribute('role','status');
 if(Y){tx($('ctr-p'),Y[0],Y[1]);tx($('pb-t'),Y[2],Y[3])}if(st=='open'&&!srvU)tx($('ctr-p'),'Düymə sizin üçün açıqdır. Basın və hazır mesajı WhatsApp-da göndərin.','Кнопка открыта для вас. Нажмите и отправьте готовое сообщение в WhatsApp.');
 x.classList.add('on')};
paint.works=()=>{document.querySelectorAll('.x').forEach(e=>e.remove());for(const w of ord(D.works).reverse()){const p=$('w-'+(['web','smm','mob'].includes(w.tab)?w.tab:'web')),a=el('article','work x'),t=el('div','',lang2('h2','',w.az,w.ru),lang2('p','',w.taz,w.tru)),u=https(w.link),m=media(w.file);
 if(u){const l=el('a','pill',X('Baxın','Посмотреть'));l.href=u;l.target='_blank';l.rel='noopener';t.append(l)}a.append(t);
 if(m){const f=document.createElement(w.vid?'video':'img');if(w.vid){f.controls=true;f.playsInline=true;f.preload='metadata'}else{f.loading='lazy';f.alt=w.az||w.ru||''}f.src=m;a.append(el('div','xm',f))}p.prepend(a)}};
paint.reviews=()=>{$('rl')?.remove();const l=ord(D.reviews),z=$('rv0');if(z)z.style.display=l.length?'none':'';if(!l.length||!z)return;const u=el('ul','grid rl');u.id='rl';for(const r of l){const n=el('h3'),h=https(r.link);if(h){const a=el('a','',r.name||'');a.href=h;a.target='_blank';a.rel='noopener';n.append(a)}else n.textContent=r.name||'';u.append(el('li','',lang2('p','',r.az,r.ru),n,el('p','',r.biz||'')))}z.after(u)};
if(BZ.works.length)paint.works();if(BZ.reviews.length)paint.reviews();
const gate=(a,r)=>say($('a-gate'),a,r);gate('Yoxlanılır...','Проверяем доступ...');let refresh=null;
const store=(__STORE__)().catch(()=>null);
store.then(async s=>{const no=()=>GH?gate('Admin panel hələ qoşulmayıb: məlumat bazası yoxdur.','Админ-панель ещё не подключена: нет базы данных.'):gate('Bu bölmə yalnız saytın sahibi üçündür. Sahibsinizsə, saytı Claude tətbiqində öz hesabınızla açın.','Этот раздел только для владельца сайта. Если вы владелец, откройте сайт в приложении Claude под своим аккаунтом.');if(!s)return no();
 const w=c=>s.watch(c,(l,sure)=>{D[c]=l;if(sure){ready[c]=true;delete fail[c]}paint[c]?.();refresh?.(c)},e=>{ready[c]=false;fail[c]=e?.az?e:{az:'Məlumat yaddaşı ilə əlaqə kəsildi. Səhifəni yeniləyin.',ru:'Связь с хранилищем прервалась. Обновите страницу.'};refresh?.(c)});
 ['site','works','reviews'].forEach(w);
 if(!await s.owner)return s.signIn?s.signIn($('a-body'),gate):no();
 document.querySelector('.adl').hidden=false;s={...s,...await s.extras()};
 // admin.js yalnız sahib üçün yüklənir, ziyarətçilər onu endirmir
 const f=document.createElement('script');f.src='admin.js';f.onerror=()=>gate('Panel yüklənmədi. Səhifəni yeniləyin.','Панель не загрузилась. Обновите страницу.');
 f.onload=()=>{refresh=self.tbAdmin({$,X,el,say,esc,https,derive,ord,D,ready,fail,C0,BZ,clean,media,s,get C(){return C},get ln(){return ln}});['leads','trash',...(GH?['priv']:[])].forEach(w)};document.body.append(f)});
