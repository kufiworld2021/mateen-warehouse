const VER=25;
/* ===== مستودع متين — المنطق المشترك لكل النماذج ===== */
let L='ar';
const T={
 appName:['مسح مستودع متين','Mateen Warehouse Scan'],appName0:['مستودع متين','Mateen Warehouse'], wms:['نظام إدارة مستودع المصنع','Factory warehouse management'],
 enterPin:['أدخل رمز الدخول','Enter access code'], enter:['دخول','Sign in'],
 wrongPin:['رمز غير صحيح','Wrong code'], pin4:['أدخل الرمز المكوّن من 6 أرقام','Enter the 6-digit code'],
 internal:['نظام داخلي — مصنع متين للصناعات الخشبية','Internal — Mateen Wood Industries'],
 navHome:['الرئيسية','Home'], navMoves:['الحركات','Movements'], navStock:['المخزون','Inventory'],
 welcome:['أهلاً بك 👋','Welcome 👋'], todaySum:['ملخص مستودع متين','Mateen warehouse summary'],
 totalItems:['إجمالي الأصناف','Total items'], itemsStored:['أصناف المستودع','Stored items'],
 movesToday:['عدد الحركات','Movements'], uncounted:['غير محسوب','Uncounted'],
 uncountedItems:['أصناف غير محسوبة','Uncounted items'], racks:['الأرفف','ROFF'],
 repShort:['التقرير','Report'], scanShort:['مسح','Scan'],
 recvBig:['تسجيل استلام','Receive items'], issueBig:['تسجيل صرف','Issue items'],
 lastMoves:['آخر الحركات','Recent movements'], whMoves:['حركات المستودع','Warehouse movements'],
 viewAll:['عرض الكل','View all'],
 time:['الوقت','Time'], typeL:['النوع','Type'], item:['الصنف','Item'], party:['الجهة','Party'], qty:['الكمية','Qty'],
 docNo:['رقم المستند','Doc no.'], rcv:['استلام','Receive'], iss:['صرف','Issue'],
 movesLog:['سجل الحركات','Movement log'],
 all:['الكل','All'], searchMove:['ابحث بالصنف أو الجهة أو رقم المستند','Search item, party or doc'],
 itemLbl:['الصنف','Item'], qtyLbl:['الكمية','Quantity'], rack:['الرف','ROFF'],
 supplier:['الجهة الموردة','Supplying party'], beneficiary:['الجهة المستفيدة','Receiving party'],
 confirm:['تأكيد الحركة','Confirm'], summary:['ملخص الصنف','Item summary'],
 curBal:['الرصيد الحالي','Current balance'], afterBal:['الرصيد بعد الحركة','Balance after'],
 name:['الاسم','Name'], codeL:['الكود','Code'],
 pickItem:['اختر الصنف.','Choose an item.'], needParty:['اكتب الجهة.','Enter the party.'],
 needQty:['اكتب كمية صحيحة أكبر من صفر.','Enter a quantity above zero.'],
 overBal:['الكمية أكبر من الرصيد المتاح','Quantity exceeds balance'],
 unknownBC:['الباركود المقروء غير مسجل في النظام: ','Barcode not registered: '],
 scanT:['مسح باركود الصنف','Scan item barcode'], scanHint:['وجّه الكاميرا على الملصق المربع','Point the camera at the label'],
 close:['إغلاق','Close'], camFail:['تعذّر فتح الكاميرا: ','Camera failed: '], camManual:[' — تقدر تختار الصنف يدوياً.',' — pick the item manually.'],
 docRcv:['مستند استلام','Receive note'], docIss:['مستند صرف','Issue note'],
 dateL:['التاريخ','Date'], print:['طباعة المستند','Print'], newMove2:['حركة جديدة','New movement'],
 stockGuide:['دليل المخزون','Inventory guide'], printLabels:['طباعة ملصقات الباركود','Print barcode labels'],
 tabItems:['الأصناف','Items'], tabShelves:['الأرفف','ROFF'], tabCats:['التصنيفات','Categories'], tabCount:['الجرد','Count'], tabPrice:['التسعير','Pricing'], tabLabels:['<span class="wl">ملصقات </span>الباركود','Barcode<span class="wl"> labels</span>'],
 searchStock:['بحث بالاسم أو الكود أو الرف','Search name, code or ROFF'],
 countStat:['حالة الجرد','Count status'], countedL:['محسوب','Counted'],
 itemsN:['صنف','items'], balance:['الرصيد','Balance'], barcode:['الباركود','Barcode'],
 rackContents:['أصناف الرف','ROFF items'], noRack:['بدون رف','No ROFF'],
 searchCat:['بحث عن تصنيف','Search categories'], searchItem:['بحث عن صنف','Search items'],
 unitPrice:['سعر الوحدة (ر.س)','Unit price (SAR)'], savePrice:['حفظ السعر','Save price'],
 notPriced:['غير مسعّر','Not priced'], totVal:['القيمة الإجمالية','Total value'],
 priceSaved:['تم حفظ السعر','Price saved'], badPrice:['أدخل سعراً صحيحاً','Enter a valid price'],
 last2:['آخر حركتين','Last two movements'], itemBC:['باركود الصنف','Item barcode'],
 backItems:['→ الأصناف','→ Items'], category:['التصنيف','Category'],
 noMoves:['لا توجد حركات','No movements'], noRes:['لا توجد نتائج','No results'],
 moveSaved:['تم تسجيل الحركة','Movement recorded'],
 dark:['🌙 الوضع الداكن','🌙 Dark'], sunny:['☀️ الوضع الشمسي','☀️ Light'],
 logout:['⎋ قفل الشاشة','⎋ Lock'], sar:['ر.س','SAR'],
 selItem:['آخر صنف عليه حركة','Last moved item'], recRack:['الرف الموصى به','Recommended ROFF'],
 useRack:['استخدم هذا الرف','Use this ROFF'], freeSpace:['مساحة متاحة','Space available'],
 corridor:['ستاند أرفف','ROFF STAND'], helpT:['مركز متين للمساعدة','Mateen help center'],
 helpP:['تحتاج مساعدة في الجرد أو الباركود؟ تواصل مع الإدارة.','Need help? Contact management.'],
 updated:['محدّث','updated'], needsCount:['تحتاج جرد','needs count'],
 avgT:['متوسط زمن الصرف','Avg issue time'], searchWh:['ابحث في حركات المستودع','Search warehouse movements'],
 curBalShort:['الرصيد','Balance'], curRack:['الرف الحالي','Current ROFF'],
 whCard:['بطاقة المستودع','Warehouse card'], mainWh:['المستودع الرئيسي','Main warehouse'],
 inflow:['الوارد','Inbound'], outflow:['الصادر','Outbound'], flowTitle:['حركة المخزون','Stock flow'],
 welcomeBack:['أهلاً بعودتك،','Welcome back,'], manager:['مدير المستودع','Warehouse manager'],
 dash:['لوحة المستودع','Warehouse board'], todayPlan:['جدول اليوم','Today'],
 openLog:['فتح سجل الحركات','Open the log'], editPlan:['تعديل الجدول','Adjust'],
 daySummary:['ملخص اليوم','Today brief'], weeklyCount:['جدول الجرد الأسبوعي','Weekly count'],
 countRatio:['نسبة الجرد','Count ratio'], readMore:['اقرأ المزيد','Read more'],
 cats:['التصنيفات','Categories'], newest:['الأحدث','Newest'], mostMoved:['الأكثر حركة','Most moved'],
 latestItems:['أحدث الأصناف','Latest items'], myCat:['تصنيفي','My tag'],
 overview:['نظرة عامة','Overview'], monthly:['شهري','Monthly'],
 navReport:['تقرير الصرف','Issue report'], repT:['تقرير الصرف الشهري','Monthly Issue Report'],
 repSub:['مصنع متين للصناعات الخشبية · نظام مستودع المصنع','Mateen Wood Industries · Factory Warehouse System'],
 monthW:['الشهر','Month'], fromTo:['من','From'], toW:['إلى','to'], issuedAt:['أصدر في','Issued at'],
 outMovesN:['حركة صرف','issue moves'], outPcs:['قطعة مصروفة','pieces issued'], destsN:['جهات مستفيدة','destinations'],
 whKeeper:['أمين المستودع','Warehouse keeper'], facMgr:['مدير المصنع','Factory manager'],
 noOut:['لا توجد حركات صرف في هذا الشهر','No issue moves in this month'],
 printRep:['طباعة التقرير','Print report'],
 totMoves:['إجمالي الحركات','Total moves'], totPcs:['إجمالي القطع','Total pieces'],
 dailyIn:['الوارد اليومي','Daily inbound'], toProd:['الصرف للإنتاج','Issue to production'],
 countE3:['جرد الرف E3','Count ROFF E3'], arrange:['ترتيب ستاندات الأرفف','Arrange ROFF STANDS'],
 whMap:['مخطط المستودع','Warehouse map'], activeRack:['الرف النشط','Active ROFF'],
 scanPkg:['مسح الطرد','Scan package'], moveTo:['انقل إلى الرف','Move to ROFF'],
 whOverview:['نظرة عامة على المستودع','Warehouse overview'], lastUpd:['آخر تحديث','Last update'], countedItems:['أصناف محسوبة','Counted items']
};
const CAT_EN={'إكسسوارات وتشطيب':'Accessories & Finishing','غراء ومواد كيماوية':'Adhesives & Chemicals','حوامل وعلاقات وزوايا':'Brackets & Hangers','إضاءة وكهرباء':'Lighting & Electrical','براغي ومسامير ودبابيس':'Screws, Nails & Staples','مفصلات':'Hinges','أرجل وقواعد':'Legs & Bases','مينيفيكس وخوابير':'Minifix & Dowels','عرض ومتفرقات':'Showroom & Misc','سباكة ووصلات':'Plumbing & Fittings','سحّابات ومجاري':'Drawer Slides','تغليف ومستهلكات':'Packaging & Consumables','عدد وأدوات عامة':'Tools & Equipment'};
const UNIT_EN={'قطعة':'pcs','كراتين':'cartons','كراتين صغيرة':'small ctn','كراتين كبيرة':'large ctn','أطقم':'sets','كفر':'covers','حبة':'pcs','دبوس':'pins','علبة':'box','عبوة صالة':'refills','مشابك':'clips','لفة':'rolls','رول':'rolls','باكيت':'packets','عبوات':'packs','متر':'m','لامبا':'lamps','طقم':'sets','سحاب':'slides','لوح شيت':'sheets','—':'—'};
const t=k=>T[k]?T[k][L==='ar'?0:1]:k;
const iName=i=>L==='ar'?i.ar:i.en;
const iCat=c=>L==='ar'?c:(CAT_EN[c]||c);
const iUnit=u=>L==='ar'?u:(UNIT_EN[u]||u);

