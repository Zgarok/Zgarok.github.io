/* Карты процесса-опыта «Коннекторы»: версии 2 и 3. Данные точки — под точкой. */
(function(){
const NS='http://www.w3.org/2000/svg';
const LANECOL={fd:'var(--x-fd)',admin:'var(--x-admin)',lead:'var(--x-admin)',plat:'var(--x-plat)',src:'var(--x-3)'};
const PRIO={fd:0,admin:1,lead:1,plat:2,src:3};
function nb(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){n.nodeValue=n.nodeValue.replace(/(^|[\s(«])([а-яёА-ЯЁa-zA-Z]{1,3})\s+/g,'$1$2\u00a0').replace(/\s+—/g,'\u00a0—');}}
function render(M){
 const host=document.getElementById(M.id);if(!host)return;
 host.innerHTML='<svg class="xov"></svg><div class="xg"></div>';
 const g=host.querySelector('.xg'),ov=host.querySelector('.xov');
 const avail=host.parentElement.clientWidth-2;M.colW=Math.max(M.minW||120,Math.floor((avail-150)/M.N));
 g.style.gridTemplateColumns='150px repeat('+M.N+','+M.colW+'px)';
 const el=(cls,css,html)=>{const d=document.createElement('div');d.className=cls;if(css)d.style.cssText=css;if(html!=null)d.innerHTML=html;g.appendChild(d);return d};
 // привязка данных колонки к одной точке
 const owner={};
 for(let i=0;i<M.N;i++){const ps=M.PT.filter(p=>p[0]===i);if(!ps.length)continue;
  ps.sort((a,b)=>((a[4]==='dia')-(b[4]==='dia'))||(PRIO[a[1]]-PRIO[b[1]]));owner[i]=ps[0][1];}
 let r=1;
 el('xrl','grid-row:'+r,'');
 M.PH.forEach(p=>el('xph '+p[2],'grid-row:'+r+';grid-column:'+(p[0]+2)+' / '+(p[1]+2),p[3]));r++;
 M.L.forEach(L=>{
  if(L[0]==='svc'){el('xsvc','grid-row:'+r,'<span>Линия сервиса: выше то, что видит финдир</span>');r++;return;}
  el('xbg '+L[0],'grid-row:'+r);
  el('xrl','grid-row:'+r,'<b>'+L[1]+'</b><span>'+L[2]+'</span>');
  for(let i=0;i<M.N;i++){const p=M.PT.find(x=>x[0]===i&&x[1]===L[0]);
   const c=el('xc '+L[0],'grid-row:'+r+';grid-column:'+(i+2)+';--c:'+LANECOL[L[0]]);c.id=M.id+'c_'+L[0]+'_'+i;
   if(!p)continue;const k=p[4]||'';
   let h='<div class="xd '+k+'" id="'+M.id+'d_'+L[0]+'_'+i+'"></div><div class="xn'+(k==='dia'?' q':'')+'">'+p[2]+'</div>'+(p[3]?'<div class="xs">'+p[3]+'</div>':'');
   if(owner[i]===L[0]){const D=M.D[i]||{};let b='';
    if(D.ch)b+='<p><i>Канал:</i> '+D.ch+'</p>';
    if(D.io)b+='<p><i>Вход → выход:</i> '+D.io+'</p>';
    if(D.bar&&D.bar.length)b+=D.bar.map(x=>'<p class="bar">'+x[0]+'</p><p class="fix">'+x[1]+'</p>').join('');
    if(b)h+='<div class="xpd">'+b+'</div>';}
   c.innerHTML=h;}
  r++;});
 el('xsep','grid-row:'+r,'<span>Базы данных · наше расширение нотации</span>');r++;
 const top=r;
 M.DB.forEach(d=>{el('xdbbg','grid-row:'+r);el('xdbl','grid-row:'+r,d[1]);
  for(let i=0;i<M.N;i++){const io=M.IO.find(x=>x[0]===i&&x[1]===d[0]);
   el('xdbc','grid-row:'+r+';grid-column:'+(i+2),io?'<span class="xchip '+io[2]+'" id="'+M.id+'y_'+i+'_'+d[0]+'">'+(io[2]==='w'?'пишет':'читает')+'</span>':'');}
  r++;});
 const mark=el('','grid-row:'+top+';grid-column:2;height:0','');mark.id=M.id+'dbtop';
 nb(host);
 function draw(){
  const B=host.getBoundingClientRect();ov.setAttribute('width',B.width);ov.setAttribute('height',B.height);ov.innerHTML='';
  const R=id=>{const e=document.getElementById(M.id+id);if(!e)return null;const b=e.getBoundingClientRect();return{l:b.left-B.left,r:b.right-B.left,t:b.top-B.top,b:b.bottom-B.top,cx:(b.left+b.right)/2-B.left,cy:(b.top+b.bottom)/2-B.top}};
  const P=(d,s,w,dash,cap)=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke',s);p.setAttribute('stroke-width',w);if(dash)p.setAttribute('stroke-dasharray',dash);if(cap)p.setAttribute('stroke-linecap',cap);ov.appendChild(p)};
  const T=(x,y,t)=>{const e=document.createElementNS(NS,'text');e.setAttribute('x',x);e.setAttribute('y',y);e.setAttribute('text-anchor','middle');e.setAttribute('class','xt');e.textContent=t;ov.appendChild(e)};
  M.VT.forEach(v=>{const a=R('d_'+v[1]+'_'+v[0]),b=R('d_'+v[2]+'_'+v[0]);if(!a||!b)return;const upL=a.cy<b.cy?v[1]:v[2];const up=a.cy<b.cy?a:b,dn=a.cy<b.cy?b:a;const cb=R('c_'+upL+'_'+v[0]);
   const y0=cb?cb.b-4:up.b+30;
   P('M'+up.cx+' '+y0+' V'+(dn.t-6),'var(--x-edge)',2,'1 5','round');if(v[3])T(up.cx+14,(y0+dn.t)/2,v[3])});
  M.FL.forEach(f=>{const a=R('d_'+f[0]+'_'+f[1]),b=R('d_'+f[0]+'_'+f[2]);if(!a||!b)return;P('M'+(a.r+4)+' '+a.cy+' H'+(b.l-4),LANECOL[f[0]],2.5,f[3]?'6 5':null);if(f[4])T((a.r+b.l)/2,a.cy-8,f[4])});
  M.BY.forEach(y=>{const a=R('d_'+y[0]+'_'+y[1]),b=R('d_'+y[0]+'_'+y[2]);if(!a||!b)return;const h=22;P('M'+a.cx+' '+(a.t-4)+' C'+a.cx+' '+(a.t-h)+' '+b.cx+' '+(b.t-h)+' '+b.cx+' '+(b.t-4),LANECOL[y[0]],1.75);T((a.cx+b.cx)/2,a.t-h+2,y[3])});
  const t=R('dbtop');
  for(let i=0;i<M.N;i++){let low=null;M.DB.forEach(d=>{const c=R('y_'+i+'_'+d[0]);if(c)low=c});if(low&&t)P('M'+low.cx+' '+t.t+' V'+low.cy,'var(--x-data)',1.5,'3 3')}
 }
 draw();addEventListener('resize',draw);if(document.fonts)document.fonts.ready.then(draw);
}
window.CONNECTOR_MAPS.forEach(render);
})();
