// Design extras only. No Firebase code here.
PICS.p1="uwem-portrait.jpg";PICS.p2="uwem-background.jpg";
document.body.insertAdjacentHTML("beforeend",'<div class="flowers" aria-hidden="true"><i></i><i></i><i></i><i></i></div>');
if(document.getElementById("bg"))for(let i=0;i<12;i++){const p=document.createElement("span");p.className="petal";p.setAttribute("aria-hidden","true");p.style.cssText=`left:${i*8.5+2}%;animation-duration:${11+i%5*3}s;animation-delay:${-i*2.3}s`;document.body.append(p)}
// Welcome screen: browsers only allow sound after a tap, so one tap opens the page and starts the music
(()=>{let muted=false;try{muted=localStorage.getItem("mute")=="1"}catch{}
if(!document.getElementById("bg")||muted)return;
const w=document.createElement("button");w.id="welcome";
w.innerHTML='<img src="apple-touch-icon.png" alt=""><strong>In loving memory</strong><span>Tap to enter</span>';
w.onclick=()=>w.remove();document.body.append(w);w.focus()})();
// Moving text on the cover page (uses the wording saved in the admin page)
(()=>{const m=document.querySelector("main");if(!document.getElementById("bg"))return;
new MutationObserver(()=>{if(m.className!="cover"||m.querySelector(".ticker"))return;
const c=data.cover,t=document.createElement("div"),r=document.createElement("div");t.className="ticker";
for(let i=0;i<2;i++){const s=document.createElement("span");s.textContent=`❀ In loving memory of ${c.name} ❀ ${c.message} ❀ Forever in our hearts `;if(i)s.setAttribute("aria-hidden","true");r.append(s)}
t.append(r);m.prepend(t)}).observe(m,{childList:true})})();
