// Yeni versiya: brauzerin keşindəki köhnə səhifə özü yenilənir. Forma doldurulursa, gözləyirik
{const VER=__VER__;let first=true;const chk=async()=>{const start=first;first=false;if(document.hidden)return;try{const v=(await(await fetch('version.json?'+Date.now(),{cache:'no-store'})).json()).v,busy=location.hash=='#admin'&&!start||[...document.querySelectorAll('#f input,#f textarea')].some(e=>e.value);if(v&&v!=VER&&!busy&&sessionStorage.getItem('tb-new')!=v){sessionStorage.setItem('tb-new',v);await fetch(location.pathname,{cache:'reload'});location.reload()}}catch{}};
addEventListener('load',chk);document.addEventListener('visibilitychange',chk);
// bu saytın köhnə versiyalarından qalan açarlar silinir
try{const ok=['tb-lang','tb-mode','tb-auth'];Object.keys(localStorage).filter(k=>k.startsWith('tb-')&&!ok.includes(k)).forEach(k=>localStorage.removeItem(k))}catch{}}
