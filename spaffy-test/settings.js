{
/* Settings prototype. Desktop = Figma frame profile-settings 9:8471: the content column (840 px at x 345) keeps
   the source position and components (cmp-side-menu cards, buttons, toggles, inputs, banner, account rows).
   Our changes: page title, section navigation on the left, merged subscription block, rows with «Изменить»,
   notifications grouped, logout before deletion, confirmations. */
const app=document.getElementById('setApp'),stage=app.closest('.stage');
const base=()=>({email:'VolodkaLegenda228@gmail.com',phone:'+7 (999) 123-45-67',edit:null,err:'',draft:'',
 mail:true,auto:false,remind:true,vk:true,ya:false,cancelled:false,dlg:null,agree:false,pw:['',''],active:'sub'});
let s=base();
const M=()=>stage.dataset.device==='phone';
const SECS=[['sub','Подписка'],['notes','Конспекты уроков'],['ntf','Уведомления'],['acc','Учетные данные'],['login','Привязанные аккаунты'],['exit','Выход и удаление']];
const sw=(k,l)=>`<button class="tgl" type="button" role="switch" aria-checked="${s[k]}" data-t="${k}" aria-label="${l}"><i></i></button>`;
const sep='<div class="sep" aria-hidden="true"></div>';
const btn=(a,t,cls='')=>`<button class="b2 ${cls}" type="button" data-a="${a}">${t}</button>`;
const rowT=(t,d,act)=>`<div class="srow"><div class="gt2"><p class="lb">${t}</p>${d?`<p class="vl">${d}</p>`:''}</div>${act||''}</div>`;
const field=(k,label,type)=>{if(s.edit!==k)return rowT(label,S.esc(s[k]),btn('edit','Изменить')).replace('data-a="edit"',`data-a="edit" data-k="${k}"`);
 return `<form class="srow ed" data-k="${k}" novalidate><div class="gt2 w"><label class="lb" for="f-${k}">${label}</label>
 <input class="inp" id="f-${k}" type="${type}" value="${S.esc(s.draft)}" autocomplete="${type==='email'?'email':'tel'}" ${s.err?`aria-invalid="true" aria-describedby="e-${k}"`:''}>
 ${s.err?`<p class="err" id="e-${k}">${s.err}</p>`:''}
 <div class="eb"><button class="b1" type="submit">Сохранить</button>${btn('cancel','Отмена')}</div></div></form>`};
const card=(body,cls='')=>`<div class="smc ${cls}">${body}</div>`;
const sec=(id,title,body)=>`<section class="ss" id="sec-${id}" aria-labelledby="h-${id}"><h3 class="sh3" id="h-${id}">${title}</h3>${body}</section>`;
const banner=()=>`<div class="bnr"><img src="a/bn_circle1.png" alt="" style="left:0;top:39px;width:11px;height:29px"><img src="a/bn_plus1.png" alt="" style="left:258.19px;top:0;width:21.84px;height:16.45px">
 <img src="a/bn_plus2.png" alt="" style="left:315.62px;top:134.31px;width:33.85px;height:26.69px"><img src="a/bn_circle2.png" alt="" style="left:451px;top:68px;width:34px;height:33px">
 <img src="a/bn_mascot.png" alt="" style="left:550px;top:0;width:177px;height:161px"><img src="a/bn_thing.png" alt="" style="left:798.44px;top:112.02px;width:41.56px;height:48.98px">
 <div class="bt"><p class="b-t">Тариф Pro</p><p class="b-s">Контакты 12 учеников в неделю и ИИ-конспекты · 1990 ₽ в месяц</p></div>
 <button class="b1 bb" type="button" data-a="plans">Сменить тариф</button></div>`;
const content=()=>`<div class="phd"><button class="bk" type="button" data-a="goback"><img src="a/ic_goback.svg" alt="" width="16" height="16">Назад</button></div><h2 class="ptl">Настройки</h2>`
+sec('sub','Подписка',`<div class="subw">${banner()}${card(
  (s.cancelled?rowT('Подписка отменена','Pro действует до 25 ноября, дальше без списаний',`<button class="b1" type="button" data-a="resume">Возобновить</button>`):rowT('Следующее списание','25 ноября, 1990 ₽'))
  +sep+rowT('Карта','<span class="mirr"><img src="a/mir.png" alt="МИР" width="34" height="20">МИР · 7777</span>',btn('card','Заменить'))
  +sep+rowT('Платежи','Последний 25 октября, 1990 ₽',btn('receipts','Все чеки'))
  +(s.cancelled?'':sep+`<div class="srow"><button class="b3" type="button" data-a="cancelsub">Отменить подписку</button></div>`))}</div>`)
+sec('notes','Конспекты уроков',card(rowT('Минуты конспектов','Осталось 120 из 480 минут до 4 декабря. Далее 60 минут в месяц<span class="meter" role="meter" aria-valuemin="0" aria-valuemax="480" aria-valuenow="120" aria-label="Осталось минут конспектов"><i style="width:25%"></i></span>',btn('buy','Докупить'))
  +sep+rowT('Делать конспекты автоматически','Для всех уроков, с отправкой ученикам в чат',sw('auto','Делать конспекты автоматически'))))
+sec('ntf','Уведомления',card(rowT('Напоминать о конспектах','Раз в день, если после урока нет конспекта',sw('remind','Напоминать о конспектах'))
  +sep+rowT('Рассылки','<span class="sm13">Новости, обновления и <a href="#settings" data-a="ads">рекламные предложения</a></span>',sw('mail','Рассылки'))))
+sec('acc','Учетные данные',card(field('email','Электронная почта','email')+sep+field('phone','Телефон','tel')+sep+rowT('Пароль','<img src="a/pw_dots.svg" alt="скрыт" width="83" height="6">',btn('pw','Сменить'))))
+sec('login','Привязанные аккаунты',`<div class="smc acc">
  <div class="arow"><div class="ad"><img src="a/ic_vk.svg" alt="" width="48" height="48"><div class="at"><b>ВКонтакте</b><span>${s.vk?'vk.com/id123456':'Не привязан'}</span></div></div>${s.vk?btn('vk','Отвязать','w111'):`<button class="b4" type="button" data-a="vk">Привязать</button>`}</div>
  <div class="ln"></div>
  <div class="arow"><div class="ad"><img src="a/ic_ya.svg" alt="" width="48" height="48"><div class="at"><b>Яндекс ID</b><span>${s.ya?'ivan@yandex.ru':'Не привязан'}</span></div></div>${s.ya?btn('ya','Отвязать','w111'):`<button class="b4" type="button" data-a="ya">Привязать</button>`}</div></div>`)
+sec('exit','Выход и удаление',`<button class="lo" type="button" data-a="logout">Выйти из аккаунта</button>
  <div class="smc row1"><div class="gt2 g6"><p class="lb">Это действие необратимо</p><p class="vl sm13">Все данные, контент и настройки будут удалены</p></div><button class="b5" type="button" data-a="del">Удалить аккаунт</button></div>`);

const dialog=()=>{if(!s.dlg)return'';
 const d={cancel:`<p class="pt">Отменить подписку Pro?</p><p class="ps">Автосписание отключится. Pro продолжит работать до 25 ноября, после этого перестанут быть доступны контакты 12 учеников в неделю и ИИ-конспекты</p>
  <div class="da"><button class="b1" type="button" data-a="x">Оставить Pro</button><button class="b5" type="button" data-a="docancel">Отменить подписку</button></div>`,
 del:`<p class="pt">Удалить аккаунт?</p><p class="ps">Удалятся все данные, контент и настройки. Восстановить аккаунт будет нельзя</p>
  <label class="chk"><input type="checkbox" id="agree" ${s.agree?'checked':''}> Я понимаю последствия</label>
  <div class="da"><button class="b2" type="button" data-a="x">Не удалять</button><button class="b5" type="button" data-a="dodel" ${s.agree?'':'disabled'}>Удалить навсегда</button></div>`,
 pw:`<p class="pt">Сменить пароль</p><form id="pwf" class="pwf" novalidate><label class="lb" for="pw1">Текущий пароль</label><input class="inp" id="pw1" type="password" autocomplete="current-password" value="${S.esc(s.pw[0])}">
  <label class="lb" for="pw2">Новый пароль</label><input class="inp" id="pw2" type="password" autocomplete="new-password" value="${S.esc(s.pw[1])}">
  ${s.err?`<p class="err">${s.err}</p>`:''}<div class="da"><button class="b2" type="button" data-a="x">Отмена</button><button class="b1" type="submit">Сохранить</button></div></form>`}[s.dlg];
 return `<div class="blur" data-a="bg"><div class="cpop sdlg" role="dialog" aria-modal="true" aria-label="${{cancel:'Отмена подписки',del:'Удаление аккаунта',pw:'Смена пароля'}[s.dlg]}">
  <div class="ch"><button class="xb" type="button" data-a="x" aria-label="Закрыть"><img src="a/cross.svg" alt="" width="20" height="20"></button></div><div class="dbody">${d}</div></div></div>`};

const markup=m=>(m?'':'<img class="ab" src="a/set_sidebar.png" alt="" style="left:9px;top:9px;width:78px;height:882px">')
 +`<nav class="snv" aria-label="Разделы настроек">${SECS.map(([id,l])=>`<a href="#settings" data-go="${id}" ${s.active===id?'aria-current="true"':''}>${l}</a>`).join('')}</nav>
 <div class="sscr" tabindex="-1"><div class="scol">${content()}</div></div>${dialog()}`;
const render=focus=>{const sc=app.querySelector('.sscr'),top=sc?sc.scrollTop:0,nv=app.querySelector('.snv'),left=nv?nv.scrollLeft:0;const m=M();app.classList.toggle('mob',m);
 app.innerHTML=markup(m)+'<div class="toast" role="status" aria-live="polite"></div>';
 const n=app.querySelector('.sscr');n.scrollTop=top;app.querySelector('.snv').scrollLeft=left;n.onscroll=()=>{if(!s._lock)setActive(current(n))};
 if(focus){const el=app.querySelector(focus);el&&el.focus({preventScroll:true})}else if(s.dlg){const el=app.querySelector('.dbody input,.dbody .b1,.dbody button');el&&el.focus({preventScroll:true})}};
const K=()=>app.getBoundingClientRect().width/app.offsetWidth||1;
const current=n=>{const t=n.getBoundingClientRect().top;let id=SECS[0][0];
 n.querySelectorAll('.ss').forEach(x=>{if((x.getBoundingClientRect().top-t)/K()<=(M()?100:60))id=x.id.slice(4)});
 if(n.scrollTop+n.clientHeight>=n.scrollHeight-4)id=SECS[SECS.length-1][0];return id};
const setActive=id=>{if(s.active===id)return;s.active=id;const nav=app.querySelector('.snv');let cur;
 nav.querySelectorAll('a').forEach(a=>{if(a.dataset.go===id){a.setAttribute('aria-current','true');cur=a}else a.removeAttribute('aria-current')});
 if(cur&&nav.scrollWidth>nav.clientWidth)nav.scrollTo({left:cur.offsetLeft-(nav.clientWidth-cur.offsetWidth)/2,behavior:S.rm()?'auto':'smooth'})};
const go=id=>{const n=app.querySelector('.sscr'),t=app.querySelector('#sec-'+id),h=t.querySelector('h3');
 const y=Math.max(0,Math.min((t.getBoundingClientRect().top-n.getBoundingClientRect().top)/K()+n.scrollTop-(M()?72:24),n.scrollHeight-n.clientHeight));
 s._lock=true;setActive(id);clearTimeout(s._lt);const end=()=>{s._lock=false};n.addEventListener('scrollend',end,{once:true});s._lt=setTimeout(end,900);
 n.scrollTo({top:y,behavior:S.rm()?'auto':'smooth'});h.setAttribute('tabindex','-1');h.focus({preventScroll:true})};
const flash=()=>{const r=document.activeElement&&document.activeElement.closest('#setApp .srow,#setApp .arow');r&&r.classList.add('flash')};
const saved=m=>{flash();S.toast(app,m||'Сохранено')};

app.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){e.preventDefault();go(g.dataset.go);return}
 const t=e.target.closest('[data-t]');if(t){s[t.dataset.t]=!s[t.dataset.t];render(`[data-t="${t.dataset.t}"]`);saved(`${t.getAttribute('aria-label')}: ${s[t.dataset.t]?'включено':'выключено'}`);return}
 const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
 if(a==='bg'){if(e.target===b){s.dlg=null;render()}return}
 if(a==='ads'){e.preventDefault();S.toast(app,'Откроется описание рекламных рассылок');return}
 ({goback:()=>S.toast(app,'В продукте «Назад» вернёт на экран, с которого открыли настройки'),
  edit:()=>{s.edit=b.dataset.k;s.draft=s[s.edit];s.err='';render('#f-'+s.edit)},
 cancel:()=>{const k=s.edit;s.edit=null;s.err='';render(`[data-k="${k}"]`)},
 pw:()=>{s.dlg='pw';s.err='';s.pw=['',''];render('#pw1')},
 x:()=>{s.dlg=null;s.agree=false;s.err='';render()},
 cancelsub:()=>{s.dlg='cancel';render()},
 docancel:()=>{s.dlg=null;s.cancelled=true;render('[data-a=resume]');flash();S.toast(app,'Подписка отменена. Pro действует до 25 ноября')},
 resume:()=>{s.cancelled=false;render('[data-a=cancelsub]');saved('Подписка возобновлена')},
 del:()=>{s.dlg='del';s.agree=false;render('#agree')},
 dodel:()=>{s.dlg=null;render();S.toast(app,'Прототип: здесь аккаунт был бы удалён')},
 logout:()=>S.toast(app,'Прототип: здесь произошёл бы выход'),
 plans:()=>S.toast(app,'Откроется страница тарифов'),card:()=>S.toast(app,'Откроется форма платёжной системы'),
 receipts:()=>S.toast(app,'Откроется список чеков'),buy:()=>S.toast(app,'Откроется выбор пакета минут'),
 vk:()=>{const was=s.vk;s.vk=!s.vk;render('[data-a=vk]');flash();S.toast(app,was?'ВКонтакте отвязан':'ВКонтакте привязан',was?{action:'Отменить',onAction:()=>{s.vk=true;render('[data-a=vk]')}}:{})},
 ya:()=>{const was=s.ya;s.ya=!s.ya;render('[data-a=ya]');flash();S.toast(app,was?'Яндекс ID отвязан':'Яндекс ID привязан',was?{action:'Отменить',onAction:()=>{s.ya=true;render('[data-a=ya]')}}:{})}})[a]?.()});
