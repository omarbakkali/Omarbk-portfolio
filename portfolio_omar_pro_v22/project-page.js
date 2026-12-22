/* Pages projets — rendu depuis projects-data.js (FR / EN / AR, mêmes réglages de langue que la page d'accueil) */
(function(){
 const slug=document.body.dataset.project;
 const idx=PROJECTS.findIndex(p=>p.slug===slug);
 const P=PROJECTS[idx],NEXT=PROJECTS[(idx+1)%PROJECTS.length];
 const app=document.getElementById("app");
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 let lang="fr";try{lang=new URLSearchParams(location.search).get("lang")||localStorage.getItem("lang")||"fr";}catch(e){}
 if(!["fr","en","ar"].includes(lang))lang="fr";
 let real=[];            /* vraies captures trouvées dans assets/projects/<slug>/ */
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

 /* ---- images ---- */
 const isReal=()=>real.length>0;
 const all=()=>isReal()?real:P.images;
 const coverSrc=()=>isReal()?real[0]:P.images[P.cover];
 const stepSrc=k=>isReal()?real[Math.min(k,real.length-1)]:P.images[P.steps[k]];
 const exists=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(true);i.onerror=()=>r(false);i.src=u;});
 async function probe(){const out=[];
  for(let n=1;n<=12;n++){const base="assets/projects/"+slug+"/"+n;let f=null;
   for(const ext of["jpg","png","webp","jpeg"]){if(await exists(base+"."+ext)){f=base+"."+ext;break;}}
   if(!f)break;out.push(f);}return out;}

 /* ---- rendu ---- */
 function chrome(){return '<div class="chrome"><i></i><i></i><i></i></div>';}
 function badge(u){return '<span class="pp-badge'+(isReal()?' is-real':'')+'">'+(isReal()?u.real:u.ill)+'</span>';}
 function render(){
  const u=PROJECT_UI[lang],t=P.text[lang],n=t.how.length;
  document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.title=t.name+" — Omar El Bakkali";
  document.querySelectorAll("[data-nav]").forEach(a=>a.textContent=u.nav[+a.dataset.nav]);
  document.querySelectorAll(".lang button").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
  const C=P.case,D=P.demo;
  const caseHtml=C?'<section class="pp-sec section-wrap pp-case"><div class="section-heading"><p class="eyebrow">'+u.caseT+'</p><span class="mono">'+esc(t.name)+'</span></div><div class="case-stats">'+C.stats.map(s=>'<div class="cs"><strong>'+s.v+'</strong><span>'+esc(s.l[lang])+'</span></div>').join('')+'</div><div class="case-grid">'+[["challenge","01"],["solution","02"],["learned","03"]].map(k=>'<article class="case-card"><span class="mono">'+k[1]+'</span><h3>'+u[k[0]]+'</h3><p>'+esc(C[k[0]][lang])+'</p></article>').join('')+'</div></section>':'';
  const demoHtml=D?'<section class="pp-sec section-wrap pp-demo"><div class="demo-box"><div><h3>'+u.demoT+'</h3><p>'+u.demoP+'</p></div><div class="demo-rows">'+D.map(a=>'<div class="demo-row"><span class="mono">'+esc(a.role[lang])+'</span><button type="button" class="cp" data-v="'+esc(a.id)+'"><small>'+u.idl+'</small><b>'+esc(a.id)+'</b></button><button type="button" class="cp" data-v="'+esc(a.pw)+'"><small>'+u.pwl+'</small><b>'+esc(a.pw)+'</b></button></div>').join('')+'</div>'+(P.url?'<a class="button button-light" href="'+P.url+'" target="_blank" rel="noopener noreferrer"><span>'+u.opendemo+'</span> <span>↗</span></a>':'')+'</div></section>':'';
  const visit=P.url?'<a class="button button-light" href="'+P.url+'" target="_blank" rel="noopener noreferrer"><span>'+u.visit+'</span> <span>↗</span></a>':'';
  const code=P.repo?'<a class="gh-btn" href="'+P.repo+'" target="_blank" rel="noopener noreferrer">'+'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>'+'<span>'+u.code+'</span> <span aria-hidden="true">↗</span></a>':'';
  const status=P.live?u.online:u.nodemo,plat=P.platform==="web"?u.web:u.desktop;
  const steps=t.how.map((s,k)=>'<li class="step" data-i="'+k+'"><span class="step-n mono">'+u.step+' '+String(k+1).padStart(2,"0")+'</span><h3>'+esc(s.t)+'</h3><p>'+esc(s.d)+'</p><figure class="step-img"><div class="frame">'+chrome()+'<img src="'+stepSrc(k)+'" alt="'+esc(s.t)+'" loading="lazy"></div></figure></li>').join("");
  const layers=t.how.map((s,k)=>'<img class="layer'+(k===0?' on':'')+'" data-i="'+k+'" src="'+stepSrc(k)+'" alt="'+esc(s.t)+'">').join("");
  const feats=t.features.map((f,k)=>'<div class="feat"><span class="mono">'+String(k+1).padStart(2,"0")+'</span><p>'+esc(f)+'</p></div>').join("");
  const techs=t.tech.map(x=>'<span>'+esc(x)+'</span>').join("");
  const gal=all().map((s,k)=>'<button type="button" class="g-item" data-g="'+k+'"><img src="'+s+'" alt="'+esc(t.name)+' — '+(k+1)+'" loading="lazy"></button>').join("");
  const nt=NEXT.text[lang];
  app.innerHTML=
  '<section class="pp-hero section-wrap"><div class="pp-hero-grid"><div class="pp-hero-text">'+
   '<a class="pp-back mono" href="index.html#work">'+u.back+'</a>'+
   '<p class="eyebrow">'+esc(t.kind)+'</p>'+
   '<h1>'+esc(t.name)+'</h1>'+
   '<p class="pp-lead">'+esc(t.description)+'</p>'+
   '<div class="pp-actions">'+visit+code+'<a class="text-link" href="#how"><bdi>'+u.how+'</bdi> <span>↓</span></a></div></div>'+
   '<div class="frame pp-cover-small" id="cover">'+chrome()+'<img src="'+coverSrc()+'" alt="'+esc(t.name)+'">'+badge(u)+'</div></div>'+
   '<dl class="pp-meta"><div><dt class="mono">'+u.type+'</dt><dd>'+esc(t.kind)+'</dd></div><div><dt class="mono">'+u.platform+'</dt><dd>'+plat+'</dd></div><div><dt class="mono">'+u.status+'</dt><dd>'+status+'</dd></div><div><dt class="mono">'+u.stack+'</dt><dd>'+esc(t.tech.slice(0,4).join(" · "))+'</dd></div></dl>'+
  '</section>'+
  caseHtml+demoHtml+'<section class="pp-sec section-wrap" id="how"><div class="section-heading"><p class="eyebrow">01 / '+u.how+'</p><span class="mono">'+esc(t.name)+'</span></div>'+
   '<div class="story"><div class="story-stage" id="stage" role="button" tabindex="0"><div class="frame">'+chrome()+'<div class="layers">'+layers+'</div></div>'+badge(u)+'<span class="stage-count mono" id="stageCount">1 / '+n+'</span></div><ol class="story-steps">'+steps+'</ol></div></section>'+
  '<section class="pp-sec section-wrap"><div class="section-heading"><p class="eyebrow">02 / '+u.feat+'</p></div><div class="feat-grid">'+feats+'</div></section>'+
  '<section class="pp-sec section-wrap"><div class="section-heading"><p class="eyebrow">03 / '+u.tech+'</p></div><div class="tech-row">'+techs+'</div></section>'+
  '<section class="pp-sec section-wrap"><div class="section-heading"><p class="eyebrow">04 / '+u.gallery+'</p><span class="mono">'+all().length+' ×</span></div><div class="gallery">'+gal+'</div>'+(isReal()?'':'<p class="pp-note">'+u.illus+'</p>')+'</section>'+
  '<section class="pp-cta section-wrap"><div><h2>'+u.cta_t+'</h2><p>'+u.cta_p+'</p></div><div class="pp-actions">'+visit+'<a class="button" href="index.html#contact"><span>'+u.cta_b+'</span> <span>↗</span></a></div></section>'+
  '<a class="pp-next section-wrap" href="project-'+NEXT.slug+'.html"><div class="pn-text"><span class="mono">'+u.next+'</span><strong>'+esc(nt.name)+'</strong><small>'+esc(nt.kind)+'</small></div><div class="pn-img"><img src="'+NEXT.images[NEXT.cover]+'" alt="" loading="lazy"></div></a>'+
  '<footer class="footer section-wrap"><a class="brand" href="index.html"><span class="brand-mark">O<span>.</span></span><span>OMAR EL BAKKALI</span></a><p class="mono">© 2026 — '+u.footer+'</p><a class="back-top mono" href="#">'+u.top+'</a></footer>';
  bind();
 }

 /* ---- interactions ---- */
 let io=null,rv=null;
 function bind(){
  const steps=[...document.querySelectorAll(".step")],layers=[...document.querySelectorAll(".layer")],cnt=document.getElementById("stageCount");
  if(io)io.disconnect();if(rv)rv.disconnect();
  io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const k=+e.target.dataset.i;
    steps.forEach(s=>s.classList.toggle("active",s===e.target));layers.forEach(l=>l.classList.toggle("on",+l.dataset.i===k));if(cnt)cnt.textContent=(k+1)+" / "+steps.length;}),{rootMargin:"-42% 0px -42% 0px"});
  steps.forEach(s=>io.observe(s));if(steps[0])steps[0].classList.add("active");
  rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");rv.unobserve(e.target);}}),{threshold:.12});
  document.querySelectorAll(".pp-hero-text>*,.pp-hero .frame,.pp-meta,.pp-sec .section-heading,.feat,.tech-row span,.g-item,.pp-cta,.pp-next,.cs,.case-card,.demo-box").forEach(el=>{el.classList.add("rv");rv.observe(el);});
  document.querySelectorAll(".g-item").forEach(b=>b.addEventListener("click",()=>openLb(+b.dataset.g)));
  document.querySelectorAll(".cp").forEach(b=>b.addEventListener("click",()=>{if(navigator.clipboard)navigator.clipboard.writeText(b.dataset.v);const s=b.querySelector("small"),o=s.dataset.o||s.textContent;s.dataset.o=o;s.textContent=PROJECT_UI[lang].copied;clearTimeout(b._t);b._t=setTimeout(()=>{s.textContent=o;},1400);}));
  const stage=document.getElementById("stage");
  if(stage){const go=()=>{const cur=layers.findIndex(l=>l.classList.contains("on"));const src=layers[cur]?layers[cur].getAttribute("src"):null;const i=all().indexOf(src);openLb(i<0?0:i);};
   stage.addEventListener("click",go);stage.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go();}});}
  const cv=document.getElementById("cover");if(cv)cv.addEventListener("click",()=>{const i=all().indexOf(coverSrc());openLb(i<0?0:i);});
  parallax();
 }
 /* barre de progression + parallaxe */
 const progress=document.getElementById("progress");
 function parallax(){
  const s=document.documentElement.scrollHeight-innerHeight;progress.style.width=(s>0?scrollY/s*100:0)+"%";
 }
 addEventListener("scroll",parallax,{passive:true});addEventListener("resize",parallax);

 /* ---- lightbox ---- */
 const lb=document.getElementById("lightbox"),lbImg=document.getElementById("lbImg"),lbCount=document.getElementById("lbCount");let cur=0;
 function showLb(i){const a=all();cur=(i+a.length)%a.length;lbImg.src=a[cur];lbCount.textContent=(cur+1)+" / "+a.length;}
 function openLb(i){showLb(i);lb.classList.add("open");lb.setAttribute("aria-hidden","false");document.body.classList.add("lb-open");}
 function closeLb(){lb.classList.remove("open");lb.setAttribute("aria-hidden","true");document.body.classList.remove("lb-open");}
 document.getElementById("lbClose").addEventListener("click",closeLb);
 document.getElementById("lbPrev").addEventListener("click",e=>{e.stopPropagation();showLb(cur-1);});
 document.getElementById("lbNext").addEventListener("click",e=>{e.stopPropagation();showLb(cur+1);});
 lb.addEventListener("click",e=>{if(e.target===lb||e.target===lbImg)closeLb();});
 addEventListener("keydown",e=>{if(!lb.classList.contains("open"))return;if(e.key==="Escape")closeLb();else if(e.key==="ArrowLeft")showLb(cur-1);else if(e.key==="ArrowRight")showLb(cur+1);});

 /* ---- menu + langue ---- */
 const mt=document.getElementById("menuToggle"),nav=document.getElementById("nav");
 mt.addEventListener("click",()=>{const o=nav.classList.toggle("open");mt.classList.toggle("active",o);mt.setAttribute("aria-expanded",String(o));});
 nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");mt.classList.remove("active");}));
 document.querySelectorAll(".lang button").forEach(b=>b.addEventListener("click",()=>{lang=b.dataset.lang;try{localStorage.setItem("lang",lang);}catch(e){}render();}));

 render();
 probe().then(list=>{if(list.length){real=list;const y=scrollY;render();scrollTo(0,y);}});
})();
