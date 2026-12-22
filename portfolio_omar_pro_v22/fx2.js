(function(){
const red=matchMedia("(prefers-reduced-motion:reduce)").matches,H=document.querySelector(".header"),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* en-tête intelligent : se cache en descendant, revient en remontant */
let ly=scrollY;addEventListener("scroll",()=>{const y=scrollY;if(H)H.classList.toggle("hide",!red&&y>ly&&y>180&&!document.querySelector(".nav.open"));ly=y;},{passive:true});
/* Rendez-vous WhatsApp : message prérempli dans la langue du site */
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("[data-wa]");if(!a)return;const M={fr:"Bonjour Omar, j’ai vu votre portfolio et j’aimerais prendre rendez-vous.",en:"Hello Omar, I saw your portfolio and would like to book a call.",ar:"مرحبًا عمر، شاهدت البورتفوليو الخاص بك وأود تحديد موعد."};a.href="https://wa.me/212771739524?text="+encodeURIComponent(M[document.documentElement.lang]||M.fr);});
/* Menu « Projets » : au survol, les projets s'affichent dans un panneau */
(function(){const L=[{"s": "morea", "n": {"fr": "MOREA", "en": "MOREA", "ar": "MOREA"}, "k": {"fr": "Site vitrine & plateforme de réservation", "en": "Showcase site & booking platform", "ar": "موقع تعريفي ومنصة حجز"}}, {"s": "syndicpro", "n": {"fr": "SyndicPro", "en": "SyndicPro", "ar": "SyndicPro"}, "k": {"fr": "Portail de gestion de copropriété", "en": "Co-ownership management portal", "ar": "بوابة تدبير الملكية المشتركة"}}, {"s": "techsol", "n": {"fr": "TECHSOL", "en": "TECHSOL", "ar": "TECHSOL"}, "k": {"fr": "Portail de réservation de services", "en": "Service booking portal", "ar": "بوابة حجز الخدمات"}}, {"s": "opticloud", "n": {"fr": "OptiCloud", "en": "OptiCloud", "ar": "OptiCloud"}, "k": {"fr": "Application web de gestion pour magasin d’optique", "en": "Optical store management web application", "ar": "تطبيق ويب لتدبير محل للنظارات"}}, {"s": "nettocar", "n": {"fr": "NETTOCAR 1.0", "en": "NETTOCAR 1.0", "ar": "NETTOCAR 1.0"}, "k": {"fr": "Application desktop de gestion", "en": "Desktop management application", "ar": "تطبيق سطح مكتب للتدبير"}}, {"s": "daranfa", "n": {"fr": "DAR ANFA PALACE", "en": "DAR ANFA PALACE", "ar": "DAR ANFA PALACE"}, "k": {"fr": "Site d’hôtel & réservation directe", "en": "Hotel website & direct booking", "ar": "موقع فندق وحجز مباشر"}}, {"s": "zonedejeux", "n": {"fr": "ZONE DE JEUX", "en": "ZONE DE JEUX", "ar": "ZONE DE JEUX"}, "k": {"fr": "Boutique gaming en ligne", "en": "Online gaming store", "ar": "متجر ألعاب فيديو إلكتروني"}}],T={fr:["PROJETS","Voir tous les projets"],en:["PROJECTS","View all projects"],ar:["المشاريع","عرض كل المشاريع"]};
const link=document.querySelector('.nav a[href$="#work"]'),nav=document.querySelector(".nav");if(!link||!nav)return;
const pdd=document.createElement("div");pdd.className="pdd";pdd.setAttribute("role","menu");nav.appendChild(pdd);link.classList.add("has-dd");
let t;function render(){const l=T[document.documentElement.lang]?document.documentElement.lang:"fr";
 pdd.innerHTML='<div class="pdd-head"><span>'+T[l][0]+" · "+String(L.length).padStart(2,"0")+'</span><a href="'+link.getAttribute("href")+'">'+T[l][1]+" →</a></div><div class=\"pdd-grid\">"+L.map((p,i)=>'<a class="pdd-item" role="menuitem" style="--i:'+i+'" href="project-'+p.s+'.html"><img src="assets/thumbs/'+p.s+'.jpg" alt="" width="92" height="58" loading="lazy"><span><b>'+p.n[l]+"</b><small>"+p.k[l]+'</small></span><i aria-hidden="true">↗</i></a>').join("")+"</div>";}
const open=()=>{clearTimeout(t);if(!pdd.classList.contains("open")){render();pdd.classList.add("open");link.setAttribute("aria-expanded","true");}};
const close=()=>{t=setTimeout(()=>{pdd.classList.remove("open");link.setAttribute("aria-expanded","false");},170);};
link.setAttribute("aria-haspopup","true");link.setAttribute("aria-expanded","false");
[link,pdd].forEach(e=>{e.addEventListener("pointerenter",ev=>{if(ev.pointerType!=="touch")open();});e.addEventListener("pointerleave",ev=>{if(ev.pointerType!=="touch")close();});});
link.addEventListener("focus",open);pdd.addEventListener("focusin",open);
nav.addEventListener("focusout",e=>{if(!nav.contains(e.relatedTarget))close();});
addEventListener("keydown",e=>{if(e.key==="Escape"){clearTimeout(t);pdd.classList.remove("open");}});
addEventListener("scroll",()=>{clearTimeout(t);pdd.classList.remove("open");},{passive:true});})();
if(red)return;
/* texte qui s'allume mot par mot au défilement */
const SEL=".about-content p bdi,.work-intro p bdi,.contact-description bdi,.skills-note p bdi";let T=[];
function split(){T=[];document.querySelectorAll(SEL).forEach(el=>{const t=el.dataset.fr!==undefined&&!el.querySelector(".sw")?el.textContent:el.textContent;if(el.dataset.fr===undefined)el.dataset.fr=t;
 el.innerHTML=t.trim().split(/\s+/).map(w=>'<span class="sw">'+w.replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</span>").join(" ");T.push(el);});upd();}
function upd(){T.forEach(el=>{const r=el.getBoundingClientRect(),p=clamp((innerHeight*.92-r.top)/(innerHeight*.5+r.height*.35),0,1),w=el.children,n=Math.round(p*w.length);for(let i=0;i<w.length;i++)w[i].classList.toggle("lit",i<n);});}
const s0=window.setLang;if(typeof s0==="function")window.setLang=function(l){s0(l);split();};
split();addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);
/* parallaxe douce */
const P=[[".hero-art",.1],[".portrait",-.07]].map(([s,k])=>[document.querySelector(s),k]).filter(a=>a[0]);
function par(){P.forEach(([e,k])=>{const r=e.getBoundingClientRect();e.style.translate="0 "+((r.top+r.height/2-innerHeight/2)*-k).toFixed(1)+"px";});}
if(P.length){addEventListener("scroll",par,{passive:true});par();}
/* bandeau qui accélère avec le défilement */
const tr=document.querySelector(".ticker-track");
if(tr){let pos=0,l2=scrollY;(function loop(){const d=Math.abs(scrollY-l2);l2=scrollY;pos+=.55+d*.45;const h=tr.scrollWidth/2||1;tr.style.transform="translateX("+(-(pos%h)).toFixed(1)+"px)";requestAnimationFrame(loop);})();}
/* portrait dévoilé */
const por=document.querySelector(".portrait");if(por)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){por.classList.add("in");o.disconnect();}},{threshold:.25}).observe(por);
/* repère de sections à droite */
const S=[...document.querySelectorAll("main section[id]")];
if(S.length>3){const rail=document.createElement("nav");rail.className="rail";rail.setAttribute("aria-label","Sections");
 rail.innerHTML=S.map(s=>'<a href="#'+s.id+'" aria-label="'+s.id+'"><span>'+s.id+"</span></a>").join("");document.body.append(rail);
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)rail.querySelectorAll("a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id));}),{rootMargin:"-45% 0px -50% 0px"});S.forEach(s=>io.observe(s));}
})();