app.addEventListener('change',e=>{if(e.target.id==='agree'){s.agree=e.target.checked;render('#agree')}});
app.addEventListener('input',e=>{if(e.target.id?.startsWith('f-'))s.draft=e.target.value;if(e.target.id==='pw1')s.pw[0]=e.target.value;if(e.target.id==='pw2')s.pw[1]=e.target.value});
app.addEventListener('submit',e=>{e.preventDefault();
 if(e.target.id==='pwf'){if(!s.pw[0]||!s.pw[1]){s.err='Заполните оба поля';render('#'+(s.pw[0]?'pw2':'pw1'));return}
  if(s.pw[0]===s.pw[1]){s.err='Новый пароль совпадает с текущим';render('#pw2');return}
  s.dlg=null;s.err='';render('[data-a=pw]');saved('Пароль изменён');return}
 const k=e.target.dataset.k,v=s.draft.trim();
 if(k==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){s.err='Проверьте адрес: в нём должны быть @ и домен, например ivan@mail.ru';render('#f-email');return}
 if(k==='phone'&&v.replace(/\D/g,'').length<11){s.err='Номер неполный: нужно 11 цифр, например +7 999 123-45-67';render('#f-phone');return}
 s[k]=v;s.edit=null;s.err='';render(`[data-k="${k}"]`);saved(k==='email'?'Почта изменена':'Телефон изменён')});
