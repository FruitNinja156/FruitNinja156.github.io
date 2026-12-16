// Page behaviour. Content lives in data.js.
{
  const S=window.SITE,$=id=>document.getElementById(id);
  const J=S.jobs,E=S.education;
  $('role').textContent=`${S.title}. ${J[0].roles[0].title} at ${J[0].short}, ${S.location}.`;
  $('intro').textContent=S.intro;
  const cvLink=S.links.find(l=>/cv/i.test(l.label));
  $('cv').href=$('cv2').href=cvLink?cvLink.href:'#';
  $('pintro').textContent=`${S.email} · ${S.intro}`;
  // logos that fail to load fall back to their initials
  document.addEventListener('error',e=>{const t=e.target;if(t&&t.tagName==='IMG'&&t.closest('.logo'))t.remove()},true);
  const tick=()=>$('clock').textContent='Addis Ababa, '+new Date().toLocaleTimeString('en-GB',{timeZone:'Africa/Addis_Ababa',hour:'2-digit',minute:'2-digit'});
  // live weather from Open-Meteo (free, no key); stays blank if it fails
  const sky=c=>c===0?'clear':c<=2?'partly cloudy':c===3?'overcast':c<=48?'foggy':c<=57?'drizzle':c<=67?'rain':c<=77?'snow':c<=82?'showers':c<=86?'snow showers':'thunderstorms';
  const weather=()=>fetch('https://api.open-meteo.com/v1/forecast?latitude=9.03&longitude=38.74&current=temperature_2m,weather_code&timezone=Africa%2FAddis_Ababa')
    .then(r=>r.ok?r.json():Promise.reject()).then(d=>{const c=d.current;$('wx').textContent=`${Math.round(c.temperature_2m)}°C, ${sky(c.weather_code)}`}).catch(()=>{});
  weather();setInterval(weather,15*60*1000);
  tick();setInterval(tick,30000);

  // copy email
  document.querySelectorAll('.copy').forEach(b=>b.addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(S.email);b.textContent='Copied';setTimeout(()=>b.textContent='Copy email',1800)}
    catch{location.href='mailto:'+S.email}
  }));

  // diagram
  // two layouts: wide (side by side) and tall (stacked, for phones)
  const LAY={
    wide:{vb:'0 0 760 366',pos:{devices:[16,16,220,66],identity:[270,16,220,66],m365:[524,16,220,66],hq:[16,150,220,66],colo:[524,150,220,66],mon:[16,284,220,66],surv:[524,284,220,66]},
      deco:`<g stroke="#8fd3ff" stroke-width="1.5" fill="none" stroke-linejoin="round" stroke-linecap="round"> <path d="M236 49 H269" marker-end="url(#ar)"/> <path d="M490 49 H523" marker-end="url(#ar)"/> <path d="M380 82 V108 Q380 116 372 116 H134 Q126 116 126 124 V149" marker-end="url(#ar)"/> <path d="M380 108 Q380 116 388 116 H626 Q634 116 634 124 V149" marker-end="url(#ar)"/> <path d="M634 216 V283" marker-end="url(#ar)"/> </g> <g stroke="#8fd3ff" stroke-width="1.5"> <path d="M236 173 H335 M424 173 H524"/> <circle cx="238" cy="173" r="3" fill="#8fd3ff"/><circle cx="522" cy="173" r="3" fill="#8fd3ff"/> <path d="M350 186 a13 13 0 0 1 -2 -26 a19 19 0 0 1 36 -9 a15 15 0 0 1 28 9 a13 13 0 0 1 -2 26 z" fill="#0e2d4d" stroke-linejoin="round"/> </g> <text x="380" y="178" fill="#fff" font-size="12.5" font-weight="600" text-anchor="middle">MPLS</text> <rect x="236" y="199" width="288" height="10" rx="5" fill="rgba(143,211,255,.06)" stroke="#8fd3ff" stroke-width="1.2"/> <path class="flow" d="M242 204 H518" stroke="#8fd3ff" stroke-width="1.5" stroke-dasharray="3 6" opacity=".8"/> <rect x="344" y="194" width="72" height="20" rx="10" fill="#061a2f" stroke="#8fd3ff" stroke-width="1.2"/> <rect x="354" y="203" width="10" height="8" rx="1.5" fill="#8fd3ff"/> <path d="M356 203 v-3 a3 3 0 0 1 6 0 v3" stroke="#8fd3ff" stroke-width="1.5" fill="none"/> <text x="369" y="208.5" fill="#fff" font-size="12" font-weight="500">IPsec</text> <g stroke="#ff5c8a" stroke-width="1.5" fill="none"> <path class="flow" d="M126 284 V218"/> <path class="flow" d="M236 317 H524"/> </g> <rect x="330" y="308" width="100" height="18" fill="#0a2540"/> <text x="380" y="321" fill="#ff9ab5" font-size="12" text-anchor="middle">metrics · logs</text>`},
    tall:{vb:'0 0 360 642',pos:{devices:[30,8,300,56],identity:[30,94,300,56],m365:[30,180,300,56],hq:[30,266,300,56],colo:[30,404,300,56],surv:[30,490,300,56],mon:[30,576,300,56]},
      deco:`<g stroke="#8fd3ff" stroke-width="1.5" fill="none" stroke-linejoin="round" stroke-linecap="round"> <path d="M180 64 V92" marker-end="url(#ar)"/> <path d="M30 122 H22 Q14 122 14 130 V424 Q14 432 22 432 H28" marker-end="url(#ar)"/> <path d="M14 208 H28" marker-end="url(#ar)"/> <path d="M14 294 H28" marker-end="url(#ar)"/> <path d="M180 460 V488" marker-end="url(#ar)"/> </g> <g stroke="#8fd3ff" stroke-width="1.5"> <path d="M110 322 V341 M110 382 V404"/> <circle cx="110" cy="324" r="3" fill="#8fd3ff"/><circle cx="110" cy="402" r="3" fill="#8fd3ff"/> <path transform="translate(-270 196)" d="M350 186 a13 13 0 0 1 -2 -26 a19 19 0 0 1 36 -9 a15 15 0 0 1 28 9 a13 13 0 0 1 -2 26 z" fill="#0e2d4d" stroke-linejoin="round"/> </g> <text x="110" y="374" fill="#fff" font-size="12.5" font-weight="600" text-anchor="middle">MPLS</text> <rect x="225" y="322" width="10" height="82" rx="5" fill="rgba(143,211,255,.06)" stroke="#8fd3ff" stroke-width="1.2"/> <path class="flow" d="M230 328 V398" stroke="#8fd3ff" stroke-width="1.5" stroke-dasharray="3 6" opacity=".8"/> <rect x="194" y="353" width="72" height="20" rx="10" fill="#061a2f" stroke="#8fd3ff" stroke-width="1.2"/> <rect x="204" y="362" width="10" height="8" rx="1.5" fill="#8fd3ff"/> <path d="M206 362 v-3 a3 3 0 0 1 6 0 v3" stroke="#8fd3ff" stroke-width="1.5" fill="none"/> <text x="219" y="367.5" fill="#fff" font-size="12" font-weight="500">IPsec</text> <g stroke="#ff5c8a" stroke-width="1.5" fill="none"> <path class="flow" d="M330 604 H338 Q346 604 346 596 V302 Q346 294 338 294 H332"/> <path class="flow" d="M346 518 H332"/> </g>`}
  };
  const DEFS='<defs><marker id="ar" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#8fd3ff"/></marker></defs>';
  let lay=null,pos=LAY.wide.pos;
  const sys=S.systems;
  const orgs={BirrN:{...S.project,company:'BirrN',short:'BirrN'}};J.forEach(j=>orgs[j.short]=j);
  const src=o=>o.img?BASE+o.img:o.logo?`https://www.google.com/s2/favicons?domain=${o.logo}&sz=128`:'';
  const nodesHTML=()=>sys.map((s,i)=>{const[x,y,w,h]=pos[s.id];return`
    <g class="node${s.id==='mon'?' pk':''}" style="--n:${i}" data-id="${s.id}" transform="translate(${x} ${y})" tabindex="0" role="button" aria-pressed="false" aria-label="${esc(s.name)}">
      <rect width="${w}" height="${h}" rx="8"/>
      <text x="14" y="27" fill="#fff" font-size="17" font-weight="500">${esc(s.name)}</text>
      <text x="14" y="48" fill="#a9bfd4" font-size="13">${esc(s.sub)}</text>
      <g class="bd" transform="translate(${w} ${h})"></g>
    </g>`}).join('');
  const render=()=>{
    const k=$('dg').parentNode.clientWidth<600?'tall':'wide';if(k===lay)return;lay=k;pos=LAY[k].pos;
    $('dg').setAttribute('viewBox',LAY[k].vb);
    $('dg').innerHTML=DEFS+LAY[k].deco.replace(/<path (d="[^"]+" marker-end)/g,'<path class="wire" pathLength="1" $1')+'<g id="nodes">'+nodesHTML()+'</g>';
    sys.forEach(x=>drawBadges(x.id));if(cur)pick(cur);
  };
  const node=id=>document.querySelector(`.node[data-id="${id}"]`);
  const found=new Set(),revealed=new Set(),tries={};let showAll=false,cur=null;
  const pick=(id,hi)=>{
    const s=sys.find(x=>x.id===id);if(!s)return;
    document.querySelectorAll('.node').forEach(n=>{const on=n.dataset.id===id;n.classList.toggle('sel',on);n.setAttribute('aria-pressed',on)});
    cur=id;$('wt').textContent=s.name;
    const open=w=>showAll||revealed.has(id)||found.has(id+'|'+w.at);
    const hidden=s.where.filter(w=>!open(w)).length,left=3-(tries[id]||0);
    $('wn').textContent=hidden?`${hidden} hidden. Match the right logo, or miss ${left} more ${left===1?'time':'times'} to see ${hidden===1?'it':'them'}.`:'Select a box in the diagram to see where I did it.';
    $('wl').innerHTML=s.where.map(w=>{
      if(!open(w))return`<li class="locked"><span class="logo sm q" aria-hidden="true"><b>?</b></span><div>Hidden. Which company did this?</div></li>`;
      const o=orgs[w.at]||{mono:w.at.slice(0,2),company:w.at};return`<li${hi===w.at?' style="color:#fff"':''}>${logo(o,'logo sm')}<div><b>${esc(o.short||o.company)}</b> · ${esc(w.what)}</div></li>`}).join('');
  };

  // game: match each company to the boxes it worked on
  const answers=new Set(sys.flatMap(s=>s.where.map(w=>s.id+'|'+w.at)));
  const players=[...new Set(sys.flatMap(s=>s.where.map(w=>w.at)))];
  let armed=null;
  $('total').textContent=answers.size;
  $('tray').innerHTML=players.map(a=>{const o=orgs[a]||{mono:a.slice(0,2)};return`<button type="button" class="chip" data-at="${esc(a)}" aria-pressed="false" aria-label="${esc(o.short||a)}">${logo(o)}<span>${esc(o.short||a)}</span></button>`}).join('');
  const say=(t,c='')=>{const m=$('msg');m.textContent=t;m.className='msg '+c};
  const flash=(n,c)=>{n.classList.add(c);setTimeout(()=>n.classList.remove(c),650)};
  const drawBadges=id=>{
    const n=node(id),[, , w]=pos[id],list=players.filter(a=>found.has(id+'|'+a));
    n.querySelector('.bd').innerHTML=list.map((a,i)=>{const o=orgs[a],u=src(o),x=-10-(list.length-i)*26;
      return`<g transform="translate(${x} -11)"><rect width="22" height="22" rx="5"/>${u?`<image href="${esc(u)}" x="${o.bleed?0:2}" y="${o.bleed?0:2}" width="${o.bleed?22:18}" height="${o.bleed?22:18}" preserveAspectRatio="xMidYMid meet"/>`:`<text x="11" y="15" font-size="9" font-weight="600" fill="#0a2540" text-anchor="middle">${esc(o.mono)}</text>`}</g>`}).join('');
  };
  // confetti made of IT bits
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  const ic=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const bits=[
    ic('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    ic('<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6.2 11.2 3.5 3.5 0 0 0 7 18z"/>'),
    ic('<rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M8 7h.01M8 17h.01"/>'),
    ic('<path d="M3 9a13 13 0 0 1 18 0M6 12.5a8.5 8.5 0 0 1 12 0M9 16a4 4 0 0 1 6 0M12 19.5h.01"/>'),
    ic('<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3"/>'),
    ic('<path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'),
    ic('<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l3 3"/>'),
    '&lt;/&gt;','{ }','1','0','200 OK','sudo','ping','$_'
  ];
  const hues=['#8fd3ff','#ff5c8a','#ffffff','#8fd3ff'];
  const confetti=(x,y,n)=>{
    if(still.matches)return;
    for(let i=0;i<n;i++){
      const el=document.createElement('span');el.className='cf';
      el.innerHTML=bits[Math.floor(Math.random()*bits.length)];el.style.color=hues[i%hues.length];
      document.body.append(el);
      const a=-Math.PI/2+(Math.random()-.5)*Math.PI*1.3,v=90+Math.random()*(n>30?300:140);
      const dx=Math.cos(a)*v,dy=Math.sin(a)*v,r=(Math.random()-.5)*540,s=.7+Math.random()*.6;
      const at=(tx,ty,rot,sc)=>`translate(${x+tx}px,${y+ty}px) translate(-50%,-50%) rotate(${rot}deg) scale(${sc})`;
      el.animate([
        {transform:at(0,0,0,.3),opacity:1},
        {transform:at(dx,dy,r*.5,s),opacity:1,offset:.4},
        {transform:at(dx*1.25,dy+240+Math.random()*120,r,s*.9),opacity:0}
      ],{duration:1200+Math.random()*700,easing:'cubic-bezier(.15,.7,.35,1)',fill:'forwards'}).onfinish=()=>el.remove();
    }
  };

  const arm=a=>{armed=armed===a?null:a;document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.at===armed))};
  const place=(a,id)=>{
    const s=sys.find(x=>x.id===id),n=node(id),o=orgs[a],name=o.short||a,key=id+'|'+a;
    if(found.has(key)){say(`${name} is already on ${s.name}.`);return}
    if(answers.has(key)){
      found.add(key);drawBadges(id);flash(n,'good');pick(id,a);
      {const b=n.getBoundingClientRect(),all=found.size===answers.size;confetti(b.left+b.width/2,b.top+b.height/2,all?80:26);if(all)setTimeout(()=>confetti(innerWidth/2,innerHeight*.45,70),350)}
      $('score').textContent=found.size;
      found.size===answers.size?say(`All ${answers.size} found. That's the full picture.`,'ok'):say(`Right: ${name} → ${s.name}.`,'ok');
    }else{
      flash(n,'bad');tries[id]=(tries[id]||0)+1;
      if(tries[id]>=3&&!revealed.has(id)){revealed.add(id);say(`Three misses on ${s.name}, so here's who did it.`,'no')}
      else say(`Not quite. ${name} didn't work on ${s.name}. Try another box.`,'no');
      pick(id);
    }
  };
  $('showall').addEventListener('click',()=>{showAll=true;pick(cur);say('All answers shown. Hit Reset to play again.')});
  $('reset').addEventListener('click',()=>{found.clear();revealed.clear();for(const k in tries)delete tries[k];showAll=false;pick(cur);sys.forEach(s=>drawBadges(s.id));$('score').textContent=0;arm(null);armed=null;say('Cleared. Drag a logo onto a box to start again.')});

  // drag with mouse or touch; tap/keyboard selects instead
  let drag=null;
  const hit=(x,y)=>{const el=document.elementFromPoint(x,y);return el&&el.closest?el.closest('.node'):null};
  const hot=n=>document.querySelectorAll('.node.hot').forEach(h=>h!==n&&h.classList.remove('hot'))||n&&n.classList.add('hot');
  $('tray').addEventListener('pointerdown',e=>{const c=e.target.closest('.chip');if(!c)return;drag={c,x:e.clientX,y:e.clientY,g:null};c.setPointerCapture(e.pointerId)});
  $('tray').addEventListener('pointermove',e=>{
    if(!drag)return;
    if(!drag.g){if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;drag.g=drag.c.querySelector('.logo').cloneNode(true);drag.g.classList.add('ghost');document.body.append(drag.g)}
    drag.g.style.left=e.clientX+'px';drag.g.style.top=e.clientY+'px';hot(hit(e.clientX,e.clientY));
  });
  const end=e=>{
    if(!drag)return;const d=drag;drag=null;
    if(d.g){d.g.remove();hot(null);d.c.dataset.skip=1;const n=e.type==='pointerup'&&hit(e.clientX,e.clientY);if(n)place(d.c.dataset.at,n.dataset.id)}
  };
  $('tray').addEventListener('dragstart',e=>e.preventDefault());
  $('tray').addEventListener('pointerup',end);$('tray').addEventListener('pointercancel',end);
  $('tray').addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;if(c.dataset.skip){delete c.dataset.skip;return}arm(c.dataset.at);if(armed)say(`${orgs[armed].short||armed} selected. Now tap a box in the diagram.`)});
  const act=n=>{if(armed){place(armed,n.dataset.id)}else pick(n.dataset.id)};
  $('dg').addEventListener('click',e=>{const n=e.target.closest('.node');if(n)act(n)});
  $('dg').addEventListener('keydown',e=>{const n=e.target.closest('.node');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();act(n)}});
  render();pick('identity');
  new ResizeObserver(render).observe($('dg').parentNode);

  // key figures
  const m=ym=>{if(!ym){const n=new Date();return n.getFullYear()*12+n.getMonth()}const[y,mo]=ym.split('-').map(Number);return y*12+mo-1};
  const years=Math.round((m(null)-m(J[J.length-1].from))/12);
  $('figs').innerHTML=[
    [years,'years in enterprise IT, since 2022'],
    [J.length,'organizations: government, telecom, health tech, consulting'],
    [S.certs.length,'cloud certifications: '+S.certs.map(c=>c.issuer).join(', ')],
    [0,'data lost in the Office 365 tenant migration','pk']
  ].map(([n,t,c])=>`<div class="fig ${c||''}"><strong>${n}</strong><span>${esc(t)}</span></div>`).join('');

  // experience, one open at a time
  const t0=m('2022-01'),t1=m(null)+1,pct=v=>(v-t0)/(t1-t0)*100;
  const span=(a,b)=>{const n=m(b)-m(a)+1,y=Math.floor(n/12),mo=n%12;return [y&&`${y} yr`,mo&&`${mo} mo`].filter(Boolean).join(' ')};
  $('jobs').innerHTML=J.map((j,i)=>`
    <div class="tli${j.to?'':' now'}"><span class="dot" aria-hidden="true"></span>
    <details ${i===0?'open':''}>
      <summary>
        ${logo(j)}
        <div><h3>${esc(j.company)}</h3><p>${esc(j.roles[0].title)} · ${esc(j.place)}</p></div>
        <div class="when">
          <div class="track"><i class="${j.to?'':'on'}" style="left:${pct(m(j.from)).toFixed(2)}%;width:${(pct(m(j.to)+1)-pct(m(j.from))).toFixed(2)}%"></i></div>
          <div class="dates"><span>${fmt(j.from)} – ${fmt(j.to)}</span><span>${span(j.from,j.to)}</span></div>
        </div>
        <span class="plus" aria-hidden="true"></span>
      </summary>
      <div class="body">
        <div class="roles">${j.roles.map(r=>`<span><b>${esc(r.title)}</b> · ${fmt(r.from)} – ${fmt(r.to)}</span>`).join('')}${j.via?`<span>${esc(j.via)}</span>`:''}</div>
        <ul>${j.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
      </div>
    </details></div>`).join('');
  const all=[...document.querySelectorAll('#jobs details')];
  let printing=false;
  all.forEach(d=>d.addEventListener('toggle',()=>{if(d.open&&!printing)all.forEach(o=>{if(o!==d)o.open=false})}));
  // print: open every role so the printout reads as a full CV
  let before=[];
  addEventListener('beforeprint',()=>{printing=true;before=all.map(d=>d.open);all.forEach(d=>d.open=true)});
  addEventListener('afterprint',()=>{all.forEach((d,i)=>d.open=before[i]);setTimeout(()=>printing=false,50)});

  $('certs').innerHTML=S.certs.map(c=>`
    <div class="cert">
      <div class="issuer">${logo(c)}<span>${esc(c.issuer)}</span></div>
      <strong>${esc(c.name)}</strong>
      ${c.id||c.url?`<div class="cred">${c.id?`<span>Credential ID <code>${esc(c.id)}</code></span>`:''}${c.url?`<a href="${esc(c.url)}" target="_blank" rel="noopener">Verify</a>`:''}</div>`:''}
    </div>`).join('');
  const icons={
    telegram:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.7 4.1 2.9 11c-1.2.5-1.2 1.2-.2 1.5l4.6 1.4 1.7 5.3c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.2-2.1 4.6 3.4c.8.5 1.4.2 1.6-.8l3-14.2c.3-1.3-.5-1.8-1.5-1.4zM8.9 13.8l9.4-5.9c.5-.3.9-.1.5.2l-7.9 7.1-.3 3.3-1.7-4.7z"/></svg>',
    linkedin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.3 8.7h3.1V19H5.3zM6.9 3.8a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM10.4 8.7h3v1.4c.4-.8 1.4-1.7 3-1.7 3.2 0 3.8 2.1 3.8 4.8V19h-3.1v-5c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6V19h-3.1z"/></svg>'
  };
  $('proj').innerHTML=`<span>Side project · since ${fmt(S.project.from)}</span><div class="pt">${logo(S.project)}<h3>${esc(S.project.name)}</h3></div><p>${esc(S.project.text)}</p>${(S.project.links||[]).length?`<div class="plinks"><span>Have a look</span>${S.project.links.map(l=>`<a class="ico" href="${esc(l.href)}" target="_blank" rel="noopener" aria-label="${esc(S.project.name+' on '+l.label)}" title="${esc(l.label)}">${icons[l.icon]||esc(l.label)}</a>`).join('')}</div>`:''}`;
  $('skills').innerHTML=S.skills.map(s=>`<li>${esc(s)}</li>`).join('');
  $('edu').innerHTML=`${logo(E)}<p><strong style="font-weight:500">${esc(E.school)}</strong><br><span>${esc(E.degree)} · ${fmt(E.from)} – ${fmt(E.to)}</span></p>`;
  $('mail').href='mailto:'+S.email;$('mail').textContent=S.email;
  $('links').innerHTML=S.links.map(l=>{const ext=/^https?:/.test(l.href)&&!l.href.startsWith(location.origin);return`<li><a href="${esc(l.href)}"${ext?' rel="me noopener noreferrer"':''}>${esc(l.label)}</a></li>`}).join('');
  $('foot').textContent=`© ${new Date().getFullYear()} ${S.name}`;

  // ---- finishing touches ----
  const root=document.documentElement;
  if(root.classList.contains('intro')){
    // count the uptime figure up once
    const t=document.querySelector('.num').firstChild,goal=99.99,t0=performance.now()+350,dur=1400;
    t.nodeValue='0.00';
    const step=now=>{const p=Math.min(Math.max((now-t0)/dur,0),1),e=1-Math.pow(1-p,3);t.nodeValue=(goal*e).toFixed(2);if(p<1)requestAnimationFrame(step)};
    requestAnimationFrame(step);
    setTimeout(()=>root.classList.remove('intro'),3200);
  }

  // spotlight that follows the mouse across the blueprint grid
  const board=document.querySelector('.board');let raf=0;
  board.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    board.classList.add('lit');
    if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const r=board.getBoundingClientRect();board.style.setProperty('--mx',(e.clientX-r.left)+'px');board.style.setProperty('--my',(e.clientY-r.top)+'px')});
  });
  board.addEventListener('pointerleave',()=>board.classList.remove('lit'));

  // slim header once the hero is out of view, with the current section marked
  const bar=$('topbar');
  new IntersectionObserver(([e])=>{const on=!e.isIntersecting;bar.classList.toggle('on',on);bar.inert=!on},{threshold:0}).observe(document.querySelector('.hero'));
  const links=[...bar.querySelectorAll('nav a')];
  const secObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('cur',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
  ['work','creds','contact'].forEach(id=>secObs.observe($(id)));

}
