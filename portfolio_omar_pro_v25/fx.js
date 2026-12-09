(function(){
const red=matchMedia("(prefers-reduced-motion:reduce)").matches,root=document.documentElement;
/* Transition entre pages */
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[href]");if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target==="_blank"||a.hasAttribute("download"))return;
 let u;try{u=new URL(a.href,location.href);}catch(x){return;}
 if(u.origin!==location.origin||u.pathname===location.pathname||!/\.html?$/.test(u.pathname)||red)return;
 e.preventDefault();document.body.classList.add("leaving");setTimeout(()=>{location.href=a.href;},260);});
addEventListener("pageshow",e=>{if(e.persisted)document.body.classList.remove("leaving");});
/* Retour en haut avec progression */
const up=document.createElement("button");up.className="to-top";up.type="button";up.setAttribute("aria-label","Top");
up.innerHTML='<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20"/><circle class="ring" cx="22" cy="22" r="20"/></svg><span>↑</span>';
document.body.append(up);up.addEventListener("click",()=>scrollTo({top:0,behavior:red?"auto":"smooth"}));
function tt(){const s=root.scrollHeight-innerHeight;up.style.setProperty("--p",s>0?Math.min(1,scrollY/s):0);up.classList.toggle("show",scrollY>innerHeight*.8);}
addEventListener("scroll",tt,{passive:true});tt();
if(red){root.classList.remove("intro-on");return;}
/* Apparition échelonnée */
const R=".reveal,.rv",clr=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;setTimeout(()=>{t.style.transitionDelay="";},1400);clr.unobserve(t);}}),{threshold:.12});
document.querySelectorAll(R).forEach(el=>{const sib=[...el.parentElement.children].filter(c=>c.matches(R));if(sib.length>1){el.style.transitionDelay=Math.min(sib.indexOf(el)*90,450)+"ms";clr.observe(el);}});
const hero=document.querySelector(".hero");if(!hero){root.classList.remove("intro-on");return;}
/* Intro : logo + rideau (1re visite de la session) */
if(root.classList.contains("intro-on")){const o=document.createElement("div");o.className="intro";o.innerHTML='<div class="intro-mark">O<span>.</span></div><div class="intro-bar"><i></i></div>';document.body.append(o);root.classList.add("hold");root.classList.remove("intro-on");
 setTimeout(()=>{o.classList.add("out");root.classList.remove("hold");},1500);setTimeout(()=>o.remove(),2600);try{sessionStorage.introSeen=1;}catch(e){}}
/* Titre : révélation mot par mot (jamais lettre par lettre : l'arabe reste lié) */
const h=hero.querySelector("h1 [data-i18n-html]")||hero.querySelector("h1");
if(h){if(h.hasAttribute("data-i18n-html")&&h.dataset.fr===undefined)h.dataset.fr=h.innerHTML;
 let n=0;(function walk(node){[...node.childNodes].forEach(c=>{if(c.nodeType===3){if(!c.textContent.trim())return;const f=document.createDocumentFragment();
  c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(" ");return;}const o=document.createElement("span"),i=document.createElement("span");o.className="w";i.className="wi";i.style.setProperty("--i",n++);i.textContent=w;o.append(i);f.append(o);});c.replaceWith(f);}
  else if(c.nodeType===1&&c.tagName!=="BR")walk(c);});})(h);}
/* Réseau de points animé derrière le hero */
const cv=document.createElement("canvas");cv.className="net";cv.setAttribute("aria-hidden","true");hero.prepend(cv);
const ctx=cv.getContext("2d");let W,Hh,P=[],run=false,vis=true;
function init(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;Hh=hero.offsetHeight;cv.width=W*d;cv.height=Hh*d;ctx.setTransform(d,0,0,d,0,0);
 P=Array.from({length:Math.min(70,Math.round(W/22))},()=>({x:Math.random()*W,y:Math.random()*Hh,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.2+.6}));}
function frame(){if(!vis||document.hidden){run=false;return;}ctx.clearRect(0,0,W,Hh);
 for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>Hh)p.vy*=-1;}
 for(let i=0;i<P.length;i++){const a=P[i];ctx.fillStyle="rgba(214,255,104,.55)";ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,6.283);ctx.fill();
  for(let j=i+1;j<P.length;j++){const b=P[j],dx=a.x-b.x,dy=a.y-b.y,d2=dx*dx+dy*dy;if(d2<14400){ctx.strokeStyle="rgba(214,255,104,"+(.16*(1-d2/14400)).toFixed(3)+")";ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}}
 requestAnimationFrame(frame);}
function start(){if(!run&&vis&&!document.hidden){run=true;requestAnimationFrame(frame);}}
init();new IntersectionObserver(es=>{vis=es[0].isIntersecting;start();}).observe(hero);document.addEventListener("visibilitychange",start);addEventListener("resize",init);
})();
