const CATS={Work:'#5b6cff',Personal:'#16a34a',Health:'#e5484d',Study:'#d97706'};
/*ENG*/
const ET=(()=>{const P=n=>String(n).padStart(2,'0'),EP=1723856;
const gj=k=>{const[a,b,c]=k.split('-').map(Number);return Date.UTC(a,b-1,c)/864e5+2440588};
const jg=j=>{const d=new Date((j-2440588)*864e5);return d.getUTCFullYear()+'-'+P(d.getUTCMonth()+1)+'-'+P(d.getUTCDate())};
const dim=(y,m)=>m<13?30:y%4===3?6:5;
const g2e=k=>{const J=gj(k)-EP,r=J%1461,n=r%365+365*Math.floor(r/1460);return{y:4*Math.floor(J/1461)+Math.floor(r/365)-Math.floor(r/1460),m:Math.floor(n/30)+1,d:n%30+1}};
const e2g=(y,m,d)=>jg(1724221+365*(y-1)+Math.floor(y/4)+30*(m-1)+d-1);
const easter=y=>{const a=y%4,b=y%7,c=y%19,d=(19*c+15)%30,e=(2*a+4*b-d+34)%7,s=d+e+114;return jg(gj(y+'-'+P(Math.floor(s/31))+'-'+P(s%31+1))+13)};
const cache={};
const hol=k=>{const y=+k.slice(0,4);if(!cache[y]){const h={},a=(d,n)=>(h[d]=h[d]||[]).push(n);a(e2g(y-7,1,1),'Enkutatash');a(e2g(y-7,1,17),'Meskel');a(y+'-01-07','Genna');a(y+'-01-19','Timket');a(y+'-03-02','Adwa');a(easter(y),'Fasika');cache[y]=h}return cache[y][k]||[]};
return{g2e,e2g,dim,hol,easter,en:['Meskerem','Tikimt','Hidar','Tahsas','Tir','Yekatit','Megabit','Miyazya','Ginbot','Sene','Hamle','Nehase','Pagume'],am:['መስከረም','ጥቅምት','ኅዳር','ታኅሣሥ','ጥር','የካቲት','መጋቢት','ሚያዝያ','ግንቦት','ሰኔ','ሐምሌ','ነሐሴ','ጳጉሜ']}})();
/*END*/
/* ---- calendar UI glue ---- */
const am=()=>S.lang==='am',ETM=()=>am()?ET.am:ET.en;
const WD=()=>am()?['እሑ','ሰኞ','ማክ','ረቡ','ሐሙ','ዓር','ቅዳ']:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const WDL=()=>am()?['እሑድ','ሰኞ','ማክሰኞ','ረቡዕ','ሐሙስ','ዓርብ','ቅዳሜ']:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const HN={Enkutatash:'እንቁጣጣሽ',Meskel:'መስቀል',Genna:'ገና',Timket:'ጥምቀት',Fasika:'ፋሲካ',Adwa:'የዓድዋ ድል በዓል'};
const hol=k=>S.hol?ET.hol(k).map(n=>am()?HN[n]:n==='Adwa'?'Adwa Victory Day':n):[];
const fmtG=(k,l)=>new Date(k+'T00:00').toLocaleDateString(am()?'am-ET-u-ca-gregory':undefined,{weekday:l?'long':undefined,month:'long',day:'numeric',year:'numeric'});
const fmtE=(k,l)=>{const e=ET.g2e(k);return (l?WDL()[new Date(k+'T00:00').getDay()]+', ':'')+ETM()[e.m-1]+' '+e.d+', '+e.y};
const dualFmt=(k,l)=>S.cal==='eth'?fmtE(k,l):S.cal==='both'?fmtE(k,l)+' · '+fmtG(k):fmtG(k,l);
const ety=k=>{const e=ET.g2e(k);return ETM()[e.m-1]+' '+e.y};
function grid(){const g=S.cal!=='eth',o=[];let first,n;
 if(g){first=new Date(cal.getFullYear(),cal.getMonth(),1);n=new Date(cal.getFullYear(),cal.getMonth()+1,0).getDate()}
 else{const e=ET.g2e(ymd(cal));first=new Date(ET.e2g(e.y,e.m,1)+'T00:00');n=ET.dim(e.y,e.m)}
 const off=(first.getDay()-S.ws+7)%7,tot=Math.ceil((off+n)/7)*7;
 for(let i=0;i<tot;i++){const d=new Date(first.getFullYear(),first.getMonth(),first.getDate()-off+i),k=ymd(d),e=ET.g2e(k);
  o.push({k,o:i<off||i>=off+n,n:g?d.getDate():e.d,sub:S.cal==='both'?(e.d===1?ETM()[e.m-1]:e.d):''})}
 return o}
