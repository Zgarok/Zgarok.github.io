{
const P={
home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
feed:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M10 8.5v7l6-3.5z"/>',
chat:'<path d="M6 4h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4V6a2 2 0 0 1 2-2z"/>',
gear:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
more:'<circle cx="12" cy="5.5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="18.5" r="1.2" fill="currentColor"/>',
archive:'<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>',
unarchive:'<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M12 17v-5m-2.5 2.5L12 12l2.5 2.5"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
back:'<path d="M15 5l-7 7 7 7"/>',
right:'<path d="M9 5l7 7-7 7"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7"/>',
x:'<path d="M6 6l12 12M18 6 6 18"/>',
attach:'<path d="M20 11.5 12.5 19a5 5 0 0 1-7-7L13 4.5a3.3 3.3 0 0 1 4.7 4.7l-7.4 7.4a1.7 1.7 0 0 1-2.4-2.4l6.8-6.8"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
send:'<path d="M4 12 20 4l-6 16-3-7z"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
card:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/>',
doc:'<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h4"/>',
link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
logout:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
spark:'<path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>',
alert:'<path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/>'
};
let gid=0;
const S=window.S={
rm:()=>matchMedia('(prefers-reduced-motion:reduce)').matches,
later:(fn,ms)=>S.rm()?fn():setTimeout(fn,ms),
icon:(n,c='ico')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n]||''}</svg>`,
/* kind: on | off | warn */
flame:(kind='on',size=28)=>{const id='fg'+(++gid);const g={on:['#9db2ff','#4f6ef0'],off:['#d4d6dd','#9b9ea8'],warn:['#ffc27a','#f06a1d']}[kind];
return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient></defs><path fill="url(#${id})" d="M12 1.8c.7 2.8 2.6 4.4 4.1 6.2 1.4 1.7 2.4 3.6 2.4 6a6.5 6.5 0 0 1-13 0c0-2.6 1.3-4.4 2.6-5.7.2 1.7 1 2.9 2.1 3.4-.3-3.6.7-6.8 1.8-9.9z"/><path fill="#fff" opacity=".85" d="M12 12.2c.9 1.1 2.1 2 2.1 3.6a2.1 2.1 0 0 1-4.2 0c0-1.2.6-1.9 1.2-2.4.1.6.4 1 .8 1.2-.1-.9 0-1.6.1-2.4z"/></svg>`},
esc:s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
/* accessible toast: role=status, pauses while hovered or focused (WCAG 2.2.1) */
toast:(app,msg,o={})=>{const t=app.querySelector('.toast');clearTimeout(t._h);
 t.innerHTML=`<span>${msg}</span>`+(o.action?`<button class="btn" type="button">${o.action}</button>`:'');
 if(o.action)t.querySelector('button').onclick=()=>{o.onAction&&o.onAction();t.innerHTML=''};
 const run=()=>{t._h=setTimeout(()=>{t.innerHTML=''},o.ms||(o.action?8000:4000))};
 t.onmouseenter=t.onfocusin=()=>clearTimeout(t._h);t.onmouseleave=run;run()},
/* screen-reader-only status (WCAG 4.1.3): no visual toast, the UI already shows the change */
say:(app,msg)=>{let r=app.querySelector('.sr-live');if(!r){r=document.createElement('div');r.className='sr sr-live';r.setAttribute('role','status');app.appendChild(r)}r.textContent='';setTimeout(()=>{r.textContent=msg},50)},
/* popup menu anchored to a button; closes on Esc, outside click; arrow keys move focus */
menu:(app,anchor,items)=>{S.closeMenu(app);const m=document.createElement('div');m.className='menu';m.setAttribute('role','menu');
 m.innerHTML=items.map((it,i)=>`<button role="menuitem" type="button" data-i="${i}">${S.icon(it.icon)}${it.label}</button>`).join('');
 app.appendChild(m);const a=app.getBoundingClientRect(),b=anchor.getBoundingClientRect();
 let x=b.right-a.left-m.offsetWidth,y=b.bottom-a.top+6;if(x<8)x=8;if(y+m.offsetHeight>a.height-8)y=b.top-a.top-m.offsetHeight-6;
 m.style.left=x+'px';m.style.top=y+'px';anchor.setAttribute('aria-expanded','true');
 const bs=[...m.querySelectorAll('button')];bs[0].focus({preventScroll:true});
 m.onclick=e=>{const k=e.target.closest('button');if(!k)return;S.closeMenu(app);anchor.focus({preventScroll:true});items[k.dataset.i].run()};
 m.onkeydown=e=>{const i=bs.indexOf(document.activeElement);if(e.key==='Escape'){S.closeMenu(app);anchor.focus({preventScroll:true})}
  if(e.key==='ArrowDown'){e.preventDefault();bs[(i+1)%bs.length].focus({preventScroll:true})}if(e.key==='ArrowUp'){e.preventDefault();bs[(i-1+bs.length)%bs.length].focus({preventScroll:true})}};
 setTimeout(()=>{app._out=e=>{if(!m.contains(e.target))S.closeMenu(app)};document.addEventListener('pointerdown',app._out)})},
