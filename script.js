/* images : essaie d'autres extensions si le fichier n'est pas trouvé */
function imgFb(i){const x=['png','jpg','jpeg','webp','PNG','JPG','JPEG'],l=[];i.dataset.b.split('|').forEach(b=>x.forEach(e=>l.push(b+'.'+e)));const n=+(i.dataset.n||0)+1;if(n<l.length){i.dataset.n=n;i.src=l[n]}else i.remove()}
const C=['linear-gradient(150deg,#fdad4d,#fd6d2c)','linear-gradient(150deg,#f15e8f,#e84157)','linear-gradient(150deg,#fd6d2c,#e84157)','linear-gradient(150deg,#fdad4d,#f15e8f)','linear-gradient(150deg,#e84157,#3e2723)','linear-gradient(150deg,#f15e8f,#fd6d2c)'];
const P=[{t:'Film de Mariage',c:'Vidéo',d:'Captation et montage vidéo d’un mariage.',h:'https://youtu.be/gBW_5BPupU8',x:1,i:'assets/carte mariage.png'},{t:'Agence de Voyage',c:'Site web',d:'Création d’un site vitrine autour de l’univers du voyage.',h:'#sites-web/agence-voyage',i:'assets/voyage/2.png'},{s:1,t:'Challenge Cup Plaisir',c:'Photo',d:'Reportage photo d’un tournoi de football.',h:'#photographie/challenge-cup',i:'assets/foot/3.png',o:'70% center'},{s:1,t:'Soirée d’Halloween',c:'Vidéo',d:'Captation et montage vidéo d’une soirée d’halloween.',h:'https://youtu.be/D6rTY1vVkIQ',x:1,i:'assets/carte halloween.png'},{s:1,t:'Trail des coteaux de Guerville',c:'Photo',d:'Reportage photo d’un événement sportif et solidaire.',h:'#photographie/trail-guerville',i:'assets/traill/difficile.png',o:'70% center'},{s:1,t:'Marché de Noël',c:'Vidéo',d:'Captation et montage vidéo d’un marché de Noël.',h:'https://youtu.be/LrWlegb9kXU',x:1,i:'assets/pere noel.png',b:'assets/pere noel'},{s:1,t:'Festival du Jeu',c:'Photo',d:'Reportage photo d’un festival familial.',h:'#photographie/festival-jeu',i:'assets/festival du jeux/5.png'},{s:1,n:1,t:'Gestion des Réseaux Sociaux',c:'Réseaux Sociaux',k:['Réseaux Sociaux'],d:'Gestion et créativité pour les réseaux sociaux.',h:'#realisations/reseaux-sociaux',i:'assets/resto/2.png',b:'assets/resto/2'},{s:1,t:'Design Graphique',c:'Design',d:'Réalisation de designs : affiche, carte de visite, emailings.',h:'#realisations/design-graphique',i:'assets/design graphique/carte de visite.png'},{s:1,n:1,t:'Contenu Réseaux Sociaux',c:'Vidéo',k:['Vidéo','Réseaux Sociaux'],d:'Concepts vidéo adaptés aux réseaux : voyage, SMA, trend, interview.',h:'#videos/videos-rs',i:'assets/PROJETS/londres.png',b:'assets/PROJETS/londres'},{s:1,t:'Interview GP Moto',c:'Vidéo',d:'Réalisation et montage d’une interview autour du GP Moto.',h:'https://youtu.be/LLDUb3zOzSA',x:1,i:'assets/gp.png',b:'assets/gp|assets/PROJETS/carte gp'},{s:1,t:'Nemetra',c:'Site web',d:'Création d’un site pour une école du numérique responsable.',h:'#sites-web/nemetra',i:'assets/nemetra/2.jpg'}];
const pc=(p,i)=>`<a class="pc rv rv-z${p.s?' soft':''}${p.n?' nofx':''}" data-tags="${(p.k||[p.c]).join('|')}" href="${p.h}"${p.x?' target="_blank" rel="noopener"':''} aria-label="Découvrir ${p.t}"><div class="im" style="background:${C[i%6]}"></div>${p.i?`<img src="${p.i}" alt="${p.t}" loading="lazy" style="object-position:${p.o||'center'}"${p.b?` data-b="${p.b}"`:''} onerror="${p.b?'imgFb(this)':'this.remove()'}">`:''}<div class="pcc"><span class="bd">${p.c}</span><h3>${p.t}</h3><p>${p.d}</p></div></a>`;
document.getElementById('pg').innerHTML=P.map(pc).join('');
document.querySelector('[data-home]').innerHTML=P.slice(0,3).map(pc).join('');
const sb=document.querySelector('.snd'),pv=document.getElementById('pv');
sb.onclick=()=>{const on=sb.getAttribute('aria-pressed')!='true';sb.setAttribute('aria-pressed',on);sb.title=on?'Couper le son':'Activer le son';sb.setAttribute('aria-label',on?'Couper le son de la vidéo':'Activer le son de la vidéo');pv.muted=!on;if(on)pv.play().catch(()=>{})};
const ARW='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h18"/><path d="m14 5 7 7-7 7"/></svg>';
const S=[['Photographies','Événements, sport et lifestyle : des images qui captent l’instant.','linear-gradient(150deg,#fdad4d,#f15e8f)','#photographie'],['Vidéos','Captation et montage vidéo, des événements aux formats pour les réseaux sociaux.','linear-gradient(150deg,#e84157,#f15e8f)','#videos'],['Sites web','Des sites sur mesure, alliant design, expérience et efficacité.','linear-gradient(150deg,#fdad4d,#fd6d2c 45%,#e84157)','#sites-web'],['Réalisations','Stratégie social media, gestion des réseaux, création de contenus vidéo et affiches.','linear-gradient(150deg,#f15e8f,#fd6d2c)','#realisations']];
document.getElementById('stk').innerHTML=S.map((s,i)=>`<div class="stk" style="top:${90+i*22}px;background:${s[2]};color:var(--be2)"><div class="n">0${i+1}</div><div><h3>${s[0]}</h3><p>${s[1]}</p><a class="btn s" href="${s[3]}">Voir les projets ${ARW}</a></div></div>`).join('');
const L=['Premiere Pro','Lightroom','After Effects','Photoshop','WordPress','Lovable','Figma','Canva','CapCut','Visual Studio Code'];
const mq=document.getElementById('mq'),mqb=mq.parentElement;
mq.innerHTML=[...L,...L,...L].map(l=>`<span>${l}</span>`).join('');
(()=>{const seg=()=>mq.scrollWidth/3,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let pos=0,ready=false,hover=false,touch=false,drag=false,sx=0,sl=0,tw,last=0,vis=true;
const hold=()=>hover||touch||drag||performance.now()<tw;
const wrap=()=>{const w=seg();if(!w)return;if(mqb.scrollLeft>=2*w)mqb.scrollLeft-=w;else if(mqb.scrollLeft<=0)mqb.scrollLeft+=w};
tw=0;
mqb.addEventListener('scroll',()=>{wrap();if(hold()){pos=mqb.scrollLeft;if(!hover&&!drag)tw=performance.now()+350}},{passive:true});
mqb.addEventListener('wheel',()=>{if(!hover)tw=performance.now()+350},{passive:true});
mqb.addEventListener('touchstart',()=>{touch=true},{passive:true});
mqb.addEventListener('touchend',()=>{touch=false;tw=performance.now()+350},{passive:true});
mqb.addEventListener('touchcancel',()=>{touch=false},{passive:true});
mqb.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});
mqb.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hover=false;tw=0;pos=mqb.scrollLeft}});
mqb.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;drag=true;sx=e.clientX;sl=mqb.scrollLeft;mqb.classList.add('drag');mqb.setPointerCapture(e.pointerId)});
mqb.addEventListener('pointermove',e=>{if(!drag)return;mqb.scrollLeft=sl-(e.clientX-sx);wrap()});
const end=()=>{if(!drag)return;drag=false;mqb.classList.remove('drag');pos=mqb.scrollLeft};
mqb.addEventListener('pointerup',end);mqb.addEventListener('pointercancel',end);
mqb.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();mqb.scrollLeft+=(e.key==='ArrowRight'?1:-1)*220}});
if('IntersectionObserver' in window)new IntersectionObserver(en=>{vis=en[0].isIntersecting}).observe(mqb);
const tick=t=>{const dt=Math.min(64,t-(last||t));last=t;const w=seg();
if(w&&vis){if(!ready){mqb.scrollLeft=w;pos=mqb.scrollLeft;ready=true}
if(hold())pos=mqb.scrollLeft;else if(!still){pos+=w/48*dt/1000;if(pos>=2*w)pos-=w;mqb.scrollLeft=pos}}
requestAnimationFrame(tick)};
requestAnimationFrame(tick)})();
const rt=document.getElementById('rt');rt.innerHTML=rt.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');
const ws=rt.querySelectorAll('span'),rv=document.getElementById('rev');
/* À propos : « Expérience » reste fixe, seul le mot du dessous bascule professionnelle ⇄ scolaire */
function sw(){const r=document.getElementById('sg').getBoundingClientRect(),k=document.querySelector('.sk').getBoundingClientRect();document.querySelector('.cw').classList.toggle('sc',r.top<k.bottom+30)}
addEventListener('scroll',sw,{passive:true});
function sc(){const r=rv.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)))*1.15;ws.forEach((w,i)=>w.classList.toggle('on',i/ws.length<p))}
addEventListener('scroll',sc,{passive:true});
/* apparition au scroll : une fois terminée, on retire le délai et on passe en .rd (survol fluide) */
let io;function obs(){io=io||new IntersectionObserver(e=>e.forEach(x=>{if(!x.isIntersecting)return;const t=x.target;t.classList.add('in');io.unobserve(t);t._rd=setTimeout(()=>{t.style.transitionDelay='';t.classList.add('rd')},1500)}),{threshold:.12});document.querySelectorAll('main:not([hidden]) .rv:not(.in)').forEach((el,i)=>{el.style.transitionDelay=(i%3)*.1+'s';io.observe(el)})}
/* machine à écrire des titres « GALERIE PHOTO » et « SITES WEB » */
function typer(el){const t=el.dataset.text;if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=t;return}let n=0,del=false,id;const step=()=>{if(!del){n++;el.textContent=t.slice(0,n);if(n==t.length){del=true;id=setTimeout(step,5000)}else id=setTimeout(step,140)}else{n--;el.textContent=t.slice(0,n);if(!n){del=false;id=setTimeout(step,450)}else id=setTimeout(step,90)}};el.textContent='';id=setTimeout(step,350);return()=>clearTimeout(id)}
let stops=[];
/* routes : #accueil, #projets, #apropos, #photographie, #realisations, #sites-web (+ /ancre) */
const V=['accueil','projets','apropos','photographie','videos','realisations','sites-web'],PR=['projets','photographie','videos','realisations','sites-web'];
const dd=document.querySelector('.dd'),dc=dd.querySelector('.dc');
const closeDd=()=>{dd.classList.remove('open');dc.setAttribute('aria-expanded','false')};
dc.onclick=e=>{e.stopPropagation();const o=dd.classList.toggle('open');dc.setAttribute('aria-expanded',o)};
document.addEventListener('click',e=>{if(!dd.contains(e.target))closeDd()});
/* retour arrière : on mémorise la position de défilement de chaque entrée de l'historique et on la restaure */
/* quitter la page Projets coupe le son de la vidéo */
function muteVideo(){sb.setAttribute('aria-pressed','false');sb.title='Activer le son';sb.setAttribute('aria-label','Activer le son de la vidéo');pv.muted=true}
let cur=null,curId=null,lastY=0;const POS={};history.scrollRestoration='manual';
addEventListener('scroll',()=>{lastY=scrollY},{passive:true});
const rs=y=>{const g=()=>scrollTo({top:y,behavior:'instant'});g();requestAnimationFrame(g);setTimeout(g,150)};
function route(){if(curId!==null)POS[curId]=lastY;
let id=history.state&&history.state.id;if(!id){id='e'+Date.now()+Math.random();history.replaceState({id},'')}
const back=POS[id]!==undefined;curId=id;
const[h0,sub]=location.hash.slice(1).split('/'),h=V.includes(h0)?h0:'accueil',same=h===cur;if(cur==='projets'&&h!=='projets')muteVideo();if(cur==='videos'&&h!=='videos')document.querySelectorAll('#videos video').forEach(v=>v.pause());vclose();cur=h;
document.querySelectorAll('nav a.l').forEach(a=>a.classList.toggle('on',a.hash=='#'+h));
document.querySelectorAll('.dm a').forEach(a=>a.classList.toggle('on',a.hash=='#'+h));
dd.classList.toggle('sub',h!=='projets'&&PR.includes(h));
closeDd();if(dd.contains(document.activeElement))document.activeElement.blur();
let target=sub&&document.getElementById(sub);if(sub==='festival-rs'){showRS('festival');target=document.getElementById('reseaux-sociaux')}else if(sub==='reseaux-sociaux')showRS('resto');
if(!same){V.forEach(v=>document.getElementById(v).hidden=v!=h);
document.querySelectorAll('#'+h+' .rv').forEach(el=>{clearTimeout(el._rd);el.classList.remove('in','rd');el.style.transitionDelay=''});/* les animations rejouent à chaque retour sur la page */
stops.forEach(f=>f());stops=[...document.querySelectorAll('#'+h+' .tw')].map(typer).filter(Boolean);
obs();sc();sw();dispatchEvent(new Event('resize'));
if(back)rs(POS[id]);else{scrollTo({top:0,behavior:'instant'});if(target)requestAnimationFrame(()=>target.scrollIntoView({behavior:'instant'}))}}
else if(back)rs(POS[id]);
else if(target)target.scrollIntoView({behavior:'smooth'});
else scrollTo({top:0,behavior:'smooth'})}
addEventListener('hashchange',route);
/* filtre par catégorie (page Projets) */
const flt=document.getElementById('flt'),pgn=document.getElementById('pgn');let fcur='all',pcur=1;const PS=6;
/* filtre par catégorie + pagination (6 cartes par page) */
function showCards(){const all=[...document.querySelectorAll('#pg .pc')],m=all.filter(c=>fcur==='all'||c.dataset.tags.split('|').includes(fcur)),pages=Math.max(1,Math.ceil(m.length/PS));pcur=Math.min(pcur,pages);
all.forEach(c=>{const i=m.indexOf(c),ok=i>=(pcur-1)*PS&&i<pcur*PS;c.classList.toggle('off',!ok);c.classList.remove('pop');if(ok&&c.classList.contains('in')){void c.offsetWidth;c.classList.add('pop')}});
pgn.innerHTML=pages>1?Array.from({length:pages},(_,k)=>`<button type="button" data-p="${k+1}" class="${k+1===pcur?'on':''}" aria-label="Page ${k+1}"${k+1===pcur?' aria-current="page"':''}>${k+1}</button>`).join(''):'';obs()}
flt.addEventListener('click',e=>{const b=e.target.closest('button[data-f]');if(!b)return;fcur=b.dataset.f;pcur=1;
flt.querySelectorAll('button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});showCards()});
pgn.addEventListener('click',e=>{const b=e.target.closest('button[data-p]');if(!b)return;pcur=+b.dataset.p;showCards();flt.scrollIntoView({behavior:'smooth',block:'start'})});
showCards();
/* logo / nom : retour en haut quand on est déjà sur la Home */
document.addEventListener('click',e=>{if(e.target.closest('a[href="#accueil"]')&&cur==='accueil'){e.preventDefault();scrollTo({top:0,behavior:'smooth'})}});
/* panneau contact */
const cp=document.getElementById('cp'),ov=document.getElementById('ov');
const tog=o=>{cp.classList.toggle('o',o);ov.classList.toggle('o',o)};
document.addEventListener('click',e=>{if(e.target.closest('[data-c]')){e.preventDefault();tog(true)}else if(e.target.closest('.x')||e.target==ov)tog(false)});
addEventListener('keydown',e=>e.key=='Escape'&&tog(false));
/* galeries à défilement (réseaux sociaux, design graphique) */
document.querySelectorAll('[data-graphic-gallery]').forEach(gg=>{const sec=gg.parentElement,cards=[...gg.querySelectorAll('.gc')],gp=sec.querySelector('[data-graphic-prev]'),gn=sec.querySelector('[data-graphic-next]');
const step=()=>(cards[0].getBoundingClientRect().width||gg.clientWidth)+(parseFloat(getComputedStyle(gg).columnGap)||0),max=()=>Math.max(0,gg.scrollWidth-gg.clientWidth);
const go=d=>gg.scrollTo({left:Math.max(0,Math.min(max(),gg.scrollLeft+d*step())),behavior:'smooth'});
const upd=()=>{if(gp)gp.disabled=gg.scrollLeft<=2;if(gn)gn.disabled=gg.scrollLeft>=max()-2};
gp?.addEventListener('click',()=>go(-1));gn?.addEventListener('click',()=>go(1));
gg.addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;e.preventDefault();go(e.key==='ArrowRight'?1:-1)});
gg.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd()});
/* vidéos réseaux sociaux : commandes minimales (lecture/pause + secondes, son) */
const IC={play:'<svg class="i-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>',pause:'<svg class="i-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>',snd:'<svg class="i-snd" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',mute:'<svg class="i-mute" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 6m0-6-5 6"/></svg>'};
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
document.querySelectorAll('.gv video').forEach(v=>{const box=v.parentElement;v.removeAttribute('controls');
/* recherche élargie du fichier (dossier, majuscules, extensions) + message si introuvable ou illisible */
const f0=v.querySelector('source');if(f0){const nm=decodeURIComponent(f0.getAttribute('src').split('#')[0].split('/').pop().replace(/\.[^.]+$/,'')),names=[...new Set([nm,nm.toLowerCase()])];let last;v.innerHTML='';
['vidéos','videos'].forEach(d=>names.forEach(n=>['mp4','MP4','mov','MOV','m4v','webm'].forEach(e=>{const s=document.createElement('source');s.src=`assets/${d}/${encodeURIComponent(n)}.${e}#t=${v.dataset.t||.1}`;v.appendChild(s);last=s})));
last.addEventListener('error',()=>{if(box.querySelector('.vx'))return;box.classList.add('is-broken');box.insertAdjacentHTML('beforeend',`<div class="vx">Vidéo introuvable ou format non lisible<small>${nm}</small></div>`)});v.load()}if(v.dataset.vol)v.volume=+v.dataset.vol;
box.insertAdjacentHTML('beforeend',`<div class="vb" role="slider" aria-label="Position dans la vidéo" tabindex="0"><span class="vf"></span></div><div class="vc"><button type="button" class="vp" aria-label="Lecture / pause">${IC.play}${IC.pause}</button><span class="vt">0:00</span><button type="button" class="vs" aria-label="Activer ou couper le son">${IC.snd}${IC.mute}</button></div>`);
const bar=box.querySelector('.vb'),fill=box.querySelector('.vf');
const setP=()=>{fill.style.width=(v.duration?v.currentTime/v.duration*100:0)+'%'};
const seek=e=>{const r=bar.getBoundingClientRect();v.currentTime=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))*(v.duration||0);setP()};
bar.addEventListener('pointerdown',e=>{if(!v.duration)return;box.classList.add('drag');bar.setPointerCapture(e.pointerId);seek(e)});
bar.addEventListener('pointermove',e=>{if(box.classList.contains('drag'))seek(e)});
const endDrag=()=>box.classList.remove('drag');bar.addEventListener('pointerup',endDrag);bar.addEventListener('pointercancel',endDrag);
bar.addEventListener('keydown',e=>{if(e.key==='ArrowRight')v.currentTime+=5;else if(e.key==='ArrowLeft')v.currentTime-=5;else return;e.preventDefault()});
const t=box.querySelector('.vt'),tog=()=>v.paused?v.play():v.pause(),snd=()=>box.classList.toggle('is-snd',!v.muted);
box.querySelector('.vp').onclick=tog;v.addEventListener('click',tog);box.querySelector('.vs').onclick=()=>{v.muted=!v.muted};
v.addEventListener('play',()=>{box.classList.add('is-playing','is-started');document.querySelectorAll('.gv video').forEach(o=>{if(o!==v)o.pause()})});
v.addEventListener('pause',()=>box.classList.remove('is-playing'));
v.addEventListener('timeupdate',()=>{t.textContent=fmt(v.currentTime);setP()});
v.addEventListener('volumechange',snd);
v.addEventListener('ended',()=>{v.currentTime=+(v.dataset.t||.1);v.pause();t.textContent='0:00';box.classList.remove('is-started');fill.style.width='0'});
snd()});
/* Réalisations : filtre Restaurant / Festival du Jeu (Restaurant affiché par défaut) */
function showRS(k){document.querySelectorAll('#rsf button').forEach(x=>{const on=x.dataset.rs===k;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
document.querySelectorAll('#reseaux-sociaux .rsp').forEach(p=>{const ok=p.dataset.rs===k;if(p.hidden===ok){p.hidden=!ok;if(ok)p.querySelectorAll('.rv').forEach(el=>{clearTimeout(el._rd);el.classList.remove('in','rd');el.style.transitionDelay=''})}});dispatchEvent(new Event('resize'));obs()}
document.getElementById('rsf').addEventListener('click',e=>{const b=e.target.closest('button[data-rs]');if(b)showRS(b.dataset.rs)});
/* contact : un clic sur l'e-mail ou le téléphone copie la valeur */
document.querySelectorAll('#cp a.ci').forEach(a=>{a.title='Cliquer pour copier';
a.addEventListener('click',e=>{e.preventDefault();const lab=a.querySelector('b'),val=lab.nextSibling.textContent.trim();
const done=()=>{if(a._t)return;const old=lab.textContent;lab.textContent='Copié ✓';a.classList.add('copied');a._t=setTimeout(()=>{lab.textContent=old;a.classList.remove('copied');a._t=null},1800)};
const legacy=()=>{const t=document.createElement('textarea');t.value=val;t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(_){}t.remove();done()};
if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(val).then(done,legacy);else legacy()})});
/* lecteur YouTube dans le site, avec bouton « Regarder sur YouTube » (en ouverture locale : lien direct vers YouTube) */
const vm=document.getElementById('vm'),vf=vm.querySelector('.vm-frame'),vy=vm.querySelector('.vm-yt');
const vclose=()=>{vm.classList.remove('o');vf.innerHTML='';setTimeout(()=>{if(!vm.classList.contains('o'))vm.hidden=true},300)};
document.addEventListener('click',e=>{const a=e.target.closest('#videos-youtube .yf');
if(a){if(location.protocol==='file:')return;const m=a.href.match(/youtu\.be\/([\w-]+)/);if(!m)return;e.preventDefault();
vf.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0" title="Lecteur YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
vy.href=a.href;vm.hidden=false;requestAnimationFrame(()=>vm.classList.add('o'))}
else if(e.target.closest('.vm-x')||e.target===vm)vclose()});
addEventListener('keydown',e=>{if(e.key==='Escape')vclose()});
route();
/* lecteur YouTube intégré : vidéos longues (lecteur YouTube complet) et shorts (lecteur épuré, sans lien ni logo) */
(()=>{const old=[],SPI='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>';
const stop=()=>{while(old.length){const o=old.pop();if(o.box._off)o.box._off();o.box.innerHTML=o.html;o.box.classList.remove('is-yt')}};
const play=(box,id,short)=>{stop();old.push({box,html:box.innerHTML});box.classList.add('is-yt');
const q=short?'&controls=0&iv_load_policy=3&fs=0&disablekb=1&enablejsapi=1'+(/^https?:/.test(location.origin)?'&origin='+encodeURIComponent(location.origin):''):'';
box.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1${q}" title="Lecteur vidéo" allow="autoplay; encrypted-media; picture-in-picture${short?'':'; fullscreen'}" ${short?'':'allowfullscreen '}referrerpolicy="strict-origin-when-cross-origin"></iframe>`+(short?`<button type="button" class="yo" aria-label="Lecture / pause">${SPI}</button>`:'');
if(!short)return;
const fr=box.querySelector('iframe'),bt=box.querySelector('.yo');let st=1;
const cmd=f=>fr.contentWindow.postMessage(JSON.stringify({event:'command',func:f,args:[]}),'*');
fr.addEventListener('load',()=>fr.contentWindow.postMessage(JSON.stringify({event:'listening',id:1}),'*'));
const onm=e=>{if(e.source!==fr.contentWindow)return;let d;try{d=typeof e.data==='string'?JSON.parse(e.data):e.data}catch(_){return}
const v=d&&(d.event==='onStateChange'?d.info:d.info&&d.info.playerState);if(v!=null){st=v;bt.classList.toggle('on',v===2||v===0)}};
addEventListener('message',onm);box._off=()=>removeEventListener('message',onm);
bt.addEventListener('click',e=>{e.stopPropagation();cmd(st===1?'pauseVideo':'playVideo')})};
document.addEventListener('click',e=>{const f=e.target.closest('a.yf'),s=e.target.closest('.ys');
if(f){const m=f.href.match(/youtu\.be\/([\w-]+)/);if(m){e.preventDefault();play(f,m[1])}}
else if(s&&!s.classList.contains('is-yt'))play(s,s.dataset.yt,1)});
document.addEventListener('keydown',e=>{const s=e.target.closest&&e.target.closest('.ys');if(s&&!s.classList.contains('is-yt')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();play(s,s.dataset.yt,1)}});
addEventListener('hashchange',stop)})();
