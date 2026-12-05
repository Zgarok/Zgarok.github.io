{
/* Chats prototype. Desktop = Figma frame main-student 10:13528 rebuilt 1:1 (side menu 10:13531, sec-main 10:13532):
   sidebar is a 2x render from Figma, the list, header, messages and input are HTML with the source tokens.
   Our additions: archive button in the list header, row menu, archive section, banner, toast, motion. */
const app=document.getElementById('arcApp'),stage=app.closest('.stage');
const C=()=>[
 {id:1,name:'EГЭ 2026',group:1,kind:'group',who:'Вова Андрианов',last:'Я не совсем поняла тему про теориюоо',time:'16:09',unread:2},
 {id:2,name:'EГЭ группа 2',group:1,kind:'group',who:'Вова Андрианов',icon:'answer',last:'Паша, привет! тебя плохо слышно',time:'16:09',unread:2},
 {id:3,name:'EГЭ 2026',group:1,kind:'group',who:'Вова Андрианов',icon:'photo',last:'лови фото',time:'16:09',unread:2},
 {id:4,name:'Вова Андрианов',kind:'teacher',last:'Я не совсем поняла тему про теориюоо',time:'16:09',unread:0},
 {id:5,name:'Вова Андрианов',kind:'teacher',icon:'photo',last:'лови фото',time:'16:09',unread:1},
 {id:6,name:'Вова Андрианов',kind:'teacher',icon:'answer',last:'Паша, привет! тебя плохо слышно',time:'16:09',unread:1},
 {id:7,name:'Олимпиада 2025',group:1,kind:'group',who:'Вова Андрианов',last:'Итоги опубликованы, всем спасибо',time:'вчера',unread:0,arc:1},
 {id:8,name:'Пробник ЕГЭ',group:1,kind:'group',who:'Вова Андрианов',last:'Разбор заданий в закрепе',time:'12 мая',unread:0,arc:1}];
const base=()=>({chats:C(),view:'list',open:4,filter:'all',q:'',phone:'list',sent:{}});
let s=base();
const F=[['all','Все'],['student','Ученики'],['teacher','Учителя']];
const byId=id=>s.chats.find(c=>c.id===id);
const fit=c=>s.filter==='all'||c.kind===s.filter;
const M=()=>stage.dataset.device==='phone';
const K=()=>app.getBoundingClientRect().width/app.offsetWidth||1;
const av=c=>`<span class="cav"><img src="a/${c.group?'av_group':'av_vova'}.png" alt="" width="63" height="63"></span>`;
const prev=c=>(c.icon==='answer'?'<img class="pi" src="a/ic_answer.svg" alt="" width="14" height="14">':c.icon==='photo'?'<img class="pi thp" src="a/thumb_photo.png" alt="" width="14" height="14">':'')+`<span class="pv">${S.esc(c.last)}</span>`;
const row=(c,inArc)=>`<li class="dlg-row ${c.back?'back':''} ${s.open===c.id&&!M()?'sel':''} ${s._arr===c.id?'arrive':''}" data-id="${c.id}">
 <button class="dmain" type="button" data-a="open" aria-label="${S.esc(c.name)}${c.unread?`, непрочитанных: ${c.unread}`:''}${c.arc&&!inArc?', в архиве':''}${c.back?', вернулся из архива':''}">${av(c)}
  <span class="gt"><span class="t1"><b>${S.esc(c.name)}</b>${c.back?'<img class="bic" src="a/ic_unarchive.svg" alt="" width="16" height="16" title="Вернулся из архива">':''}<span class="tm">${c.time}</span></span>
  ${c.who?`<span class="t2"><span class="tb"><span class="who">${S.esc(c.who)}</span><span class="it">${prev(c)}</span></span>${c.unread?`<span class="ub">${c.unread}</span>`:''}${c.arc&&!inArc?'<span class="atag">в архиве</span>':''}</span>`
  :`<span class="t2 one"><span class="it">${prev(c)}</span>${c.unread?`<span class="ub">${c.unread}</span>`:''}${c.arc&&!inArc?'<span class="atag">в архиве</span>':''}</span>`}</span></button>
 <button class="dmenu" type="button" data-a="menu" aria-haspopup="menu" aria-expanded="false" aria-label="Действия с чатом ${S.esc(c.name)}"><img src="a/ic_menu.svg" alt="" width="20" height="20"></button></li>`;
const list=()=>{if(s.q){const q=s.q.toLowerCase(),r=s.chats.filter(c=>(c.name+' '+c.last).toLowerCase().includes(q));
  return r.length?`<ul class="dl" aria-label="Результаты поиска">${r.map(c=>row(c,false)).join('')}</ul>`:`<p class="empty">Ничего не нашлось по запросу «${S.esc(s.q)}»</p>`}
 const items=s.chats.filter(c=>(s.view==='arc'?c.arc:!c.arc)&&fit(c));
 if(s.view==='arc'&&!s.chats.some(c=>c.arc))return `<div class="empty ${s._dir==='fwd'?'vfwd':''}"><span class="eic"><img src="a/ic_archive.svg" alt="" width="28" height="28"></span><b>В архиве пусто</b><span>Уберите сюда чаты, которые сейчас не нужны: завершённые курсы, старые группы. Переписка сохранится</span></div>`;
 if(!items.length)return `<p class="empty">Здесь пока нет чатов</p>`;
 return `<ul class="dl ${s._dir==='fwd'?'vfwd':s._dir==='back'?'vback':''}" aria-label="${s.view==='arc'?'Архив':'Чаты'}">${items.map(c=>row(c,s.view==='arc')).join('')}</ul>`};
const side=()=>`<section class="smenu" aria-label="Список чатов">
 <div class="sh2">${s.view==='arc'&&!s.q?`<button class="hb l" type="button" data-a="back" aria-label="Назад к чатам"><img src="a/ic_back20.svg" alt="" width="20" height="20"></button><p class="ttl">Архив</p>`
  :`<p class="ttl">Чаты</p><button class="hb r abtn ${s._bump?'bump':''}" type="button" data-a="toarc" aria-label="Архив"><img src="a/ic_archive.svg" alt="" width="20" height="20"></button>`}</div>
 <div class="smn"><label class="srch"><img src="a/ic_search16.svg" alt="" width="16" height="16"><span class="sr">Поиск по чатам</span><input id="arcQ" type="search" placeholder="Поиск" value="${S.esc(s.q)}" autocomplete="off"></label>
 <div class="tog" role="group" aria-label="Фильтр">${F.map(([k,l])=>`<button type="button" data-f="${k}" aria-pressed="${s.filter===k}">${l}</button>`).join('')}</div></div>
 <div class="lsc">${list()}</div></section>`;
const msgs=c=>{const base=c.id===4?[['in','Паша, привет! Тебя плохо слышно','12:42'],['out','Вова, а сейчас слышно?','12:42']]:[['in',c.last,c.time]];
 return base.concat(s.sent[c.id]||[]).map(([d,t,tm,w])=>`<div class="mw ${d}"><div class="bub ${d}" ${w?`style="width:${w}px"`:''}><p>${S.esc(t)}</p><span class="mt">${tm}${d==='out'?'<img src="a/ic_views.svg" alt="" width="15" height="15">':''}</span></div></div>`).join('')};
const main=()=>{const c=byId(s.open);if(!c)return'';
 return `<section class="cmain ${s._enter?'enter':''}" aria-label="Переписка: ${S.esc(c.name)}">
 <div class="nh"><button class="hb pb" type="button" data-a="pback" aria-label="К списку чатов"><img src="a/ic_back20.svg" alt="" width="20" height="20"></button>
  <div class="ng">${av(c).replace('cav','cav s37')}<span class="nt"><b>${S.esc(c.name)}</b>${c.back?'<img class="bic" src="a/ic_unarchive.svg" alt="" width="16" height="16" title="Вернулся из архива">':''}<span>${c.group?'Группа':'Был(а) 10 минут назад'}</span></span></div>
  <div class="sm"><button type="button" aria-label="Поиск по чату"><img src="a/ic_search20.svg" alt="" width="20" height="20"></button><button type="button" data-a="hmenu" aria-haspopup="menu" aria-expanded="false" aria-label="Действия с чатом"><img src="a/ic_menu.svg" alt="" width="20" height="20"></button></div></div>
 <div class="dg"><span class="day">Сегодня</span><div class="ms">${msgs(c)}</div></div>
 ${c.arc?`<div class="abn" role="note"><img src="a/ic_archive.svg" alt="" width="20" height="20"><span>Чат в архиве. Новое сообщение вернёт его в общий список</span><button type="button" data-a="unarc">Вернуть</button></div>`:''}
 <form class="iw" id="arcForm"><button class="ib45" type="button" aria-label="Прикрепить файл"><img src="a/ic_attach.svg" alt="" width="24" height="24"></button>
  <label class="sr" for="arcMsg">Сообщение</label><input id="arcMsg" placeholder="Сообщение..." autocomplete="off">
  <button class="ib45" type="submit" aria-label="Отправить"><img src="a/ic_mic.svg" alt="" width="24" height="24"></button></form></section>`};
const markup=m=>(m?'':'<img class="ab" src="a/chat_sidebar.png" alt="" style="left:9px;top:9px;width:78px;height:882px">')+`<div class="wrap2" data-phone="${s.phone}">${side()}${main()}</div>`;
const render=focus=>{const sc=app.querySelector('.lsc'),st=sc?sc.scrollTop:0;const m=M();app.classList.toggle('mob',m);
 app.innerHTML=markup(m)+'<div class="toast" role="status" aria-live="polite"></div>';
 const l=app.querySelector('.lsc');if(l)l.scrollTop=st;
 if(focus){const el=app.querySelector(focus);el&&el.focus({preventScroll:true})}
 s._dir=s._bump=s._arr=s._enter=null};
/* menu (our component in the source chat style) */
const closeMenu=()=>{app.querySelectorAll('.cmenu').forEach(x=>x.remove());app.querySelectorAll('[aria-expanded=true]').forEach(b=>b.setAttribute('aria-expanded','false'));document.removeEventListener('pointerdown',outside,true)};
const outside=e=>{if(!e.target.closest('.cmenu'))closeMenu()};
const openMenu=(btn,c)=>{closeMenu();const items=[c.arc?['unarchive','Вернуть в чаты',()=>setArc(c,false)]:['archive','В архив',()=>setArc(c,true)]];
 if(c.unread)items.push(['check','Отметить прочитанным',()=>{c.unread=0;render(`[data-id="${c.id}"] .dmain`)}]);
 const m=document.createElement('div');m.className='cmenu';m.setAttribute('role','menu');
 m.innerHTML=items.map(([i,l],n)=>`<button type="button" role="menuitem" data-i="${n}"><img src="a/ic_${i}.svg" alt="" width="20" height="20">${l}</button>`).join('');
 app.appendChild(m);const a=app.getBoundingClientRect(),b=btn.getBoundingClientRect(),k=K();
 let x=(b.right-a.left)/k-m.offsetWidth,y=(b.bottom-a.top)/k+6;if(y+m.offsetHeight>app.offsetHeight-8)y=(b.top-a.top)/k-m.offsetHeight-6;
 m.style.left=Math.max(8,x)+'px';m.style.top=y+'px';btn.setAttribute('aria-expanded','true');
 const bs=[...m.querySelectorAll('button')];bs[0].focus({preventScroll:true});
 m.onclick=e=>{const t=e.target.closest('button');if(!t)return;closeMenu();items[t.dataset.i][2]()};
 m.onkeydown=e=>{const i=bs.indexOf(document.activeElement);if(e.key==='Escape'){closeMenu();btn.focus({preventScroll:true})}
  if(e.key==='ArrowDown'){e.preventDefault();bs[(i+1)%bs.length].focus()}if(e.key==='ArrowUp'){e.preventDefault();bs[(i-1+bs.length)%bs.length].focus()}};
 setTimeout(()=>document.addEventListener('pointerdown',outside,true))};
/* archive / unarchive with motion: row tints and slides out, avatar flies into the archive button */
const setArc=(c,v)=>{const li=app.querySelector(`.dlg-row[data-id="${c.id}"]`);
 const done=()=>{const was=c.unread;c.arc=v?1:0;if(v){c.unread=0;s._bump=true}else s._arr=c.id;render(`[data-id="${c.id}"] .dmain`);
  if(!app.contains(document.activeElement)||document.activeElement===document.body){const n=app.querySelector('.dmain')||app.querySelector('[data-a=toarc],[data-a=back]');n&&n.focus({preventScroll:true})}
  S.toast(app,v?`«${S.esc(c.name)}» в архиве`:`«${S.esc(c.name)}» снова в чатах`,{action:'Отменить',onAction:()=>{c.arc=v?0:1;if(v)c.unread=was;if(!v)s._bump=true;else s._arr=c.id;render()}})};
 const leaves=li&&!s.q&&((v&&s.view==='list')||(!v&&s.view==='arc'));
 if(!leaves||S.rm()){done();return}
 li.classList.add('leaving');const avEl=li.querySelector('.cav img'),btn=app.querySelector('.abtn');
 if(v&&avEl&&btn){const a=app.getBoundingClientRect(),k=K(),r1=avEl.getBoundingClientRect(),r2=btn.getBoundingClientRect(),f=avEl.cloneNode(true);
  f.className='flyer';f.style.cssText=`left:${(r1.left-a.left)/k}px;top:${(r1.top-a.top)/k}px;width:${r1.width/k}px;height:${r1.height/k}px`;app.appendChild(f);
  const dx=(r2.left+r2.width/2-r1.left-r1.width/2)/k,dy=(r2.top+r2.height/2-r1.top-r1.height/2)/k;
  f.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${dx*.45}px,${dy*.45-36}px) scale(.85)`,opacity:1,offset:.55},{transform:`translate(${dx}px,${dy}px) scale(.3)`,opacity:.3}],{duration:520,easing:'cubic-bezier(.5,0,.3,1)'}).onfinish=()=>f.remove();
  setTimeout(done,500)}else setTimeout(done,460)};

app.addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f){s.filter=f.dataset.f;render(`[data-f="${s.filter}"]`);return}
 const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,li=b.closest('[data-id]'),c=li&&byId(+li.dataset.id);
 ({open:()=>{s.open=c.id;c.unread=0;c.back=0;s._enter=M();s.phone='chat';render('#arcMsg')},menu:()=>openMenu(b,c),hmenu:()=>openMenu(b,byId(s.open)),
 toarc:()=>{s.view='arc';s._dir='fwd';render('[data-a=back]')},back:()=>{s.view='list';s._dir='back';render('[data-a=toarc]')},
 unarc:()=>setArc(byId(s.open),false),pback:()=>{s.phone='list';s._dir='back';render(`[data-id="${s.open}"] .dmain`)}})[a]?.()});
app.addEventListener('contextmenu',e=>{const li=e.target.closest('.dlg-row');if(!li)return;e.preventDefault();if(app.querySelector('.cmenu'))return;openMenu(anchor(li),byId(+li.dataset.id))});
/* touch and phone: long press on a row opens the same menu (no hover there) */
const anchor=li=>{const m=li.querySelector('.dmenu');return m&&m.offsetParent?m:li};
let lp=null;
app.addEventListener('pointerdown',e=>{const li=e.target.closest('.dlg-row');if(!li||e.target.closest('.dmenu')||(e.pointerType==='mouse'&&!M()))return;
 li.classList.add('press');lp={li,x:e.clientX,y:e.clientY,t:setTimeout(()=>{li.classList.remove('press');lp.fired=true;navigator.vibrate&&navigator.vibrate(10);openMenu(anchor(li),byId(+li.dataset.id))},450)}});
const lpEnd=()=>{if(!lp)return;clearTimeout(lp.t);lp.li.classList.remove('press');if(!lp.fired)lp=null};
app.addEventListener('pointerup',lpEnd);app.addEventListener('pointercancel',lpEnd);
app.addEventListener('pointermove',e=>{if(lp&&!lp.fired&&Math.hypot(e.clientX-lp.x,e.clientY-lp.y)>8)lpEnd()});
app.addEventListener('click',e=>{if(lp&&lp.fired){e.stopImmediatePropagation();e.preventDefault();lp=null}},true);
app.addEventListener('keydown',e=>{const li=e.target.closest&&e.target.closest('.dlg-row');if(li&&(e.key==='ContextMenu'||(e.shiftKey&&e.key==='F10'))){e.preventDefault();openMenu(anchor(li),byId(+li.dataset.id))}});
app.addEventListener('input',e=>{if(e.target.id==='arcQ'){s.q=e.target.value;const p=e.target.selectionStart;render('#arcQ');const i=app.querySelector('#arcQ');i.setSelectionRange(p,p)}});
app.addEventListener('submit',e=>{e.preventDefault();const i=app.querySelector('#arcMsg'),v=i.value.trim();if(!v)return;const c=byId(s.open);
 (s.sent[c.id]=s.sent[c.id]||[]).push(['out',v,'16:12']);c.last=v;c.icon=null;c.time='16:12';const was=c.arc;c.arc=0;s.chats=[c,...s.chats.filter(x=>x!==c)];
 render('#arcMsg');if(was)S.toast(app,`Вы написали в «${S.esc(c.name)}», чат вернулся в общий список`)});
document.getElementById('arcCtl').addEventListener('click',e=>{const b=e.target.closest('button[data-s]');if(!b)return;closeMenu();s=base();render()});
const snap=(f,m)=>{const k=s;s=base();f(s);const h=markup(!!m);s=k;return h};
S.states(document.getElementById('arcStates'),{title:'Состояния',sub:'Как выглядят архив и возврат чата без прохождения сценария.',scr:'arcx',slides:[
 {t:'Архивный чат',d:'Над полем ввода плашка: чат в архиве, новое сообщение вернёт его. Есть «Вернуть».',html:snap(x=>{x.view='arc';x.open=7;x.phone='chat'},1),scr:'arcx mob',crop:'.abn,.iw',pad:12,round:24},
 {t:'Поиск',d:'Ищет и по архиву. У архивных чатов метка «в архиве».',html:snap(x=>{x.q='олимп'}).replace('class="srch"','class="srch fx"').replace(/<input id="arcQ"[^>]*>/,'<span class="fq">олимп<i></i></span>'),crop:'.sh2,.smn,.dl',pad:12,round:24},
 {t:'Пустой архив',d:'Объясняет, что сюда можно убрать, а не просто «пусто».',html:snap(x=>{x.view='arc';x.chats.forEach(c=>c.arc=0)}),crop:'.sh2,.smn,.empty',pad:12,round:24},
 {t:'Чат вернулся из архива',d:'Пришло сообщение в архивный чат: он поднимается наверх со значком «вернулся из архива» у названия. Значок держится, пока чат не открыть.',html:snap(x=>{const c=x.chats.find(c=>c.id===7);c.arc=0;c.unread=1;c.last='Новое сообщение в группе';c.time='16:15';c.back=1;x.chats=[c,...x.chats.filter(y=>y!==c)];x.open=4}),crop:'.sh2,.smn,.dl>li:nth-child(-n+3)',pad:12,round:24}]});
stage.addEventListener('devicechange',()=>render());
render();
}