closeMenu:app=>{app.querySelectorAll('.menu').forEach(m=>m.remove());app.querySelectorAll('[aria-expanded=true]').forEach(b=>b.setAttribute('aria-expanded','false'));
 if(app._out){document.removeEventListener('pointerdown',app._out);app._out=null}},
side:(active,extra='')=>`<nav class="side" aria-label="Разделы">
 <div class="logo"><img src="mascot.png" alt="Спаффи"></div>
 <div class="nav">${[['home','Главная'],['feed','Видеолента'],['chat','Чаты'],['gear','Настройки']].map(([i,l])=>`<button type="button" aria-label="${l}" ${i===active?'aria-current="page"':''}>${S.icon(i)}${i==='chat'&&active!=='chat'?'<span class="badge">8</span>':''}</button>`).join('')}</div>
 ${extra}</nav>`
};

/* input modality */
addEventListener('pointerdown',()=>document.documentElement.dataset.input='mouse',true);
addEventListener('keydown',e=>{if(!['Shift','Control','Alt','Meta'].includes(e.key))document.documentElement.dataset.input='kbd'},true);
/* input modality: focus ring for keyboard users only */
addEventListener('pointerdown',()=>{document.documentElement.dataset.input='mouse'},true);
addEventListener('keydown',e=>{if(!['Shift','Control','Alt','Meta'].includes(e.key))document.documentElement.dataset.input='kbd'},true);
/* routing between tabs: only plain #name */
const views=[...document.querySelectorAll('.view')],links=[...document.querySelectorAll('.tabs a')];
const route=()=>{const h=location.hash.slice(1);const v=views.find(x=>x.id===h)||views[0];
 views.forEach(x=>x.classList.toggle('on',x===v));
 links.forEach(a=>a.hash==='#'+v.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const cur=links.find(a=>a.hash==='#'+v.id);cur&&cur.scrollIntoView({block:'nearest',inline:'nearest'});
 if(h&&v.id===h)window.scrollTo(0,0)};
addEventListener('hashchange',route);route();

/* fixed 1440×900 frames scale to the width of their stand (in fullscreen: to the screen height too) */
document.querySelectorAll('.fit').forEach(f=>{const sc=f.firstElementChild,st=f.closest('.stage'),pr=f.closest('.proto'),box=f.parentElement;
 const fit=()=>{if(st&&st.dataset.device==='phone'){sc.style.transform='none';f.style.height='780px';f.style.width='';return}
  let k=box.clientWidth/1440;if(pr&&pr.classList.contains('fs')){const h=innerHeight-box.getBoundingClientRect().top-32;k=Math.min(k,h/900)}
  if(!(k>0))return;sc.style.transform=`scale(${k})`;f.style.height=900*k+'px';f.style.width=pr&&pr.classList.contains('fs')?1440*k+'px':'';f.style.margin='0 auto'};
 f._fit=fit;new ResizeObserver(fit).observe(box);fit();addEventListener('resize',fit);
 if(st)new MutationObserver(()=>{fit();st.dispatchEvent(new Event('devicechange'))}).observe(st,{attributes:true,attributeFilter:['data-device']})});
/* fullscreen: the panel and the stand cover the page; native fullscreen when the browser allows it */
const fsOff=pr=>{pr.classList.remove('fs');document.documentElement.classList.remove('nos');const b=pr.querySelector('.fsb');b.setAttribute('aria-pressed','false');b.textContent='На весь экран';
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});pr.querySelector('.fit')._fit()};
document.querySelectorAll('.proto').forEach(pr=>{const row=pr.querySelector('.cgrp.vw .crow2');if(!row)return;
 const b=document.createElement('button');b.type='button';b.className='ctl fsb';b.setAttribute('aria-pressed','false');b.textContent='На весь экран';row.appendChild(b);
 b.onclick=()=>{if(pr.classList.contains('fs')){fsOff(pr);return}
  pr.classList.add('fs');document.documentElement.classList.add('nos');b.setAttribute('aria-pressed','true');b.textContent='Свернуть';
  const r=document.documentElement.requestFullscreen;r&&document.documentElement.requestFullscreen().catch(()=>{});
  requestAnimationFrame(()=>pr.querySelector('.fit')._fit());setTimeout(()=>pr.querySelector('.fit')._fit(),300)}});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)document.querySelectorAll('.proto.fs').forEach(fsOff)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.defaultPrevented){const pr=document.querySelector('.proto.fs');if(pr&&!pr.querySelector('.scr .blur,.scr .pop,.scr .cmenu'))fsOff(pr)}});
