// Keeps a copy of the programme on this device so it opens without internet.
const keep=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const kept=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
if(live&&kept("copy"))data=fix(DEF,kept("copy"));
addEventListener("load",()=>{if(!live)return;
if(kept("copy")){guests={...kept("copyGuests"),...guests};ready=true;render()}
const save=()=>{keep("copy",data);if(Object.keys(guests).length)keep("copyGuests",guests)};
new MutationObserver(save).observe(main,{childList:true,subtree:true});
addEventListener("pagehide",save);setTimeout(save,4000)});
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js");
