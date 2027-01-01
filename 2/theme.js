// Design extras only. No Firebase code here.
(()=>{if(!document.getElementById("bg"))return; // public site only
const m=document.querySelector("main"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
for(let i=0;i<10&&!calm;i++){const p=document.createElement("span");p.className="mote";p.setAttribute("aria-hidden","true");p.style.cssText=`left:${i*10+4}%;animation-duration:${16+i%4*5}s;animation-delay:${-i*3.1}s`;document.body.append(p)}
// Opening curtain: browsers only allow sound after a tap, so one tap opens the page and starts the music
let muted=false;try{muted=localStorage.getItem("mute")=="1"}catch{}
if(!muted){const w=document.createElement("button");w.id="welcome";
w.innerHTML='<img src="apple-touch-icon.png" alt=""><strong>In loving memory</strong><em></em><span>Tap to enter</span>';
w.querySelector("em").textContent=data.cover.name;
w.onclick=()=>{w.classList.add("open");setTimeout(()=>w.remove(),calm?0:1600)};document.body.append(w);w.focus()}
// Sections fade up as they scroll into view
const io="IntersectionObserver" in window&&!calm?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("seen");io.unobserve(e.target)}}),{threshold:.08}):null;
const dress=()=>{io&&m.querySelectorAll(".card,.row,.group,figure").forEach(x=>{x.classList.add("reveal");io.observe(x)});
if(m.className!="cover"||m.querySelector(".ribbon"))return;
const c=data.cover,t=document.createElement("div"),r=document.createElement("span");t.className="ribbon";
r.textContent=`In loving memory of ${c.name}  ◆  ${c.message}  ◆  Forever in our hearts  ◆  `.repeat(4);t.append(r);
m.querySelector(".pager").before(t)};
new MutationObserver(dress).observe(m,{childList:true});
// Tap a gallery picture to see it large
const box=document.createElement("dialog");document.body.append(box);box.onclick=()=>box.close();
const zoom=e=>{const f=e.target.closest("figure"),i=f?.querySelector("img");if(!i)return;box.innerHTML="";box.append(i.cloneNode(),f.querySelector("figcaption").textContent);box.showModal()};
m.addEventListener("click",zoom);m.addEventListener("keydown",e=>{if(e.key=="Enter")zoom(e)});
})();
