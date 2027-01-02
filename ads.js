// Reklam yerləri. config.json-da "adsense" (ca-pub-...) və blok nömrəsi yazılmayınca heç nə görünmür və yüklənmir.
// Panelə daxil olan cihazda reklam yüklənmir: kənar skript GitHub tokeninə yaxın işləməməlidir.
(()=>{const C={"adsense": "", "ad_middle": "", "ad_bottom": "", "ad_mekteb": ""};if(!/^ca-pub-\d{10,}$/.test(C.adsense))return;
try{if(location.hash=='#admin'||localStorage.getItem('tb-auth'))return}catch{return}
const list=[...document.querySelectorAll('[data-ad]')].filter(e=>/^\d+$/.test(C[e.dataset.ad]));if(!list.length)return;
for(const e of list){const i=document.createElement('ins');i.className='adsbygoogle';i.style.cssText='display:block;min-height:100px;margin:16px 0';i.dataset.adClient=C.adsense;i.dataset.adSlot=C[e.dataset.ad];i.dataset.adFormat='auto';i.dataset.fullWidthResponsive='true';e.append(i);e.hidden=false;(window.adsbygoogle=window.adsbygoogle||[]).push({})}
const s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+C.adsense;document.head.append(s)})();
