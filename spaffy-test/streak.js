{
/* Streak prototype. Desktop = the 1440×900 Figma frames (main-page-student 16:15957, videotape 10:14045)
   rebuilt pixel-for-pixel: untouched parts are 2x renders exported from Figma, changed parts are HTML
   with the exact tokens from the source (Golos Text, #6c8cfc, glass 50/60 %, radius 32/42/100). */
const app=document.getElementById('streakApp'),stage=app.closest('.stage');
const GOAL=3,MILES=[3,7,14,30,50,100];
const pl=(n,f)=>{const a=n%10,b=n%100;return f[a===1&&b!==11?0:a>=2&&a<=4&&(b<12||b>14)?1:2]};
const dn=n=>`${n} ${pl(n,['день','дня','дней'])}`;
const key=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
const WD=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'],MON=['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
/* sample history: 1–5 June done (record 5), 6–7 missed, 8–10 done; today Thu 11 June 2026 */
const base=()=>({view:'home',today:new Date(2026,5,11),done:new Set([1,2,3,4,5,8,9,10].map(d=>key(new Date(2026,5,d)))),
 count:0,evening:false,lost:0,best:5,pop:false,cal:false,calMonth:5,mile:null,vprog:248/428});
let SC='idle';
const fresh=()=>{const x=base();x.vprog=0;if(SC==='risk')x.evening=true;return x};
let s=fresh();
/* the flame calls until the first video starts */
const callOn=()=>!s._busy&&!s.vprog&&s.count===0&&['idle','none','risk'].includes(status());
const callCls=()=>callOn()?(status()==='risk'?'call crisk':'call'):'';
const has=d=>s.done.has(key(d));
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const streak=()=>{let d=has(s.today)?s.today:add(s.today,-1),n=0;while(has(d)){n++;d=add(d,-1)}return n};
const best=()=>Math.max(s.best,streak());
const status=()=>{const n=streak();if(s.count>=GOAL)return'done';if(s.evening&&n>0)return'risk';if(s.lost&&s.count===0)return'lost';if(s.count>0)return'progress';return n>0?'idle':'none'};
const left=()=>GOAL-Math.min(s.count,GOAL),vv=x=>`${x} видео`;
const copy=()=>{const n=streak();return{
 done:[`${dn(n)} в ударе!`,'Дневная цель выполнена. Завтра снова 3 видео — и серия продолжится'],
 risk:['Серия под угрозой',`Посмотрите ещё ${vv(left())} сегодня, чтобы сохранить ${dn(n)} в ударе`],
 lost:['Серия прервалась',`Вчера цель не выполнена, счёт начался заново. Ваш рекорд — ${dn(best())}`],
 progress:[n?`${dn(n)} в ударе!`:'Начните серию',`Посмотрите ещё ${vv(left())} сегодня, ${n?'чтобы сохранить серию':'и серия начнётся'}`],
 idle:[`${dn(n)} в ударе!`,'Посмотрите 3 новых видеоурока сегодня, чтобы продлить серию'],
 none:['Начните серию','Посмотрите 3 новых видеоурока в ленте за день, чтобы войти в ударный режим']}[status()]};
const fire=()=>({none:'gray',lost:'gray'})[status()]||'blue';
const fireImg=(w,cls='')=>`<img class="fi ${cls} ${status()==='risk'?'warn':''}" src="a/fire_${fire()}.svg" alt="" style="width:${w*64/52.683}px;height:${w*71/52.683}px;margin:${-w*0.0038}px ${-w*0.1038}px ${-w*0.2085}px ${-w*0.111}px">`;

/* ---------- sidebar (exported parts + our streak button) ---------- */
const ring=()=>{const r=22,c=2*Math.PI*r,p=Math.min(s.count,GOAL)/GOAL,pp=s._pp??p;s._pp=p;
 return `<svg class="ring" width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="${r}" fill="none" stroke="rgba(0,0,0,0.05)" stroke-width="2.5"/><circle cx="24" cy="24" r="${r}" fill="none" stroke="${status()==='risk'?'#ff8a3d':'#6c8cfc'}" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p)}" transform="rotate(-90 24 24)" style="--from:${c*(1-pp)};animation:ringf .6s ease-out"/></svg>`};
const sidebar=()=>{const [t]=copy();return `
 <img class="ab" src="a/sb_logo.png" alt="Спаффи" style="left:9px;top:9px;width:78px;height:78px">
 <img class="ab" src="a/sb_nav_${s.view==='home'?'home':'video'}.png" alt="" style="left:9px;top:275px;width:78px;height:286px">
 <button class="hit" type="button" data-a="home" aria-label="Главная" style="left:24px;top:386px"></button>
 <button class="hit" type="button" data-a="tofeed" aria-label="Видеолента" style="left:24px;top:446px"></button>
 <div class="sbdown"><button class="stb ${callCls()}" type="button" id="stBtn" aria-haspopup="dialog" aria-expanded="${s.pop}" aria-label="${t}. Сегодня ${Math.min(s.count,GOAL)} из ${GOAL} видео">
  <span class="stb-ic">${ring()}<span class="fw">${fireImg(27.89)}</span>${status()==='risk'?'<i class="stb-warn" aria-hidden="true">!</i>':''}<span class="stb-n" aria-hidden="true" style="--fc:${status()==='risk'?'#ff7a1f':fire()==='gray'?'#9a9a9c':'#5577f0'}">${streak()}</span></span></button>
  <img src="a/sb_avatar.png" alt="Профиль" width="48" height="48"></div>`};

/* ---------- popover (source cmp-pop-up 16:16566 + our states and CTA) ---------- */
const week=()=>{const mon=add(s.today,-((s.today.getDay()+6)%7));
 return `<ol class="mini" aria-label="Неделя">`+WD.map((w,i)=>{const d=add(mon,i),isT=key(d)===key(s.today),past=d<s.today&&!isT;
  let cls='fu',inner='',lab='впереди';
  if(isT&&s.count>=GOAL){cls='dn t';inner='<img src="a/tick.svg" alt="" width="14" height="14">';lab='сегодня, выполнено'}
  else if(isT){cls='t';const r=12.5,c=2*Math.PI*r;inner=`<svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="${r}" fill="none" stroke="rgba(108,140,252,0.25)" stroke-width="2"/><circle cx="14" cy="14" r="${r}" fill="none" stroke="#6c8cfc" stroke-width="2" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-Math.min(s.count,GOAL)/GOAL)}" transform="rotate(-90 14 14)"/></svg><b>${Math.min(s.count,GOAL)}/3</b>`;lab=`сегодня, ${s.count} из ${GOAL}`}
  else if(past&&has(d)){cls='dn';inner='<img src="a/tick.svg" alt="" width="14" height="14">';lab='выполнено'}
  else if(past){cls='ms';lab='пропущено'}
  return `<li class="day ${cls}"><span class="dc">${inner}</span><span class="dl">${w}</span><span class="sr">${d.getDate()} ${MON[d.getMonth()]}: ${lab}</span></li>`}).join('')+'</ol>'};
const popover=()=>{if(!s.pop)return'';const [t,d]=copy(),st=status();
 return `<div class="shadow" data-a="close"></div><img class="ptr" src="a/pointer.svg" alt="" aria-hidden="true">
 <div class="pop" role="dialog" aria-modal="false" aria-labelledby="popT" id="stPop">
  <div class="ph"><span class="fw big">${fireImg(52.683)}</span><p class="pt" id="popT">${t}</p><p class="ps">${d}</p></div>
  ${week()}
  <div class="pa">${st!=='done'&&s.view==='home'?`<button class="bbtn" type="button" data-a="tofeed">Смотреть видеоуроки</button>`:''}<button class="lbtn" type="button" data-a="cal">Календарь серии</button></div></div>`};

/* ---------- calendar (source cmp-blur 8:4056 + month band, stats) ---------- */
const calendar=()=>{if(!s.cal)return'';const y=2026,m=s.calMonth,first=new Date(y,m,1),lead=(first.getDay()+6)%7,days=new Date(y,m+1,0).getDate();
 const [t,d]=copy();let cells='';const total=Math.ceil((lead+days)/7)*7;
 for(let i=0;i<total;i++){const dt=new Date(y,m,i-lead+1),out=dt.getMonth()!==m,on=!out&&has(dt),col=i%7,pv=on&&col>0&&has(add(dt,-1)),nx=on&&col<6&&has(add(dt,1)),isT=key(dt)===key(s.today);
  cells+=`<span class="cd ${out?'out':''} ${on?'on':''} ${pv?'pv':''} ${nx?'nx':''} ${isT?'td':''}" ${isT?'aria-current="date"':''}><span class="ci">${dt.getDate()}</span>${on?'<span class="sr">выполнено</span>':''}</span>`}
 return `<div class="blur" data-a="calx"><div class="cpop" role="dialog" aria-modal="true" aria-labelledby="calT">
  <div class="ch"><button class="xb" type="button" data-a="calclose" aria-label="Закрыть"><img src="a/cross.svg" alt="" width="20" height="20"></button>
   <div class="cab">${fireImg(52.683)}<p class="pt" id="calT">${t}</p></div></div>
  <div class="cmini"><p class="ps l">${d}</p><dl class="stats"><div><dt>Сейчас</dt><dd>${dn(streak())}</dd></div><div><dt>Рекорд</dt><dd>${dn(best())}</dd></div><div><dt>Всего дней</dt><dd>${s.done.size}</dd></div></dl>
   ${status()!=='done'?'<button class="lbtn l" type="button" data-a="tofeed">Смотреть видеоуроки</button>':''}</div>
  <div class="cmonth"><div class="slider"><button type="button" data-a="mprev" aria-label="Предыдущий месяц" ${m<=4?'disabled':''}><img src="a/back.svg" alt="" width="18" height="18"></button><b>${MON[m][0].toUpperCase()+MON[m].slice(1)}, ${y}</b><button type="button" class="nx2" data-a="mnext" aria-label="Следующий месяц" ${m>=6?'disabled':''}><img src="a/back.svg" alt="" width="18" height="18"></button></div>
   <div class="cal"><div class="row hd">${WD.map(w=>`<span>${w}</span>`).join('')}</div><div class="grid">${cells}</div></div>
   <p class="rule">Серия растёт, если за день посмотреть 3 новых видеоурока. Пропущенный день обнуляет счёт</p></div></div></div>`};

/* ---------- milestone (source cmp-blur 8:4970) ---------- */
const milestone=()=>{if(!s.mile)return'';const n=s.mile;
 return `<div class="blur"><div class="cpop mile" role="dialog" aria-modal="true" aria-labelledby="mlT">
  <div class="ch"><button class="xb" type="button" data-a="mileok" aria-label="Закрыть"><img src="a/cross.svg" alt="" width="20" height="20"></button></div>
  <div class="minfo"><img class="mimg" src="a/mascot_cup.png" alt="" width="280" height="280"><p class="pt" id="mlT">${dn(n)} в ударе!</p>
  <p class="ps">${n>5?'Это ваш новый рекорд. ':''}Следующая отметка — ${dn(MILES.find(x=>x>n)||n+50)}</p></div></div></div>`};

/* ---------- screens ---------- */
const header=()=>{const st=status(),n=streak(),c=Math.min(s.count,GOAL);
 const txt=st==='done'?'Дневная цель выполнена':st==='risk'?`Посмотрите ещё ${vv(GOAL-c)}, чтобы сохранить серию`:st==='none'||st==='lost'?`Посмотрите ${vv(GOAL-c)} сегодня, чтобы начать серию`:`Посмотрите ещё ${vv(GOAL-c)} сегодня, чтобы сохранить серию`;
 return `<button class="spill ${st}" type="button" id="stPill" aria-haspopup="dialog" aria-label="Серия ${dn(n)}. ${txt}">
  <span class="cnt"><span class="fw">${fireImg(17)}</span></span><b>${n?dn(n):'0 дней'}</b><span class="segs" aria-hidden="true">${Array.from({length:GOAL},(_,i)=>`<i class="${i<c?'f':''} ${i===c-1&&s._anim?'grow':''}"></i>`).join('')}</span><span class="tx">${txt}</span></button>`};
const home=()=>`<img class="ab" src="a/home_main.png" alt="Главная: ближайшее занятие, расписание, база знаний" style="left:96px;top:16px;width:1328px;height:868px">`;
const feed=()=>`${header()}
 <img class="ab" src="a/feed_arrow_l.png" alt="" style="left:310.5px;top:446px;width:77px;height:84px">
 <div class="vid ${s._slide?'vin':''}"><img src="a/feed_video.png" alt="Видеоурок «Социальные роли и статусы»" width="439" height="777"><button class="hit play" type="button" data-a="watch" aria-label="${s._busy?'Досмотреть видео':s.vprog>=1?'Следующее видео':'Смотреть видео'}"></button><span class="vline"><i style="width:${s.vprog*100}%"></i></span></div>
 <img class="ab" src="a/feed_actions.png" alt="" style="left:956.5px;top:484px;width:65px;height:376px">
 <img class="ab" src="a/feed_arrow_r.png" alt="" style="left:1132.5px;top:446px;width:77px;height:84px">
 <img class="ab" src="a/feed_updown.png" alt="" style="left:1329.5px;top:433px;width:58px;height:110px">
 <button class="hit ${s.vprog>=1&&!s._busy&&!s.snap&&s.count<GOAL?'cue':''}" type="button" data-a="next" aria-label="Следующее видео" style="left:1336.5px;top:492px;width:44px;height:44px"></button>`;

const P=()=>stage.dataset.device==='phone';
const phoneBar=()=>{const [t]=copy();return `<nav class="pbar" aria-label="Разделы">
 <button type="button" data-a="home" aria-label="Главная"><img src="a/ic_home.svg" alt="" width="20" height="20"></button>
 <button type="button" class="on" data-a="tofeed" aria-label="Видеолента"><img src="a/ic_video_active.svg" alt="" width="20" height="20"></button>
 <button type="button" aria-label="Чаты"><img src="a/ic_chat.svg" alt="" width="20" height="20"></button>
 <button class="stb ${callCls()}" type="button" id="stBtn" aria-haspopup="dialog" aria-expanded="${s.pop}" aria-label="${t}. Сегодня ${Math.min(s.count,GOAL)} из ${GOAL} видео"><span class="stb-ic">${ring()}<span class="fw">${fireImg(27.89)}</span>${status()==='risk'?'<i class="stb-warn" aria-hidden="true">!</i>':''}<span class="stb-n" aria-hidden="true" style="--fc:${status()==='risk'?'#ff7a1f':fire()==='gray'?'#9a9a9c':'#5577f0'}">${streak()}</span></span></button>
 <img src="a/sb_avatar.png" alt="Профиль" width="40" height="40"></nav>`};
const phoneFeed=()=>`${header()}<div class="pvid ${s._slide?'vin':''}"><img src="a/feed_video.png" alt="Видеоурок «Социальные роли и статусы»"><button class="hit play" type="button" data-a="watch" aria-label="${s._busy?'Досмотреть видео':s.vprog>=1?'Следующее видео':'Смотреть видео'}"></button><span class="vline"><i style="width:${s.vprog*100}%"></i></span><img class="pact" src="a/feed_actions.png" alt=""></div>`;
const K=()=>app.getBoundingClientRect().width/app.offsetWidth||1;
const render=()=>{const f=document.activeElement&&app.contains(document.activeElement)?(document.activeElement.id||document.activeElement.dataset.a):null;
 const ph=P();app.classList.toggle('mob',ph);if(ph)s.view='feed';
 app.innerHTML=(ph?phoneFeed()+phoneBar():(s.view==='home'?home():feed())+sidebar())+popover()+calendar()+milestone()+'<div class="toast" role="status" aria-live="polite"></div>';
 s._anim=false;s._slide=false;runLine();
 if(f){const el=app.querySelector('#'+CSS.escape(f))||app.querySelector(`[data-a="${f}"]`);el&&el.focus({preventScroll:true})}
 if(s.cal)app.querySelector('[data-a=calclose]').focus({preventScroll:true});if(s.mile)app.querySelector('[data-a=mileok]').focus({preventScroll:true});
};

/* ---------- celebration ---------- */
const COLS=['#6c8cfc','#9b7bff','#ff9d4d','#ffd166','#ff7eb6','#4f6ef0'];
const burst=(el,n)=>{const a=app.getBoundingClientRect(),r=el.getBoundingClientRect(),k=K(),cx=(r.left+r.width/2-a.left)/k,cy=(r.top+r.height/2-a.top)/k;
 for(let i=0;i<n;i++){const p=document.createElement('span'),ang=Math.random()*Math.PI*2,d=70+Math.random()*120,t=i%4;
  p.className='prt '+['dot','star','fl','dot'][t];p.setAttribute('aria-hidden','true');
  if(t===2)p.innerHTML=`<img src="a/fire_blue.svg" alt="" width="20" height="22" ${Math.random()<.5?'class="warn"':''}>`;else p.style.background=COLS[i%COLS.length];
  const z=t===2?20:t===1?13:6+Math.random()*6;
  p.style.cssText+=`left:${cx}px;top:${cy}px;--z:${z}px;--dx:${Math.cos(ang)*d}px;--dy:${Math.sin(ang)*d-30}px;--r:${(Math.random()*540-270)|0}deg;--s:${.6+Math.random()*.8};--d:${900+Math.random()*700|0}ms;--w:${Math.random()*220|0}ms`;
  app.appendChild(p);setTimeout(()=>p.remove(),2100)}};
const celebrate=()=>{const fl=[...app.querySelectorAll('#stPill .fw,#stBtn .fw')];
 fl.forEach(f=>f.classList.add('burn'));app.querySelectorAll('#stPill,#stBtn').forEach(b=>b.classList.add('glow'));
 const n=app.querySelector('.stb-n');n&&n.classList.add('bump');
 if(S.rm())return;fl.forEach((f,i)=>{burst(f,i?16:22);setTimeout(()=>burst(f,10),450)})};

/* ---------- actions ---------- */
const DUR=3200;
const runLine=()=>{const l=app.querySelector('.vline i');if(!l||!s._busy)return;const el=Math.min(1,(performance.now()-s._t0)/DUR);
 l.style.transition='none';l.style.width=el*100+'%';l.offsetWidth;l.style.transition=`width ${Math.max(0,DUR*(1-el))|0}ms linear`;l.style.width='100%'};
const play=()=>{if(s._busy||s.vprog>=1)return;if(S.rm()){count();return}s._busy=true;s._t0=performance.now()-s.vprog*DUR;runLine();app.querySelectorAll('#stBtn').forEach(b=>b.classList.remove('call','crisk'));
 const b=app.querySelector('.play');b&&b.setAttribute('aria-label','Досмотреть видео');s._tm=setTimeout(count,DUR*(1-s.vprog))};
const stop=()=>{if(!s._busy)return;clearTimeout(s._tm);s.vprog=Math.min(.99,(performance.now()-s._t0)/DUR);s._busy=false};
const next=()=>{stop();s.vprog=0;s._slide=true;render();play()};
const watch=()=>{if(s._busy){clearTimeout(s._tm);count();return}if(s.vprog>=1){next();return}play()};
const count=()=>{clearTimeout(s._tm);s._busy=false;s.vprog=1;if(s.count>=GOAL){render();S.say(app,'Видео досмотрено. Цель на сегодня уже выполнена');return}
 s.count++;s._anim=true;
 if(s.count===GOAL){s.done.add(key(s.today));s.lost=0;s.evening=false;const n=streak();
  if(MILES.includes(n)){s.mile=n;render()}else{render();celebrate();S.say(app,`Дневная цель выполнена · ${dn(n)} в ударе`)}}
 else{render();S.say(app,`Видео засчитано: ${s.count} из ${GOAL}`)}};
app.addEventListener('click',e=>{const t=e.target.closest('[data-a],#stBtn,#stPill');if(!t)return;const a=t.dataset.a||'toggle';
 if(a==='calx'&&e.target!==t)return;
 ({toggle:()=>{s.pop=!s.pop;render();s.pop&&app.querySelector('#stPop button').focus({preventScroll:true})},
 home:()=>{if(P()){S.toast(app,'Главная на телефоне в этом прототипе не показана');return}stop();s.view='home';s.pop=false;render()},
 close:()=>{s.pop=false;render()},
 tofeed:()=>{const was=s.view;s.view='feed';s.pop=false;s.cal=false;s._slide=was!=='feed';render();play()},
 cal:()=>{s.pop=false;s.cal=true;s.calMonth=s.today.getMonth();render()},
 calclose:()=>{s.cal=false;render();app.querySelector('#stBtn').focus({preventScroll:true})},calx:()=>{s.cal=false;render()},
 mprev:()=>{s.calMonth--;render()},mnext:()=>{s.calMonth++;render()},
 mileok:()=>{s.mile=null;render();celebrate();S.say(app,`Дневная цель выполнена · ${dn(streak())} в ударе`)},
 watch,next})[a]?.()});
app.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(s.mile){s.mile=null;render()}else if(s.cal){s.cal=false;render()}else if(s.pop){s.pop=false;render();app.querySelector('#stBtn').focus({preventScroll:true})}});
document.getElementById('streakCtl').addEventListener('click',e=>{const b=e.target.closest('button[data-s],button[data-sc]');if(!b)return;
 if(b.dataset.sc){SC=b.dataset.sc;b.parentElement.querySelectorAll('[data-sc]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
 stop();s=fresh();render()});
render();

/* ---------- all states: the popover is the only part of the screen that changes ---------- */
const at=(f)=>{const x=base();x.pop=true;f&&f(x);return x};
const SNAP=[
 ['Нет серии','Первое посещение или долгий перерыв. Огонь серый и зовёт открыть поповер, правило — 3 новых видеоурока за день.',at(x=>{x.done=new Set();x.best=0})],
 ['Серия идёт','Сегодня ещё ничего не посмотрено. Огонёк пульсирует, пока не начнётся первое видео. Основной сценарий.',at()],
 ['2 из 3','День в процессе: кольцо в сайдбаре и кружок «Чт» заполнены на две трети.',at(x=>{x.count=2})],
 ['Серия под угрозой','Вечер, цель не выполнена. Огонь оранжевый со «!» и пульсирует оранжевым. Время 21:00 — допущение. Второй сценарий.',at(x=>{x.evening=true;x.count=1})],
 ['Цель выполнена','Все 3 видео досмотрены. Огонёк горит, день отмечен галочкой, кнопки в ленту больше нет.',at(x=>{x.count=3;x.done.add(key(x.today))}),'burn'],
 ['Серия прервалась','День после пропуска. Огонь серый, причина одной фразой, рекорд сохраняется.',at(x=>{x.today=new Date(2026,5,12);x.lost=3})],
 ['Веха','3, 7, 14, 30, 50 и 100 дней — модалка с маскотом. В остальные дни цель празднует огонёк.',(()=>{const x=base();x.view='feed';x.count=3;x.vprog=1;x.done=new Set([5,6,7,8,9,10,11].map(d=>key(new Date(2026,5,d))));x.mile=7;return x})(),'burn']];
const snap=(st,burn)=>{const k=s;s=st;s.snap=true;let h=(s.view==='home'?home():feed())+sidebar()+popover()+milestone();s=k;
 if(burn)h=h.replace(/class="fw big"/g,'class="fw big burn"').replace(/<div class="cpop mile"/,'<div class="cpop mile lp"');return h};
S.states(document.getElementById('streakStates'),{title:'Все состояния серии',sub:'Остальной экран не меняется, поэтому показан только поповер. Листайте стрелками.',
 slides:SNAP.map(([t,d,st,cl])=>({t,d,cls:cl?'loop':'',html:snap(st,cl),crop:st.mile?'.cpop':'.pop,.sbdown',pad:0}))});
stage.addEventListener('devicechange',()=>{s.pop=false;render()});
}