const USERS={
 radwan:{ar:'رضوان الرشيد',en:'Radwan Al-Rasheed',rar:'مدير المصنع',ren:'Factory manager',ini:'ر'},
 nawas:{ar:'نواس الأميري',en:'Nawaz Al-Amiri',rar:'مدير المصنع / أمين المستودع / مسؤول الوارد',ren:'Factory manager / Warehouse keeper / Receiving officer',ini:'ن'},
 ammar:{ar:'عمار أبو الخير',en:'Ammar Abu Al-Khair',rar:'مسؤول الصرف',ren:'Issuing officer',can:'out',ini:'ع'}
};
let ME=null;
/* عمار للصرف فقط، نواس ورضوان للاثنين */
const ROWGO=`<td class="rgo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></td>`;
const mayDo=ty=>{const c=(USERS[ME]||{}).can;return !c||c===ty};
function denied(ty){const k=ty==='in'?'nawas':'ammar',u=USERS[k];toast(ty==='in'?tr('الاستلام عند '+u.ar,'Receiving is handled by '+u.en):tr('الصرف عند '+u.ar,'Issuing is handled by '+u.en))}
const K_MOV='mtnw_moves', K_OK='mtnw_ok', K_PRC='mtnw_prices';
const BY_CODE={}; ITEMS.forEach(i=>BY_CODE[i.c]=i);
const MEM={};
function load(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):(k in MEM?MEM[k]:d)}catch(e){return k in MEM?MEM[k]:d}}
function save(k,v){MEM[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
let MOVES=[],PRICES={};

const counted=i=>i.q!==null&&i.q!==undefined;
function balance(code){const it=BY_CODE[code];if(!it)return 0;let b=counted(it)?it.q:0;MOVES.forEach(m=>{if(m.code===code&&!m.x)b+=m.t==='in'?m.qty:-m.qty});return b}
function nextId(ty){const p=ty==='in'?'IN-':'OUT-';let mx=0;MOVES.forEach(m=>{if(m.t===ty){const n=parseInt(String(m.id).split('-')[1],10);if(n>mx)mx=n}});return p+String(mx+1).padStart(4,'0')}
const num=n=>(Math.round(n*100)/100).toLocaleString('en-US');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad2=n=>String(n).padStart(2,'0');
const todayISO=()=>{const d=new Date();return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate())};
const nowHM=()=>{const d=new Date();return pad2(d.getHours())+':'+pad2(d.getMinutes())};
const fmtD=iso=>{const p=String(iso).split('-');return p.length===3?`${p[2]}/${p[1]}/${p[0]}`:iso};
const todayDMY=()=>fmtD(todayISO());
const fmtT=s=>{const p=String(s||'').match(/^(\d{1,2}):(\d{2})/);return p?pad2(p[1]%12||12)+':'+p[2]+(p[1]<12?'\u00a0AM':'\u00a0PM'):String(s||'')};
setInterval(()=>document.querySelectorAll('[data-now]').forEach(e=>{const v=fmtT(nowHM());if(e.textContent!==v)e.textContent=v}),5000);
const balTxt=it=>{const b=balance(it.c);return counted(it)?(num(b)+(it.u&&it.u!=='—'?' '+iUnit(it.u):'')):t('uncounted')};
const toast=m=>{const e=document.getElementById('toast');if(!e)return;e.textContent=m;e.classList.add('show');clearTimeout(e._h);e._h=setTimeout(()=>e.classList.remove('show'),1800)};
const qrCell=c=>`<span class="qrbox" data-qr="MTN-${esc(c)}"></span>`;
const pillFor=ty=>ty==='in'?`<span class="pill in">${t('rcv')}</span>`:`<span class="pill out">${t('iss')}</span>`;

const S={page:'home',ft:'in',pre:'',doc:null,item:null,lf:'all',qm:'',day:'',tab:'items',qs:'',stat:'all',shelf:'A',std:'A',sv:'home',lv:'home',pv:'home',lb:'A',ql:'',cat:'',qc:'',qp:'',pf:'all',pcode:'',pbuf:'',rm:new Date().toISOString().slice(0,7)};
const navOf=p=>p==='home'?'home':(p==='stock'||p==='item'?'stock':(p==='report'?'report':'moves'));

function movesTable(rows){
 return rows.length?`<div class="tw"><table><thead><tr><th>${t('docNo')}</th><th>${t('time')}</th><th>${t('typeL')}</th><th>${t('item')}</th><th>${t('party')}</th><th>${t('qty')}</th></tr></thead><tbody>
 ${rows.map(m=>{const it=BY_CODE[m.code];return `<tr class="clk ${m.x?'mx':''}" data-doc="${esc(m.id)}"><td><span class="code">${esc(docNo(m.id))}</span></td><td><span class="code"><bdi dir="ltr">${fmtD(m.date)} · ${fmtT(m.tm)}</bdi></span></td><td>${m.x?`<span class="pill cxl">${tr('ملغاة','Cancelled')}</span>`:pillFor(m.t)}</td><td>${it?esc(iName(it)):esc(m.code)}${m.n>1?` <span class="mor">+${m.n-1}</span>`:''}</td><td class="muted">${esc(m.party)}${m.by?` <span class="mby">· ${esc(byName(m.by))}</span>`:''}</td><td><b class="num">${m.n>1?cntItems(m.n):num(m.qty)}</b></td></tr>`}).join('')}
 </tbody></table></div>`:`<div class="muted" style="text-align:center;padding:26px;font-weight:600">${t('noMoves')}</div>`;
}

/* مساعدات للنماذج */
const H={t,L:()=>L,esc,num,iName,iCat,iUnit,balance,counted,balTxt,fmtD,todayDMY,pillFor,movesTable,qrCell,cntItems:n=>cntItems(n),
 get ITEMS(){return ITEMS},get MOVES(){return MOVES},BY_CODE,
 stats(){return {total:ITEMS.length,unc:ITEMS.filter(i=>!counted(i)).length,moves:docsOf(MOVES.filter(m=>!m.x)).length,
  racks:[...new Set(ITEMS.map(i=>i.sh))].filter(s=>s!=='—').length,
  inQty:MOVES.filter(m=>!m.x&&m.t==='in').reduce((s,m)=>s+m.qty,0),
  outQty:MOVES.filter(m=>!m.x&&m.t==='out').reduce((s,m)=>s+m.qty,0)}},
 latest(n){return docsOf(MOVES.filter(m=>!m.x)).reverse().slice(0,n).map(d=>Object.assign({},d.lines[0],{n:d.lines.length}))},
 lastItem(){const m=MOVES.filter(m=>!m.x).pop();return m?BY_CODE[m.code]:ITEMS[0]},
 topShelves(n){const sh=[...new Set(ITEMS.map(i=>i.sh))].filter(s=>s!=='—');return sh.map(s=>({s,n:ITEMS.filter(i=>i.sh===s).length})).sort((a,b)=>b.n-a.n).slice(0,n)},
 catList(n){const cs=[...new Set(ITEMS.map(i=>i.k))];return cs.slice(0,n)}
};

/* ===== الصفحات ===== */
const V={};
const MON_AR=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const MON_EN=['January','February','March','April','May','June','July','August','September','October','November','December'];
function monLabel(ym){const p=ym.split('-');return (L==='ar'?MON_AR:MON_EN)[+p[1]-1]+' '+p[0]}
function monDays(ym){const p=ym.split('-');return new Date(+p[0],+p[1],0).getDate()}
/* ===== تطبيق المسح: استلام وصرف وجرد بس. باقي المستودع في ملف «مستودع متين» ===== */
const tr=(a,e)=>L==='ar'?a:e;
const SIC={in:'<path d="M12 3v11M7.500 9.500 12 14l4.500-4.500M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',out:'<path d="M12 14V3M7.500 7.500 12 3l4.500 4.500M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',count:'<path d="M9 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-3M9 3h6v4H9zM8.500 14l2.500 2.500 4.500-5"/>',view:'<circle cx="11" cy="11" r="6.500"/><path d="m20 20-4-4"/>'};
const sic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SIC[k]}</svg>`;
const BACK=`<button type="button" class="back" data-home aria-label="رجوع"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>`;
V.home=()=>{const n=load(K_CQ,[]).length+load(K_PQ,[]).length,T=todayISO(),L3=docsOf(MOVES.filter(m=>m.date===T)).reverse().slice(0,4),c=[mayDo('in')&&['in',tr('استلام','Receive'),tr('بضاعة داخلة','Goods in')],mayDo('out')&&['out',tr('صرف','Issue'),tr('بضاعة طالعة','Goods out')],mayDo('in')&&['count',tr('جرد','Count'),tr('عدّ الموجود','Count stock')],['view',tr('عرض صنف','Show item'),tr('رصيده ومكانه','Balance and place')]].filter(Boolean);
 return `${n?`<div class="cntw" role="status"><b>${n} ${tr('محفوظ بالجوال ولسه ما راح للشيت.','saved on this phone and not sent yet.')}</b><button type="button" class="btn sec" data-cpush>${tr('أرسل الحين','Send now')}</button></div>`:''}
 <div class="sgo">${c.map(x=>`<button type="button" class="sg-${x[0]}" data-go1="${x[0]}">${sic(x[0])}<b>${x[1]}</b><small>${x[2]}</small></button>`).join('')}</div>
 ${L3.length?`<section class="card slast"><h2>${tr('فواتير اليوم','Today')}</h2>${L3.map(d=>`<button type="button" data-doc1="${esc(d.id)}"><span><b>${esc(d.party)}</b><em><bdi dir="ltr">${esc(docNo(d.id))}</bdi> · ${fmtT(d.tm)}</em></span><i class="${d.x?'x':d.t}">${d.x?tr('ملغاة','Cancelled'):d.t==='in'?tr('استلام','In'):tr('صرف','Out')}</i></button>`).join('')}</section>`:''}${window.insBtn?insBtn():''}<p class="ver">${tr('نسخة ','Version ')+VER}</p>`};
V.stock=()=>`<div class="ph shd">${BACK}<h1 class="pt">${tr('الجرد','Count')}</h1></div>${stCount()}`;
V.doc=()=>{const d=docsOf(MOVES.filter(m=>m.id===S.doc))[0];if(!d)return V.home();
 return `<div class="ph shd">${BACK}<h1 class="pt">${d.t==='in'?tr('فاتورة استلام','Receive invoice'):tr('فاتورة صرف','Issue invoice')}</h1></div>
 <div class="card sdoc ${d.x?'x':''}"><strong>${d.x?tr('ملغاة','Cancelled'):'✓ '+tr('انحفظت في الشيت','Saved')}</strong><b class="ino" dir="ltr">${esc(docNo(d.id))}</b><p>${esc(d.party)} · <bdi dir="ltr">${fmtD(d.date)} · ${fmtT(d.tm)}</bdi></p>
 ${d.lines.map(m=>{const it=BY_CODE[m.code];return `<div class="sl"><span><b>${it?esc(iName(it)):esc(m.code)}</b><em>${tr('الرصيد الحين','Balance now')}: ${it?esc(balTxt(it)):'—'}</em></span><strong>${num(m.qty)}<small>${it?esc(iUnit(it.u)):''}</small></strong></div>`}).join('')}</div>
 ${mayDo(d.t)?`<button type="button" class="btn block sbig" data-go1="${d.t}">${tr('مسح فاتورة جديدة','Scan a new invoice')}</button>${d.x?'':`<button type="button" class="btn sec block" data-ivcancel="${esc(d.id)}">${tr('إلغاء هذي الفاتورة','Cancel this invoice')}</button>`}`:''}`};
V.item=()=>{const it=BY_CODE[S.item];if(!it)return V.home();const l=plOf(it.c);
 return `<div class="ph shd">${BACK}<h1 class="pt">${esc(iName(it))}</h1></div>
 <div class="card sdoc"><p><bdi dir="ltr">MTN-${esc(it.c)}</bdi></p><div class="sl"><span><b>${tr('الرصيد','Balance')}</b></span><strong>${counted(it)?num(balance(it.c)):'—'}<small>${counted(it)?esc(iUnit(it.u)):t('uncounted')}</small></strong></div>
 ${l.length?l.map(x=>`<div class="sl"><span><b>${tr('المكان','Place')} <bdi class="rkb" dir="ltr">${esc(x.p)}</bdi></b><em>${tr('آخر جرد','Last count')}</em></span><strong>${num(x.q)}</strong></div>`).join(''):`<div class="sl"><span><b>${tr('المكان','Place')}</b></span><strong>${esc(it.sh)}</strong></div>`}</div>
 <button type="button" class="btn block sbig" data-go1="view">${tr('امسح صنف ثاني','Scan another item')}</button>`};
/* يبدأ المسح من أول ضغطة */
function scanGo(k){if(k==='in'||k==='out'){go('form',{ft:k});openScan(false,k)}else if(k==='count'){go('stock',{tab:'count'});cPl()?openScan(true):plPick(()=>openScan(true))}else{if(S.page==='form')go('home');openScan()}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-go1]'),d=e.target.closest('[data-doc1]');
 if(a)scanGo(a.dataset.go1);else if(d)go('doc',{doc:d.dataset.doc1});else if(e.target.closest('[data-home]')){go('home');sync()}else if(e.target.closest('#btnScan'))openScan();
 else{const f=e.target.closest('[data-form]');if(f){if(!mayDo(f.dataset.form))denied(f.dataset.form);else go('form',{ft:f.dataset.form})}}
 const u=e.target.closest('#userBtn'),p=document.getElementById('userPop');if(u){p.hidden=!p.hidden;u.setAttribute('aria-expanded',!p.hidden)}else if(!p.hidden){p.hidden=true;document.getElementById('userBtn').setAttribute('aria-expanded',false)}});

/* ===== الجرد بالمسح ===== كل كيس له باركود تسلسلي. الممسوح ينحفظ بالجوال أول، ثم يروح للشيت، فلو انقطع النت ما يضيع ===== */
const K_CQ='mtnw_countq';let SERIES=[],COUNTS=[],CSET=new Set(),cntBusy=false;
const serOf=c=>{const m=/^([A-Z]{2,5})-(\d{3,4})$/.exec(c),s=m&&SERIES.find(x=>x.c===m[1]);return s?{s,ok:+m[2]>=1&&+m[2]<=s.n}:null};
const cntAll=p=>new Set([...COUNTS.map(x=>x.c),...load(K_CQ,[])].filter(c=>c.startsWith(p+'-')));
/* يرجع: جديد، مكرر، أو غلط */
function cntAdd(c){const z=serOf(c);if(!z||!z.ok)return 'bad';if(!mayDo('in'))return 'no';const q=load(K_CQ,[]);if(CSET.has(c)||q.includes(c))return 'dup';q.push(c);save(K_CQ,q);clearTimeout(cntAdd.t);cntAdd.t=setTimeout(cntPush,1500);return 'new'}
async function cntPush(){const q=load(K_CQ,[]);if(!q.length||cntBusy||!ME||!TOKEN)return;cntBusy=true;
 try{const o=await api({a:'count',codes:q.slice(0,1000)});save(K_CQ,load(K_CQ,[]).filter(c=>!q.includes(c)));applyData(o)}catch(e){S.cerr=e&&e.err==='net'?tr('ما فيه نت الحين. بيروح لحاله أول ما يرجع.','No internet now. It will be sent when it is back.'):apiMsg(e);cntBusy=false;cntShow();return}
 S.cerr='';cntBusy=false;cntShow();if(load(K_CQ,[]).length)cntPush()}
const cntShow=()=>{if(S.page==='stock'&&S.tab==='count')render()};
addEventListener('online',cntPush);
/* ===== جرد الأماكن: مكان ثم صنف ثم عدد. ينحفظ بالجوال أول ثم يروح للشيت ===== */
const K_PQ='mtnw_placeq',K_CPL='mtnw_place',PLRE=/^([A-OQ-Z][1-3]|P[1-9]\d?)$/;let PLACES=[],plBusy=false;
const cPl=()=>{const p=load(K_CPL,'');return PLRE.test(p)?p:''},isPal=p=>p[0]==='P';
/* اللي بالشيت، وفوقه اللي لسه ما انرسل */
const plRows=()=>{const m=new Map(PLACES.map(x=>[x.p+'|'+x.c,x]));load(K_PQ,[]).forEach(x=>{const k=x.p+'|'+x.c;x.q===null?m.delete(k):m.set(k,x)});return [...m.values()].filter(x=>BY_CODE[x.c])};
const plWhere=p=>isPal(p)?tr('طبلية','Pallet'):tr('ستاند '+p[0],'Stand '+p[0])+' · '+[tr('فوق','Top'),tr('وسط','Middle'),tr('تحت','Bottom')][p[1]-1];
const plOf=c=>plRows().filter(x=>x.c===c);
function plSet(p){save(K_CPL,p);if(S.page==='stock'&&S.tab==='count')render()}
function plSave(x){const q=load(K_PQ,[]);q.push({...x,id:Date.now()+Math.random()});save(K_PQ,q);clearTimeout(plSave.t);plSave.t=setTimeout(plPush,600);cntShow()}
async function plPush(){const q=load(K_PQ,[]);if(!q.length||plBusy||!ME||!TOKEN)return;plBusy=true;S.cerr='';
 try{const o=await api({a:'places',lines:q.slice(0,200).map(x=>({p:x.p,c:x.c,q:x.q,u:x.u,n:x.n||0}))}),sent=new Set(q.slice(0,200).map(x=>x.id));save(K_PQ,load(K_PQ,[]).filter(x=>!sent.has(x.id)));applyData(o)}
 catch(e){S.cerr=e&&e.err==='net'?tr('ما فيه نت الحين. بيروح لحاله أول ما يرجع.','No internet now. It will be sent when it is back.'):apiMsg(e);plBusy=false;cntShow();return}
 plBusy=false;cntShow();if(load(K_PQ,[]).length)plPush()}
addEventListener('online',plPush);
/* اختيار المكان */
function plPick(then){const n={};plRows().forEach(x=>n[x.p]=(n[x.p]||0)+1);const cur=cPl(),bt=p=>`<button type="button" data-pp="${p}" class="${p===cur?'on':''}" aria-pressed="${p===cur}"><b dir="ltr">${p}</b>${n[p]?`<small>${n[p]}</small>`:''}</button>`;
 const w=modalBox('ivmd ppk',`<h3>${tr('وين أنت الحين؟','Where are you now?')}</h3><p>${tr('اختر الرف أو الطبلية، أو امسح ملصقها.','Pick the shelf or pallet, or scan its label.')}</p><h4>${tr('الأرفف','ROFF')}</h4><div class="ppg s3">${'ABCDEFGH'.split('').map(l=>[1,2,3].map(k=>bt(l+k)).join('')).join('')}</div><h4>${tr('الطبالي','Pallets')}</h4><div class="ppg">${Array.from({length:Math.max(12,...plRows().filter(x=>isPal(x.p)).map(x=>+x.p.slice(1)))},(_,i)=>bt('P'+(i+1))).join('')}</div><div class="lbx"><button type="button" class="btn sec" data-x>${tr('رجوع','Back')}</button></div>`,()=>'');
 w.addEventListener('click',e=>{const b=e.target.closest('[data-pp]');if(b){plSet(b.dataset.pp);w.querySelector('[data-x]').click();then&&then()}})}
/* العدد */
const CU=['كرتون','كيس','حبة','قطعة','علبة','رول','طقم','جوز'],toNum=v=>{const s=String(v).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫,]/g,'.').trim();return /^\d+(\.\d+)?$/.test(s)?Math.round(+s*100)/100:NaN};
function plQty(c,again){const p=cPl(),it=BY_CODE[c];if(!it)return;if(!p){plPick(()=>plQty(c,again));return}
 const all=plOf(c),me=all.find(x=>x.p===p),oth=all.filter(x=>x.p!==p),u0=me?me.u:oth.length?oth[0].u:it.u&&it.u!=='—'?it.u:'كرتون',us=[...new Set([u0,...CU])];
 const w=modalBox('ivmd pqty',`<div class="pqh"><b class="rkb" dir="ltr">${esc(p)}</b><div><h3>${esc(iName(it))}</h3><em dir="ltr">MTN-${esc(c)}</em></div></div>
 ${me?`<p class="pqn">${tr('مسجّل هنا','Counted here')}: <b>${num(me.q)} ${esc(iUnit(me.u))}</b>. ${tr('العدد الجديد يحل محله.','The new number replaces it.')}</p>`:''}${oth.length?`<p class="pqn o">${tr('وموجود بعد في','Also in')} ${oth.map(x=>`<bdi>${esc(x.p)}</bdi>: ${num(x.q)}`).join('، ')}</p>`:''}
 <div class="form"><div class="field"><label for="pQ">${tr('العدد','Quantity')}</label><input id="pQ" class="big" inputmode="decimal" autocomplete="off" maxlength="9" value="${me?me.q:''}"></div><div class="field"><label for="pU">${tr('الوحدة','Unit')}</label><select id="pU" ${oth.length?'disabled':''}>${us.map(u=>`<option value="${esc(u)}">${esc(iUnit(u))}</option>`).join('')}</select></div><div class="field full"><label for="pN">${tr('كم حبة في الواحد؟ (اختياري)','Pieces in each? (optional)')}</label><input id="pN" inputmode="numeric" autocomplete="off" maxlength="8" value="${me&&me.n?me.n:''}"></div></div>
 <div class="ferr" role="alert"></div><div class="lbx"><button type="submit" class="btn" data-go="${again?1:''}">${again?tr('حفظ وامسح اللي بعده','Save and scan next'):tr('حفظ','Save')}</button>${again?`<button type="submit" class="btn sec" data-go="">${tr('حفظ بس','Save only')}</button>`:`<button type="button" class="btn sec" data-x>${tr('رجوع','Back')}</button>`}</div>${me?`<button type="button" class="pqd" data-pdel>${tr('شيله من هذا المكان','Remove from this place')}</button>`:''}`,()=>{
  const q=toNum(w.querySelector('#pQ').value),nv=w.querySelector('#pN').value.trim(),n=nv?toNum(nv):0;if(!(q>0))return tr('اكتب العدد.','Enter the quantity.');if(!(n>=0))return tr('عدد الحبات مو صحيح.','Pieces number is not valid.');
  plSave({p,c,q,u:w.querySelector('#pU').value,n});cntBeep(1);toast(p+' · '+iName(it)+' · '+num(q));if(w._go)setTimeout(()=>openScan(true),60);return ''});
 w._go=!!again;w.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)w._go=!!b.dataset.go;if(e.target.closest('[data-pdel]')){plSave({p,c,q:null});toast(tr('انشال من ','Removed from ')+p);w.querySelector('form').dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))}});w.querySelector('#pQ').select()}
function plFind(q){const box=document.getElementById('cR');if(!box)return;const ws=q.trim().toLowerCase().split(/\s+/).filter(Boolean);box.hidden=!ws.length;if(!ws.length)return;
 const l=ITEMS.filter(i=>{const h=(i.c+' '+i.ar+' '+i.en).toLowerCase();return ws.every(x=>h.includes(x))}).slice(0,25);
 box.innerHTML=l.map(i=>`<button type="button" data-cq="${esc(i.c)}"><span><b>${esc(iName(i))}</b><em dir="ltr">MTN-${esc(i.c)}</em></span></button>`).join('')+`<button type="button" data-cnew><span><b>+ ${tr('صنف جديد مو موجود بالقائمة','New item not in the list')}</b></span></button>`}
document.addEventListener('input',e=>{if(e.target.id==='cQ')plFind(e.target.value)});
function stCount(){const q=load(K_CQ,[]).length+load(K_PQ,[]).length,p=cPl(),R=plRows(),here=R.filter(x=>x.p===p),done=new Set(R.map(x=>x.c)),left=ITEMS.filter(i=>!done.has(i.c)),pls=[...new Set(R.map(x=>x.p))].sort((a,b)=>isPal(a)-isPal(b)||a.localeCompare(b,'en',{numeric:true})),ok=mayDo('in');
 return `${q?`<div class="cntw" role="status"><b>${q} ${tr('محفوظ بالجوال ولسه ما راح للشيت.','saved on this phone and not sent yet.')}</b>${S.cerr?`<span>${esc(S.cerr)}</span>`:''}<button type="button" class="btn sec" data-cpush>${tr('أرسل الحين','Send now')}</button></div>`:''}
 <div class="cpl"><button type="button" class="cplb" data-ppick ${ok?'':'disabled'}><span>${tr('المكان الحين','Current place')}</span><b dir="ltr">${p||'؟'}</b><em>${p?plWhere(p):tr('اضغط واختر الرف أو الطبلية','Tap to pick a shelf or pallet')}</em></button>
 <div class="cpla">${ok?`<button type="button" class="btn" data-cscan>${tr('امسح الأصناف','Scan items')}</button><div class="cfs"><input id="cQ" autocomplete="off" placeholder="${tr('أو اكتب اسم الصنف','Or type the item name')}" aria-label="${tr('ابحث عن صنف','Search item')}"><div id="cR" class="ivr" hidden></div></div>`:`<p>${tr('الجرد لأمين المستودع.','Counting is for the warehouse keeper.')}</p>`}</div></div>
 ${p?`<section class="card cph"><header><h2>${tr('على','On')} <bdi>${p}</bdi></h2><span class="cnt">${here.length} ${t('itemsN')}</span></header>${here.length?here.map(x=>`<button type="button" class="cpr" data-cq="${esc(x.c)}" ${ok?'':'disabled'}><span><b>${esc(iName(BY_CODE[x.c]))}</b><em>${x.n?`1 ${esc(iUnit(x.u))} = ${num(x.n)} · ${tr('الإجمالي','Total')} ${num(Math.round(x.n*x.q*100)/100)}`:`<bdi>MTN-${esc(x.c)}</bdi>`}</em></span><strong>${num(x.q)}<small>${esc(iUnit(x.u))}</small></strong></button>`).join(''):`<p>${tr('ما سجّلت شي هنا للحين. امسح أول صنف.','Nothing counted here yet. Scan the first item.')}</p>`}</section>`:''}
 <section class="card cph"><header><h2>${tr('تقدّم الجرد','Progress')}</h2><span class="cnt"><bdi dir="ltr">${done.size} / ${ITEMS.length}</bdi></span></header><div class="cntb"><i style="width:${ITEMS.length?done.size/ITEMS.length*100:0}%"></i></div>
 ${pls.length?`<div class="cps">${pls.map(x=>`<button type="button" data-psee="${x}" class="${x===p?'on':''}"><b dir="ltr">${x}</b><small>${R.filter(y=>y.p===x).length}</small></button>`).join('')}</div>`:''}
 ${left.length?`<details><summary>${tr('أصناف ما انجردت','Items not counted')} (${left.length})</summary><ul>${left.map(i=>`<li>${esc(iName(i))} <small>${tr('كان في','was in')} <bdi>${esc(i.sh)}</bdi></small></li>`).join('')}</ul></details>`:''}</section>
 ${SERIES.length?`<div class="cntg">${SERIES.map(s=>{const h=cntAll(s.c),n=h.size,miss=[];for(let i=1;i<=s.n;i++){const c=s.c+'-'+String(i).padStart(3,'0');if(!h.has(c))miss.push(i)}
  return `<section class="card cntc"><header><b class="rkb" dir="ltr">${esc(s.sh)}</b><div><h2>${esc(L==='ar'?s.ar:s.en)}</h2><p>${esc(L==='ar'?s.en:s.ar)} · <bdi>MTN-${esc(s.c)}</bdi></p></div></header>
  <div class="cntn"><strong><bdi dir="ltr">${n} / ${s.n}</bdi></strong><span>${miss.length?`${tr('باقي','Left')} ${miss.length}`:tr('اكتمل الجرد ✓','Count complete ✓')}${(o=>o?` · ${tr('انصرف','Issued')} ${o}`:'')(COUNTS.filter(x=>x.o&&x.c.startsWith(s.c+'-')).length)}</span></div>
  <div class="cntb"><i style="width:${s.n?n/s.n*100:0}%"></i></div>
  ${miss.length&&mayDo('in')?`<button type="button" class="btn block" data-cscan>${tr('ابدأ المسح','Start scanning')}</button>`:''}
  ${n&&miss.length?`<details><summary>${tr('الأرقام الناقصة','Missing numbers')} (${miss.length})</summary><p dir="ltr">${miss.map(i=>`<span>${String(i).padStart(3,'0')}</span>`).join('')}</p></details>`:''}</section>`}).join('')}</div>`:''}`}
document.addEventListener('click',e=>{if(e.target.closest('[data-cscan]'))openScan(true);else if(e.target.closest('[data-cpush]')){plPush();cntPush()}else if(e.target.closest('[data-ppick]'))plPick();else if(e.target.closest('[data-cnew]'))newItem(c=>plQty(c));else{const q=e.target.closest('[data-cq]'),s=e.target.closest('[data-psee]');if(q)plQty(q.dataset.cq);else if(s)plSet(s.dataset.psee)}});
let cntAC;function cntBeep(ok){try{navigator.vibrate&&navigator.vibrate(ok?60:[80,60,80]);cntAC=cntAC||new (window.AudioContext||window.webkitAudioContext)();const o=cntAC.createOscillator(),g=cntAC.createGain();o.frequency.value=ok?1250:300;g.gain.value=.12;o.connect(g);g.connect(cntAC.destination);o.start();o.stop(cntAC.currentTime+(ok?.09:.25))}catch(e){}}

/* ===== الربط مع الشيت الخاص ===== */
const K_TOK='mtnw_token',K_DATA='mtnw_data';let TOKEN=load(K_TOK,''),SYNCED=0,DATAK='';
async function api(o){
 if(!API_URL)throw{err:'no_api'};
 const c=new AbortController(),h=setTimeout(()=>c.abort(),45000);let r;
 try{r=await(await fetch(API_URL,{method:'POST',body:JSON.stringify(Object.assign({token:TOKEN},o)),signal:c.signal})).json()}catch(e){throw{err:'net'}}finally{clearTimeout(h)}
 if(!r.ok){if(r.err==='login'&&ME)signOut(tr('انتهى الدخول، اكتب رمزك من جديد.','Session ended, enter your code again.'));throw r}
 return r}
function apiMsg(e){const i=e&&e.info,n=i&&BY_CODE[i]?iName(BY_CODE[i])+': ':'';
 return ({net:tr('انقطع الاتصال. تأكد من النت وجرّب مرة ثانية، وما بتتكرر الفاتورة.','Connection lost. Check the internet and try again, the invoice will not repeat.'),no_api:tr('الربط لسه ما اكتمل.','Not connected yet.'),wrong_pin:t('wrongPin'),locked:tr('محاولات كثيرة غلط. جرّب بعد '+i+' دقيقة.','Too many wrong tries. Try again in '+i+' min.'),busy:tr('فيه أحد يحفظ الحين، جرّب بعد لحظة.','Someone else is saving, try again in a moment.'),login:tr('اكتب رمزك من جديد.','Enter your code again.'),moved:n+tr('الرصيد تحرك من وقت المراجعة، فما انحفظ شيء. ارفع الملف مرة ثانية.','the balance moved since the review, so nothing was saved. Upload the file again.'),not_allowed:tr('ما عندك صلاحية.','You do not have permission.'),over:n+tr('الموجود أقل من الكمية المطلوبة.','not enough in stock.'),pack_in:i+tr(' مسجّل بالمستودع من قبل.',' is already in the warehouse.'),pack_out:i+tr(' انصرف من قبل.',' was already issued.'),pack_new:i+tr(' ما انجرد ولا انستلم للحين.',' is not counted or received yet.'),bad_pack:i+tr(' مو من ملصقات هذا الصنف.',' is not a label of this item.'),need_packs:n+tr('امسح ملصق كل كيس طالع.','scan the label of every pack going out.'),used:n+tr('انصرف منه بعد الاستلام، فما ينفع إلغاء الفاتورة.','some of it was already issued, so this invoice cannot be cancelled.'),exists:tr('فيه صنف بنفس الاسم.','An item with this name exists.'),pin:i})[e&&e.err]||tr('صار خطأ، جرّب مرة ثانية.','Something went wrong, try again.')}
function applyData(o,cached){
 ITEMS.length=0;for(const k in BY_CODE)delete BY_CODE[k];PRICES={};
 o.items.forEach(i=>{ITEMS.push(i);BY_CODE[i.c]=i;if(i.p!==null&&i.p!==undefined)PRICES[i.c]=i.p});
 MOVES=o.moves;SERIES=o.series||[];PLACES=o.places||[];COUNTS=o.counts||[];CSET=new Set(COUNTS.map(x=>x.c));DATAK=JSON.stringify([o.items,o.moves,SERIES,COUNTS,PLACES]);
 if(!cached){SYNCED=Date.now();save(K_DATA,{items:o.items,moves:o.moves,series:SERIES,counts:COUNTS,places:PLACES})}}
/* يجيب آخر شي سجلوه الباقين، وما يقاطعك وأنت تكتب */
async function sync(){if(!ME||!TOKEN||document.hidden)return;if(load(K_PQ,[]).length)return plPush();if(load(K_CQ,[]).length)return cntPush();
 const at=SYNCED;
 try{const o=await api({a:'sync'}),old=DATAK;if(!ME||at!==SYNCED)return;applyData(o);if(old===DATAK)return;
  if(S.page==='form'){if(document.getElementById('ivL')&&!document.querySelector('#ivL :focus'))ivPaint();return}
  if(!document.querySelector('.modal')&&!(document.activeElement&&document.activeElement.matches('input,select,textarea'))&&!S.pbuf)render()}catch(e){}}
setInterval(sync,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-SYNCED>8000)sync()});
function signOut(msg){ME=null;TOKEN='';save(K_OK,0);save(K_TOK,'');save(K_DATA,null);save('mtnw_drafts',{});for(const k in DRF)delete DRF[k];ITEMS.length=0;MOVES=[];PRICES={};SERIES=[];COUNTS=[];PLACES=[];CSET=new Set();document.querySelectorAll('.modal').forEach(m=>m.remove());
 window.gateReset&&gateReset();document.getElementById('app').classList.add('hide');document.getElementById('login').classList.remove('hide');if(msg)document.getElementById('pinErr').textContent=msg}
function changePin(){const f=(id,l)=>`<div class="field full"><label for="${id}">${l}</label><input id="${id}" type="password" inputmode="numeric" maxlength="6" autocomplete="off"></div>`;
 modalBox('ivmd',`<h3>${tr('تغيير الرمز','Change code')}</h3><p>${tr('6 أرقام. بعد التغيير تطلع باقي أجهزتك وتدخل بالرمز الجديد.','6 digits. Your other devices are signed out and need the new code.')}</p><div class="form">${f('cO',tr('الرمز الحالي','Current code'))+f('cN',tr('الرمز الجديد','New code'))+f('cR',tr('أعد كتابة الجديد','Repeat the new code'))}</div>`+mBtns(tr('تغيير الرمز','Change code')),async w=>{
 const g=x=>w.querySelector(x).value;if(!/^\d{6}$/.test(g('#cN')))return t('pin4');if(g('#cN')!==g('#cR'))return tr('الرمزين الجديدين مو متطابقين.','The new codes do not match.');
 const o=await api({a:'pin',old:g('#cO'),pin:g('#cN')});TOKEN=o.token;save(K_TOK,TOKEN);toast(tr('تم تغيير الرمز','Code changed'))})}
document.addEventListener('click',e=>{if(e.target.closest('[data-chpin]'))changePin()});

/* ===== الفواتير: عدة أصناف في فاتورة واحدة برقم متسلسل =====
   كل سطر في MOVES = صنف في فاتورة، والأسطر اللي لها نفس id هي فاتورة واحدة */
const K_DRF='mtnw_drafts';
const docNo=id=>{const p=String(id).split('-');return p[0]+'-'+String(p[1]||'').padStart(4,'0')};
const byName=u=>USERS[u]?tr(USERS[u].ar,USERS[u].en):'';
const cntItems=n=>L==='ar'?(n===1?'صنف واحد':n===2?'صنفين':n<11?n+' أصناف':n+' صنف'):n+(n===1?' item':' items');
function docsOf(rows){const o=[],by={};rows.forEach(m=>{let d=by[m.id];if(!d){d=by[m.id]={id:m.id,t:m.t,party:m.party,ref:m.ref||'',note:m.note||'',by:m.by||'',date:m.date,tm:m.tm,x:m.x||null,lines:[]};o.push(d)}d.lines.push(m)});return o}
const IVB={party:'',ref:'',note:'',lines:[]};
const DRF=load(K_DRF,{});
const dr=ty=>{const d=DRF[ty]=Object.assign({},IVB,{lines:[]},DRF[ty]);d.lines=d.lines.filter(l=>BY_CODE[l.c]);return d};
const drSave=()=>save(K_DRF,DRF);
const newRid=()=>crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2);
const TRASH='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg>';
const lineBad=(l,ty)=>!!lineInfo(l,ty)[0];
/* ملصق الكيس في الفاتورة: كل كيس ينضاف مرة وحدة */
const pkOf=c=>COUNTS.find(x=>x.c===c),pkHere=c=>{const a=SERIES.filter(s=>s.it===c).map(s=>s.c+'-');return COUNTS.filter(x=>!x.o&&a.some(p=>x.c.startsWith(p))).length};
const pkLoose=c=>Math.max(0,balance(c)-pkHere(c));
function ivPack(c,ty){const z=serOf(c),it=z&&z.ok&&BY_CODE[z.s.it],p=pkOf(c);
 if(!it)return ['bad',tr('هذا الرقم مو من الملصقات: ','Not a printed number: ')+c];
 if(load(K_CQ,[]).includes(c))return ['dup',c+' '+tr('انجرد ولسه ما راح للشيت. انتظر النت شوي.','was counted but not sent yet. Wait for the internet.')];
 if(ty==='in'&&p)return ['dup',c+' '+(p.o?tr('انصرف من قبل في ','was issued in ')+docNo(p.o):tr('مسجّل بالمستودع من قبل','is already in the warehouse'))];
 if(ty==='out'&&!p)return ['bad',c+' '+tr('ما انجرد ولا انستلم للحين','is not counted or received yet')];
 if(ty==='out'&&p.o)return ['dup',c+' '+tr('انصرف من قبل في ','was already issued in ')+docNo(p.o)];
 const d=dr(ty);let l=d.lines.find(x=>x.c===it.c);if(!l)d.lines.push(l={c:it.c,q:0});l.s=l.s||[];
 if(l.s.includes(c))return ['dup',c+' '+tr('مضاف بالفاتورة','is already in the invoice')];
 l.s.push(c);l.q=ty==='out'&&!pkLoose(it.c)?Math.max(l.q||0,l.s.length):(l.q||0)+1;drSave();
 return ['new','✓ '+c+' · '+iName(it)+' · '+num(l.s.length)]}
function ivAdd(c,ty){const d=dr(ty||S.ft),l=d.lines.find(x=>x.c===c);if(l)l.q=(l.q||0)+1;else d.lines.push({c,q:1});drSave()}
function lineInfo(l,ty){const it=BY_CODE[l.c],b=balance(l.c),q=l.q||0,un=counted(it)?'':tr(' (غير محسوب)',' (uncounted)');
 if(!(l.q>0))return [1,tr('اكتب الكمية','Enter the quantity')];
 if(ty==='out'&&q>b+1e-9)return [1,tr('الموجود ','Only ')+num(b)+tr(' بس',' in stock')+un];
 const s=(l.s||[]).length;if(q<s)return [1,tr('ممسوح '+s+' كيس، والكمية أقل منها','Scanned '+s+' packs, quantity is lower')];
 if(ty==='out'&&pkHere(l.c)&&q-s>pkLoose(l.c)+1e-9)return [1,tr('امسح ملصق كل كيس طالع. ممسوح ','Scan the label of every pack going out. Scanned ')+s+tr(' من ',' of ')+num(q)];
 return [0,tr('الرصيد ','Balance ')+num(b)+' ← '.replace('←',L==='ar'?'←':'→')+num(ty==='in'?b+q:b-q)+un]}
function ivLines(){const ty=S.ft,d=dr(ty);
 return d.lines.length?d.lines.map((l,n)=>{const it=BY_CODE[l.c],[bad,txt]=lineInfo(l,ty);return `<div class="ivl ${bad?'bad':''}" data-ivc="${esc(l.c)}"><i class="ivn">${n+1}</i><div class="ivi"><b>${esc(iName(it))}</b><span><em dir="ltr">MTN-${esc(l.c)}</em><small>${it.sh==='—'?t('noRack'):`<bdi>${esc(it.sh)}</bdi>`}</small></span><u>${txt}</u>${(l.s||[]).length?`<p class="ivpk" dir="ltr">${l.s.map(c=>`<button type="button" data-ivpx="${esc(c)}" aria-label="${tr('شيل ','Remove ')}${esc(c)}">${esc(c)} ×</button>`).join('')}</p>`:''}</div><div class="ivq"><button type="button" data-ivs="-1" aria-label="${tr('نقص','Decrease')}">−</button><input type="number" inputmode="decimal" min="0" step="any" data-ivq value="${l.q||''}" aria-label="${t('qtyLbl')} ${esc(iName(it))}"><button type="button" data-ivs="1" aria-label="${tr('زيادة','Increase')}">+</button>${it.u&&it.u!=='—'?`<small>${esc(iUnit(it.u))}</small>`:'<small></small>'}</div><button type="button" class="ivx" data-ivx aria-label="${tr('حذف من الفاتورة','Remove')}">${TRASH}</button></div>`}).join('')
 :`<div class="ive"><b>${tr('الفاتورة فاضية','The invoice is empty')}</b><span>${tr('ابحث عن الصنف فوق أو امسح باركوده، وضيف قد ما تبي أصناف.','Search above or scan a barcode, and add as many items as you need.')}</span></div>`}
function ivSum(){const ty=S.ft,d=dr(ty),R=(a,b)=>`<div class="row"><span class="muted">${a}</span><b>${b}</b></div>`;
 return `<div class="ivno ${ty}"><span>${ty==='in'?tr('فاتورة استلام','Receive invoice'):tr('فاتورة صرف','Issue invoice')}</span><b dir="ltr">${docNo(nextId(ty))}</b></div>
 ${R(tr('المسؤول','By'),esc(byName(ME)))}${R(t('dateL'),`<span class="num">${todayDMY()}</span>`)}${R(tr('الوقت','Time'),`<bdi class="num" dir="ltr" data-now>${fmtT(nowHM())}</bdi>`)}${R(ty==='in'?t('supplier'):t('beneficiary'),esc(d.party.trim())||'—')}${R(tr('عدد الأصناف','Items'),d.lines.length)}
 <div class="ferr" id="fErr" role="alert"></div>
 <button type="button" class="btn block" data-ivok>${tr('تأكيد الفاتورة','Confirm invoice')}</button>
 ${d.lines.length||d.party||d.ref||d.note?`<button type="button" class="btn sec block" data-ivclr>${tr('تفريغ الفاتورة','Clear')}</button>`:''}`}
function ivPaint(focus){const a=document.getElementById('ivL'),b=document.getElementById('ivS');if(!a)return;a.innerHTML=ivLines();b.innerHTML=ivSum();if(focus){const i=a.querySelector(`[data-ivc="${focus}"] [data-ivq]`);if(i&&!matchMedia('(max-width:900px)').matches){i.focus();i.select()}}}
function ivTouch(row){const ty=S.ft,l=dr(ty).lines.find(x=>x.c===row.dataset.ivc),[bad,txt]=lineInfo(l,ty);row.classList.toggle('bad',!!bad);row.querySelector('u').textContent=txt;const e=document.getElementById('fErr');if(e)e.textContent=''}
function ivFind(q){const box=document.getElementById('ivR');if(!box)return;const ws=q.trim().toLowerCase().split(/\s+/).filter(Boolean),ty=S.ft,have=new Set(dr(ty).lines.map(l=>l.c));
 const r=ITEMS.filter(i=>{const h=(i.c+' '+i.ar+' '+i.en+' '+i.sh).toLowerCase();return ws.every(w=>h.includes(w))}).slice(0,40);
 box.innerHTML=r.map(i=>`<button type="button" data-ivadd="${esc(i.c)}">${i.sh==='—'?'<b class="rkb nr">—</b>':`<b class="rkb" dir="ltr">${esc(i.sh)}</b>`}<span><b>${esc(iName(i))}</b><em dir="ltr">MTN-${esc(i.c)}</em></span><small>${have.has(i.c)?tr('مضاف ✓','Added ✓'):esc(balTxt(i))}</small></button>`).join('')||`<p class="muted">${t('noRes')}</p>`;
 {const c=q.trim().toUpperCase().replace(/^MTN-/,'');if(serOf(c))box.innerHTML=`<button type="button" data-ivpk="${esc(c)}"><b class="rkb" dir="ltr">${esc(serOf(c).s.sh)}</b><span><b>${tr('كيس ','Pack ')}<bdi>${esc(c)}</bdi></b><em>${esc(L==='ar'?serOf(c).s.ar:serOf(c).s.en)}</em></span></button>`}
 if(ty==='in')box.innerHTML+=`<button type="button" class="nw" data-ivnew><b>+</b><span><b>${tr('صنف جديد مو موجود بالقائمة','New item not in the list')}</b></span></button>`;
 box.hidden=false}
V.form0=()=>{const isIn=S.ft==='in',d=dr(S.ft),ps=[...new Set(MOVES.filter(m=>m.t===S.ft).map(m=>m.party))];
 return `<div class="ph"><div><h1 class="pt">${isIn?t('recvBig'):t('issueBig')}</h1></div>
 <div class="seg"><button data-form="in" class="${isIn?'on':''}">${t('rcv')}</button><button data-form="out" class="${!isIn?'on':''}">${t('iss')}</button></div></div>
 <div class="ivw"><div class="ivm">
  <div class="card"><div class="form">
   <div class="field"><label for="ivP">${isIn?t('supplier'):t('beneficiary')}</label><input id="ivP" data-iv="party" list="ivPs" autocomplete="off" maxlength="80" value="${esc(d.party)}" placeholder="${isIn?tr('مثال: مورد الخامات','e.g. Raw material supplier'):tr('مثال: قسم الإنتاج','e.g. Production')}"><datalist id="ivPs">${ps.map(p=>`<option value="${esc(p)}">`).join('')}</datalist></div>
   <div class="field"><label for="ivF">${isIn?tr('رقم فاتورة المورد (اختياري)','Supplier invoice no. (optional)'):tr('المستلم (اختياري)','Received by (optional)')}</label><input id="ivF" data-iv="ref" autocomplete="off" maxlength="60" value="${esc(d.ref)}"></div>
   <div class="field full"><label for="ivN">${tr('ملاحظات (اختياري)','Notes (optional)')}</label><input id="ivN" data-iv="note" autocomplete="off" maxlength="200" value="${esc(d.note)}"></div></div></div>
  <div class="card ivc"><div class="ch"><h3>${tr('أصناف الفاتورة','Invoice items')}</h3></div>
   <div class="ivf"><label class="srch"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="ivQ" autocomplete="off" placeholder="${tr('ابحث وضيف صنف: الاسم أو الكود أو الرف','Search to add: name, code or ROFF')}" aria-label="${tr('ابحث وضيف صنف','Search to add an item')}"></label><button type="button" class="btn sec" id="btnScan" aria-label="${tr('مسح الباركود','Scan barcode')}" title="${tr('مسح الباركود','Scan barcode')}"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M8 9v6M12 9v6M16 9v6"/></svg></button><div class="ivr" id="ivR" hidden></div></div>
   <div id="ivL">${ivLines()}</div></div></div>
  <div class="card prev ivs" id="ivS">${ivSum()}</div></div>`};
V.form=()=>`<div class="shd">${BACK}</div>`+V.form0();
async function ivConfirm(){const ty=S.ft;if(!mayDo(ty)){denied(ty);return}
 const d=dr(ty),party=d.party.trim(),er=(m,f)=>{ivPaint();document.getElementById('fErr').textContent=m;const e=f&&document.querySelector(f);if(e)e.focus()};
 if(!party){er(ty==='in'?tr('اكتب الجهة الموردة.','Enter the supplier.'):tr('اكتب الجهة المستفيدة.','Enter the receiving party.'),'#ivP');return}
 if(!d.lines.length){er(tr('ضيف صنف واحد على الأقل.','Add at least one item.'),'#ivQ');return}
 const bad=d.lines.find(l=>lineBad(l,ty));if(bad){er(iName(BY_CODE[bad.c])+': '+lineInfo(bad,ty)[1],`[data-ivc="${bad.c}"] [data-ivq]`);return}
 /* نفس رقم الطلب لو انقطع النت وأعاد المحاولة، فما تتكرر الفاتورة */
 if(!d.rid){d.rid=newRid();drSave()}
 const bt=document.querySelector('[data-ivok]');bt.disabled=true;bt.textContent=tr('يحفظ…','Saving…');
 try{const o=await api({a:'invoice',t:ty,party,ref:d.ref.trim(),note:d.note.trim(),rid:d.rid,lines:d.lines.map(l=>({c:l.c,q:l.q,s:l.s||[]}))});
  delete DRF[ty];drSave();applyData(o);toast(o.dup?tr('الفاتورة محفوظة من المحاولة الأولى، راجع أصنافها','Already saved on the first try, check its items'):tr('تم تسجيل الفاتورة ','Invoice saved ')+docNo(o.id));go('doc',{doc:o.id})}
 catch(e){if(document.getElementById('ivS')){ivPaint();document.getElementById('fErr').textContent=apiMsg(e)}else toast(apiMsg(e))}}
function modalBox(cls,html,onOk){const w=document.createElement('div'),bk=document.activeElement;w.className='modal '+cls;w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.innerHTML='<form class="box" novalidate>'+html+'</form>';
 const off=()=>{w.remove();document.removeEventListener('keydown',ky);bk&&bk.isConnected&&bk.focus&&bk.focus()},ky=e=>{if(e.key==='Escape')off()};
 w.addEventListener('click',e=>{if(e.target===w||e.target.closest('[data-x]'))off()});w.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const b=w.querySelector('[type=submit]');if(b.disabled)return;b.disabled=true;let r;try{r=await onOk(w)}catch(x){r=apiMsg(x)}b.disabled=false;if(r)w.querySelector('.ferr').textContent=r;else off()});
 document.addEventListener('keydown',ky);document.body.appendChild(w);const f=w.querySelector('input');f&&f.focus();return w}
const mBtns=(ok,cls)=>`<div class="ferr" role="alert"></div><div class="lbx"><button type="submit" class="btn ${cls||''}">${ok}</button><button type="button" class="btn sec" data-x>${tr('رجوع','Back')}</button></div>`;
/* الإلغاء يخلي الرقم محفوظ ويرجع الرصيد */
function ivCancel(id){modalBox('ivmd',`<h3>${tr('إلغاء الفاتورة','Cancel invoice')} <bdi>${esc(docNo(id))}</bdi></h3><p>${tr('الرصيد بيرجع زي قبل، والفاتورة تبقى في السجل مكتوب عليها ملغاة.','Balances go back, and the invoice stays in the log marked as cancelled.')}</p><div class="field"><label for="ivW">${tr('سبب الإلغاء','Reason')}</label><input id="ivW" maxlength="120" autocomplete="off"></div>`+mBtns(tr('إلغاء الفاتورة','Cancel invoice'),'red'),async w=>{
 const why=w.querySelector('#ivW').value.trim();if(!why)return tr('اكتب سبب الإلغاء.','Enter the reason.');
 applyData(await api({a:'cancel',id,why}));toast(tr('تم إلغاء الفاتورة','Invoice cancelled'));render()})}
function newItem(cb){const ks=[...new Set(ITEMS.map(i=>i.k))],us=[...new Set(ITEMS.map(i=>i.u))].filter(u=>u!=='—'),sh=[...new Set(ITEMS.map(i=>i.sh))].filter(x=>x!=='—').sort(),op=(a,f)=>a.map(v=>`<option value="${esc(v)}">${esc(f?f(v):v)}</option>`).join('');
 modalBox('ivmd',`<h3>${tr('صنف جديد','New item')}</h3><div class="form"><div class="field full"><label for="nA">${tr('الاسم بالعربي','Arabic name')}</label><input id="nA" maxlength="90" autocomplete="off"></div><div class="field full"><label for="nE">${tr('الاسم بالإنجليزي (للملصق)','English name (for the label)')}</label><input id="nE" dir="ltr" maxlength="90" autocomplete="off"></div><div class="field full"><label for="nK">${t('category')}</label><select id="nK">${op(ks,iCat)}</select></div><div class="field"><label for="nS">${t('rack')}</label><select id="nS"><option value="—">${t('noRack')}</option>${op(sh)}</select></div><div class="field"><label for="nU">${tr('الوحدة','Unit')}</label><select id="nU">${op(us,iUnit)}</select></div></div>`+mBtns(cb?tr('حفظ وكتابة العدد','Save and enter quantity'):tr('حفظ وإضافة للفاتورة','Save and add')),async w=>{
 const g=x=>w.querySelector(x).value.trim(),ar=g('#nA'),en=g('#nE');if(!ar||!en)return tr('اكتب الاسم بالعربي والإنجليزي.','Enter both names.');
 if(ITEMS.some(i=>i.ar===ar))return tr('فيه صنف بنفس الاسم.','An item with this name exists.');
 const o=await api({a:'item',ar,en,k:g('#nK'),sh:g('#nS'),u:g('#nU')});applyData(o);if(cb)setTimeout(()=>cb(o.code),50);else{ivAdd(o.code,'in');ivPaint(o.code)}toast(tr('انضاف الصنف ','Item added ')+'MTN-'+o.code)})}
document.addEventListener('focusin',e=>{if(e.target.id==='ivQ')ivFind(e.target.value);else{const r=document.getElementById('ivR');if(r&&!r.hidden&&!e.target.closest('.ivf'))r.hidden=true}});
document.addEventListener('keydown',e=>{if(e.target.id!=='ivQ')return;if(e.key==='Enter'){e.preventDefault();const b=e.target.value.trim()&&document.querySelector('#ivR [data-ivpk],#ivR [data-ivadd]');if(b)b.click()}else if(e.key==='Escape')document.getElementById('ivR').hidden=true});
document.addEventListener('input',e=>{const el=e.target;
 if(el.id==='ivQ')ivFind(el.value);
 else if(el.dataset.iv){dr(S.ft)[el.dataset.iv]=el.value;drSave();if(el.dataset.iv==='party')document.getElementById('ivS').innerHTML=ivSum()}
 else if('ivq' in el.dataset){const row=el.closest('.ivl');dr(S.ft).lines.find(x=>x.c===row.dataset.ivc).q=Math.round((parseFloat(el.value)||0)*100)/100;drSave();ivTouch(row)}});
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
 const box=document.getElementById('ivR');if(box&&!box.hidden&&!q('.ivf'))box.hidden=true;
 if(b=q('[data-ivadd]')){ivAdd(b.dataset.ivadd);const i=document.getElementById('ivQ');i.value='';box.hidden=true;ivPaint(b.dataset.ivadd);return}
 if(b=q('[data-ivpk]')){const x=ivPack(b.dataset.ivpk,S.ft);document.getElementById('ivQ').value='';box.hidden=true;ivPaint();toast(x[1]);return}
 if(b=q('[data-ivpx]')){const d=dr(S.ft),l=d.lines.find(x=>x.c===b.closest('.ivl').dataset.ivc);l.s=l.s.filter(x=>x!==b.dataset.ivpx);l.q=Math.max(0,(l.q||0)-1);if(!l.q&&!l.s.length)d.lines=d.lines.filter(x=>x!==l);drSave();ivPaint();return}
 if(q('[data-ivnew]')){box.hidden=true;newItem();return}
 if(b=q('[data-ivs]')){const row=b.closest('.ivl'),l=dr(S.ft).lines.find(x=>x.c===row.dataset.ivc);l.q=Math.max(0,Math.round(((l.q||0)+ +b.dataset.ivs)*100)/100);row.querySelector('[data-ivq]').value=l.q||'';drSave();ivTouch(row);return}
 if(b=q('[data-ivx]')){const d=dr(S.ft),c=b.closest('.ivl').dataset.ivc;d.lines=d.lines.filter(x=>x.c!==c);drSave();ivPaint();return}
 if(q('[data-ivclr]')){delete DRF[S.ft];drSave();render();return}
 if(q('[data-ivok]')){ivConfirm();return}
 if(b=q('[data-ivcancel]'))ivCancel(b.dataset.ivcancel)});
/* ===== render ===== */
function render(){
 {const c=(USERS[ME]||{}).can;c?document.documentElement.setAttribute('data-can',c):document.documentElement.removeAttribute('data-can')}
 if(ME==='radwan')L='ar'; /* يوزر رضوان عربي فقط */
 document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 const ICO={
  globe:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg>',
  moon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  sun:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  out:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H3"/></svg>'
 };
 const lb=document.getElementById('langBtn');if(lb){lb.hidden=ME==='radwan';if(lb.dataset.txt)lb.textContent=L==='ar'?'EN':'ع';else if(lb.dataset.ico)lb.innerHTML=ICO.globe;else lb.textContent=lb.dataset.mini?'🌐':(L==='ar'?'🌐 English':'🌐 عربي')}
 const dark=document.documentElement.getAttribute('data-theme')==='dark';
 const db=document.getElementById('darkBtn');if(db){if(db.dataset.ico)db.innerHTML=dark?ICO.sun:ICO.moon;else db.textContent=db.dataset.mini?(dark?'☀️':'🌙'):(dark?t('sunny'):t('dark'))}
 const ob=document.getElementById('outBtn');if(ob){if(ob.dataset.ico)ob.innerHTML=ICO.out;else ob.textContent=ob.dataset.mini?'⎋':t('logout')}
 const be=document.getElementById('btnEnter');if(be)be.textContent=t('enter');
 document.querySelectorAll('[data-nav]').forEach(b=>b.classList.toggle('on',navOf(S.page)===b.dataset.nav));
 const main=document.getElementById('main');const pl0=main&&main.querySelector('.plist'),plK=[S.pf,S.qp].join('|'),plT=pl0&&pl0.dataset.k===plK?pl0.scrollTop:0;
 if(main)main.innerHTML=ME&&V[S.page]?V[S.page]():'';
 {const pl=main&&main.querySelector('.plist');if(pl){pl.dataset.k=plK;pl.scrollTop=plT}}
 
 const w=document.getElementById('whoAmI');if(w)w.textContent=ME?byName(ME):'';
}
function topMid(){const m=document.querySelector('.mid');if(m)m.scrollTop=0;window.scrollTo(0,0)}
function go(p,o){if(p==='form'){const f=(o&&o.ft)||S.ft;if(!mayDo(f))o={...(o||{}),ft:USERS[ME].can}}S.page=p;if(o){if(o.ft)S.ft=o.ft;if(o.pre&&BY_CODE[o.pre]&&p==='form'&&!dr(S.ft).lines.some(l=>l.c===o.pre))ivAdd(o.pre);if(o.doc!==undefined)S.doc=o.doc;if(o.item!==undefined)S.item=o.item;if(o.tab){S.tab=o.tab;if(o.tab==='shelves')S.sv=o.sv||'home';if(o.tab==='labels')S.lv='home';if(o.tab==='price')S.pv='home'}if(o.lf)S.lf=o.lf}window.scrollTo(0,0);render()}

/* ===== قارئ الباركود: zxing يقرأ الملصق الحقيقي ولو مايل أو الصورة مو صافية ===== */
/* الرقم المكتوب باليد: wdl1 أو ٠٠١ تصير WDL-001 */
function codeFix(x){x=String(x).trim().toUpperCase().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/^MTN[- ]?/,'').replace(/\s+/g,'');const m=/^([A-Z]{3,5})-?(\d{1,4})$/.exec(x);return m?m[1]+'-'+m[2].padStart(3,'0'):x}
let zxOK=false,zxErr=false;
function zxLoad(){if(zxOK||zxLoad.p)return zxLoad.p;return zxLoad.p=(async()=>{try{await ZXingWASM.prepareZXingModule({overrides:{locateFile:(f,d)=>f.endsWith('.wasm')?new URL('assets/reader/zxing_reader.wasm',document.baseURI).href:d+f},fireImmediately:true});zxOK=true;zxErr=false}catch(e){zxErr=true;zxLoad.p=null}})()}
async function zxRead(img){const a=await ZXingWASM.readBarcodes(img,{formats:['QRCode'],tryHarder:true,tryInvert:false,maxNumberOfSymbols:1});return a.length&&a[0].text?{data:a[0].text}:null}
if(window.ZXingWASM)setTimeout(zxLoad,300);
/* ===== المسح ===== */
let scanStream=null;
/* أول شي نسأله: المسح لأي شي؟ */
function openScan(multi,ty){
 if(!ty&&S.page==='form')ty=S.ft;
 let last='',lastT=0;
 const wrap=document.createElement('div');wrap.className='modal scanov';
 wrap.innerHTML=`<div class="phone">
   <div class="pscr">
     <div class="pnotch"></div>
     <div class="psbar"><span class="num" dir="ltr">${(()=>{const d=new Date();return String(d.getHours()%12||12).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}) ()}</span><span>●●● ⌁</span></div>
     <div class="phead"><span class="plg"><img src="assets/logo-white.png" alt=""></span><span><b>${t('appName')}</b><small>${multi?tr('الجرد بالمسح','Count by scanning'):ty==='in'?tr('مسح للاستلام','Scan to receive'):ty==='out'?tr('مسح للصرف','Scan to issue'):t('scanT')}</small></span></div>
     <div class="pview"><video id="scanV" playsinline muted></video>
       <div class="pframe"><span class="a"></span><span class="b"></span><span class="c"></span><span class="d"></span><div class="plaser"></div></div>
       <div class="camx"><button type="button" id="scanAgain">${tr('شغّل الكاميرا','Start camera')}</button><label>${tr('صوّر الملصق','Take a photo')}<input type="file" id="scanPic" accept="image/*" capture="environment"></label></div>
     </div>
     <p id="scanMsg" role="status">${multi?(cPl()?tr('أنت في '+cPl()+'. امسح باركود الكيس أو الكرتون.','You are at '+cPl()+'. Scan the bag or carton barcode.'):tr('امسح ملصق الرف أو الطبلية أول.','Scan the shelf or pallet label first.')):t('scanHint')}</p>
     <form class="sman" id="scanF"><input id="scanN" dir="ltr" autocomplete="off" autocapitalize="characters" placeholder="WDL-001" aria-label="${tr('رقم الملصق','Label number')}"><button type="submit">${tr('أضف','Add')}</button></form>
     <button class="pfab" id="scanX">${t('close')}</button>
   </div>
 </div>`;
 document.body.appendChild(wrap);
 /* مقاس الجوال ثابت 330×680 ويتناسب مع النافذة، فما يتغير شكله مع الزوم */
 const fit=()=>wrap.style.setProperty('--k',Math.min(innerHeight*.86/680,innerWidth*.92/330).toFixed(4));
 fit();addEventListener('resize',fit);
 requestAnimationFrame(()=>requestAnimationFrame(()=>wrap.classList.add('on')));
 const close=()=>{closed=true;camOff();document.removeEventListener('visibilitychange',vis);removeEventListener('pagehide',camOff);removeEventListener('resize',fit);wrap.classList.remove('on');setTimeout(()=>wrap.remove(),450);if(multi){cntPush();render()}};
 if(multi||ty)try{cntBeep.w=1;cntAC=cntAC||new (window.AudioContext||window.webkitAudioContext)();cntAC.resume()}catch(e){}
 wrap.querySelector('#scanX').addEventListener('click',close);
 wrap.querySelector('#scanF').addEventListener('submit',e=>{e.preventDefault();const n=wrap.querySelector('#scanN'),c=codeFix(n.value);if(!c)return;n.value='';last='';got({data:c})});
 wrap.addEventListener('click',e=>{if(e.target===wrap)close()});
 const v=wrap.querySelector('#scanV'),cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
 /* فتح الكاميرا: نجرب أكثر من طريقة، لأن بعض الجوالات ترفض دقة معينة أو تكون الكاميرا مشغولة لحظة */
 const msg=wrap.querySelector('#scanMsg'),hint=msg.textContent,wait=ms=>new Promise(k=>setTimeout(k,ms)),alive=()=>wrap.isConnected&&!closed;
 let closed=false,opening=false;
 const camOff=()=>{if(scanStream){scanStream.getTracks().forEach(x=>{x.onended=null;x.stop()});scanStream=null}v.srcObject=null;const b=wrap.querySelector('.torch');if(b)b.remove()};
 async function camOpen(){
  if(opening||!alive())return;opening=true;camOff();wrap.classList.remove('nocam');
  const env={facingMode:{ideal:'environment'}},md=navigator.mediaDevices,tries=[{...env,width:{ideal:1920},height:{ideal:1080}},{...env,width:{ideal:1280},height:{ideal:720}},env];let st=null,err=null;
  try{
   if(!md||!md.getUserMedia)throw{name:'NoApi'};
   for(let n=0;n<2&&!st;n++){
    for(const t0 of tries){if(!alive()||document.hidden)return;try{st=await md.getUserMedia({video:t0,audio:false});break}catch(e){err=e;if(e.name==='NotAllowedError'||e.name==='NotFoundError')throw e;await wait(450)}}
    if(!st){   /* كل كاميرا خلفية لحالها */
     let ds=[];try{ds=(await md.enumerateDevices()).filter(d=>d.kind==='videoinput'&&d.deviceId)}catch(e){}
     ds.sort((a,b)=>/front|أمام/i.test(a.label)-/front|أمام/i.test(b.label));
     for(const d of ds){if(!alive()||document.hidden)return;try{st=await md.getUserMedia({video:{deviceId:{exact:d.deviceId}},audio:false});break}catch(e){err=e;await wait(250)}}}
    if(!st&&!n){msg.className='';msg.textContent=tr('الكاميرا مشغولة، أحاول مرة ثانية…','The camera is busy, trying again…');await wait(1200)}}
   if(!st)throw err||{name:'NotReadableError'};
   if(!alive()||document.hidden){st.getTracks().forEach(x=>x.stop());return}
   scanStream=st;const k=st.getVideoTracks()[0];k.onended=()=>{if(scanStream===st&&!document.hidden)setTimeout(camOpen,600)};
   v.srcObject=st;try{await v.play()}catch(e){}
   zxLoad();camTune(k);if(!msg.className)msg.textContent=hint;requestAnimationFrame(tick);
  }catch(e){const n=e&&e.name;wrap.classList.add('nocam');msg.className='cs bad';
   msg.textContent=n==='NotFoundError'?tr('ما فيه كاميرا في هذا الجهاز.','No camera on this device.'):n==='NotAllowedError'?tr('الكاميرا غير مسموحة. اسمح لها من إعدادات الموقع، أو صوّر الملصق.','The camera is not allowed. Allow it in site settings, or take a photo.'):tr('الكاميرا ماسكها تطبيق ثاني. سكّره واضغط «شغّل الكاميرا»، أو صوّر الملصق.','Another app is using the camera. Close it and tap “Start camera”, or take a photo.')}
  finally{opening=false}}
 /* نترك الكاميرا إذا طلعت من التطبيق، ونرجّعها إذا رجعت */
 const vis=()=>{if(document.hidden)camOff();else setTimeout(()=>{if(alive()&&!scanStream)camOpen()},300)};
 document.addEventListener('visibilitychange',vis);addEventListener('pagehide',camOff);
 wrap.querySelector('#scanAgain').addEventListener('click',()=>{msg.className='';msg.textContent=hint;camOpen()});
 wrap.querySelector('#scanPic').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let r=null;msg.className='';msg.textContent=tr('أقرأ الصورة…','Reading the photo…');
  try{await zxLoad();const b=await createImageBitmap(f);for(const m of[1600,1000,2400]){const k=Math.min(1,m/Math.max(b.width,b.height));cv.width=Math.round(b.width*k);cv.height=Math.round(b.height*k);cx.drawImage(b,0,0,cv.width,cv.height);r=await zxRead(cx.getImageData(0,0,cv.width,cv.height));if(r)break}}catch(x){}
  if(!alive())return;if(r){last='';got(r)}else{cntBeep(0);msg.className='cs bad';msg.textContent=tr('ما لقيت باركود في الصورة. صوّره من قريب وواضح.','No barcode in the photo. Take a closer, sharper one.')}});
 camOpen();
 /* تركيز مستمر وتقريب بسيط عشان الملصق الصغير، وزر إضاءة إذا الجوال يدعمها */
 function camTune(k){try{const c=k.getCapabilities?k.getCapabilities():{},a={};if((c.focusMode||[]).includes('continuous'))a.focusMode='continuous';if(c.zoom&&c.zoom.max>=1.6)a.zoom=Math.max(c.zoom.min,1.6);if(Object.keys(a).length)k.applyConstraints({advanced:[a]}).catch(()=>{if(a.focusMode)k.applyConstraints({advanced:[{focusMode:a.focusMode}]}).catch(()=>{})});
  if(c.torch){const b=document.createElement('button');b.type='button';b.className='torch';b.setAttribute('aria-pressed','false');b.textContent=tr('إضاءة','Light');b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';k.applyConstraints({advanced:[{torch:on}]}).then(()=>b.setAttribute('aria-pressed',on)).catch(()=>{})};wrap.querySelector('.pview').append(b)}}catch(e){}}
 function got(r){
   if(r&&r.data&&multi){const c=r.data.trim().toUpperCase().replace(/^MTN-/,''),now=Date.now();
    if(c!==last||now-lastT>2500){const m=wrap.querySelector('#scanMsg'),say=(k,x)=>{m.className='cs '+k;m.textContent=x};
     if(PLRE.test(c)){plSet(c);cntBeep(1);say('new',tr('المكان الحين: ','Place now: ')+c)}
     else if(serOf(c)){const k=cntAdd(c),z=serOf(c),n=cntAll(z.s.c).size;if(k!=='dup'||c!==last)cntBeep(k==='new');
      say(k,k==='new'?`✓ ${c} · \u2066${n} / ${z.s.n}\u2069`:k==='dup'?`${c} ${tr('محسوب من قبل','already counted')} · \u2066${n} / ${z.s.n}\u2069`:k==='no'?tr('ما عندك صلاحية الجرد.','You cannot count.'):tr('هذا الرقم مو من الملصقات: ','Not a printed number: ')+c)}
     else if(BY_CODE[c]){if(cPl()){cntBeep(1);close();plQty(c,true);return}cntBeep(0);say('bad',tr('امسح ملصق الرف أول، أو سكّر واختر المكان.','Scan the shelf label first, or close and pick the place.'))}
     else{cntBeep(0);say('bad',t('unknownBC')+c)}
     last=c}
    if(c===last)lastT=now}
   else if(r&&r.data){const c=r.data.trim().toUpperCase().replace(/^MTN-/,''),now=Date.now();
    if(S.page==='form'&&serOf(c)){   /* الأكياس تنمسح ورا بعض والكاميرا مفتوحة */
     if(c!==last||now-lastT>2500){const x=ivPack(c,S.ft),m=wrap.querySelector('#scanMsg');if(x[0]==='new'||c!==last){cntBeep(x[0]==='new');m.className='cs '+x[0];m.textContent=x[1];ivPaint()}last=c}
     lastT=now}
    else if(S.page==='form'&&(PLRE.test(c)||!BY_CODE[c])){if(c!==last||now-lastT>2500){cntBeep(0);const m=wrap.querySelector('#scanMsg');m.className='cs bad';m.textContent=PLRE.test(c)?tr('هذا ملصق مكان، امسح ملصق الصنف أو الكيس.','This is a place label, scan the item or pack.'):t('unknownBC')+c;last=c}lastT=now}
    else{close();onScan(r.data);return}}
 }
 let nf=0,det=null;try{if('BarcodeDetector'in window)det=new BarcodeDetector({formats:['qr_code']})}catch(e){}
 async function tick(){
  if(!scanStream||!wrap.isConnected)return;
  if(v.readyState===v.HAVE_ENOUGH_DATA&&(det||zxOK||zxErr)){
   let r=null;
   if(det)try{const d=await det.detect(v);if(d.length&&d[0].rawValue)r={data:d[0].rawValue}}catch(e){det=null}
   if(!r&&(zxOK||zxErr)){
   /* أغلب اللقطات من وسط الكاميرا، وكل رابع لقطة كاملة */
   const W=v.videoWidth,H=v.videoHeight,full=++nf%4===0,sd=Math.min(W,H),k=Math.min(1,(full?1600:1080)/(full?Math.max(W,H):sd)),sw=full?W:sd,sh=full?H:sd;
   cv.width=Math.round(sw*k);cv.height=Math.round(sh*k);
   cx.drawImage(v,(W-sw)/2,(H-sh)/2,sw,sh,0,0,cv.width,cv.height);
   const img=cx.getImageData(0,0,cv.width,cv.height);
   try{r=zxOK?await zxRead(img):typeof jsQR!=='undefined'?jsQR(img.data,img.width,img.height,{inversionAttempts:'dontInvert'}):null}catch(e){}}
   if(!scanStream||!wrap.isConnected)return;
   if(r)got(r);if(!scanStream||!wrap.isConnected)return;
  }
  requestAnimationFrame(tick);
 }
}
function onScan(txt){
 let code=txt.indexOf('MTN-')===0?txt.slice(4):txt;
 code=code.trim().toUpperCase();
 if(PLRE.test(code)){if(S.page==='form'){toast(tr('هذا ملصق مكان، امسح باركود الصنف.','This is a place label, scan the item code.'));return}save(K_CPL,code);go('stock',{tab:'count'});return}
 if(S.page==='form'&&serOf(code)){const x=ivPack(code,S.ft);ivPaint();toast(x[1]);return}
 if(serOf(code)){const z=serOf(code),p=pkOf(code);if(z.ok&&BY_CODE[z.s.it])go('item',{item:z.s.it});toast(code+' · '+(!z.ok?tr('مو من الملصقات','not a printed number'):!p?tr('ما انجرد للحين','not counted yet'):p.o?tr('انصرف في ','issued in ')+docNo(p.o):tr('موجود بالمستودع','in the warehouse')));return}
 if(S.page!=='form'&&BY_CODE[code]){go('item',{item:code});return}
 if(BY_CODE[code]){ivAdd(code);ivPaint(code);toast(iName(BY_CODE[code]))}
 else{const err=document.getElementById('fErr');if(err)err.textContent=t('unknownBC')+txt;else toast(t('unknownBC')+txt)}
}

/* ===== الدخول ===== */
(function gate(){
 let buf='',busy=false;
 const padEl=document.getElementById('pad');if(!padEl)return;
 padEl.innerHTML=[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>`<button data-k="${k}" ${k===''?'style="visibility:hidden"':''}>${k==='⌫'?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z"/><path d="m12 9 6 6M18 9l-6 6"/></svg>':k}</button>`).join('');
 const cells=[...document.querySelectorAll('.pins i')];
 const err=document.getElementById('pinErr');
 function paint(){cells.forEach((c,i)=>{c.textContent=buf[i]?'•':'';c.classList.toggle('fill',!!buf[i]);c.classList.toggle('on',i===buf.length)})}
 /* خدمة قوقل تنام إذا ما استخدمها أحد، فنصحّيها أول ما تفتح صفحة الدخول قبل ما يخلص كتابة الرمز */
 let warmAt=0;const warm=()=>{if(ME||!API_URL||Date.now()-warmAt<60000)return;warmAt=Date.now();fetch(API_URL,{mode:'no-cors',cache:'no-store'}).catch(()=>{warmAt=0})};
 setTimeout(warm,0);document.addEventListener('visibilitychange',()=>{if(!document.hidden)warm()});
 window.gateReset=()=>{buf='';err.textContent='';paint()};
 async function enter(){
  if(busy)return;
  if(buf.length<6){err.textContent=t('pin4');return}
  busy=true;
  const p=buf;err.textContent=tr('جاري الدخول…','Signing in…');err.classList.add('wait');
  try{const o=await api({a:'login',pin:p});TOKEN=o.token;save(K_TOK,TOKEN);ME=o.user;save(K_OK,ME);applyData(o);S.page='home';err.textContent='';start()}
  catch(e){err.textContent=apiMsg(e)}
  finally{buf='';busy=false;err.classList.remove('wait')}
  paint();
 }
 function push(k){
  if(k==='⌫'){buf=buf.slice(0,-1);paint();return}
  if(busy)return;warm();if(buf.length<6){buf+=String(k);err.textContent='';paint();if(buf.length===6)setTimeout(enter,140)}
 }
 padEl.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b&&b.dataset.k!=='')push(b.dataset.k)});
 document.addEventListener('keydown',e=>{
  const lg=document.getElementById('login');if(!lg||lg.classList.contains('hide'))return;
  if(/^[0-9]$/.test(e.key))push(e.key);
  else if(e.key==='Backspace')push('⌫');
  else if(e.key==='Enter')enter();
 });
 const be=document.getElementById('btnEnter');if(be)be.addEventListener('click',()=>enter());
 cells.forEach((c,i)=>c.addEventListener('click',()=>{buf=buf.slice(0,i);paint()}));
 paint();
})();
function start(){document.getElementById('login').classList.add('hide');document.getElementById('app').classList.remove('hide');render()}

