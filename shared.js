// 1. PASTE YOUR FIREBASE SETTINGS HERE
const CONFIG = {
  apiKey: "AIzaSyANOBc50rZ3tRALhvWiWhrfKImBL2tGFOU",
  authDomain: "mock-3659a.firebaseapp.com",
  databaseURL: "https://mock-3659a-default-rtdb.firebaseio.com",
  projectId: "mock-3659a",
  storageBucket: "mock-3659a.firebasestorage.app",
  messagingSenderId: "1026443233175",
  appId: "1:1026443233175:web:1c9ab14849293011c7e6d2"
};
const PICS={p1:"uwem-portrait.webp",p2:"uwem-background.webp"};
const P=(title,names)=>({title,people:names.map(n=>({name:n,photo:""}))});
const DEF={
cover:{heading:"Celebration of Life",name:"Mrs. Uwem Marshall",age:"Aged 46 years",dates:"1980 – 2026 (sample)",message:"A loving wife, a devoted mother, a beautiful soul.",details:"Date: Saturday, 30th January 2027 (sample)\nVenue: St. Peter’s Church, Lagos (sample)\nInterment: Family compound (sample)",portrait:"p1",background:"p2",frame:"p2"},
order:[["9:00 AM","Arrival of the body and lying in state"],["10:00 AM","Opening prayer and hymn"],["10:20 AM","Scripture readings: Psalm 23; John 14:1–6"],["10:40 AM","Biography"],["11:00 AM","Tributes"],["11:40 AM","Sermon"],["12:20 PM","Prayers for the family and offering"],["1:00 PM","Interment and committal"],["2:00 PM","Reception of guests"]].map(a=>({time:a[0],item:a[1]})),
officials:"Officiating minister: Rev. John Effiong (sample)\nMaster of ceremony: Mr. Peter Udo (sample)\nPallbearers: to be announced",
biography:"(Sample – please edit)\nUwem Marshall was born in 1980. She grew up in a God-fearing home and was known for her gentle spirit, hard work and generosity.\n\nShe was a devoted wife and a loving mother to Maxwell, Eunice and David. She went to be with the Lord in 2026, aged 46.",
family:[P("Husband",["Mr. Marshall (add first name)"]),P("Children",["Maxwell Marshall","Eunice Marshall","David Marshall"]),P("Brothers",["Mr. Ekong Bassey (sample)","Mr. Idara Bassey (sample)"]),P("Sisters",["Mrs. Mfon Okon (sample)","Miss Ime Bassey (sample)"]),P("Other relatives",["The Marshall family (sample)","The Bassey family (sample)","Uncles, aunts, cousins and in-laws"])],
hymns:[{title:"Abide With Me",words:"Abide with me; fast falls the eventide;\nThe darkness deepens; Lord with me abide.\nWhen other helpers fail and comforts flee,\nHelp of the helpless, O abide with me."},{title:"Blessed Assurance",words:"Blessed assurance, Jesus is mine!\nO what a foretaste of glory divine!\nHeir of salvation, purchase of God,\nBorn of His Spirit, washed in His blood."},{title:"It Is Well With My Soul",words:"When peace like a river attendeth my way,\nWhen sorrows like sea billows roll;\nWhatever my lot, Thou hast taught me to say,\nIt is well, it is well with my soul."}],
tributes:[{from:"Tribute by her husband",text:"(Sample – write in your own words)\nMy dear Uwem, you were my partner and the heart of our home. I will always love you and care for our children."},{from:"Tribute by her children",text:"(Sample)\nMummy, thank you for your love, your prayers and your care. We will miss you every day.\n– Maxwell, Eunice and David"},{from:"Tribute by her brothers and sisters",text:"(Sample)\nOur sister brought peace and laughter to the family. Rest well."}],
gallery:[{photo:"p1",caption:"Uwem"},{photo:"p2",caption:"Forever in our hearts"}],
music:"",appreciation:"The Marshall family sincerely thanks everyone for your prayers, visits, gifts and support. God bless you all."};
const NAV={cover:"Cover",order:"Order of events",biography:"Biography",family:"Survivors",hymns:"Hymns",tributes:"Tributes",gallery:"Gallery",appreciation:"Thanks"};
const $=s=>document.querySelector(s),main=$("main");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const src=v=>esc(PICS[v]||v);
const img=(v,c="round",a="Uwem Marshall")=>v?`<img class="${c}" src="${src(v)}" alt="${esc(a)}">`:"";
// Firebase drops empty lists, so restore the shape after loading
const fix=(t,v)=>Array.isArray(t)?Object.values(v||[]).map(x=>fix(t[0],x)):typeof t=="object"?Object.fromEntries(Object.keys(t).map(k=>[k,fix(t[k],v?.[k])])):v??"";
const blank=t=>Array.isArray(t)?[]:typeof t=="object"?Object.fromEntries(Object.keys(t).map(k=>[k,blank(t[k])])):"";
let data=structuredClone(DEF),db,auth,user,loaded=false;
const live=!!CONFIG.apiKey;
if(live){firebase.initializeApp(CONFIG);db=firebase.database();auth=firebase.auth()}
else{try{const s=localStorage.getItem("prog");if(s)data=fix(DEF,JSON.parse(s))}catch{}}
