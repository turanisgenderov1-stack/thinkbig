// GITHUB YADDAŞI (GitHub Pages nəşri). Açıq məlumat: thinkbig/data/data.json (hamı oxuyur). Müraciətlər və səbət: yalnız BAĞLI thinkbig-data reposunda.
// Açar (token) yalnız sahibin brauzerində saxlanır, kodda yoxdur
const githubStore=async()=>{const O='turanisgenderov1-stack',N='tb-auth',J={open:['thinkbig','data/data.json'],shut:['thinkbig-data','baza.json']},where=c=>['leads','trash'].includes(c)?'shut':'open';
 let key='';try{key=localStorage.getItem(N)||''}catch{}
 const api=async(repo,p,o={})=>{const r=await fetch(`https://api.github.com/repos/${O}/${repo}${p}`,{cache:'no-store',...o,headers:{Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',Authorization:'Bearer '+key,...o.headers}});if(!r.ok){const e=Error(r.status==401?(ln=='ru'?'Токен GitHub недействителен.':'GitHub açarı etibarsızdır.'):r.status==403||r.status==404?(ln=='ru'?'У токена нет доступа к репозиторию '+repo+'.':repo+' reposuna açarın icazəsi yoxdur.'):'GitHub '+r.status);e.status=r.status;throw e}return r.status==204?null:r.json()};
 const enc=b=>{let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode(...b.subarray(i,i+32768));return btoa(s)},dec=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)));
 const url=(f)=>'/contents/'+f.split('/').map(encodeURIComponent).join('/');
 const read=async w=>{const[r,f]=J[w];try{const j=await api(r,url(f)),t=j.content?dec(j.content):dec((await api(r,'/git/blobs/'+j.sha)).content);return{sha:j.sha,data:JSON.parse(t)}}catch(e){if(e.status==404)return{data:{}};throw e}};
 const W={},give=(c,l)=>{const w=W[c],s=JSON.stringify(l||[]);if(w&&w.s!==s){w.s=s;w.f(JSON.parse(s),true)}},giveAll=(w,d)=>Object.keys(W).filter(c=>where(c)==w).forEach(c=>give(c,d[c]));
 // yazılar növbə ilə gedir; fayl bu arada dəyişibsə (409), yenidən oxuyub təkrar edirik
 let line=Promise.resolve();const change=(c,f)=>{const job=async()=>{const w=where(c),[r,p]=J[w];if(w=='shut')await isShut();for(let i=0;;i++){const{sha,data}=await read(w);data[c]=f(data[c]||[]);try{await api(r,url(p),{method:'PUT',body:JSON.stringify({message:'Panel: '+c,content:enc(new TextEncoder().encode(JSON.stringify(data,null,1))),...(sha?{sha}:{})})});giveAll(w,data);return}catch(e){if(i<2&&(e.status==409||e.status==422)){await new Promise(z=>setTimeout(z,600));continue}throw e}}};return line=line.then(job,job)};
 // müştəri məlumatı heç vaxt açıq repoya yazılmır
 let shutOK=false;const isShut=async()=>{if(shutOK)return;const r=await api(J.shut[0],'');if(r.private!==true)throw Error(ln=='ru'?'Репозиторий thinkbig-data должен быть закрытым (private).':'thinkbig-data reposu bağlı (private) olmalıdır.');shutOK=true};
 const pub=async()=>{const r=await fetch('data/data.json',{cache:'no-store'});return r.ok?r.json():{}};
 let mine=false;const pull=async w=>{if(w=='shut'){await isShut();giveAll(w,(await read(w)).data)}else giveAll(w,mine?(await read(w)).data:await pub())};
 const later={},ask=(c,err)=>{const w=where(c);(later[w]??=[]).push(err);if(later[w].length==1)setTimeout(()=>{const l=later[w];later[w]=0;pull(w).catch(e=>{if(w=='shut'||mine)l.forEach(f=>f?.(e))})})};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)Object.keys(W).forEach(c=>ask(c))});
 const EXT={'video/mp4':'mp4','image/webp':'webp','image/png':'png','image/jpeg':'jpg'};
 const files={max:20,upload:async f=>{const id=`pf/u-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}.${EXT[f.type]||'jpg'}`;await(line=line.then(()=>{},()=>{}).then(async()=>api('thinkbig',url(id),{method:'PUT',body:JSON.stringify({message:'Panel: fayl',content:enc(new Uint8Array(await f.arrayBuffer()))})})));return{id}},
  list:async()=>({assets:(await api('thinkbig','/contents/pf')).filter(f=>/^u-/.test(f.name)).map(f=>({id:'pf/'+f.name,sha:f.sha,sizeBytes:f.size,createdAt:new Date(parseInt(f.name.split('-')[1],36)).toISOString()}))}),
  delete:async(id,f)=>api('thinkbig',url(id),{method:'DELETE',body:JSON.stringify({message:'Panel: artıq fayl silindi',sha:f.sha})})};
 const dl={save:async({filename,data})=>{const l=el('a');l.href=URL.createObjectURL(new Blob([data]));l.download=filename;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(l.href),9000)}};
 const drop=()=>{key='';try{localStorage.removeItem(N)}catch{}};
 const owner=key?api('thinkbig','').then(r=>mine=r.permissions?.push===true).catch(e=>{if(e.status==401)drop();return false}):Promise.resolve(false);
 return{kind:'github',owner,extras:async()=>{setInterval(()=>{if(!document.hidden)Object.keys(W).forEach(c=>ask(c))},120000);return{files,dl}},
  watch:(c,f,err)=>{W[c]={f};owner.then(()=>ask(c,err))},
  save:(c,id,d)=>{id||=Date.now().toString(36)+Math.random().toString(36).slice(2,8);return change(c,l=>{const i=l.findIndex(x=>x.id==id),n={...d,id};i<0?l.push(n):l[i]=n;return l})},
  del:(c,id)=>change(c,l=>l.filter(x=>x.id!=id)),
  signOut:()=>{drop();location.reload()},
  signIn:(box,g)=>{g('Giriş yalnız saytın sahibi üçündür.','Вход только для владельца сайта.');const i=el('input'),q=el('p','am'),go=el('button','pill solid',X('Daxil ol','Войти')),f=el('form','lgn',el('label','',X('GitHub açarı (token)','Токен GitHub'),i),go,q,el('p','',X('Açar yalnız bu brauzerdə saxlanır.','Токен хранится только в этом браузере.')));i.id='pw-token';i.type='password';i.autocomplete='current-password';i.required=true;q.setAttribute('role','status');box.hidden=false;box.append(f);
   f.addEventListener('submit',async e=>{e.preventDefault();go.disabled=true;key=i.value.trim();try{const r=await api('thinkbig','');if(r.permissions?.push!==true)throw Error(ln=='ru'?'Нет прав на запись в репозиторий.':'Repoya yazmaq icazəsi yoxdur.');localStorage.setItem(N,key);location.reload()}catch(x){key='';i.value='';say(q,x.message||'',x.message||'',true)}finally{go.disabled=false}})}}};