function calTitle(){const gt=k=>new Date(k+'T00:00').toLocaleDateString(am()?'am-ET-u-ca-gregory':undefined,{month:'long',year:'numeric'});
 const G=grid().filter(c=>!c.o),a=G[0].k,b=G[G.length-1].k;
 if(S.cal==='eth')return ety(a);if(S.cal==='greg')return gt(a);
 const x=ety(a),y=ety(b);return gt(a)+' · '+x+(x!==y?' – '+y:'')}
function cyc(){S.cal={greg:'eth',eth:'both',both:'greg'}[S.cal];save();render()}
function dateField(id,v){return `<div><input id="${id}" type="date" value="${v}" oninput="syncE('${id}')"><div style="display:flex;gap:4px;margin-top:4px"><input id="${id}-y" type="number" style="width:30%" oninput="syncG('${id}')" aria-label="Ethiopian year"><select id="${id}-m" style="width:42%" onchange="syncG('${id}')">${ETM().map((n,i)=>`<option value="${i+1}">${n}</option>`).join('')}</select><input id="${id}-d" type="number" min="1" max="30" style="width:24%" oninput="syncG('${id}')" aria-label="Ethiopian day"></div><div class="mu" id="${id}-x"></div></div>`}
function syncE(id){const v=$('#'+id).value,y=$('#'+id+'-y'),m=$('#'+id+'-m'),d=$('#'+id+'-d'),x=$('#'+id+'-x');if(!y)return;
 if(!v){y.value=d.value='';x.textContent='';return}
 const e=ET.g2e(v);y.value=e.y;m.value=e.m;d.value=e.d;x.textContent='ET: '+fmtE(v)+' · GC: '+fmtG(v)}
function syncG(id){const y=+$('#'+id+'-y').value,m=+$('#'+id+'-m').value;if(y<1900||y>2300)return;
 const d=Math.min(Math.max(+$('#'+id+'-d').value||1,1),ET.dim(y,m));$('#'+id+'-d').value=d;$('#'+id).value=ET.e2g(y,m,d);syncE(id)}
