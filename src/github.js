// GITHUB YADDAŞI (GitHub Pages nəşri). Açıq məlumat: thinkbig/data/data.json (hamı oxuyur). Müraciətlər və səbət: yalnız BAĞLI thinkbig-data reposunda.
// Açar (token) yalnız sahibin brauzerində saxlanır, kodda yoxdur
const githubStore=async()=>{const O='turanisgenderov1-stack',N='tb-auth',J={open:['thinkbig','data/data.json'],shut:['thinkbig-data','baza.json']},where=c=>['leads','trash','priv'].includes(c)?'shut':'open';
 let key='',why=null;try{key=localStorage.getItem(N)||''}catch{}
 // hər xəta iki dildədir və əsl səbəbi deyir. Token növü başlığından bilinir: ghp_ = classic, github_pat_ = fine-grained
 const err=(az,ru,status)=>{const e=Error(ln=='ru'?ru:az);return Object.assign(e,{az,ru,status})},old=()=>/^gh[a-z]_/.test(key),
  noSee=r=>old()?err(`Bu, köhnə növ (classic) tokendir və ${r} reposunu görmür. Fine-grained token ilə daxil olun.`,`Это токен старого типа (classic), и он не видит репозиторий ${r}. Войдите с токеном fine-grained.`,404):err(`Token ${r} reposunu görmür. Tokenin Repository access bölməsində ${r} seçilməlidir.`,`Токен не видит репозиторий ${r}. Его нужно выбрать в разделе Repository access этого токена.`,404),
  noWrite=r=>err(`Tokenin ${r} reposuna yazmaq icazəsi yoxdur. Permissions bölməsində Contents: Read and write olmalıdır.`,`У токена нет права записи в ${r}. В разделе Permissions должно быть Contents: Read and write.`,403);
 const api=async(repo,p,o={})=>{let r;try{r=await fetch(`https://api.github.com/repos/${O}/${repo}${p}`,{cache:'no-store',...o,headers:{Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',Authorization:'Bearer '+key,...o.headers}})}catch{throw err('GitHub ilə əlaqə alınmadı. İnterneti yoxlayın.','Нет связи с GitHub. Проверьте интернет.',0)}
  if(r.ok)return r.status==204?null:r.json();const m=(await r.json().catch(()=>({}))).message||'';
  if(r.status==401)throw err('Token etibarsızdır və ya vaxtı bitib.','Токен недействителен или его срок истёк.',401);
  if(r.status==429||/rate limit/i.test(m))throw err('GitHub sorğu limiti dolub. Bir azdan yenidən cəhd edin.','Превышен лимит запросов GitHub. Попробуйте позже.',429);
  if(r.status==403)throw o.method?noWrite(repo):noSee(repo);if(r.status==404&&!p)throw noSee(repo);if(r.status==404&&o.method)throw noWrite(repo);
  throw err('GitHub cavabı: '+r.status+' '+m,'Ответ GitHub: '+r.status+' '+m,r.status)};
 // hər iki reponu oxumaq və yazmaq icazəsini yoxlayır. Yazı sınağı heç bir faylı dəyişmir: heç yerə bağlanmayan blob yaradır
 const check=async()=>(await Promise.all([J.open[0],J.shut[0]].map(async r=>{try{const j=await api(r,'');if(r==J.shut[0]&&j.private!==true)return opened();await api(r,'/git/blobs',{method:'POST',body:JSON.stringify({content:'thinkbig',encoding:'utf-8'})})}catch(e){return e}}))).filter(Boolean);
 const opened=()=>err('thinkbig-data reposu bağlı (private) olmalıdır.','Репозиторий thinkbig-data должен быть закрытым (private).',1);
 const enc=b=>{let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode(...b.subarray(i,i+32768));return btoa(s)},dec=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)));
 const url=(f)=>'/contents/'+f.split('/').map(encodeURIComponent).join('/');
 const read=async w=>{const[r,f]=J[w];try{const j=await api(r,url(f)),t=j.content?dec(j.content):dec((await api(r,'/git/blobs/'+j.sha)).content);return{sha:j.sha,data:JSON.parse(t)}}catch(e){if(e.status==404)return{data:{}};throw e}};
 const W={},give=(c,l)=>{const w=W[c],s=JSON.stringify(l||[]);if(w&&w.s!==s){w.s=s;w.f(JSON.parse(s),true)}},giveAll=(w,d)=>Object.keys(W).filter(c=>where(c)==w).forEach(c=>give(c,d[c]));
 // yazılar növbə ilə gedir; fayl bu arada dəyişibsə (409), yenidən oxuyub təkrar edirik
 let line=Promise.resolve();const change=(c,f)=>{const job=async()=>{const w=where(c),[r,p]=J[w];if(w=='shut')await isShut();for(let i=0;;i++){const{sha,data}=await read(w);data[c]=f(data[c]||[]);try{await api(r,url(p),{method:'PUT',body:JSON.stringify({message:'Panel: '+c,content:enc(new TextEncoder().encode(JSON.stringify(data,null,1))),...(sha?{sha}:{})})});giveAll(w,data);return}catch(e){if(i<2&&(e.status==409||e.status==422)){await new Promise(z=>setTimeout(z,600));continue}throw e}}};return line=line.then(job,job)};
 // müştəri məlumatı heç vaxt açıq repoya yazılmır
 let shutOK=false;const isShut=async()=>{if(shutOK)return;const r=await api(J.shut[0],'');if(r.private!==true)throw opened();shutOK=true};
 const pub=async()=>{const r=await fetch('data/data.json',{cache:'no-store'});if(!r.ok)throw Error(r.status);return r.json()};
 let mine=false;const pull=async w=>{if(w=='shut'){await isShut();giveAll(w,(await read(w)).data)}else giveAll(w,mine?(await read(w)).data:await pub())};
 // xəta olanda yaddaşdakı surət unudulur ki, əlaqə bərpa olunanda məlumat yenidən verilsin
 const later={},ask=c=>{const w=where(c);if(later[w])return later[w];return later[w]=new Promise(z=>setTimeout(z)).then(()=>{later[w]=0;return pull(w)}).catch(e=>{if(w=='shut'||mine)Object.keys(W).filter(x=>where(x)==w).forEach(x=>{delete W[x].s;W[x].err?.(e)})})};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)Object.keys(W).forEach(c=>ask(c))});
 const EXT={'video/mp4':'mp4','image/webp':'webp','image/png':'png','image/jpeg':'jpg'};
 const files={max:20,upload:async f=>{const id=`pf/u-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}.${EXT[f.type]||'jpg'}`;await(line=line.then(()=>{},()=>{}).then(async()=>api('thinkbig',url(id),{method:'PUT',body:JSON.stringify({message:'Panel: fayl',content:enc(new Uint8Array(await f.arrayBuffer()))})})));return{id}},
  list:async()=>({assets:(await api('thinkbig','/contents/pf')).filter(f=>/^u-/.test(f.name)).map(f=>({id:'pf/'+f.name,sha:f.sha,sizeBytes:f.size,createdAt:new Date(parseInt(f.name.split('-')[1],36)).toISOString()}))}),
  delete:async(id,f)=>api('thinkbig',url(id),{method:'DELETE',body:JSON.stringify({message:'Panel: artıq fayl silindi',sha:f.sha})})};
 const dl={save:async({filename,data})=>{const l=el('a');l.href=URL.createObjectURL(new Blob([data]));l.download=filename;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(l.href),9000)}};
 const drop=()=>{key='';try{localStorage.removeItem(N)}catch{}};
 const owner=key?api('thinkbig','').then(r=>mine=r.permissions?.push===true).catch(e=>{if(e.status==401)drop();why=e;return false}):Promise.resolve(false);
 return{kind:'github',owner,extras:async()=>{setInterval(()=>{if(!document.hidden)Object.keys(W).forEach(c=>ask(c))},120000);return{files,dl}},
  watch:(c,f,err)=>{W[c]={f,err};owner.then(()=>ask(c))},check,reload:()=>Promise.all([ask('site'),ask('leads')]),
  save:(c,id,d)=>{id||=Date.now().toString(36)+Math.random().toString(36).slice(2,8);return change(c,l=>{const i=l.findIndex(x=>x.id==id),n={...d,id};i<0?l.push(n):l[i]=n;return l})},
  del:(c,id)=>change(c,l=>l.filter(x=>x.id!=id)),
  signOut:()=>{drop();location.reload()},
  signIn:(box,g)=>{g('Giriş yalnız saytın sahibi üçündür.','Вход только для владельца сайта.');const i=el('input'),q=el('div','am'),go=el('button','pill solid',X('Daxil ol','Войти')),f=el('form','lgn',el('label','',X('GitHub açarı (token)','Токен GitHub'),i),go,q,el('p','',X('Token yalnız bu brauzerdə saxlanır. thinkbig və thinkbig-data repolarına Contents: Read and write icazəsi lazımdır.','Токен хранится только в этом браузере. Нужен доступ к thinkbig и thinkbig-data с правом Contents: Read and write.')));i.id='pw-token';i.type='password';i.autocomplete='current-password';i.required=true;q.setAttribute('role','status');box.hidden=false;box.append(f);if(why)say(q,why.az,why.ru,true);
   f.addEventListener('submit',async e=>{e.preventDefault();go.disabled=true;key=i.value.trim();say(q,'Yoxlanılır...','Проверяем...');const bad=await check().catch(x=>[x]);if(!bad.length){try{localStorage.setItem(N,key);location.reload();return}catch{bad.push(err('Brauzer tokeni saxlaya bilmədi. Gizli rejimdən çıxın.','Браузер не смог сохранить токен. Выйдите из режима инкогнито.'))}}key='';i.value='';q.textContent='';q.classList.add('bad');[...new Map(bad.map(x=>[x.az,x])).values()].forEach(x=>q.append(el('p','',X(x.az||x.message,x.ru||x.message))));go.disabled=false})}}};