const lb=document.getElementById('langBtn');if(lb)lb.addEventListener('click',()=>{L=L==='ar'?'en':'ar';render();window.gateReset&&gateReset()});
const db=document.getElementById('darkBtn');if(db)db.addEventListener('click',()=>{const d=document.documentElement;d.setAttribute('data-theme',d.getAttribute('data-theme')==='dark'?'light':'dark');render()});
const ob=document.getElementById('outBtn');if(ob)ob.addEventListener('click',()=>{const k=TOKEN;signOut();if(k)fetch(API_URL,{method:'POST',body:JSON.stringify({a:'logout',token:k})}).catch(()=>{})});



render();
{const u=load(K_OK,0),c=load(K_DATA,null);if(USERS[u]&&TOKEN&&c){ME=u;applyData(c,true);start();sync()}}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
/* يحدّث نفسه إذا نزلت نسخة جديدة، بدون ما يقاطعك وأنت تمسح أو تكتب فاتورة */
async function verCheck(){try{const n=+(/v(\d+)/.exec(await(await fetch('sw.js?t='+Date.now(),{cache:'no-store'})).text())||[])[1];if(!(n>VER)||S.page==='form'||document.querySelector('.modal,.insd')||sessionStorage.getItem('mtnw_up')==n)return;sessionStorage.setItem('mtnw_up',n);location.replace('./?v='+n)}catch(e){}}
setTimeout(verCheck,1500);setInterval(verCheck,300000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)verCheck()});
document.querySelectorAll('.ver').forEach(e=>e.textContent=tr('نسخة ','Version ')+VER);