const AM={'Dashboard':'ዳሽቦርድ','Calendar':'አቆጣጠር','Tasks':'ተግባራት','Settings':'ቅንብሮች','Today':'ዛሬ','Month':'ወር','Agenda':'አጀንዳ','+ Event':'+ ክስተት','Title':'ርዕስ','Date':'ቀን','Start':'መጀመሪያ','End':'መጨረሻ','Category':'ምድብ','Notes':'ማስታወሻ','Save':'አስቀምጥ','Cancel':'ተወው','Delete':'ሰርዝ','Add':'ጨምር','All':'ሁሉም','Upcoming':'የሚመጡ','Overdue':'ያለፈባቸው','Done':'የተጠናቀቁ','New task…':'አዲስ ተግባር…','Total events':'ጠቅላላ ክስተቶች','Today\'s events':'የዛሬ ክስተቶች','Pending tasks':'ያልተጠናቀቁ ተግባራት','Completed':'የተጠናቀቁ',"Today's schedule":'የዛሬ መርሐ ግብር','Upcoming events':'የሚመጡ ክስተቶች','Nothing scheduled today.':'ለዛሬ ምንም የለም።','No upcoming events.':'የሚመጡ ክስተቶች የሉም።','First day of the week':'የሳምንቱ የመጀመሪያ ቀን','Monday':'ሰኞ','Sunday':'እሑድ','Erase all data':'ሁሉንም ሰርዝ','Work':'ሥራ','Personal':'የግል','Health':'ጤና','Study':'ትምህርት','Calendar system':'የአቆጣጠር ስርዓት','Ethiopian holidays':'የኢትዮጵያ በዓላት','Edit event':'ክስተት አርም','New event':'አዲስ ክስተት','No tasks here.':'ምንም ተግባር የለም።','Good morning 👋':'እንደምን አደሩ 👋','Good afternoon 👋':'እንደምን ዋሉ 👋','Good evening 👋':'እንደምን አመሹ 👋','Gregorian':'ግሪጎሪያን','Ethiopian':'ኢትዮጵያዊ','Both':'ሁለቱም'};
function tr(el){if(!am())return;const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const s=n.nodeValue.trim();if(AM[s])n.nodeValue=n.nodeValue.replace(s,AM[s])}el.querySelectorAll('[placeholder]').forEach(i=>{if(AM[i.placeholder])i.placeholder=AM[i.placeholder]})}
let S={events:[],tasks:[],ws:1,theme:'',cal:'greg',lang:'en',hol:true};
try{Object.assign(S,JSON.parse(localStorage.getItem('sc')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('sc',JSON.stringify(S))}catch(e){}};
let view='dashboard',cal=new Date(),mode='month',tf='all',warned=false;
const $=s=>document.querySelector(s);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>ymd(new Date());
const uid=()=>Math.random().toString(36).slice(2,10);
const evOn=d=>S.events.filter(e=>e.date===d).sort((a,b)=>(a.start||'').localeCompare(b.start||''));
function theme(){if(S.theme)document.documentElement.dataset.theme=S.theme;else delete document.documentElement.dataset.theme}
function go(v){view=v;render()}
function render(){
 theme();
 const items=[['dashboard','Dashboard'],['calendar','Calendar'],['tasks','Tasks'],['settings','Settings']];
 $('#nav').innerHTML='<h1>📅 Smart Calendar</h1>'+items.map(i=>`<button class="${view==i[0]?'on':''}" onclick="go('${i[0]}')">${i[1]}</button>`).join('');
 $('#main').innerHTML=({dashboard,calendar,tasks,settings})[view]();
 document.querySelectorAll('#main input[type=date]').forEach(i=>syncE(i.id));tr(document.body);
}
function topbar(title,extra=''){return `<div class="top"><h2>${title}</h2>${extra}<button class="btn" onclick="cyc()" title="Calendar system">${{greg:'GC',eth:'ዓ.ም',both:'GC+ዓ.ም'}[S.cal]}</button><button class="btn" onclick="S.lang=S.lang=='am'?'en':'am';save();render()" title="Language">${am()?'EN':'አማ'}</button><button class="btn" onclick="tgl()" title="Toggle theme">🌓</button></div>`}
function tgl(){const dark=document.documentElement.dataset.theme?document.documentElement.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;S.theme=dark?'light':'dark';save();render()}
function dashboard(){
 const t=today(),h=new Date().getHours(),g=h<12?'Good morning':h<18?'Good afternoon':'Good evening';
 const pend=S.tasks.filter(x=>!x.done),up=S.events.filter(e=>e.date>t).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,5);
 const od=pend.filter(x=>x.due&&x.due<t).length;
 return topbar(g+' 👋')+`<p class="mu" style="margin-top:-8px">${dualFmt(today(),1)}</p>
 <div class="stats"><div class="card"><b>${S.events.length}</b><span>Total events</span></div><div class="card"><b>${evOn(t).length}</b><span>Today's events</span></div><div class="card"><b>${pend.length}</b><span>Pending tasks</span></div><div class="card"><b>${S.tasks.length-pend.length}</b><span>Completed</span></div><div class="card"><b>${od}</b><span>Overdue</span></div></div>
 <div class="two"><div class="card"><b>Today's schedule</b>${evList(evOn(t),'Nothing scheduled today.')}</div>
 <div class="card"><b>Upcoming events</b>${evList(up,'No upcoming events.',true)}</div>
 <div class="card"><b>Pending tasks</b>${pend.slice(0,5).map(taskRow).join('')||'<div class="empty">All caught up 🎉</div>'}</div></div>

<footer style="text-align:center; padding:24px 10px 12px; margin-top:20px; border-top:1px solid var(--line);">

    <div style="font-size:13px; font-weight:600;">
        Developed by: Befkadu Mersha
    </div>

    <div style="font-size:11px; color:var(--muted); margin-top:4px;">
        ID: 01769/17
    </div>

    <div style="font-size:11px; color:var(--muted); margin-top:4px;">
        © 2026 Smart Calendar
    </div>

</footer>`;
}
function evList(a,empty,showDate){return a.length?a.map(e=>`<div class="row" style="cursor:pointer" onclick="evModal('${e.id}')"><span class="dot" style="background:${CATS[e.cat]||'#888'}"></span><div class="grow">${esc(e.title)}<div class="mu">${showDate?dualFmt(e.date)+' · ':''}${esc(e.start||'All day')}${e.end?'–'+esc(e.end):''}</div></div></div>`).join(''):`<div class="empty">${empty}</div>`}
function calendar(){
 const y=cal.getFullYear(),m=cal.getMonth();
 const nav=`<button class="btn" onclick="mv(S.cal==='eth'?-13:-12)" title="Previous year">«</button><button class="btn" onclick="mv(-1)">‹</button><button class="btn" onclick="cal=new Date();render()">Today</button><button class="btn" onclick="mv(1)">›</button><button class="btn" onclick="mv(S.cal==='eth'?13:12)" title="Next year">»</button><button class="btn ${mode=='month'?'p':''}" onclick="mode='month';render()">Month</button><button class="btn ${mode=='agenda'?'p':''}" onclick="mode='agenda';render()">Agenda</button><button class="btn p" onclick="evModal()">+ Event</button>`;
 const title=calTitle();
 if(mode=='agenda'){
  const ev=S.events.filter(e=>e.date>=today()).sort((a,b)=>(a.date+(a.start||'')).localeCompare(b.date+(b.start||'')));
  let last='';return topbar(title,nav)+`<div class="card">${ev.length?ev.map(e=>{const h=e.date!==last?`<div class="mu" style="margin-top:10px"><b>${dualFmt(e.date,1)}</b></div>`:'';last=e.date;return h+evList([e])}).join(''):'<div class="empty">No upcoming events. Add one!</div>'}</div>`}
 const G=grid(),names=WD();
 let cells='';
 for(const c of G){
  const k=c.k,ev=evOn(k),hl=hol(k);
  cells+=`<div class="cell ${c.o?'o':''} ${k===today()?'t':''}" onclick="evModal(null,'${k}')" ondragover="event.preventDefault()" ondrop="drop(event,'${k}')"><div class="n">${c.n}</div>${c.sub?`<div class="more">${c.sub}</div>`:''}${hl.map(h=>`<div class="ch" style="background:#a855f7;cursor:default" onclick="event.stopPropagation()">${esc(h)}</div>`).join('')}${ev.slice(0,3).map(e=>`<div class="ch" draggable="true" ondragstart="event.dataTransfer.setData('t','${e.id}')" onclick="event.stopPropagation();evModal('${e.id}')" style="background:${CATS[e.cat]||'#888'}">${esc(e.start?e.start+' ':'')+esc(e.title)}</div>`).join('')}${ev.length>3?`<div class="more">+${ev.length-3} more</div>`:''}</div>`}
 return topbar(title,nav)+`<div class="grid">${Array.from({length:7},(_,i)=>`<div class="dn">${names[(i+S.ws)%7]}</div>`).join('')}${cells}</div>`}
