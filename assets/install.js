/* زر تثبيت التطبيق على الجوال: يثبّت مباشرة إذا المتصفح يسمح، وإلا يعرض الخطوات */
(()=>{const U=navigator.userAgent,H=document.documentElement,ios=/iPhone|iPad|iPod/.test(U)||(/Mac/.test(U)&&navigator.maxTouchPoints>1),and=/Android/.test(U);
const inapp=/FBAN|FBAV|Instagram|Snapchat|WhatsApp|Line\/|Claude/i.test(U)||/; wv\)/.test(U)||(ios&&!/Safari\//.test(U));
let ev=null;const T=(a,e)=>H.lang==='en'?e:a,alone=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
const show=()=>H.classList.toggle('can-ins',!alone()&&(ios||and||!!ev));show();
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;show()});addEventListener('appinstalled',()=>{ev=null;H.classList.remove('can-ins')});
const URL_=location.origin+location.pathname;
function steps(){
 const share='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>';
 if(inapp)return {h:ios?T('افتحه في Safari أول','Open it in Safari first'):T('افتحه في Chrome أول','Open it in Chrome first'),p:T('أنت فاتحه من داخل تطبيق ثاني، وما يسمح بالتثبيت.','This page is open inside another app, which cannot install it.'),
  l:[T('انسخ الرابط من الزر تحت','Copy the link below'),ios?T('افتح Safari والصق الرابط','Open Safari and paste it'):T('افتح Chrome والصق الرابط','Open Chrome and paste it'),T('اضغط «تثبيت على الجوال» من هناك','Tap “Install on phone” there')],copy:1,chrome:and};
 if(ios)return {h:T('ثبّته على الآيفون','Install on iPhone'),p:'',l:[T('اضغط زر المشاركة ','Tap the Share button ')+share,T('انزل واختر «إضافة إلى الشاشة الرئيسية»','Scroll and choose “Add to Home Screen”'),T('اضغط «إضافة»','Tap “Add”')]};
 return {h:T('ثبّته على الجوال','Install on phone'),p:'',l:[T('اضغط النقاط الثلاث ⋮ فوق في المتصفح','Tap the ⋮ menu at the top of the browser'),T('اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»','Choose “Install app” or “Add to Home screen”'),T('اضغط «تثبيت»','Tap “Install”')],copy:1}}
function sheet(){const s=steps(),d=document.createElement('div');d.className='insd';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',s.h);
 d.innerHTML=`<div class="insc"><h3>${s.h}</h3>${s.p?`<p>${s.p}</p>`:''}<ol>${s.l.map(x=>`<li><span>${x}</span></li>`).join('')}</ol>${s.chrome?`<a class="insg" href="intent://${URL_.replace(/^https:\/\//,'')}#Intent;scheme=https;package=com.android.chrome;end">${T('افتح في Chrome','Open in Chrome')}</a>`:''}${s.copy?`<button type="button" class="insk">${T('انسخ الرابط','Copy link')}</button>`:''}<button type="button" class="insx">${T('إغلاق','Close')}</button></div>`;
 const back=document.activeElement,close=()=>{d.remove();removeEventListener('keydown',k);back&&back.focus&&back.focus()},k=e=>{if(e.key==='Escape')close()};addEventListener('keydown',k);
 d.onclick=async e=>{if(e.target===d||e.target.closest('.insx'))return close();const c=e.target.closest('.insk');if(c){let ok=true;try{await navigator.clipboard.writeText(URL_)}catch(_){ok=false}c.textContent=ok?T('تم النسخ','Copied'):URL_}};
 document.body.append(d);d.querySelector('.insx').focus()}
addEventListener('click',async e=>{if(!e.target.closest||!e.target.closest('[data-ins]'))return;if(ev){const p=ev;ev=null;p.prompt();try{await p.userChoice}catch(_){}show();return}sheet()});
window.insBtn=()=>`<button type="button" class="insb" data-ins><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M12 7v7M9 11.500l3 3 3-3"/></svg><span>${T('تثبيت على الجوال','Install on phone')}</span></button>`;
const L=document.getElementById('insLogin');if(L)L.innerHTML=insBtn()})();