/* other states: snapshots of the same screen, cropped to the part that changes */
S.states=(box,o)=>{if(!box)return;box.className='states';
 box.innerHTML=`<div class="sth"><div><h3>${o.title||'Состояния'}</h3>${o.sub?`<p>${o.sub}</p>`:''}</div><div class="stnav"><button class="ctl" type="button" data-d="-1" aria-label="Предыдущее состояние">←</button><button class="ctl" type="button" data-d="1" aria-label="Следующее состояние">→</button></div></div>
 <div class="strow" tabindex="0" role="region" aria-label="${o.title||'Состояния'}">${o.slides.map(x=>`<figure class="sts"><div class="shot ${x.cls||''}" role="img" aria-label="${x.t}"><div class="scr ${x.scr||o.scr||''}" inert aria-hidden="true">${x.html.replace(/\sid="([^"]*)"/g,' data-sid="$1"').replace(/\s(aria-labelledby|aria-describedby|for)="[^"]*"/g,'')}</div></div><figcaption><b>${x.t}</b><span>${x.d}</span></figcaption></figure>`).join('')}</div>`;
 const row=box.querySelector('.strow'),[pv,nx]=box.querySelectorAll('.stnav button');
 const upd=()=>{pv.disabled=row.scrollLeft<4;nx.disabled=row.scrollLeft+row.clientWidth>=row.scrollWidth-4};
 box.querySelector('.stnav').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;row.scrollBy({left:(row.querySelector('.sts').offsetWidth+16)*b.dataset.d})});
 row.addEventListener('scroll',upd,{passive:true});
 const H=440,fits=[];
 box.querySelectorAll('.shot').forEach((sh,i)=>{const sc=sh.firstElementChild,x=o.slides[i],fig=sh.parentElement;let c=null;
  const measure=()=>{sc.style.transform='none';sh.style.width='1440px';x.prep&&x.prep(sc);if(Array.isArray(x.crop))return{x:x.crop[0],y:x.crop[1],w:x.crop[2],h:x.crop[3]};
   const R=sc.getBoundingClientRect(),els=[...sc.querySelectorAll(x.crop)];if(!els.length)return{x:0,y:0,w:1440,h:900};
   let l=1e9,t=1e9,r=-1e9,b=-1e9;els.forEach(e=>{const q=e.getBoundingClientRect();if(!q.width)return;l=Math.min(l,q.left);t=Math.min(t,q.top);r=Math.max(r,q.right);b=Math.max(b,q.bottom)});
   const p=x.pad??0,X=Math.max(0,l-R.left-p),Y=Math.max(0,t-R.top-p);return{x:X,y:Y,w:Math.min(sc.offsetWidth,r-R.left+p)-X,h:Math.min(sc.offsetHeight,b-R.top+p)-Y}};
  fits.push(()=>{const RW=row.clientWidth;if(!RW)return;if(!c)c=measure();
   const Q=Math.round(Math.min(480,RW*.86)),air=Math.round(Q*.09),k=Math.min((Q-2*air)/c.w,(Q-2*air)/c.h,1.5);
   sh.style.width=sh.style.height=Q+'px';fig.style.width=Q+'px';
   sc.style.clipPath=`inset(${c.y}px ${sc.offsetWidth-c.x-c.w}px ${sc.offsetHeight-c.y-c.h}px ${c.x}px round ${x.round??32}px)`;
   sc.style.transform=`translate(${(Q-c.w*k)/2}px,${(Q-c.h*k)/2}px) scale(${k}) translate(${-c.x}px,${-c.y}px)`})});
 const all=()=>{fits.forEach(f=>f());upd()};new ResizeObserver(all).observe(row)};
/* control panels: device and theme toggles act on the stand below */
document.querySelectorAll('.proto').forEach(pr=>{const st=pr.querySelector('.stage');
 pr.querySelector('.ctlp').addEventListener('click',e=>{const b=e.target.closest('button[data-device],button[data-dark]');if(!b)return;
  b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  if(b.dataset.device)st.dataset.device=b.dataset.device;
  if(b.dataset.dark!==undefined)st.querySelector('.app').toggleAttribute('data-dark',b.dataset.dark==='1')})});
}