function mv(n){if(S.cal==='eth'){const e=ET.g2e(ymd(cal));let m=e.m-1+n;const y=e.y+Math.floor(m/13);m=((m%13)+13)%13+1;cal=new Date(ET.e2g(y,m,1)+'T00:00')}else cal=new Date(cal.getFullYear(),cal.getMonth()+n,1);render()}
function drop(ev,k){ev.preventDefault();const e=S.events.find(x=>x.id===ev.dataTransfer.getData('t'));if(e){e.date=k;save();render()}}
function evModal(id,date){
 warned=false;const e=S.events.find(x=>x.id===id)||{date:date||today(),cat:'Work'};
 $('#modal').innerHTML=`<div class="ov" onclick="if(event.target===this)closeM()"><div class="card md"><h3 style="margin:0">${id?'Edit event':'New event'}</h3>
 <label>Title</label><input id="f-t" value="${esc(e.title)}" maxlength="100">
 <label>Date</label>${dateField('f-d',e.date)}
 <div style="display:flex;gap:8px"><div style="flex:1"><label>Start</label><input id="f-s" type="time" value="${e.start||''}"></div><div style="flex:1"><label>End</label><input id="f-e" type="time" value="${e.end||''}"></div></div>
 <label>Category</label><select id="f-c">${Object.keys(CATS).map(c=>`<option ${c==e.cat?'selected':''}>${c}</option>`).join('')}</select>
 <label>Notes</label><textarea id="f-n" rows="2">${esc(e.notes)}</textarea>
 <label>Remind me</label><select id="f-r">${[['','No reminder'],['0','At start time'],['5','5 minutes before'],['15','15 minutes before'],['30','30 minutes before'],['60','1 hour before'],['1440','1 day before']].map(o=>`<option value="${o[0]}" ${String(e.rem??'')===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select>
 <div id="f-w" class="warn"></div>
 <div style="display:flex;gap:8px;margin-top:14px"><button class="btn p" onclick="saveEv('${id||''}')">Save</button><button class="btn" onclick="closeM()">Cancel</button>${id?`<button class="btn d" style="margin-left:auto" onclick="delEv('${id}')">Delete</button>`:''}</div></div></div>`;
 syncE('f-d');tr($('#modal'));$('#f-t').focus()}
function closeM(){$('#modal').innerHTML=''}
function saveEv(id){
 const t=$('#f-t').value.trim(),d=$('#f-d').value,s=$('#f-s').value,en=$('#f-e').value,w=$('#f-w');
 if(!t||!d){w.textContent='Title and date are required.';return}
 if(s&&en&&en<=s){w.textContent='End time must be after start time.';return}
 const clash=s&&en?S.events.find(x=>x.id!==id&&x.date===d&&x.start&&x.end&&x.start<en&&s<x.end):null;
 if(clash&&!warned){warned=true;w.textContent=`Overlaps with "${clash.title}" (${clash.start}–${clash.end}). Press Save again to keep it anyway.`;return}
 const o={id:id||uid(),title:t,date:d,start:s,end:en,cat:$('#f-c').value,notes:$('#f-n').value,rem:$('#f-r').value};
 const i=S.events.findIndex(x=>x.id===id);i>=0?S.events[i]=o:S.events.push(o);
 save();closeM();render()}
function delEv(id){
 $('#f-w').innerHTML=`Delete this event? <button class="btn d" onclick="S.events=S.events.filter(x=>x.id!=='${id}');save();closeM();render()">Yes, delete</button>`}
function taskRow(t){const od=!t.done&&t.due&&t.due<today();return `<div class="row"><input type="checkbox" style="width:auto" ${t.done?'checked':''} onchange="togT('${t.id}')"><div class="grow ${t.done?'done':''}">${esc(t.title)}<div class="mu" style="${od?'color:#e5484d':''}">${t.due?(od?'Overdue · ':'Due ')+dualFmt(t.due):'No deadline'}</div></div><span class="pri">${t.pri}</span><button class="btn d" onclick="delT('${t.id}')" aria-label="Delete task">✕</button></div>`}
function tasks(){
 const t=today(),f={all:()=>true,today:x=>x.due===t&&!x.done,upcoming:x=>!x.done&&x.due>t,overdue:x=>!x.done&&x.due&&x.due<t,done:x=>x.done}[tf];
 const list=S.tasks.filter(f).sort((a,b)=>(a.due||'9').localeCompare(b.due||'9'));
 return topbar('Tasks')+`<div class="card" style="margin-bottom:14px"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px"><input id="t-t" placeholder="New task…" maxlength="100">${dateField('t-d','')}<select id="t-p"><option>High</option><option selected>Medium</option><option>Low</option></select><button class="btn p" onclick="addT()">Add</button></div><div id="t-w" class="warn"></div></div>
 <div class="tabs">${['all','today','upcoming','overdue','done'].map(k=>`<button class="btn ${tf==k?'on':''}" onclick="tf='${k}';render()">${k[0].toUpperCase()+k.slice(1)}</button>`).join('')}</div>
 <div class="card">${list.map(taskRow).join('')||'<div class="empty">No tasks here.</div>'}</div>`}
function addT(){const t=$('#t-t').value.trim();if(!t){$('#t-w').textContent='Enter a task title.';return}
 S.tasks.push({id:uid(),title:t,due:$('#t-d').value,pri:$('#t-p').value,done:false});save();render()}
function togT(id){const t=S.tasks.find(x=>x.id===id);t.done=!t.done;save();render()}
function delT(id){S.tasks=S.tasks.filter(x=>x.id!==id);save();render()}
function settings(){
 return topbar('Settings')+`<div class="card"><label class="mu">Calendar system</label><select onchange="S.cal=this.value;save();render()"><option value="greg" ${S.cal=='greg'?'selected':''}>Gregorian</option><option value="eth" ${S.cal=='eth'?'selected':''}>Ethiopian</option><option value="both" ${S.cal=='both'?'selected':''}>Both</option></select><label class="mu">Language / ቋንቋ</label><select onchange="S.lang=this.value;save();render()"><option value="en" ${S.lang=='en'?'selected':''}>English</option><option value="am" ${S.lang=='am'?'selected':''}>አማርኛ</option></select><label class="mu"><input type="checkbox" style="width:auto" ${S.hol?'checked':''} onchange="S.hol=this.checked;save();render()"> Ethiopian holidays</label><label class="mu">Event notifications</label><button class="btn" onclick="askNotif()">Enable notifications</button> <span class="mu">${'Notification' in window?Notification.permission:'unsupported'}</span><label class="mu">First day of the week</label><select onchange="S.ws=+this.value;save();render()"><option value="1" ${S.ws==1?'selected':''}>Monday</option><option value="0" ${S.ws==0?'selected':''}>Sunday</option></select>
 <p class="mu">Data is stored only in this browser. Sign-in, cloud sync and the AI assistant need a backend (see notes).</p>
 <button class="btn d" id="clr" onclick="this.outerHTML='<button class=&quot;btn d&quot; onclick=&quot;S.events=[];S.tasks=[];save();render()&quot;>Confirm: erase all events and tasks</button>'">Erase all data</button></div>`}
function toast(m){const d=document.createElement('div');d.textContent=m;d.setAttribute('role','alert');d.style.cssText='position:fixed;top:calc(12px + env(safe-area-inset-top,0px));right:12px;left:12px;max-width:360px;margin-left:auto;z-index:50;background:var(--ac);color:#fff;padding:12px 14px;border-radius:12px;box-shadow:0 6px 20px rgba(0,0,0,.25);cursor:pointer';d.onclick=()=>d.remove();document.body.appendChild(d);setTimeout(()=>d.remove(),12000)}
function askNotif(){if(!('Notification' in window)){toast('Browser notifications are not supported here. Reminders still show inside the app.');return}Notification.requestPermission().then(p=>{toast(p==='granted'?'Event notifications enabled.':'Notifications are blocked. Reminders will still show inside the app.');render()}).catch(()=>toast('Could not request permission.'))}
function notifyCheck(){const now=Date.now();let ch=0;S.events.forEach(e=>{if(e.rem===''||e.rem==null||!e.start||e.nf)return;const st=new Date(e.date+'T'+e.start).getTime(),at=st-e.rem*6e4;
 if(now>=at&&now<=st+3e5){e.nf=1;ch=1;const mn=Math.max(0,Math.round((st-now)/6e4)),msg=mn>0?'Starts in '+mn+' min at '+e.start:'Starting now ('+e.start+')';
  toast('\u23f0 '+e.title+' \u2014 '+msg);if('Notification' in window&&Notification.permission==='granted')try{new Notification(e.title,{body:msg})}catch(_){}}});
 if(ch)save()}
setInterval(notifyCheck,20000);notifyCheck();
render();

if('serviceWorker' in navigator&&location.protocol.startsWith('http')){addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
