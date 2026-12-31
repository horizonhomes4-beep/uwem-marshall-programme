// Design extras only. No Firebase code here.
document.body.insertAdjacentHTML("beforeend",'<div class="flowers" aria-hidden="true"><i></i><i></i><i></i><i></i></div>');
if(document.getElementById("bg"))for(let i=0;i<12;i++){const p=document.createElement("span");p.className="petal";p.setAttribute("aria-hidden","true");p.style.cssText=`left:${i*8.5+2}%;animation-duration:${11+i%5*3}s;animation-delay:${-i*2.3}s`;document.body.append(p)}
// Welcome screen: browsers only allow sound after a tap, so one tap opens the page and starts the music
(()=>{let muted=false;try{muted=localStorage.getItem("mute")=="1"}catch{}
if(!document.getElementById("bg")||muted)return;
const w=document.createElement("button");w.id="welcome";
w.innerHTML='<img src="apple-touch-icon.png" alt=""><strong>In loving memory</strong><span>Tap to enter</span>';
w.onclick=()=>w.remove();document.body.append(w);w.focus()})();
// Cover page: bouquets round the portrait, and moving text from margin to margin
(()=>{const m=document.querySelector("main");if(!document.getElementById("bg"))return;
const spray=c=>`<img class="spray ${c}" src="flowers.svg" alt="">`;
document.getElementById("welcome")?.insertAdjacentHTML("beforeend",spray("a")+spray("b"));
const dress=()=>{if(m.className!="cover"||m.querySelector(".ticker"))return;
const p=m.querySelector(".photo"),f=document.createElement("div");f.className="frame";p.replaceWith(f);f.append(p);f.insertAdjacentHTML("beforeend",spray("a")+spray("b"));
const c=data.cover,t=document.createElement("div"),r=document.createElement("span");t.className="ticker";
r.textContent=`❀ In loving memory of ${c.name} ❀ ${c.message} ❀ Forever in our hearts ❀`;t.append(r);m.prepend(t);
r.style.animationDuration=(r.offsetWidth+innerWidth)/80+"s"};
new MutationObserver(dress).observe(m,{childList:true})})();