app.addEventListener('keydown',e=>{if(e.key==='Escape'&&s.dlg){s.dlg=null;render()}});
document.getElementById('setCtl').addEventListener('click',e=>{const b=e.target.closest('button[data-s]');if(!b)return;s=base();render();app.querySelector('.sscr').scrollTop=0});
/* states that the scenario reaches by interaction, cropped to the part that changes */
const snap=f=>{const k=s;s=base();f(s);const h=markup(true);s=k;return h};
const toSec=id=>sc=>{const n=sc.querySelector('.sscr'),t=sc.querySelector(`[data-sid="sec-${id}"]`);n.scrollTop=t.getBoundingClientRect().top-n.getBoundingClientRect().top-24};
S.states(document.getElementById('setStates'),{title:'Состояния',sub:'Всё это достижимо в прототипе. Здесь — чтобы посмотреть без кликов.',scr:'setx mob',slides:[
 {t:'Ошибка в почте',d:'Ошибка под полем, своими словами и с примером. Поле помечено для скринридера.',html:snap(x=>{x.edit='email';x.draft='VolodkaLegenda228gmail.com';x.err='Проверьте адрес: в нём должны быть @ и домен, например ivan@mail.ru'}),crop:'[data-sid="sec-acc"] .smc',pad:0},
 {t:'Смена пароля',d:'Пароль меняется в диалоге, ошибка остаётся внутри формы.',html:snap(x=>{x.dlg='pw';x.pw=['qwerty12','qwerty12'];x.err='Новый пароль совпадает с текущим'}),crop:'.cpop'},
 {t:'Отмена подписки',d:'Диалог называет дату и что пропадёт. Главная кнопка — «Оставить Pro».',html:snap(x=>{x.dlg='cancel'}),crop:'.cpop'},
 {t:'Подписка отменена',d:'Видно, до какого числа работает Pro, и есть «Возобновить».',html:snap(x=>{x.cancelled=true}),crop:'[data-sid="sec-sub"] .smc',pad:0,prep:toSec('sub')},
 {t:'Удаление аккаунта',d:'Кнопка удаления активна только после отметки «Я понимаю последствия».',html:snap(x=>{x.dlg='del';x.agree=true}),crop:'.cpop'}]});
stage.addEventListener('devicechange',()=>render());
render();
}
