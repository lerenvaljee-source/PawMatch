import { useState, useEffect, useMemo, useRef } from "react";
import { load, save, usingDatabase } from "./storage.js";
import {
  Search, Heart, PawPrint, ArrowLeft, Check, X, Plus, Sparkles, MessageCircle,
  Building2, Loader2, AlertCircle, Wallet, Trash2, RotateCcw, HeartHandshake,
  Scale, Clock, LogOut, Lock, ChevronDown, Eye, MapPin, ImagePlus,
  Bell, Gift, Stethoscope, Phone, CalendarCheck, PartyPopper, ChevronRight, Inbox,
  ShieldCheck, Zap, Filter, ArrowRight, Sparkle,
  MessageSquare, Send, ClipboardCheck, PenLine, UserRound, CalendarClock
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════
   PawMatch — white ground, one loud colour, everything else quiet.
   Signature: every animal shows why it does and doesn't fit you.
   ═══════════════════════════════════════════════════════════════ */

const LOGO = {
  paw:"data:image/png;base64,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",
  dark:"data:image/png;base64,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",
  white:"data:image/png;base64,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",
};

const C = {
  orange:"#EF4E3A", orangeD:"#C4331F", orangeT:"#FFF1EE", orangeB:"#FFD6CF",
  navy:"#0E1626", navyB:"#1B2536",
  green:"#0B8A5B",  greenT:"#E7F6F0",  greenB:"#B6E3D1",
  violet:"#7C3AED", violetT:"#F3EEFE",
  amber:"#B45309",  amberT:"#FEF6E7",
  red:"#C4320A",    redT:"#FEECE6",
  teal:"#10A37F", tealD:"#0B7A5E", tealT:"#E6F7F2",
  sage:"#7A8A5E",
  ink:"#101828", body:"#344054", mute:"#667085", faint:"#98A2B3",
  line:"#EAECF0", lineD:"#D0D5DD", wash:"#F9FAFB",
};
const FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

/* ── real South African shelters and rescues ──────────────────── */
const SHELTERS = [
  ["Johannesburg SPCA","Gauteng","Johannesburg"],
  ["Sandton SPCA","Gauteng","Sandton"],
  ["Pretoria SPCA","Gauteng","Pretoria"],
  ["Roodepoort SPCA","Gauteng","Roodepoort"],
  ["Krugersdorp SPCA","Gauteng","Krugersdorp"],
  ["Benoni SPCA","Gauteng","Benoni"],
  ["Boksburg SPCA","Gauteng","Boksburg"],
  ["Germiston SPCA","Gauteng","Germiston"],
  ["Kempton Park SPCA","Gauteng","Kempton Park"],
  ["Midrand SPCA","Gauteng","Midrand"],
  ["Vereeniging SPCA","Gauteng","Vereeniging"],
  ["CLAW (Community Led Animal Welfare)","Gauteng","Soweto"],
  ["FORA (Friends of Rescued Animals)","Gauteng","Johannesburg"],
  ["PALS (Pet Awareness Lenasia Society)","Gauteng","Lenasia"],
  ["PETS (Pet Empowerment in Townships)","Gauteng","Johannesburg"],
  ["ARRF (Animal Rescue and Rehome Foundation)","Gauteng","Johannesburg"],
  ["Wetnose Animal Rescue","Gauteng","Pretoria"],
  ["Woodrock Animal Rescue","Gauteng","Pretoria"],
  ["Dogtown SA","Gauteng","Krugersdorp"],
  ["Kitty & Puppy Haven","Gauteng","Midrand"],
  ["Barking Mad Animal Rescue","Gauteng","Johannesburg"],
  ["Cape of Good Hope SPCA","Western Cape","Cape Town"],
  ["TEARS Animal Rescue","Western Cape","Cape Town"],
  ["DARG (Domestic Animal Rescue Group)","Western Cape","Hout Bay"],
  ["Animal Welfare Society Philippi","Western Cape","Philippi"],
  ["Animal Welfare Society Stellenbosch","Western Cape","Stellenbosch"],
  ["Animal Welfare Society Helderberg","Western Cape","Somerset West"],
  ["Animal Welfare Society Worcester","Western Cape","Worcester"],
  ["AACL Bellville","Western Cape","Bellville"],
  ["AACL Epping","Western Cape","Cape Town"],
  ["AACL Bredasdorp","Western Cape","Bredasdorp"],
  ["BARC Gansbaai Animal Rescue","Western Cape","Gansbaai"],
  ["CHAIN Boland","Western Cape","Paarl"],
  ["LEAPS (Lamberts & Elands Animal Protection)","Western Cape","Lamberts Bay"],
  ["PDSA Cape Town","Western Cape","Cape Town"],
  ["PDSA George","Western Cape","George"],
  ["George SPCA","Western Cape","George"],
  ["Knysna SPCA","Western Cape","Knysna"],
  ["Furkidz Animal Rescue","Western Cape","Cape Town"],
  ["Durban & Coast SPCA","KwaZulu-Natal","Durban"],
  ["Kloof & Highway SPCA","KwaZulu-Natal","Kloof"],
  ["Pietermaritzburg SPCA","KwaZulu-Natal","Pietermaritzburg"],
  ["Richards Bay SPCA","KwaZulu-Natal","Richards Bay"],
  ["Newcastle SPCA","KwaZulu-Natal","Newcastle"],
  ["AACL Durban","KwaZulu-Natal","Durban"],
  ["AACL Ladysmith","KwaZulu-Natal","Ladysmith"],
  ["4 Paws and a Tale Rescue","KwaZulu-Natal","Scottburgh"],
  ["Port Elizabeth SPCA","Eastern Cape","Gqeberha"],
  ["East London SPCA","Eastern Cape","East London"],
  ["AACL Port Elizabeth","Eastern Cape","Gqeberha"],
  ["Animal Welfare Society Port Elizabeth","Eastern Cape","Gqeberha"],
  ["Grahamstown SPCA","Eastern Cape","Makhanda"],
  ["Bloemfontein SPCA","Free State","Bloemfontein"],
  ["Welkom SPCA","Free State","Welkom"],
  ["Sasolburg SPCA","Free State","Sasolburg"],
  ["Nelspruit SPCA","Mpumalanga","Mbombela"],
  ["Witbank SPCA","Mpumalanga","eMalahleni"],
  ["PETS Witbank","Mpumalanga","eMalahleni"],
  ["CARE (Centre for Animal Rehabilitation and Education)","Mpumalanga","Phalaborwa"],
  ["Polokwane SPCA","Limpopo","Polokwane"],
  ["Tzaneen SPCA","Limpopo","Tzaneen"],
  ["Rustenburg SPCA","North West","Rustenburg"],
  ["Potchefstroom SPCA","North West","Potchefstroom"],
  ["Klerksdorp SPCA","North West","Klerksdorp"],
  ["Kimberley SPCA","Northern Cape","Kimberley"],
  ["Upington SPCA","Northern Cape","Upington"],
].map(([name,province,city])=>({name,province,city}));

const DEMO_SHELTER = "Demo Paws";

const SEED = [
  { id:"a1", name:"Biscuit", species:"dog", breed:"Labrador cross", ageMonths:38, size:"large",
    energy:3, goodWithKids:true, goodWithDogs:true, goodWithCats:false, needsGarden:true,
    experienceLevel:1, shelter:DEMO_SHELTER, location:"Johannesburg",
    description:"Calm, gentle and endlessly patient. Walks well on a lead and settles quickly indoors. Nervous around men at first but warms up within a day.",
    costLow:820, costHigh:1150, listedAt:"2026-06-02" },
  { id:"a2", name:"Nala", species:"cat", breed:"Domestic short hair", ageMonths:14, size:"small",
    energy:3, goodWithKids:true, goodWithDogs:false, goodWithCats:true, needsGarden:false,
    experienceLevel:1, shelter:DEMO_SHELTER, location:"Soweto",
    description:"Chatty, curious and very people-focused. Perfectly happy in a flat. Would love another cat for company.",
    costLow:420, costHigh:640, listedAt:"2026-06-18" },
  { id:"a3", name:"Rocket", species:"dog", breed:"Border collie cross", ageMonths:20, size:"medium",
    energy:5, goodWithKids:true, goodWithDogs:true, goodWithCats:false, needsGarden:true,
    experienceLevel:3, shelter:DEMO_SHELTER, location:"Pretoria",
    description:"Brilliant, fast and needs a job to do. Will out-think a first-time owner. Ideal for someone who runs, hikes or wants to try agility.",
    costLow:900, costHigh:1400, listedAt:"2026-05-21" },
  { id:"a4", name:"Ma'am Sue", species:"dog", breed:"Staffie cross", ageMonths:96, size:"medium",
    energy:1, goodWithKids:true, goodWithDogs:false, goodWithCats:true, needsGarden:false,
    experienceLevel:1, shelter:DEMO_SHELTER, location:"Johannesburg",
    description:"Eight years old and completely content. Two short walks a day and a sunny spot is all she asks. Has been waiting a very long time.",
    costLow:700, costHigh:980, listedAt:"2025-08-04" },
  { id:"a5", name:"Pixel", species:"cat", breed:"Tabby", ageMonths:6, size:"small",
    energy:5, goodWithKids:false, goodWithDogs:true, goodWithCats:true, needsGarden:false,
    experienceLevel:2, shelter:DEMO_SHELTER, location:"Cape Town",
    description:"A kitten with the energy of three kittens. Climbs everything. Needs a household that finds that funny rather than frustrating.",
    costLow:480, costHigh:720, listedAt:"2026-07-09" },
  { id:"a6", name:"Tumelo", species:"dog", breed:"Africanis", ageMonths:52, size:"medium",
    energy:2, goodWithKids:true, goodWithDogs:true, goodWithCats:true, needsGarden:false,
    experienceLevel:1, shelter:DEMO_SHELTER, location:"Soweto",
    description:"Easy-going township dog, street-smart and unbothered by noise. Good with absolutely everyone. The safest first dog on this list.",
    costLow:650, costHigh:900, listedAt:"2026-06-27" },
  { id:"a7", name:"Ginger", species:"cat", breed:"Ginger domestic", ageMonths:30, size:"small",
    energy:2, goodWithKids:true, goodWithDogs:true, goodWithCats:false, needsGarden:false,
    experienceLevel:1, shelter:DEMO_SHELTER, location:"Durban",
    description:"Affectionate lap cat who will find you the moment you sit down. Prefers to be the only cat in the house.",
    costLow:430, costHigh:660, listedAt:"2026-07-22" },
  { id:"a8", name:"Bandit", species:"dog", breed:"Bull terrier cross", ageMonths:26, size:"medium",
    energy:4, goodWithKids:true, goodWithDogs:true, goodWithCats:false, needsGarden:true,
    experienceLevel:2, shelter:DEMO_SHELTER, location:"Cape Town",
    description:"Playful and strong, loves other dogs and will chase a cat given half a chance. Needs a decent yard and someone who enjoys a walk.",
    costLow:780, costHigh:1120, listedAt:"2026-07-15" },
];

/* storage: see src/storage.js */

/* ── matching engine — rules, not AI ──────────────────────────── */
function scoreAnimal(a, p) {
  if (!p) return null;
  let s = 100; const good = [], caution = [];
  if (a.needsGarden && p.garden==="none") { s-=34; caution.push("Needs a garden — you have no outdoor space"); }
  else if (!a.needsGarden && p.garden==="none") good.push("Happy without a garden");
  const gap = Math.abs(a.energy - p.activity);
  if (gap>=3) { s-=26; caution.push(a.energy>p.activity?"Far more energetic than your routine":"Much quieter than you're after"); }
  else if (gap===2) { s-=11; caution.push(a.energy>p.activity?"A bit more energetic than your routine":"Calmer than you're after"); }
  else good.push("Energy level suits your routine");
  if (p.hoursAlone>=8 && a.energy>=4) { s-=20; caution.push("High energy and long days alone rarely mix"); }
  else if (p.hoursAlone>=8 && a.energy<=2) good.push("Settles well when left alone");
  if (p.kids && !a.goodWithKids) { s-=30; caution.push("Not currently placed with children"); }
  else if (p.kids && a.goodWithKids) good.push("Good with children");
  if (p.hasDog && !a.goodWithDogs) { s-=26; caution.push("Not suited to living with another dog"); }
  else if (p.hasDog && a.goodWithDogs) good.push("Gets on with other dogs");
  if (p.hasCat && !a.goodWithCats) { s-=26; caution.push("Not suited to living with cats"); }
  else if (p.hasCat && a.goodWithCats) good.push("Gets on with cats");
  if (a.experienceLevel>p.experience) { s-=18; caution.push("Needs more handling experience than you've had"); }
  else good.push("Well within your experience");
  if (a.costLow>p.budget) { s-=22; caution.push(`R${a.costLow}–R${a.costHigh} a month, above your budget`); }
  else if (a.costHigh<=p.budget) good.push("Comfortably inside your budget");
  if (p.species!=="either" && a.species!==p.species) s-=45;
  return { score: Math.max(0,Math.min(100,s)), good, caution };
}

const age = m => m<12 ? `${m} mo` : `${Math.floor(m/12)} yr${m>=24?"s":""}`;
const daysListed = d => Math.max(0, Math.round((Date.now()-new Date(d))/864e5));
const band = s => s>=75 ? {t:"Strong match",c:C.green}
              : s>=50 ? {t:"Worth a look",c:C.amber}
              : {t:"Not a great fit",c:C.red};

/* ── enquiry pipeline ─────────────────────────────────────────── */
const STAGES = [
  {k:"sent",      label:"Enquiry sent",       short:"Sent",      who:"Adopter"},
  {k:"responded", label:"Times offered",      short:"Times",     who:"Shelter"},
  {k:"visit",     label:"Visit booked",       short:"Visit",     who:"Adopter"},
  {k:"decision",  label:"Decision",           short:"Decision",  who:"Both"},
  {k:"checks",    label:"Checks and policy",  short:"Checks",    who:"Shelter"},
  {k:"paperwork", label:"Forms and signing",  short:"Sign",      who:"Both"},
  {k:"adopted",   label:"Adopted",            short:"Home",      who:"Shelter"},
];

/* Shelter policy checks. Nothing here is PawMatch's decision — the
   shelter records what it has done under its own adoption policy. */
const POLICY_CHECKS = [
  {k:"inspection", label:"Home inspection conducted", dated:true,
   help:"Or formally waived by the shelter, with a reason."},
  {k:"idVerified", label:"Identity document verified"},
  {k:"addressProof", label:"Proof of address seen"},
  {k:"landlord",   label:"Landlord consent confirmed, if renting"},
  {k:"sterilise",  label:"Sterilisation arrangement agreed"},
  {k:"feeAgreed",  label:"Adoption fee explained and agreed"},
];
const stageIndex = k => Math.max(0, STAGES.findIndex(s=>s.k===k));

/* Adoption form. `pre` marks fields we can fill from the readiness
   assessment — the whole point is that the adopter does not answer
   the same questions twice. */
const FORM_SECTIONS = [
  {id:"who", title:"Adopter details", fields:[
    {k:"fullName", label:"Full name", pre:"name"},
    {k:"idNumber", label:"ID or passport number"},
    {k:"phone",    label:"Mobile number", pre:"contact"},
    {k:"email",    label:"Email address"},
    {k:"address",  label:"Physical address", wide:true},
  ]},
  {id:"home", title:"The home", fields:[
    {k:"homeType", label:"Type of home", pre:"home",
     opts:["flat","townhouse","house"]},
    {k:"tenure",   label:"Do you own or rent?", opts:["Own","Rent"]},
    {k:"landlord", label:"If renting, do you have written permission for pets?",
     opts:["Yes","No","Not renting"]},
    {k:"outdoor",  label:"Outdoor space", pre:"garden",
     opts:["none","small","large"]},
    {k:"fencing",  label:"Is the property securely fenced?",
     opts:["Fully fenced","Partly fenced","Not fenced"]},
  ]},
  {id:"household", title:"Household", fields:[
    {k:"adults",   label:"Adults in the home", opts:["1","2","3","4 or more"]},
    {k:"children", label:"Children under 12", pre:"kids", opts:["Yes","No"]},
    {k:"otherPets",label:"Animals already at home", pre:"pets",
     opts:["none","dog","cat","both"]},
    {k:"petsFixed",label:"Are they sterilised and vaccinated?",
     opts:["Yes, both","Sterilised only","Vaccinated only","No","Not applicable"]},
  ]},
  {id:"care", title:"Daily care", fields:[
    {k:"hoursAlone", label:"Hours alone on a weekday", pre:"hoursAlone",
     opts:["2","5","9"]},
    {k:"sleeping",   label:"Where will the animal sleep?",
     opts:["Indoors","Indoors with outdoor access","Outdoors, sheltered"]},
    {k:"vet",        label:"Your vet or preferred practice"},
    {k:"emergency",  label:"Emergency contact name"},
    {k:"emergencyNo",label:"Emergency contact number"},
  ]},
];
const AGREEMENTS = [
  {k:"sterilise", text:"I agree the animal will be sterilised, or is already sterilised."},
  {k:"microchip", text:"I agree to keep microchip registration details up to date."},
  {k:"returnTo",  text:"If I can no longer keep the animal, I will return them to the shelter rather than rehome privately."},
  {k:"homeVisit", text:"I consent to a home visit before or after the adoption."},
  {k:"truthful",  text:"The information I have given is true and complete."},
];
function prefillForm(enq) {
  const p = enq.snapshot || {};
  const map = {
    name:enq.adopterName, contact:enq.adopterContact, home:p.home, garden:p.garden,
    kids:p.kids===true?"Yes":p.kids===false?"No":"", pets:p.pets,
    hoursAlone:p.hoursAlone!=null?String(p.hoursAlone):"",
  };
  const out = {};
  FORM_SECTIONS.forEach(sec=>sec.fields.forEach(f=>{
    out[f.k] = f.pre && map[f.pre]!=null && map[f.pre]!=="" ? String(map[f.pre]) : "";
  }));
  return out;
}
const formProgress = (form,agreed) => {
  const fields = FORM_SECTIONS.flatMap(s=>s.fields);
  const done = fields.filter(f=>form && String(form[f.k]||"").trim()).length;
  const ag = AGREEMENTS.filter(a=>agreed && agreed[a.k]).length;
  return Math.round(((done+ag)/(fields.length+AGREEMENTS.length))*100);
};

/* ── post-adoption scaffolding ────────────────────────────────── */
const STARTER_PACK = [
  {id:"vet",   label:"First vet visit",        partner:"a partner practice",  icon:"stethoscope"},
  {id:"train", label:"One behaviourist session", partner:"a partner trainer", icon:"gift"},
  {id:"food",  label:"Starter food pack",       partner:"a partner brand",    icon:"gift"},
  {id:"insure",label:"Day 1 insurance quote",   partner:"a partner insurer",  icon:"gift"},
];
const CHECKINS = [
  {k:"d7",  day:7,  title:"First week",  blurb:"The hardest stretch. Most problems that end in a return start here."},
  {k:"d30", day:30, title:"One month",   blurb:"Routines are forming. Small habits are still easy to change."},
  {k:"d90", day:90, title:"Three months",blurb:"Past the window where most returns happen."},
];
const daysSince = (iso, offset=0) =>
  Math.floor((Date.now()-new Date(iso))/864e5) + offset;

/* ── responsive ───────────────────────────────────────────────── */
function useNarrow(bp=760) {
  const [narrow,setNarrow] = useState(
    typeof window!=="undefined" ? window.innerWidth < bp : false);
  useEffect(()=>{
    const on = () => setNarrow(window.innerWidth < bp);
    on(); window.addEventListener("resize",on);
    return ()=>window.removeEventListener("resize",on);
  },[bp]);
  return narrow;
}

/* ── shrink a photo before storing it ─────────────────────────
   Storage is capped, so full-size camera photos are resized to
   520px on the long edge and re-encoded as JPEG. A typical phone
   photo drops from about 4MB to roughly 40KB. */
function shrinkImage(file, max=520, quality=0.68) {
  return new Promise((resolve,reject)=>{
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read failed"));
    reader.onload = () => {
      const img = document.createElement("img");
      img.onerror = () => reject(new Error("decode failed"));
      img.onload = () => {
        const scale = Math.min(1, max/Math.max(img.width,img.height));
        const w = Math.max(1,Math.round(img.width*scale));
        const h = Math.max(1,Math.round(img.height*scale));
        const cv = document.createElement("canvas");
        cv.width = w; cv.height = h;
        cv.getContext("2d").drawImage(img,0,0,w,h);
        resolve(cv.toDataURL("image/jpeg",quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/* ── motion ───────────────────────────────────────────────────── */
const MOTION = `
@keyframes pmUp   { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:none} }
@keyframes pmIn   { from{opacity:0} to{opacity:1} }
@keyframes pmScale{ from{opacity:0;transform:scale(.96)} to{opacity:1;transform:scale(1)} }
@keyframes pmSheet{ from{transform:translateY(30px);opacity:0} to{transform:none;opacity:1} }
@keyframes pmLeft { from{transform:translateX(-100%)} to{transform:none} }
@keyframes pmPop  { 0%{transform:scale(1)} 45%{transform:scale(1.35)} 100%{transform:scale(1)} }
@keyframes pmHalo { 0%,100%{box-shadow:0 8px 24px rgba(240,78,35,.34),0 0 0 0 rgba(240,78,35,.42)}
                    50%{box-shadow:0 8px 24px rgba(240,78,35,.34),0 0 0 12px rgba(240,78,35,0)} }
@keyframes pmSpin { to{transform:rotate(360deg)} }
.animate-spin{animation:pmSpin 1s linear infinite}
.pm-up   { animation:pmUp .42s cubic-bezier(.2,.8,.2,1) both }
.pm-in   { animation:pmIn .3s ease both }
.pm-scale{ animation:pmScale .26s cubic-bezier(.2,.8,.2,1) both }
.pm-sheet{ animation:pmSheet .32s cubic-bezier(.2,.8,.2,1) both }
.pm-left { animation:pmLeft .3s cubic-bezier(.2,.8,.2,1) both }
.pm-halo { animation:pmHalo 2.8s ease-in-out infinite }
.pm-card { transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .2s,border-color .2s }
.pm-card:hover { transform:translateY(-4px);box-shadow:0 14px 32px rgba(16,24,40,.11) }
.pm-card:hover .pm-shot img { transform:scale(1.06) }
.pm-shot img { transition:transform .5s cubic-bezier(.2,.8,.2,1) }
.pm-press { transition:transform .1s ease,filter .15s ease }
.pm-press:active { transform:scale(.97) }
.pm-press:hover { filter:brightness(.95) }
.pm-row { transition:background .15s ease,color .15s ease,padding-left .15s ease }
.pm-row:hover { padding-left:4px }
.pm-fold { overflow:hidden;transition:max-height .34s cubic-bezier(.2,.8,.2,1),opacity .24s ease }
.pm-chev { transition:transform .28s cubic-bezier(.2,.8,.2,1) }
.pm-heart:active { animation:pmPop .34s ease }
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms !important;transition-duration:.01ms !important}
}`;

/* ── primitives ───────────────────────────────────────────────── */
const Btn = ({children,onClick,kind="primary",sm,full,disabled,style}) => {
  const k = {
    primary:{background:C.orange,color:"#fff",border:"1px solid "+C.orange},
    green:{background:C.green,color:"#fff",border:"1px solid "+C.green},
    quiet:{background:"#fff",color:C.body,border:"1px solid "+C.lineD},
    ghost:{background:"transparent",color:C.orangeD,border:"1px solid transparent"},
  }[kind];
  return <button onClick={disabled?undefined:onClick} disabled={disabled} className="pm-press" style={{
    fontFamily:FONT, fontWeight:600, borderRadius:10, cursor:disabled?"not-allowed":"pointer",
    padding:sm?"7px 13px":"11px 18px", fontSize:sm?13:14.5, width:full?"100%":"auto",
    opacity:disabled?0.45:1, ...k, ...style }}>{children}</button>;
};
const Tag = ({children,tone="grey",icon:Ic}) => {
  const t = { grey:[C.wash,C.body,C.line], orange:[C.orangeT,C.orangeD,C.orangeB],
    green:[C.greenT,C.green,C.greenB], violet:[C.violetT,C.violet,"#DDD0FB"],
    amber:[C.amberT,C.amber,"#F5D9A8"], red:[C.redT,C.red,"#F7C4B0"] }[tone];
  return <span style={{display:"inline-flex",alignItems:"center",gap:4,background:t[0],color:t[1],
    border:`1px solid ${t[2]}`,fontSize:11.5,fontWeight:600,padding:"3px 8px",borderRadius:6,
    whiteSpace:"nowrap"}}>{Ic&&<Ic size={11}/>}{children}</span>;
};
const inp = {fontFamily:FONT,fontSize:14.5,color:C.ink,background:"#fff",border:`1px solid ${C.lineD}`,
  borderRadius:10,padding:"11px 13px",width:"100%",outline:"none"};
const Field = ({label,children,hint}) => (
  <div style={{marginBottom:14}}>
    <label style={{fontFamily:FONT,fontSize:13,fontWeight:600,color:C.body,display:"block",marginBottom:6}}>{label}</label>
    {children}
    {hint && <p style={{fontSize:12,color:C.mute,margin:"5px 0 0"}}>{hint}</p>}
  </div>
);
const Portrait = ({a,size=88,radius=12}) => {
  const cat = a.species==="cat";
  return <div style={{width:size,height:size,borderRadius:radius,flexShrink:0,overflow:"hidden",
    background:cat?C.violetT:C.orangeT,display:"flex",alignItems:"center",justifyContent:"center"}}>
    {a.imageUrl ? <img src={a.imageUrl} alt={a.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
      : <PawPrint size={size*0.38} color={cat?C.violet:C.orange} strokeWidth={1.6}/>}
  </div>;
};
const Line = ({ok,text}) => (
  <div style={{display:"flex",gap:7,alignItems:"flex-start"}}>
    {ok ? <Check size={14} color={C.green} style={{marginTop:2,flexShrink:0}}/>
        : <AlertCircle size={14} color={C.red} style={{marginTop:2,flexShrink:0}}/>}
    <span style={{fontSize:13,color:C.body,lineHeight:1.45}}>{text}</span>
  </div>
);
const FitBar = ({fit,detail}) => {
  const [w,setW] = useState(0);
  useEffect(()=>{ const t=setTimeout(()=>setW(fit.score),60); return ()=>clearTimeout(t); },[fit.score]);
  const b = band(fit.score);
  return (
    <div>
      <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:detail?9:6}}>
        <span style={{fontSize:12,fontWeight:700,color:b.c,whiteSpace:"nowrap"}}>{b.t}</span>
        <div style={{flex:1,height:6,background:C.line,borderRadius:3,overflow:"hidden"}}>
          <div style={{width:`${w}%`,height:"100%",background:b.c,borderRadius:3,
            transition:"width .7s cubic-bezier(.2,.8,.2,1)"}}/>
        </div>
        <span style={{fontSize:12,fontWeight:700,color:b.c,minWidth:30,textAlign:"right"}}>{fit.score}</span>
      </div>
      {detail ? (
        <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:4}}>
          {fit.good.slice(0,4).map((g,i)=><Line key={i} ok text={g}/>)}
          {fit.caution.map((c,i)=><Line key={i} text={c}/>)}
        </div>
      ) : (
        <p style={{fontSize:12.5,color:fit.caution.length?C.red:C.mute,margin:0,lineHeight:1.4}}>
          {fit.caution[0] || fit.good[0]}
        </p>
      )}
    </div>
  );
};

/* ── photo upload — device, camera or link ────────────────────── */
function PhotoUpload({ value, onChange }) {
  const [busy,setBusy] = useState(false);
  const [err,setErr] = useState("");
  const [drag,setDrag] = useState(false);
  const [showLink,setShowLink] = useState(false);
  const fileRef = useRef(null);

  async function take(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) return setErr("That file isn't an image.");
    if (file.size > 12*1024*1024) return setErr("That photo is very large. Try one under 12MB.");
    setBusy(true); setErr("");
    try { onChange(await shrinkImage(file)); }
    catch { setErr("Couldn't read that photo. Try a different one."); }
    setBusy(false);
  }

  if (value) return (
    <div style={{display:"flex",gap:13,alignItems:"center",border:`1px solid ${C.line}`,
      borderRadius:12,padding:11}}>
      <img src={value} alt="Preview" style={{width:76,height:76,borderRadius:10,
        objectFit:"cover",flexShrink:0}}/>
      <div style={{flex:1,minWidth:0}}>
        <p style={{fontSize:13.5,fontWeight:600,margin:0}}>Photo added</p>
        <p style={{fontSize:12,color:C.mute,margin:"2px 0 0"}}>
          {value.startsWith("data:") ? "Resized for storage" : "Linked from the web"}
        </p>
      </div>
      <div style={{display:"flex",gap:7}}>
        <Btn sm kind="quiet" onClick={()=>fileRef.current&&fileRef.current.click()}>Replace</Btn>
        <Btn sm kind="ghost" onClick={()=>onChange("")}>Remove</Btn>
      </div>
      <input ref={fileRef} type="file" accept="image/*" style={{display:"none"}}
        onChange={e=>take(e.target.files&&e.target.files[0])}/>
    </div>
  );

  return (
    <div>
      <div
        onClick={()=>fileRef.current&&fileRef.current.click()}
        onDragOver={e=>{e.preventDefault();setDrag(true);}}
        onDragLeave={()=>setDrag(false)}
        onDrop={e=>{e.preventDefault();setDrag(false);take(e.dataTransfer.files&&e.dataTransfer.files[0]);}}
        style={{border:`1.5px dashed ${drag?C.orange:C.lineD}`,background:drag?C.orangeT:"#fff",
          borderRadius:12,padding:"20px 16px",textAlign:"center",cursor:"pointer"}}>
        {busy ? (
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:9}}>
            <Loader2 size={17} color={C.orange} className="animate-spin"/>
            <span style={{fontSize:13.5,color:C.mute}}>Resizing the photo…</span>
          </div>
        ) : (<>
          <ImagePlus size={22} color={C.orange} style={{margin:"0 auto 8px",display:"block"}}/>
          <p style={{fontSize:14,fontWeight:600,margin:"0 0 3px"}}>
            Take a photo or choose one from your device
          </p>
          <p style={{fontSize:12.5,color:C.mute,margin:0}}>
            On a phone this opens your camera. On a computer you can also drag one in.
          </p>
        </>)}
      </div>
      <input ref={fileRef} type="file" accept="image/*" style={{display:"none"}}
        onChange={e=>take(e.target.files&&e.target.files[0])}/>

      {err && <div style={{background:C.redT,border:"1px solid #F7C4B0",borderRadius:9,
        padding:"9px 12px",marginTop:9,display:"flex",gap:8}}>
        <AlertCircle size={14} color={C.red} style={{flexShrink:0,marginTop:1}}/>
        <span style={{fontSize:12.5,color:C.red}}>{err}</span></div>}

      {showLink ? (
        <input autoFocus placeholder="Paste an image link" style={{...inp,marginTop:9}}
          onChange={e=>onChange(e.target.value.trim())}/>
      ) : (
        <button onClick={()=>setShowLink(true)} style={{background:"none",border:"none",
          color:C.mute,fontSize:12.5,cursor:"pointer",padding:"9px 0 0",fontFamily:FONT}}>
          or paste a link instead
        </button>
      )}
    </div>
  );
}

/* ── searchable shelter picker ────────────────────────────────── */
function ShelterPicker({ value, onChange }) {
  const [open,setOpen] = useState(false);
  const [q,setQ] = useState("");
  const ref = useRef(null);
  useEffect(()=>{
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown",h); return ()=>document.removeEventListener("mousedown",h);
  },[]);
  const groups = useMemo(()=>{
    const f = SHELTERS.filter(s=>!q.trim() ||
      (s.name+" "+s.city+" "+s.province).toLowerCase().includes(q.toLowerCase()));
    return f.reduce((m,s)=>{ (m[s.province]=m[s.province]||[]).push(s); return m; },{});
  },[q]);
  const total = Object.values(groups).reduce((n,g)=>n+g.length,0);
  return (
    <div ref={ref} style={{position:"relative"}}>
      <button onClick={()=>setOpen(!open)} style={{...inp,textAlign:"left",cursor:"pointer",
        display:"flex",alignItems:"center",justifyContent:"space-between",gap:8}}>
        <span style={{color:value?C.ink:C.faint,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
          {value || "Search for your shelter or rescue"}
        </span>
        <ChevronDown size={16} color={C.mute} style={{flexShrink:0}}/>
      </button>
      {open && (
        <div style={{position:"absolute",top:"calc(100% + 6px)",left:0,right:0,zIndex:50,background:"#fff",
          border:`1px solid ${C.lineD}`,borderRadius:12,boxShadow:"0 12px 32px rgba(16,24,40,.14)",
          maxHeight:320,overflow:"auto"}}>
          <div style={{position:"sticky",top:0,background:"#fff",padding:10,borderBottom:`1px solid ${C.line}`}}>
            <div style={{position:"relative"}}>
              <Search size={15} color={C.faint} style={{position:"absolute",left:11,top:11}}/>
              <input autoFocus value={q} onChange={e=>setQ(e.target.value)}
                placeholder={`Search ${SHELTERS.length} organisations`}
                style={{...inp,padding:"9px 12px 9px 33px",fontSize:13.5}}/>
            </div>
          </div>
          {total===0 ? (
            <div style={{padding:16}}>
              <p style={{fontSize:13.5,color:C.mute,margin:"0 0 10px"}}>No match for “{q}”.</p>
              {q.trim() && <Btn sm onClick={()=>{onChange(q.trim());setOpen(false);setQ("");}}>
                Use “{q.trim()}” anyway</Btn>}
            </div>
          ) : Object.entries(groups).map(([prov,list])=>(
            <div key={prov}>
              <div style={{padding:"7px 13px",background:C.wash,fontSize:11,fontWeight:700,
                color:C.mute,letterSpacing:".05em",textTransform:"uppercase"}}>{prov}</div>
              {list.map(s=>(
                <button key={s.name} onClick={()=>{onChange(s.name);setOpen(false);setQ("");}}
                  style={{display:"block",width:"100%",textAlign:"left",padding:"9px 13px",border:"none",
                    background:value===s.name?C.orangeT:"#fff",cursor:"pointer",fontFamily:FONT}}>
                  <div style={{fontSize:13.5,fontWeight:600,color:C.ink}}>{s.name}</div>
                  <div style={{fontSize:12,color:C.mute}}>{s.city}</div>
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── notifications, derived from state ────────────────────────── */
function buildNotices({enquiries, me, adopterId, animals}) {
  const out = [];
  if (me) {
    enquiries.filter(e=>e.shelter===me.shelter && !e.closed).forEach(e=>{
      const st = e.stage||"sent";
      if (st==="sent") out.push({ id:"n-"+e.id, at:new Date(e.sentAt).getTime(),
        tone:"orange", icon:Inbox, title:`New enquiry about ${e.animalName}`,
        body:`${e.adopterName} · ${e.snapshot?"readiness summary attached":"no assessment done"}`,
        go:"shelter" });
      if (st==="paperwork" && e.formStatus==="submitted") out.push({
        id:"n-f-"+e.id, at:Date.now(), tone:"green", icon:Check,
        title:`${e.adopterName} submitted the adoption form`,
        body:`Ready for your review · ${e.animalName}`, go:"shelter" });
      if (st==="visit" && e.visit && e.visit.chosen!=null) out.push({
        id:"n-v-"+e.id, at:Date.now(), tone:"amber", icon:CalendarCheck,
        title:`${e.adopterName} picked a visit time`,
        body:`${e.animalName} · ${e.visit.slots[e.visit.chosen].date}`, go:"shelter" });
      if (st==="paperwork" && (e.signatures||{}).adopter && !(e.signatures||{}).shelter) out.push({
        id:"n-sg-"+e.id, at:Date.now(), tone:"green", icon:PenLine,
        title:`${e.adopterName} signed the agreement`,
        body:`${e.animalName} · your signature is the last step`, go:"shelter" });
      const unread = (e.messages||[]).filter(m=>m.from==="adopter");
      if (unread.length) out.push({ id:"n-m-"+e.id, at:new Date(unread[unread.length-1].at).getTime(),
        tone:"orange", icon:MessageSquare, title:`Message from ${e.adopterName}`,
        body:unread[unread.length-1].text.slice(0,64), go:"shelter" });
    });
  }
  enquiries.filter(e=>e.adopterId===adopterId).forEach(e=>{
    const st = e.stage||"sent";
    if (e.closed) { out.push({ id:"n-c-"+e.id, at:new Date(e.sentAt).getTime(),
      tone:"grey", icon:MessageCircle, title:`Your enquiry about ${e.animalName} was closed`,
      body:e.closedReason||"The shelter has closed this enquiry.", go:"dashboard" }); return; }
    if (st==="responded") out.push({ id:"n-r-"+e.id, at:Date.now(), tone:"green", icon:Phone,
      title:`${e.shelter} has been in touch`, body:`About ${e.animalName}`, go:"dashboard" });
    if (st==="visit" && e.visit && e.visit.chosen==null) out.push({
      id:"n-vp-"+e.id, at:Date.now(), tone:"orange", icon:CalendarClock,
      title:`Pick a visit time for ${e.animalName}`,
      body:`${(e.visit.slots||[]).length} times offered by ${e.shelter}`, go:"dashboard" });
    if (st==="visit" && e.visit && e.visit.chosen!=null) out.push({
      id:"n-vv-"+e.id, at:Date.now(), tone:"green", icon:CalendarCheck,
      title:`Visit booked for ${e.animalName}`,
      body:`${e.visit.slots[e.visit.chosen].date}${e.visit.place?" · "+e.visit.place:""}`,
      go:"dashboard" });
    if (st==="checks") out.push({ id:"n-ch-"+e.id, at:Date.now(), tone:"amber", icon:ClipboardCheck,
      title:`${e.shelter} is completing its checks`,
      body:`${e.animalName} · home inspection and policy paperwork`, go:"dashboard" });
    if (st==="paperwork" && e.formStatus==="submitted" && !(e.signatures||{}).adopter) out.push({
      id:"n-sa-"+e.id, at:Date.now(), tone:"orange", icon:PenLine,
      title:`Sign the adoption agreement for ${e.animalName}`,
      body:"Your form is submitted — signing is the last step", go:"dashboard" });
    const fromShelter = (e.messages||[]).filter(m=>m.from==="shelter");
    if (fromShelter.length) out.push({ id:"n-ms-"+e.id,
      at:new Date(fromShelter[fromShelter.length-1].at).getTime(), tone:"orange", icon:MessageSquare,
      title:`Message from ${e.shelter}`,
      body:fromShelter[fromShelter.length-1].text.slice(0,64), go:"dashboard" });
    if (st==="paperwork" && e.formStatus!=="submitted") out.push({
      id:"n-p-"+e.id, at:Date.now(), tone:"orange", icon:ArrowRight,
      title:`Complete your adoption form for ${e.animalName}`,
      body:`${formProgress(e.form,e.agreed)}% done · the shelter is waiting on this`, go:"dashboard" });
    if (st==="adopted") {
      out.push({ id:"n-a-"+e.id, at:new Date(e.adoptedAt||e.sentAt).getTime(),
        tone:"green", icon:PartyPopper, title:`${e.animalName} is yours`,
        body:"Your starter pack is unlocked and check-ins begin.", go:"dashboard" });
      const d = daysSince(e.adoptedAt||e.sentAt, e.demoOffset||0);
      CHECKINS.forEach(c=>{ if (d>=c.day && !(e.checkins||{})[c.k]) out.push({
        id:"n-ck-"+e.id+c.k, at:Date.now(), tone:"amber", icon:CalendarCheck,
        title:`${c.title} check-in for ${e.animalName}`,
        body:"Three questions, about thirty seconds.", go:"dashboard" }); });
    }
  });
  return out.sort((a,b)=>b.at-a.at);
}

function BellMenu({notices, unread, open, setOpen, onGo, onSeen}) {
  return (
    <div style={{position:"relative"}}>
      <button onClick={()=>{setOpen(!open); if(!open) onSeen();}}
        style={{position:"relative",background:open?C.orangeT:"transparent",border:"none",
          borderRadius:9,padding:"8px 10px",cursor:"pointer",display:"flex",alignItems:"center"}}>
        <Bell size={17} color={open?C.orangeD:C.body}/>
        {unread>0 && <span style={{position:"absolute",top:3,right:4,minWidth:16,height:16,
          borderRadius:8,background:C.orange,color:"#fff",fontSize:10,fontWeight:800,
          display:"flex",alignItems:"center",justifyContent:"center",padding:"0 4px"}}>{unread}</span>}
      </button>
      {open && (
        <div style={{position:"absolute",right:0,top:"calc(100% + 8px)",width:320,maxHeight:390,
          overflow:"auto",background:"#fff",border:`1px solid ${C.lineD}`,borderRadius:14,
          boxShadow:"0 14px 40px rgba(16,24,40,.16)",zIndex:60}}>
          <div style={{padding:"12px 15px",borderBottom:`1px solid ${C.line}`,
            display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{fontSize:14,fontWeight:800}}>Notifications</span>
            <X size={15} color={C.mute} style={{cursor:"pointer"}} onClick={()=>setOpen(false)}/>
          </div>
          {notices.length===0 ? (
            <div style={{padding:"26px 18px",textAlign:"center"}}>
              <Bell size={20} color={C.faint} style={{margin:"0 auto 8px",display:"block"}}/>
              <p style={{fontSize:13.5,color:C.mute,margin:0}}>Nothing yet.</p>
              <p style={{fontSize:12.5,color:C.faint,margin:"4px 0 0"}}>
                Enquiries and check-ins appear here.</p>
            </div>
          ) : notices.map(n=>{
            const tone = {orange:[C.orangeT,C.orangeD],green:[C.greenT,C.green],
              amber:[C.amberT,C.amber],grey:[C.wash,C.mute]}[n.tone];
            return (
              <button key={n.id} onClick={()=>{onGo(n.go);setOpen(false);}}
                style={{display:"flex",gap:11,width:"100%",textAlign:"left",padding:"12px 15px",
                  border:"none",borderBottom:`1px solid ${C.line}`,background:"#fff",
                  cursor:"pointer",fontFamily:FONT}}>
                <div style={{width:30,height:30,borderRadius:9,background:tone[0],flexShrink:0,
                  display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <n.icon size={15} color={tone[1]}/></div>
                <div style={{minWidth:0}}>
                  <p style={{fontSize:13.5,fontWeight:700,margin:0,lineHeight:1.35}}>{n.title}</p>
                  <p style={{fontSize:12.5,color:C.mute,margin:"3px 0 0",lineHeight:1.4}}>{n.body}</p>
                </div>
              </button>);
          })}
        </div>
      )}
    </div>
  );
}

/* ── floating Ask Levi launcher ───────────────────────────────── */
function LeviFab({profile,onOpen,shifted}) {
  const [hover,setHover] = useState(false);
  const [shown,setShown] = useState(false);
  useEffect(()=>{ const t=setTimeout(()=>setShown(true),700); return ()=>clearTimeout(t); },[]);
  const wide = hover || !profile;
  return (
    <button onClick={onOpen} onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
      className={profile?"":"pm-halo"}
      style={{position:"fixed",right:20,bottom:shifted?96:20,zIndex:55,display:"flex",
        alignItems:"center",gap:10,border:"none",cursor:"pointer",fontFamily:FONT,
        background:C.orange,color:"#fff",borderRadius:999,
        padding:wide?"14px 20px 14px 16px":"14px",
        boxShadow:"0 8px 24px rgba(240,78,35,.34)",
        opacity:shown?1:0, transform:shown?"none":"translateY(16px) scale(.9)",
        transition:"all .34s cubic-bezier(.2,.8,.2,1)"}}>
      <Sparkles size={20} style={{flexShrink:0}}/>
      <span style={{fontSize:14.5,fontWeight:800,whiteSpace:"nowrap",overflow:"hidden",
        maxWidth:wide?260:0,opacity:wide?1:0,
        transition:"max-width .34s cubic-bezier(.2,.8,.2,1),opacity .2s"}}>
        {profile?"Redo your match with Levi":"Get matched — ask Levi"}
      </span>
    </button>
  );
}

/* ── Levi in a modal ──────────────────────────────────────────── */
const LEVI_STAGES = [
  {n:"Environment", qs:[0,1]},
  {n:"Household",   qs:[2,3]},
  {n:"Lifestyle",   qs:[4,5,6]},
  {n:"Outcome",     qs:[7,8]},
];
function stageOf(step){
  for (let i=0;i<LEVI_STAGES.length;i++) if (LEVI_STAGES[i].qs.includes(step)) return i;
  return LEVI_STAGES.length-1;
}

function LeviModal({profile,animals,onSave,onOpen,onClose}) {
  const narrow = useNarrow();
  useEffect(()=>{
    const esc = e => e.key==="Escape" && onClose();
    document.addEventListener("keydown",esc);
    return ()=>document.removeEventListener("keydown",esc);
  },[onClose]);
  const [step,setStep] = useState(profile?QS.length:0);
  const done = step>=QS.length;
  const stage = done ? LEVI_STAGES.length-1 : stageOf(step);

  return (
    <div className="pm-in" onClick={onClose}
      style={{position:"fixed",inset:0,zIndex:80,background:"rgba(8,14,24,.62)",
        display:"flex",alignItems:narrow?"flex-end":"center",justifyContent:"center",
        padding:narrow?0:24,backdropFilter:"blur(3px)"}}>
      <div className="pm-sheet" onClick={e=>e.stopPropagation()}
        style={{background:"#fff",borderRadius:narrow?"20px 20px 0 0":18,width:"100%",
          maxWidth:640,maxHeight:narrow?"94vh":"90vh",overflow:"hidden",display:"flex",
          flexDirection:"column",boxShadow:"0 30px 80px rgba(8,14,24,.45)"}}>

        {/* dark advisor header */}
        <div style={{background:C.navy,padding:narrow?"18px 18px 0":"22px 24px 0",flexShrink:0,
          backgroundImage:`radial-gradient(circle at 1px 1px, rgba(255,255,255,.05) 1px, transparent 0)`,
          backgroundSize:"18px 18px"}}>
          <div style={{display:"flex",gap:13,alignItems:"flex-start"}}>
            <div style={{width:42,height:42,borderRadius:12,background:C.teal,flexShrink:0,
              display:"flex",alignItems:"center",justifyContent:"center"}}>
              <Sparkles size={21} color="#fff"/></div>
            <div style={{flex:1,minWidth:0}}>
              <p style={{fontSize:10.5,fontWeight:800,color:C.teal,letterSpacing:".1em",
                textTransform:"uppercase",margin:"0 0 3px"}}>Adopter readiness</p>
              <h2 style={{fontSize:narrow?17:20,fontWeight:800,margin:0,color:"#fff",
                letterSpacing:"-.02em",lineHeight:1.2}}>Ask Levi · matchmaker and readiness advisor</h2>
            </div>
            <button onClick={onClose} style={{width:32,height:32,borderRadius:16,flexShrink:0,
              border:"1px solid rgba(255,255,255,.18)",background:"rgba(255,255,255,.08)",
              cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <X size={16} color="#CBD5E1"/></button>
          </div>

          <div style={{display:"flex",alignItems:"center",gap:0,margin:"18px 0 0",
            borderTop:"1px solid rgba(255,255,255,.1)",paddingTop:14,paddingBottom:14}}>
            {LEVI_STAGES.map((st,i)=>(
              <div key={st.n} style={{display:"flex",alignItems:"center",flex:i<3?1:"0 0 auto",
                minWidth:0}}>
                <span style={{display:"inline-flex",alignItems:"center",gap:7,minWidth:0}}>
                  <span style={{width:20,height:20,borderRadius:10,flexShrink:0,fontSize:10.5,
                    fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center",
                    transition:"all .3s",
                    background:i<stage?C.teal:i===stage?C.teal:"rgba(255,255,255,.1)",
                    color:i<=stage?"#fff":"#64748B"}}>
                    {i<stage ? <Check size={11} strokeWidth={3.5}/> : i+1}</span>
                  <span style={{fontSize:11.5,fontWeight:i===stage?800:600,
                    color:i===stage?C.teal:i<stage?"#94A3B8":"#475569",whiteSpace:"nowrap",
                    overflow:"hidden",textOverflow:"ellipsis"}}
                    className={i===stage?"":"hidden sm:inline"}>{st.n}</span>
                </span>
                {i<3 && <span style={{flex:1,height:1,margin:"0 9px",minWidth:8,
                  background:i<stage?C.teal:"rgba(255,255,255,.14)",transition:"background .3s"}}/>}
              </div>))}
          </div>
        </div>

        {/* body */}
        <div style={{flex:1,overflowY:"auto",padding:narrow?"18px":"24px 26px"}}>
          <Levi profile={profile} animals={animals} onSave={onSave} embedded
            step={step} setStep={setStep}
            onOpen={a=>{onClose();onOpen(a);}}/>
        </div>

        {/* footer stamp */}
        <div style={{borderTop:`1px solid ${C.line}`,padding:"11px 20px",flexShrink:0,
          display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,
          background:C.wash}}>
          <span style={{fontSize:11.5,color:C.mute,display:"inline-flex",alignItems:"center",gap:6}}>
            <ShieldCheck size={13} color={C.teal}/> Your answers stay private until you enquire
          </span>
          <span style={{fontFamily:MONO,fontSize:11,color:C.teal,fontWeight:700}}>
            {done?"COMPLETE":`STEP ${Math.min(step+1,QS.length)} / ${QS.length}`}</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════ */
export default function PawMatch() {
  const [view,setView] = useState("browse");
  const [animals,setAnimals] = useState(SEED);
  const [profile,setProfile] = useState(null);
  const [saved,setSaved] = useState([]);
  const [enquiries,setEnquiries] = useState([]);
  const [accounts,setAccounts] = useState([]);
  const [session,setSession] = useState(null);
  const [adopterId,setAdopterId] = useState(null);
  const [seenAt,setSeenAt] = useState(0);
  const [bellOpen,setBellOpen] = useState(false);
  const [leviOpen,setLeviOpen] = useState(false);
  const [current,setCurrent] = useState(null);
  const [compare,setCompare] = useState([]);
  const [recent,setRecent] = useState([]);
  const [ready,setReady] = useState(false);

  useEffect(()=>{ (async()=>{
    const [a,p,s,e,acc,ses,aid,seen] = await Promise.all([
      load("pm2_animals",true,null), load("pm2_profile",false,null),
      load("pm2_saved",false,[]), load("pm2_enq",true,[]),
      load("pm2_accounts",true,[]), load("pm2_session",false,null),
      load("pm2_adopterid",false,null), load("pm2_seen",false,0),
    ]);
    if (a&&a.length) setAnimals(a); else await save("pm2_animals",SEED,true);
    if (p) setProfile(p);
    let id = aid;
    if (!id){ id = "ad"+Date.now()+Math.random().toString(36).slice(2,7);
      await save("pm2_adopterid",id,false); }
    setAdopterId(id); setSeenAt(seen||0);
    setSaved(s||[]); setEnquiries(e||[]); setAccounts(acc||[]); setSession(ses||null);
    setReady(true);
  })(); },[]);

  const persistAnimals = async n => {
    syncRef.current.a = JSON.stringify(n);
    setAnimals(n); await save("pm2_animals",n,true);
  };
  const publish = a => persistAnimals([a,...animals]);
  const setAdopted = (id,v) => persistAnimals(animals.map(x=>x.id===id?{...x,adopted:v}:x));
  const removeAnimal = async id => {
    await persistAnimals(animals.filter(x=>x.id!==id));
    const s = saved.filter(x=>x!==id);
    if (s.length!==saved.length){ setSaved(s); await save("pm2_saved",s,false); }
  };
  const resetAll = () => persistAnimals(SEED);

  /* Full wipe. The password only stops an accidental click during a
     demo — it is in the source, so it is not real security. */
  const RESET_KEY = "Sicoza@2609";
  const resetEverything = async (pw, mode) => {
    if (pw !== RESET_KEY) return false;
    const animalsNext = mode === "empty" ? [] : SEED;
    const fresh = "ad"+Date.now()+Math.random().toString(36).slice(2,7);
    await Promise.all([
      save("pm2_animals",animalsNext,true), save("pm2_enq",[],true), save("pm2_accounts",[],true),
      save("pm2_profile",null,false), save("pm2_saved",[],false),
      save("pm2_session",null,false), save("pm2_seen",0,false),
      save("pm2_adopterid",fresh,false),
    ]);
    setAnimals(animalsNext); setEnquiries([]); setAccounts([]); setProfile(null);
    setSaved([]); setSession(null); setSeenAt(0); setAdopterId(fresh);
    setCurrent(null); setCompare([]); setRecent([]); setBellOpen(false);
    setView("browse");
    return true;
  };

  /* Clear every listing from every shelter, keeping accounts and
     enquiries intact. Password protected for the same reason. */
  const clearAllListings = async pw => {
    if (pw !== RESET_KEY) return false;
    await save("pm2_animals",[],true);
    setAnimals([]); setCurrent(null); setCompare([]); setRecent([]);
    return true;
  };

  /* Remove only the sample animals, leaving anything a real shelter
     has listed completely untouched. */
  const clearDemoListings = async pw => {
    if (pw !== RESET_KEY) return false;
    const kept = animals.filter(a=>a.shelter!==DEMO_SHELTER);
    await save("pm2_animals",kept,true);
    setAnimals(kept); setCurrent(null); setCompare([]); setRecent([]);
    return true;
  };

  const toggleSave = async id => {
    const n = saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];
    setSaved(n); await save("pm2_saved",n,false);
  };
  const toggleCompare = id => setCompare(c =>
    c.includes(id) ? c.filter(x=>x!==id) : c.length>=3 ? c : [...c,id]);
  const openAnimal = a => { setCurrent(a); setRecent(r=>[a.id,...r.filter(x=>x!==a.id)].slice(0,6)); };

  const persistEnq = async n => {
    syncRef.current.e = JSON.stringify(n);
    setEnquiries(n); await save("pm2_enq",n,true);
  };
  const sendEnquiry = async (a,who) => {
    if (enquiries.some(x=>x.animalId===a.id && x.adopterId===adopterId)) return;
    persistEnq([{
      id:"e"+Date.now(), animalId:a.id, animalName:a.name, shelter:a.shelter,
      adopterId, adopterName:who.name, adopterContact:who.contact,
      snapshot: profile ? {home:profile.home,garden:profile.garden,kids:profile.kids,
        pets:profile.pets,hoursAlone:profile.hoursAlone,activity:profile.activity,
        experience:profile.experience,budget:profile.budget,summary:profile.summary} : null,
      stage:"sent", closed:false, closedReason:"",
      consentAt:new Date().toISOString(),
      sentAt:new Date().toISOString(),
      timeline:[{stage:"sent",at:new Date().toISOString(),
        note:"Enquiry sent with readiness summary attached",by:"adopter"}],
      visit:null, form:null, agreed:null, formStatus:"not_started", shelterNote:"",
      messages:[], checks:{}, signatures:{},
      checkins:{}, referral:null, redeemed:[], demoOffset:0,
    },...enquiries]);
  };
  const updateEnq = (id,patch) =>
    persistEnq(enquiries.map(e=>{
      if (e.id!==id) return e;
      const next = {...e,...patch};
      if (patch.stage==="adopted" && !next.adoptedAt) next.adoptedAt = new Date().toISOString();
      return next;
    }));
  const markSeen = async () => { const t=Date.now(); setSeenAt(t); await save("pm2_seen",t,false); };
  const saveProfile = async p => { setProfile(p); await save("pm2_profile",p,false); };
  const register = async acc => {
    const n=[...accounts,acc]; syncRef.current.c = JSON.stringify(n);
    setAccounts(n); await save("pm2_accounts",n,true);
    setSession(acc.email); await save("pm2_session",acc.email,false);
  };
  const login = async email => { setSession(email); await save("pm2_session",email,false); };
  const logout = async () => { setSession(null); await save("pm2_session",null,false); };

  /* Live sync. Without this a shelter would have to refresh the page
     to see a new enquiry, which does not feel like a platform. Shared
     keys are re-read on an interval and only applied when they have
     actually changed, so local edits are not disturbed. */
  const syncRef = useRef({a:"",e:"",c:""});
  useEffect(()=>{
    if (!ready) return;
    let alive = true;
    const tick = async () => {
      const [a,e,acc] = await Promise.all([
        load("pm2_animals",true,null), load("pm2_enq",true,null), load("pm2_accounts",true,null),
      ]);
      if (!alive) return;
      const sa = JSON.stringify(a), se = JSON.stringify(e), sc = JSON.stringify(acc);
      if (a && sa!==syncRef.current.a) { syncRef.current.a=sa; setAnimals(a); }
      if (e && se!==syncRef.current.e) { syncRef.current.e=se; setEnquiries(e); }
      if (acc && sc!==syncRef.current.c) { syncRef.current.c=sc; setAccounts(acc); }
    };
    const id = setInterval(tick, 9000);
    return ()=>{ alive=false; clearInterval(id); };
  },[ready]);

  const me = accounts.find(a=>a.email===session) || null;
  const notices = useMemo(()=>buildNotices({enquiries,me,adopterId,animals}),
    [enquiries,me,adopterId,animals]);
  const liveCount = animals.filter(a=>!a.adopted).length;
  const shelterCount = new Set(animals.filter(a=>!a.adopted).map(a=>a.shelter)).size;
  const unread = notices.filter(n=>n.at>seenAt).length;

  if (!ready) return <div style={{minHeight:"100vh",background:"#fff",display:"flex",
    alignItems:"center",justifyContent:"center"}}><Loader2 size={24} color={C.orange} className="animate-spin"/></div>;

  const tabs = [
    {k:"browse",label:"Find a pet",icon:Search},
    {k:"levi",label:"Ask Levi",icon:Sparkles},
    {k:"dashboard",label:"Saved",icon:Heart},
    {k:"shelter",label:me?"My shelter":"Shelter login",icon:Building2},
  ];

  return (
    <div style={{minHeight:"100vh",background:"#fff",fontFamily:FONT,color:C.ink}}>
      <style>{MOTION}</style>
      <header style={{borderBottom:`1px solid ${C.line}`,position:"sticky",top:0,zIndex:40,
        background:"#fff"}}>
        <div style={{maxWidth:1220,margin:"0 auto",padding:"0 20px"}}>
          <div style={{height:84,display:"flex",alignItems:"center",justifyContent:"space-between",gap:14}}>

            <button onClick={()=>{setView("browse");setCurrent(null);}} className="pm-press"
              style={{display:"flex",alignItems:"center",background:"none",border:"none",
                cursor:"pointer",padding:0,flexShrink:0}}>
              <img src={LOGO.dark} alt="PawMatch" style={{height:55,width:"auto",display:"block"}}/>
            </button>

            <div style={{display:"flex",alignItems:"center",gap:18,fontFamily:MONO,
              fontSize:12,color:C.body,flex:1,justifyContent:"center"}}
              className="hidden md:flex">
              <span style={{display:"inline-flex",alignItems:"center",gap:7,whiteSpace:"nowrap"}}>
                <span style={{width:7,height:7,borderRadius:4,background:C.green,flexShrink:0,
                  boxShadow:`0 0 0 3px ${C.greenT}`}}/>
                <strong style={{fontWeight:700}}>{shelterCount}</strong> Shelters Aggregated
              </span>
              <span style={{color:C.line}}>|</span>
              <span style={{whiteSpace:"nowrap"}}>
                <strong style={{fontWeight:700}}>{liveCount}</strong> Rescue Pets Live
              </span>
            </div>

            <div style={{display:"flex",alignItems:"center",gap:7,flexShrink:0}}>
              <BellMenu notices={notices} unread={unread} open={bellOpen} setOpen={setBellOpen}
                onSeen={markSeen} onGo={k=>{setView(k);setCurrent(null);}}/>

              <button onClick={()=>{setView("dashboard");setCurrent(null);}} className="pm-press"
                title="Adopter dashboard — saved animals, enquiries and support"
                style={{position:"relative",display:"flex",alignItems:"center",gap:7,
                  padding:"9px 14px",borderRadius:9,cursor:"pointer",fontFamily:FONT,
                  fontSize:13,fontWeight:700,whiteSpace:"nowrap",
                  border:`1px solid ${view==="dashboard"?C.orange:"transparent"}`,
                  background:view==="dashboard"?C.orangeT:"transparent",
                  color:view==="dashboard"?C.orangeD:C.body}}>
                <UserRound size={15}/>
                <span className="hidden sm:inline">Adopter</span>
                {saved.length+enquiries.filter(e=>e.adopterId===adopterId).length>0 &&
                  <span style={{minWidth:17,height:17,borderRadius:9,background:C.orange,
                    color:"#fff",fontSize:10,fontWeight:800,display:"flex",alignItems:"center",
                    justifyContent:"center",padding:"0 4px"}}>
                    {saved.length+enquiries.filter(e=>e.adopterId===adopterId).length}</span>}
              </button>

              <button onClick={()=>{setView("shelter");setCurrent(null);}} className="pm-press"
                style={{display:"flex",alignItems:"center",gap:7,padding:"9px 14px",borderRadius:9,
                  cursor:"pointer",fontFamily:FONT,fontSize:13,fontWeight:700,
                  border:`1px solid ${view==="shelter"?C.lineD:"transparent"}`,
                  background:view==="shelter"?C.wash:"transparent",color:C.body,whiteSpace:"nowrap"}}>
                <Building2 size={15}/>
                <span className="hidden sm:inline">{me?"My shelter":"Shelter login"}</span>
              </button>

              <button onClick={()=>{setView("browse");setCurrent(null);}} className="pm-press"
                style={{padding:"10px 16px",borderRadius:9,border:"none",cursor:"pointer",
                  fontFamily:FONT,fontSize:13,fontWeight:700,background:C.navy,color:"#fff",
                  whiteSpace:"nowrap"}}>
                Browse Catalog
              </button>
            </div>
          </div>
        </div>
      </header>

      <main key={current?("a-"+current.id):view} className="pm-in"
        style={{maxWidth:1140,margin:"0 auto",padding:"26px 20px 60px"}}>
        {current ? <AnimalPage a={current} all={animals} profile={profile} saved={saved}
            enquiries={enquiries} adopterId={adopterId}
            onBack={()=>setCurrent(null)} onSave={toggleSave} onEnquire={sendEnquiry}
            onOpen={openAnimal} onLevi={()=>setLeviOpen(true)}/>
        : view==="browse" ? <Browse animals={animals} profile={profile} saved={saved} compare={compare}
            recent={recent} onOpen={openAnimal} onSave={toggleSave} onCompare={toggleCompare} onShelter={()=>setView("shelter")}
            onLevi={()=>setLeviOpen(true)}/>
        : view==="levi" ? <Levi profile={profile} animals={animals} onSave={saveProfile} onOpen={openAnimal}/>
        : view==="dashboard" ? <Saved profile={profile} animals={animals} saved={saved}
            enquiries={enquiries} adopterId={adopterId} onUpdate={updateEnq}
            onOpen={openAnimal} onLevi={()=>setLeviOpen(true)}/>
        : me ? <ShelterAdmin me={me} animals={animals} enquiries={enquiries} onUpdate={updateEnq}
            onPublish={publish} onAdopted={setAdopted} onRemove={removeAnimal}
            onReset={resetAll} onResetAll={resetEverything} onClearAll={clearAllListings} onClearDemo={clearDemoListings}
            onLogout={logout}/>
        : <ShelterAuth accounts={accounts} onRegister={register} onLogin={login}/>}
      </main>

      {compare.length>0 && !current && view==="browse" &&
        <CompareBar ids={compare} animals={animals} profile={profile}
          onClear={()=>setCompare([])} onRemove={toggleCompare}/>}

      {view!=="shelter" && !leviOpen &&
        <LeviFab profile={profile} shifted={compare.length>0&&!current&&view==="browse"}
          onOpen={()=>setLeviOpen(true)}/>}

      {leviOpen && <LeviModal profile={profile} animals={animals} onSave={saveProfile}
        onOpen={openAnimal} onClose={()=>setLeviOpen(false)}/>}

    </div>
  );
}

/* ── compare bar ──────────────────────────────────────────────── */
function CompareBar({ids,animals,profile,onClear,onRemove}) {
  const [open,setOpen] = useState(false);
  const picked = ids.map(id=>animals.find(a=>a.id===id)).filter(Boolean);
  const rows = [["Breed",a=>a.breed],["Age",a=>age(a.ageMonths)],["Size",a=>a.size],
    ["Energy",a=>["Very calm","Calm","Middling","Lively","High"][a.energy-1]],
    ["Monthly cost",a=>`R${a.costLow}–R${a.costHigh}`],
    ["Children",a=>a.goodWithKids?"Yes":"No"],["Dogs",a=>a.goodWithDogs?"Yes":"No"],
    ["Cats",a=>a.goodWithCats?"Yes":"No"],["Garden",a=>a.needsGarden?"Needed":"Not needed"],
    ["Shelter",a=>a.shelter]];
  return (
    <div style={{position:"fixed",left:0,right:0,bottom:0,zIndex:45,background:"#fff",
      borderTop:`1px solid ${C.lineD}`,boxShadow:"0 -8px 28px rgba(16,24,40,.10)"}}>
      <div style={{maxWidth:1140,margin:"0 auto",padding:"12px 20px"}}>
        {open && (
          <div style={{overflowX:"auto",marginBottom:12,maxHeight:290,overflowY:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
              <thead><tr>
                <th style={{textAlign:"left",padding:"8px 10px",color:C.mute,fontWeight:600,fontSize:12}}> </th>
                {picked.map(a=><th key={a.id} style={{textAlign:"left",padding:"8px 10px",minWidth:140}}>
                  <div style={{fontWeight:700,fontSize:14}}>{a.name}</div>
                  {profile && <div style={{fontSize:11.5,color:band(scoreAnimal(a,profile).score).c,fontWeight:700}}>
                    {scoreAnimal(a,profile).score} fit</div>}
                </th>)}
              </tr></thead>
              <tbody>{rows.map(([label,fn])=>(
                <tr key={label} style={{borderTop:`1px solid ${C.line}`}}>
                  <td style={{padding:"7px 10px",color:C.mute,whiteSpace:"nowrap"}}>{label}</td>
                  {picked.map(a=><td key={a.id} style={{padding:"7px 10px",color:C.ink}}>{fn(a)}</td>)}
                </tr>))}
              </tbody>
            </table>
          </div>
        )}
        <div style={{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"}}>
          <Scale size={17} color={C.orange}/>
          <span style={{fontSize:13.5,fontWeight:700}}>Comparing {picked.length}</span>
          <div style={{display:"flex",gap:6,flex:1,flexWrap:"wrap"}}>
            {picked.map(a=>(
              <span key={a.id} style={{display:"inline-flex",alignItems:"center",gap:5,background:C.wash,
                border:`1px solid ${C.line}`,borderRadius:8,padding:"4px 8px",fontSize:12.5,fontWeight:600}}>
                {a.name}
                <X size={12} color={C.mute} style={{cursor:"pointer"}} onClick={()=>onRemove(a.id)}/>
              </span>))}
          </div>
          <Btn sm kind="quiet" onClick={()=>setOpen(!open)}>{open?"Hide table":"Compare side by side"}</Btn>
          <Btn sm kind="ghost" onClick={onClear}>Clear</Btn>
        </div>
      </div>
    </div>
  );
}

/* ── collapsible filter section ───────────────────────────────── */
function Fold({title,children,defaultOpen=true,count}) {
  const [open,setOpen] = useState(defaultOpen);
  return (
    <div style={{borderTop:`1px solid ${C.line}`,padding:"14px 0"}}>
      <button onClick={()=>setOpen(!open)} style={{display:"flex",width:"100%",alignItems:"center",
        justifyContent:"space-between",background:"none",border:"none",padding:0,cursor:"pointer",
        fontFamily:FONT}}>
        <span style={{fontSize:11.5,fontWeight:800,color:C.ink,letterSpacing:".07em",
          textTransform:"uppercase"}}>{title}</span>
        <span style={{display:"flex",alignItems:"center",gap:7}}>
          {count!=null && <span style={{fontSize:11,color:C.faint}}>{count}</span>}
          <ChevronDown size={15} color={C.mute} className="pm-chev"
            style={{transform:open?"rotate(180deg)":"none"}}/>
        </span>
      </button>
      <div className="pm-fold" style={{maxHeight:open?600:0,opacity:open?1:0,
        marginTop:open?12:0}}>{children}</div>
    </div>
  );
}

/* ── filter sidebar ───────────────────────────────────────────── */
function Filters({f,set,counts,places,profile,onReset,activeCount}) {
  const Row = ({on,onClick,label,n,dot}) => (
    <button onClick={onClick} className="pm-row" style={{display:"flex",width:"100%",
      alignItems:"center",justifyContent:"space-between",gap:8,padding:"7px 9px",borderRadius:8,
      border:"none",cursor:"pointer",fontFamily:FONT,fontSize:13.5,textAlign:"left",
      background:on?C.orangeT:"transparent",color:on?C.orangeD:C.body,fontWeight:on?700:500}}>
      <span style={{display:"flex",alignItems:"center",gap:7,minWidth:0}}>
        {dot && <span style={{width:7,height:7,borderRadius:4,background:dot,flexShrink:0}}/>}
        <span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{label}</span>
      </span>
      {n!=null && <span style={{fontSize:11.5,color:on?C.orangeD:C.faint,flexShrink:0}}>{n}</span>}
    </button>
  );
  const Chk = ({on,onClick,label,n}) => (
    <button onClick={onClick} className="pm-row" style={{display:"flex",width:"100%",
      alignItems:"center",gap:9,padding:"7px 9px",borderRadius:8,border:"none",cursor:"pointer",
      fontFamily:FONT,fontSize:13.5,textAlign:"left",background:"transparent",color:C.body}}>
      <span style={{width:17,height:17,borderRadius:5,flexShrink:0,display:"flex",
        alignItems:"center",justifyContent:"center",transition:"all .18s",
        background:on?C.orange:"#fff",border:`1.5px solid ${on?C.orange:C.lineD}`}}>
        {on && <Check size={11} color="#fff" strokeWidth={3.5}/>}
      </span>
      <span style={{flex:1}}>{label}</span>
      <span style={{fontSize:11.5,color:C.faint}}>{n}</span>
    </button>
  );
  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",
        paddingBottom:14,gap:8}}>
        <span style={{display:"flex",alignItems:"center",gap:8,fontSize:13.5,fontWeight:800}}>
          <Filter size={15} color={C.orange}/> Filters
          {activeCount>0 && <span style={{background:C.orange,color:"#fff",fontSize:10.5,
            fontWeight:800,borderRadius:9,padding:"1px 7px"}}>{activeCount}</span>}
        </span>
        {activeCount>0 && <button onClick={onReset} style={{background:"none",border:"none",
          color:C.orangeD,fontSize:12.5,fontWeight:700,cursor:"pointer",padding:0,fontFamily:FONT}}>
          Reset all</button>}
      </div>

      <Fold title="Location">
        <Row on={f.place==="all"} onClick={()=>set("place","all")} label="All South Africa"
          n={counts.place("all")}/>
        {places.filter(p=>p!=="all").map(p=>
          <Row key={p} on={f.place===p} onClick={()=>set("place",p)} label={p} n={counts.place(p)}/>)}
      </Fold>

      <Fold title="Species">
        {[["all","Dogs and cats"],["dog","Dogs only"],["cat","Cats only"]].map(([v,l])=>
          <Row key={v} on={f.species===v} onClick={()=>set("species",v)} label={l} n={counts.species(v)}/>)}
      </Fold>

      <Fold title="Size">
        <div style={{display:"flex",gap:6}}>
          {[["all","Any"],["small","Small"],["medium","Medium"],["large","Large"]].map(([v,l])=>(
            <button key={v} onClick={()=>set("size",v)} className="pm-press" style={{flex:1,
              padding:"9px 0",borderRadius:9,cursor:"pointer",fontFamily:FONT,fontSize:12.5,
              fontWeight:700,transition:"all .18s",
              border:`1px solid ${f.size===v?C.orange:C.lineD}`,
              background:f.size===v?C.orange:"#fff",color:f.size===v?"#fff":C.body}}>{l}</button>))}
        </div>
        <p style={{fontSize:11,color:C.faint,margin:"8px 0 0"}}>
          Small under 10kg · Medium 10–25kg · Large 25kg and over</p>
      </Fold>

      <Fold title="Energy level">
        {[["all","Any energy",null],["low","Calm",C.green],
          ["mid","Middling",C.amber],["high","Energetic",C.red]].map(([v,l,d])=>
          <Row key={v} on={f.energy===v} onClick={()=>set("energy",v)} label={l}
            n={counts.energy(v)} dot={d}/>)}
      </Fold>

      <Fold title="Gets on with">
        <Chk on={f.kids} onClick={()=>set("kids",!f.kids)} label="Children" n={counts.kids()}/>
        <Chk on={f.dogs} onClick={()=>set("dogs",!f.dogs)} label="Other dogs" n={counts.dogs()}/>
        <Chk on={f.cats} onClick={()=>set("cats",!f.cats)} label="Cats" n={counts.cats()}/>
        <Chk on={f.noGarden} onClick={()=>set("noGarden",!f.noGarden)}
          label="No garden needed" n={counts.noGarden()}/>
      </Fold>

      {profile && (
        <Fold title="Your match">
          <Chk on={f.fitsOnly} onClick={()=>set("fitsOnly",!f.fitsOnly)}
            label="Good matches only" n={counts.fits()}/>
        </Fold>)}
    </div>
  );
}

/* ── browse ───────────────────────────────────────────────────── */
function Browse({animals,profile,saved,compare,recent,onOpen,onSave,onCompare,onLevi,onShelter}) {
  const narrow = useNarrow(1000);
  const [q,setQ] = useState("");
  const [sort,setSort] = useState(profile?"fit":"new");
  const [drawer,setDrawer] = useState(false);
  const [alertEmail,setAlertEmail] = useState("");
  const [alertDone,setAlertDone] = useState(false);
  const [f,setF] = useState({species:"all",size:"all",energy:"all",place:"all",age:"all",
    kids:false,dogs:false,cats:false,noGarden:false,fitsOnly:false});
  const set = (k,v)=>setF(p=>({...p,[k]:v}));
  const resetF = ()=>setF({species:"all",size:"all",energy:"all",place:"all",age:"all",
    kids:false,dogs:false,cats:false,noGarden:false,fitsOnly:false});
  const activeCount = (f.species!=="all")+(f.size!=="all")+(f.energy!=="all")+(f.place!=="all")
    +(f.age!=="all")+f.kids+f.dogs+f.cats+f.noGarden+f.fitsOnly;
  const inAge = a => f.age==="all" || (f.age==="young"?a.ageMonths<12
    : f.age==="adult"?(a.ageMonths>=12&&a.ageMonths<=84) : a.ageMonths>84);

  const live = useMemo(()=>animals.filter(a=>!a.adopted),[animals]);
  const places = useMemo(()=>["all",...Array.from(new Set(live.map(a=>a.location))).sort()],[live]);

  const base = useMemo(()=>{
    let out = live.map(a=>({...a,fit:scoreAnimal(a,profile)}));
    if (q.trim()){ const t=q.toLowerCase();
      out = out.filter(a=>[a.name,a.breed,a.description,a.shelter,a.location]
        .join(" ").toLowerCase().includes(t)); }
    return out;
  },[live,q,profile]);

  const apply = (list,skip) => list.filter(a=>
    (skip==="age"||inAge(a)) &&
    (skip==="species"||f.species==="all"||a.species===f.species) &&
    (skip==="size"||f.size==="all"||a.size===f.size) &&
    (skip==="place"||f.place==="all"||a.location===f.place) &&
    (skip==="energy"||f.energy==="all"||
      (f.energy==="low"?a.energy<=2:f.energy==="mid"?a.energy===3:a.energy>=4)) &&
    (skip==="kids"||!f.kids||a.goodWithKids) &&
    (skip==="dogs"||!f.dogs||a.goodWithDogs) &&
    (skip==="cats"||!f.cats||a.goodWithCats) &&
    (skip==="noGarden"||!f.noGarden||!a.needsGarden) &&
    (skip==="fits"||!f.fitsOnly||!profile||(a.fit&&a.fit.score>=60)));

  const counts = {
    place: v => apply(base,"place").filter(a=>v==="all"||a.location===v).length,
    species: v => apply(base,"species").filter(a=>v==="all"||a.species===v).length,
    energy: v => apply(base,"energy").filter(a=>v==="all"||
      (v==="low"?a.energy<=2:v==="mid"?a.energy===3:a.energy>=4)).length,
    kids: () => apply(base,"kids").filter(a=>a.goodWithKids).length,
    dogs: () => apply(base,"dogs").filter(a=>a.goodWithDogs).length,
    cats: () => apply(base,"cats").filter(a=>a.goodWithCats).length,
    noGarden: () => apply(base,"noGarden").filter(a=>!a.needsGarden).length,
    fits: () => apply(base,"fits").filter(a=>a.fit&&a.fit.score>=60).length,
  };

  const results = useMemo(()=>{
    const key = profile ? sort : (sort==="fit"?"new":sort);
    const by = {
      fit:(x,y)=>(y.fit?y.fit.score:0)-(x.fit?x.fit.score:0),
      new:(x,y)=>new Date(y.listedAt)-new Date(x.listedAt),
      cost:(x,y)=>x.costLow-y.costLow,
      waiting:(x,y)=>new Date(x.listedAt)-new Date(y.listedAt),
    }[key];
    return apply(base).sort(by);
  },[base,f,sort,profile]);

  const shelterCountLocal = new Set(live.map(a=>a.shelter)).size;
  const liveLocal = live.length;

  return (
    <div style={{margin:"-26px -20px 0",paddingBottom:compare.length?90:0}}>
      {/* ── hero ── */}
      <div style={{background:C.navy,padding:narrow?"40px 20px 44px":"56px 20px 60px",
        position:"relative",overflow:"hidden",
        backgroundImage:`radial-gradient(circle at 1px 1px, rgba(255,255,255,.055) 1px, transparent 0)`,
        backgroundSize:"22px 22px"}}>
        <div style={{position:"absolute",right:"-8%",top:"-34%",width:460,height:460,
          borderRadius:"50%",background:C.orange,opacity:.11,filter:"blur(10px)"}}/>
        <div style={{position:"relative",maxWidth:900,margin:"0 auto",textAlign:"center"}}>

          <span className="pm-up" style={{display:"inline-flex",alignItems:"center",gap:7,
            background:"rgba(239,78,58,.14)",border:"1px solid rgba(239,78,58,.34)",
            color:C.orange,fontSize:12,fontWeight:800,padding:"6px 14px",borderRadius:999,
            marginBottom:22}}>
            <Sparkle size={13}/> South Africa's unified rescue directory
          </span>

          <h1 className="pm-up" style={{fontSize:narrow?36:56,fontWeight:800,letterSpacing:"-.04em",
            lineHeight:1.04,margin:"0 0 8px",color:"#fff",animationDelay:".04s"}}>
            Find your <span style={{color:C.orange}}>perfect match</span>.
          </h1>
          <p className="pm-up" style={{fontSize:narrow?15:17,color:"#94A3B8",margin:"0 0 8px",
            fontWeight:600,animationDelay:".07s"}}>Adoptions that last.</p>
          <p className="pm-up" style={{fontSize:narrow?14.5:16.5,color:"#CBD5E1",
            margin:"0 auto 30px",lineHeight:1.6,maxWidth:600,animationDelay:".1s"}}>
            Search thousands of rescue pets across multiple South African shelters in one
            unified dashboard. Completely verified.
          </p>

          {/* search panel */}
          <div className="pm-up" style={{background:"#fff",borderRadius:16,padding:narrow?16:20,
            maxWidth:720,margin:"0 auto",textAlign:"left",
            boxShadow:"0 24px 60px rgba(0,0,0,.34)",animationDelay:".14s"}}>
            <div style={{display:"flex",gap:6,marginBottom:16,flexWrap:"wrap"}}>
              {[["all","All Species"],["dog","Dogs / Pups"],["cat","Cats / Kittens"]].map(([v,l])=>(
                <button key={v} onClick={()=>set("species",v)} className="pm-press"
                  style={{padding:"8px 15px",borderRadius:8,border:"none",cursor:"pointer",
                    fontFamily:FONT,fontSize:13,fontWeight:700,transition:"all .18s",
                    background:f.species===v?C.navy:C.wash,
                    color:f.species===v?"#fff":C.body}}>{l}</button>))}
            </div>

            <div style={{display:"grid",gap:12,alignItems:"end",
              gridTemplateColumns:narrow?"1fr":"1fr 1fr 1fr auto",
              paddingTop:15,borderTop:`1px solid ${C.line}`}}>
              <div>
                <label style={{fontSize:10.5,fontWeight:800,color:C.mute,letterSpacing:".07em",
                  display:"block",marginBottom:6}}>PET TYPE</label>
                <select value={f.species} onChange={e=>set("species",e.target.value)}
                  style={{...inp,padding:"10px 11px",fontSize:13.5,cursor:"pointer"}}>
                  <option value="all">All Species (Dog &amp; Cat)</option>
                  <option value="dog">Dogs only</option>
                  <option value="cat">Cats only</option>
                </select>
              </div>
              <div>
                <label style={{fontSize:10.5,fontWeight:800,color:C.mute,letterSpacing:".07em",
                  display:"block",marginBottom:6}}>PROVINCE / REGION</label>
                <select value={f.place} onChange={e=>set("place",e.target.value)}
                  style={{...inp,padding:"10px 11px",fontSize:13.5,cursor:"pointer"}}>
                  <option value="all">All South Africa</option>
                  {places.filter(x=>x!=="all").map(x=><option key={x} value={x}>{x}</option>)}
                </select>
              </div>
              <div>
                <label style={{fontSize:10.5,fontWeight:800,color:C.mute,letterSpacing:".07em",
                  display:"block",marginBottom:6}}>AGE STAGE</label>
                <select value={f.age} onChange={e=>set("age",e.target.value)}
                  style={{...inp,padding:"10px 11px",fontSize:13.5,cursor:"pointer"}}>
                  <option value="all">Any Age Group</option>
                  <option value="young">Under 1 year</option>
                  <option value="adult">1 to 7 years</option>
                  <option value="senior">Over 7 years</option>
                </select>
              </div>
              <Btn onClick={()=>{const el=document.getElementById("pm-results");
                el&&el.scrollIntoView({behavior:"smooth"});}}
                style={{padding:"11px 20px",fontSize:14}}>
                <span style={{display:"inline-flex",alignItems:"center",gap:7}}>
                  <Search size={15}/> Search Portal</span></Btn>
            </div>

            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,
              marginTop:13,flexWrap:"wrap"}}>
              <p style={{fontSize:11.5,color:C.mute,margin:0,display:"flex",alignItems:"center",gap:6}}>
                <Sparkle size={11} color={C.orange}/>
                Tip: filter deeper using the live sidebar below.</p>
              <button onClick={resetF} style={{background:"none",border:"none",color:C.mute,
                fontSize:11.5,cursor:"pointer",fontFamily:FONT,display:"inline-flex",
                alignItems:"center",gap:5,textDecoration:"underline"}}>
                <RotateCcw size={11}/> Reset All Fields</button>
            </div>
          </div>

          <div className="pm-up" style={{display:"flex",gap:9,justifyContent:"center",
            flexWrap:"wrap",marginTop:26,animationDelay:".18s"}}>
            {[[ShieldCheck,"100% Shelter Vetted Listings"],
              [Zap,"Real-time Adoption Status Tracking"],
              [Sparkles,"Post-Adoption Support Built In"]].map(([Ic,t])=>(
              <span key={t} style={{display:"inline-flex",alignItems:"center",gap:7,
                background:"rgba(255,255,255,.055)",border:"1px solid rgba(255,255,255,.12)",
                color:"#CBD5E1",fontSize:12,fontWeight:600,padding:"7px 14px",borderRadius:999}}>
                <Ic size={13} color={C.green}/> {t}</span>))}
          </div>
        </div>
      </div>

      {/* ── three steps ── */}
      <div style={{borderBottom:`1px solid ${C.line}`,padding:"30px 20px",background:"#fff"}}>
        <div style={{maxWidth:1220,margin:"0 auto",display:"grid",gap:0,
          gridTemplateColumns:narrow?"1fr":"repeat(3,1fr)"}}>
          {[["Centralized Search","No more jumping between 30 websites. Filter by exact compatibility, age or size in one dashboard."],
            ["Direct Secure Inquiries","Your detailed lifestyle profile is passed securely to the verified shelter, cutting processing times in half."],
            ["Post-Adoption Support","A starter pack plus check-ins at day 7, 30 and 90 — with a funded behaviourist session if things get hard."]]
            .map(([t,b],i)=>(
            <div key={t} style={{textAlign:"center",padding:narrow?"16px 6px":"6px 26px",
              borderLeft:!narrow&&i>0?`1px solid ${C.line}`:"none"}}>
              <span style={{width:28,height:28,borderRadius:14,background:C.orangeT,color:C.orangeD,
                fontSize:12.5,fontWeight:800,display:"inline-flex",alignItems:"center",
                justifyContent:"center",marginBottom:10}}>{i+1}</span>
              <p style={{fontSize:14.5,fontWeight:700,margin:"0 0 5px"}}>{t}</p>
              <p style={{fontSize:12.5,color:C.mute,margin:0,lineHeight:1.55}}>{b}</p>
            </div>))}
        </div>
      </div>

      {/* ── results ── */}
      <div style={{background:C.wash,borderBottom:`1px solid ${C.line}`,padding:"18px 20px"}}>
        <div style={{maxWidth:1220,margin:"0 auto",display:"flex",alignItems:"center",
          justifyContent:"space-between",gap:14,flexWrap:"wrap"}}>
          <div>
            <h2 style={{fontSize:19,fontWeight:800,margin:0,letterSpacing:"-.02em",
              display:"flex",alignItems:"center",gap:9}}>
              Verified Search Catalog
              <span style={{fontFamily:MONO,background:C.orangeT,color:C.orangeD,fontSize:11.5,
                fontWeight:700,borderRadius:6,padding:"3px 9px"}}>{results.length} matches</span>
            </h2>
            <p style={{fontSize:12.5,color:C.mute,margin:"3px 0 0"}}>
              Showing live shelter entries for <strong style={{color:C.body}}>
              {f.place==="all"?"All regions":f.place}</strong></p>
          </div>
          <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
            <div style={{display:"flex",gap:3,background:"#fff",border:`1px solid ${C.line}`,
              borderRadius:10,padding:3}}>
              {[["all","All Rescues"],["dog","Dogs"],["cat","Cats"]].map(([v,l])=>(
                <button key={v} onClick={()=>set("species",v)} className="pm-press"
                  style={{padding:"7px 13px",borderRadius:8,border:"none",cursor:"pointer",
                    fontFamily:FONT,fontSize:12.5,fontWeight:700,transition:"all .18s",
                    background:f.species===v?C.navy:"transparent",
                    color:f.species===v?"#fff":C.body}}>{l}</button>))}
            </div>
            {narrow && <Btn kind="quiet" sm onClick={()=>setDrawer(true)}>
              <span style={{display:"inline-flex",alignItems:"center",gap:6}}>
                <Filter size={14}/> Filters{activeCount>0?` (${activeCount})`:""}</span></Btn>}
            <select value={sort} onChange={e=>setSort(e.target.value)}
              style={{...inp,width:"auto",cursor:"pointer",fontWeight:700,fontSize:12.5,
                padding:"9px 12px"}}>
              {profile && <option value="fit">Best match</option>}
              <option value="new">Newest</option>
              <option value="cost">Lowest cost</option>
              <option value="waiting">Waiting longest</option>
            </select>
          </div>
        </div>
      </div>

      <div id="pm-results" style={{maxWidth:1220,margin:"0 auto",padding:"22px 20px 0"}}>
        {activeCount>0 && (
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14,flexWrap:"wrap"}}>
            <span style={{fontSize:12,color:C.mute}}>Active parameters:</span>
            {f.species!=="all" && <Tag tone="grey">Species: {f.species==="dog"?"Dogs":"Cats"}</Tag>}
            {f.place!=="all" && <Tag tone="grey">{f.place}</Tag>}
            {f.size!=="all" && <Tag tone="grey">Size: {f.size}</Tag>}
            {f.age!=="all" && <Tag tone="grey">Age: {f.age}</Tag>}
            {f.energy!=="all" && <Tag tone="grey">Energy: {f.energy}</Tag>}
            {f.kids && <Tag tone="grey">Good with kids</Tag>}
            {f.dogs && <Tag tone="grey">Good with dogs</Tag>}
            {f.cats && <Tag tone="grey">Good with cats</Tag>}
            {f.noGarden && <Tag tone="grey">No garden needed</Tag>}
            {f.fitsOnly && <Tag tone="orange">Good matches only</Tag>}
            <button onClick={resetF} style={{background:"none",border:"none",color:C.orangeD,
              fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:FONT}}>Clear</button>
          </div>)}

        <div style={{display:"grid",gap:22,alignItems:"start",
          gridTemplateColumns:narrow?"1fr":"244px minmax(0,1fr)"}}>
          {!narrow && (
            <aside style={{position:"sticky",top:102,border:`1px solid ${C.line}`,
              borderRadius:14,padding:"16px 14px",background:"#fff"}}>
              <Filters f={f} set={set} counts={counts} places={places} profile={profile}
                onReset={resetF} activeCount={activeCount}/>
            </aside>)}

          <div>
            {results.length===0 ? (
              <div className="pm-scale" style={{border:`1px solid ${C.line}`,borderRadius:14,
                padding:"52px 24px",textAlign:"center"}}>
                <p style={{fontSize:17,fontWeight:800,margin:"0 0 6px"}}>Nothing matches those filters</p>
                <p style={{fontSize:14,color:C.mute,margin:"0 0 16px"}}>
                  Try widening the search or clearing a filter.</p>
                <Btn kind="quiet" onClick={resetF}>Reset all filters</Btn>
              </div>
            ) : (
              <div style={{display:"grid",gap:16,
                gridTemplateColumns:"repeat(auto-fill,minmax(266px,1fr))"}}>
                {results.map((a,i)=>(
                  <AnimalCard key={a.id} a={a} i={i} saved={saved.includes(a.id)}
                    selected={compare.includes(a.id)} onOpen={onOpen}
                    onSave={onSave} onCompare={onCompare}/>))}
              </div>
            )}

            {recent.length>1 && (
              <div style={{marginTop:34}}>
                <h3 style={{fontSize:14.5,fontWeight:800,margin:"0 0 11px",display:"flex",
                  alignItems:"center",gap:7}}><Eye size={15} color={C.mute}/> Recently viewed</h3>
                <div style={{display:"flex",gap:9,flexWrap:"wrap"}}>
                  {recent.map(id=>{ const a=animals.find(x=>x.id===id); if(!a) return null;
                    return <button key={id} onClick={()=>onOpen(a)} className="pm-press"
                      style={{display:"flex",alignItems:"center",gap:9,background:"#fff",
                        border:`1px solid ${C.line}`,borderRadius:11,padding:"7px 12px",
                        cursor:"pointer",fontFamily:FONT}}>
                      <Portrait a={a} size={28} radius={8}/>
                      <span style={{fontSize:13,fontWeight:700}}>{a.name}</span>
                    </button>; })}
                </div>
              </div>)}
          </div>
        </div>
      </div>

      {/* ── alerts bar ── */}
      <div style={{maxWidth:1220,margin:"30px auto 0",padding:"0 20px"}}>
        <div style={{border:`1px solid ${C.line}`,borderRadius:14,padding:narrow?16:"18px 22px",
          display:"flex",gap:16,alignItems:"center",flexWrap:"wrap",background:"#fff"}}>
          <div style={{width:38,height:38,borderRadius:11,background:C.orangeT,flexShrink:0,
            display:"flex",alignItems:"center",justifyContent:"center"}}>
            <Clock size={18} color={C.orange}/></div>
          <div style={{flex:1,minWidth:210}}>
            <p style={{fontSize:14.5,fontWeight:800,margin:0}}>Get notified of new admissions</p>
            <p style={{fontSize:12.5,color:C.mute,margin:"2px 0 0",lineHeight:1.5}}>
              A weekly digest when animals matching your profile arrive at a partner shelter.</p>
          </div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            <input value={alertEmail} onChange={e=>{setAlertEmail(e.target.value);setAlertDone(false);}}
              placeholder="you@email.co.za"
              style={{...inp,width:narrow?"100%":210,padding:"10px 13px",fontSize:13.5}}/>
            <Btn onClick={()=>alertEmail.includes("@")&&setAlertDone(true)}
              kind={alertDone?"green":"primary"} style={{padding:"10px 18px",fontSize:13.5}}>
              {alertDone?"You're on the list":"Join alerts"}</Btn>
          </div>
        </div>
      </div>

      {/* ── why aggregate ── */}
      <div style={{maxWidth:1220,margin:"38px auto 0",padding:"0 20px"}}>
        <div style={{display:"grid",gap:26,gridTemplateColumns:narrow?"1fr":"1fr 1fr",
          alignItems:"start"}}>
          <div>
            <p style={{fontSize:11,fontWeight:800,color:C.orangeD,letterSpacing:".1em",
              textTransform:"uppercase",margin:"0 0 10px"}}>Helping shelter operations</p>
            <h2 style={{fontSize:narrow?24:29,fontWeight:800,letterSpacing:"-.03em",lineHeight:1.16,
              margin:"0 0 14px"}}>Why aggregate South African rescue networks?</h2>
            <p style={{fontSize:14,color:C.body,lineHeight:1.7,margin:"0 0 12px"}}>
              Adopters spend weeks sifting through scattered social media pages, classifieds and
              isolated shelter databases. A large share of enquiries go unanswered because shelter
              coordinators are carrying an administrative load they were never resourced for.
            </p>
            <p style={{fontSize:14,color:C.body,lineHeight:1.7,margin:"0 0 20px"}}>
              PawMatch puts every participating shelter in one catalogue, keeps listing status
              current, and pre-qualifies adopters through a standard lifestyle assessment — so the
              enquiries that reach a shelter are already worth their time.
            </p>
            <div style={{display:"grid",gap:12,gridTemplateColumns:"1fr 1fr",maxWidth:420}}>
              {[["48 hrs","Response time we ask partners to aim for",C.ink],
                ["Zero","Duplicate listings across shelters",C.orangeD]].map(([n,l,col])=>(
                <div key={l} style={{border:`1px solid ${C.line}`,borderRadius:12,padding:"14px 16px"}}>
                  <p style={{fontSize:21,fontWeight:800,margin:0,color:col,letterSpacing:"-.02em"}}>{n}</p>
                  <p style={{fontSize:11,color:C.mute,margin:"3px 0 0",lineHeight:1.4,
                    textTransform:"uppercase",letterSpacing:".05em",fontWeight:700}}>{l}</p>
                </div>))}
            </div>
          </div>

          <div style={{background:C.navy,borderRadius:16,padding:narrow?20:26,
            backgroundImage:`radial-gradient(circle at 1px 1px, rgba(255,255,255,.05) 1px, transparent 0)`,
            backgroundSize:"20px 20px"}}>
            <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:12}}>
              <Sparkles size={17} color={C.orange}/>
              <h3 style={{fontSize:17,fontWeight:800,margin:0,color:"#fff"}}>
                The post-adoption promise</h3>
            </div>
            <p style={{fontSize:13.5,color:"#CBD5E1",lineHeight:1.65,margin:"0 0 18px"}}>
              Most adoptions that fail do so in the first ninety days, and behaviour is the usual
              cause. Every PawMatch adoption comes with support through that window — funded by our
              partners, never charged to the adopter or the shelter.
            </p>
            {[["Enquire through the portal and the shelter receives your readiness summary with it."],
              ["On adoption, your starter pack unlocks — first vet visit, trainer session, food and cover."],
              ["We check in at day 7, 30 and 90. Flag a problem and a behaviourist session is funded."]]
              .map(([t],i)=>(
              <div key={i} style={{display:"flex",gap:11,marginBottom:12}}>
                <span style={{width:22,height:22,borderRadius:11,background:C.orange,color:"#fff",
                  fontSize:11.5,fontWeight:800,display:"flex",alignItems:"center",
                  justifyContent:"center",flexShrink:0}}>{i+1}</span>
                <p style={{fontSize:13,color:"#E2E8F0",margin:0,lineHeight:1.55}}>{t}</p>
              </div>))}
            <div style={{borderTop:"1px solid rgba(255,255,255,.12)",marginTop:16,paddingTop:14}}>
              <p style={{fontSize:11,color:"#64748B",margin:0,letterSpacing:".05em"}}>
                Partner network in development — no insurer relationships are in place yet.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── footer ── */}
      <footer style={{background:C.navy,marginTop:44,padding:"38px 20px 26px"}}>
        <div style={{maxWidth:1220,margin:"0 auto",display:"grid",gap:26,
          gridTemplateColumns:narrow?"1fr":"1.4fr 1fr 1fr 1.2fr"}}>
          <div>
            <img src={LOGO.white} alt="PawMatch" style={{height:50,width:"auto",marginBottom:16}}/>
            <p style={{fontSize:12.5,color:"#94A3B8",lineHeight:1.65,margin:0,maxWidth:260}}>
              South Africa's rescue directory, built around what happens after someone falls in
              love with an animal.
            </p>
          </div>
          {[["Directory covers",["SPCAs nationwide","CLAW, TEARS and DARG","AACL and PDSA branches",
              "Independent rescues","66 organisations listed"]],
            ["Legal & advisory",["Privacy policy","POPIA compliance","Terms of service",
              "Adopter code of ethics"]]].map(([h,items])=>(
            <div key={h}>
              <p style={{fontSize:11,fontWeight:800,color:"#fff",letterSpacing:".09em",
                textTransform:"uppercase",margin:"0 0 12px"}}>{h}</p>
              {items.map(i=><p key={i} style={{fontSize:12.5,color:"#94A3B8",margin:"0 0 8px",
                lineHeight:1.5}}>{i}</p>)}
            </div>))}
          <div>
            <p style={{fontSize:11,fontWeight:800,color:"#fff",letterSpacing:".09em",
              textTransform:"uppercase",margin:"0 0 12px"}}>For shelters</p>
            <p style={{fontSize:12.5,color:"#94A3B8",lineHeight:1.6,margin:"0 0 13px"}}>
              List your animals free, permanently. No fees, no lock-in, 30 days' notice to leave.
            </p>
            <button onClick={onShelter} className="pm-press" style={{padding:"9px 15px",
              borderRadius:9,border:"1px solid rgba(255,255,255,.2)",background:"rgba(255,255,255,.07)",
              color:"#fff",fontSize:12.5,fontWeight:700,cursor:"pointer",fontFamily:FONT}}>
              Shelter login portal</button>
          </div>
        </div>
        <div style={{maxWidth:1220,margin:"26px auto 0",paddingTop:18,
          borderTop:"1px solid rgba(255,255,255,.1)",display:"flex",justifyContent:"space-between",
          gap:12,flexWrap:"wrap"}}>
          <p style={{fontSize:11.5,color:"#64748B",margin:0}}>
            Personal information handled under POPIA · hello@pawmatch.co.za</p>
          <p style={{fontSize:11.5,color:"#64748B",margin:0,fontFamily:MONO}}>
            {shelterCountLocal} shelters · {liveLocal} pets live</p>
        </div>
      </footer>

      {/* ── mobile filter drawer ── */}
      {narrow && drawer && (
        <div className="pm-in" style={{position:"fixed",inset:0,zIndex:70,
          background:"rgba(16,24,40,.45)"}} onClick={()=>setDrawer(false)}>
          <div className="pm-left" onClick={e=>e.stopPropagation()}
            style={{position:"absolute",left:0,top:0,bottom:0,width:"min(310px,86vw)",
              background:"#fff",overflowY:"auto",padding:"18px 16px",
              boxShadow:"6px 0 30px rgba(16,24,40,.2)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",
              marginBottom:6}}>
              <span style={{fontSize:16,fontWeight:800}}>Filters</span>
              <button onClick={()=>setDrawer(false)} style={{background:"none",border:"none",
                cursor:"pointer",padding:4}}><X size={19} color={C.mute}/></button>
            </div>
            <Filters f={f} set={set} counts={counts} places={places} profile={profile}
              onReset={resetF} activeCount={activeCount}/>
            <div style={{marginTop:16,position:"sticky",bottom:0,background:"#fff",paddingTop:10}}>
              <Btn full onClick={()=>setDrawer(false)}>Show {results.length} results</Btn>
            </div>
          </div>
        </div>)}
    </div>
  );
}

/* ── animal card ──────────────────────────────────────────────── */
function AnimalCard({a,i,saved,selected,onOpen,onSave,onCompare}) {
  const wait = daysListed(a.listedAt);
  const fresh = wait<=10;
  return (
    <div className="pm-card pm-up" style={{border:`1px solid ${selected?C.orange:C.line}`,
      borderRadius:15,background:"#fff",overflow:"hidden",
      boxShadow:selected?"0 0 0 3px "+C.orangeT:"none",animationDelay:`${Math.min(i,11)*40}ms`}}>
      <div className="pm-shot" onClick={()=>onOpen(a)} style={{position:"relative",height:158,
        cursor:"pointer",overflow:"hidden",background:a.species==="cat"?C.violetT:C.orangeT,
        display:"flex",alignItems:"center",justifyContent:"center"}}>
        {a.imageUrl
          ? <img src={a.imageUrl} alt={a.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
          : <PawPrint size={46} color={a.species==="cat"?C.violet:C.orange} strokeWidth={1.4}/>}
        <span onClick={e=>{e.stopPropagation();onSave(a.id);}} className="pm-heart"
          style={{position:"absolute",top:10,right:10,width:32,height:32,borderRadius:16,
            background:"rgba(255,255,255,.94)",display:"flex",alignItems:"center",
            justifyContent:"center",cursor:"pointer",boxShadow:"0 2px 8px rgba(16,24,40,.14)"}}>
          <Heart size={16} color={saved?C.orange:C.mute} fill={saved?C.orange:"none"}/>
        </span>
        <div style={{position:"absolute",left:10,bottom:10,display:"flex",gap:6}}>
          <span style={{background:a.species==="cat"?C.violet:C.orange,color:"#fff",fontSize:10.5,
            fontWeight:800,padding:"3px 8px",borderRadius:6,letterSpacing:".04em",
            textTransform:"uppercase"}}>{a.species}</span>
          {fresh && <span style={{background:C.green,color:"#fff",fontSize:10.5,fontWeight:800,
            padding:"3px 8px",borderRadius:6,textTransform:"uppercase",letterSpacing:".04em"}}>New</span>}
        </div>
        <span style={{position:"absolute",right:10,bottom:10,background:"rgba(16,24,40,.78)",
          color:"#fff",fontSize:11,fontWeight:700,padding:"3px 9px",borderRadius:6}}>
          {age(a.ageMonths)}</span>
      </div>

      <div onClick={()=>onOpen(a)} style={{padding:14,cursor:"pointer"}}>
        <p style={{fontSize:10.5,fontWeight:800,color:C.orangeD,letterSpacing:".07em",
          textTransform:"uppercase",margin:"0 0 3px"}}>{a.breed}</p>
        <h3 style={{fontSize:19,fontWeight:800,margin:"0 0 5px",letterSpacing:"-.02em"}}>{a.name}</h3>
        <p style={{fontSize:12.5,color:C.mute,margin:"0 0 9px",display:"flex",alignItems:"center",gap:5}}>
          <MapPin size={12}/> {a.location}</p>
        <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:11}}>
          <Tag tone="grey" icon={ShieldCheck}>{a.shelter.split(" ").slice(0,2).join(" ")}</Tag>
          {wait>180 && <Tag tone="red" icon={Clock}>{Math.floor(wait/30)} months waiting</Tag>}
        </div>
        <div style={{paddingTop:11,borderTop:`1px solid ${C.line}`}}>
          {a.fit ? <FitBar fit={a.fit}/> :
            <p style={{fontSize:12.5,color:C.body,margin:0,lineHeight:1.5}}>
              {a.description.slice(0,88)}…</p>}
        </div>
      </div>

      <div style={{display:"flex",borderTop:`1px solid ${C.line}`}}>
        <button onClick={()=>onOpen(a)} className="pm-press" style={{flex:1,padding:"11px",
          border:"none",background:"#fff",cursor:"pointer",fontFamily:FONT,fontSize:13,
          fontWeight:800,color:C.orangeD,display:"flex",alignItems:"center",
          justifyContent:"center",gap:6}}>
          Meet {a.name} <ArrowRight size={14}/></button>
        <button onClick={()=>onCompare(a.id)} className="pm-press" style={{padding:"11px 14px",
          border:"none",borderLeft:`1px solid ${C.line}`,background:selected?C.orangeT:"#fff",
          cursor:"pointer",fontFamily:FONT,fontSize:13,fontWeight:700,
          color:selected?C.orangeD:C.mute,display:"flex",alignItems:"center",gap:6}}>
          <Scale size={14}/>{selected?"Added":"Compare"}</button>
      </div>
    </div>
  );
}

/* ── animal page ──────────────────────────────────────────────── */
function AnimalPage({a,all,profile,saved,enquiries,adopterId,onBack,onSave,onEnquire,onOpen,onLevi}) {
  const narrow = useNarrow();
  const [form,setForm] = useState(false);
  const [who,setWho] = useState({name:"",contact:""});
  const [consent,setConsent] = useState(false);
  const [showPrivacy,setShowPrivacy] = useState(false);
  const [formErr,setFormErr] = useState("");
  const fit = scoreAnimal(a,profile);
  const mine = enquiries.find(e=>e.animalId===a.id && e.adopterId===adopterId);
  const sent = Boolean(mine);
  const wait = daysListed(a.listedAt);
  const similar = all.filter(x=>x.id!==a.id && !x.adopted && x.species===a.species).slice(0,3);
  const traits = [["Size",a.size],["Energy",["Very calm","Calm","Middling","Lively","High"][a.energy-1]],
    ["Children",a.goodWithKids?"Yes":"Not placed with children"],
    ["Other dogs",a.goodWithDogs?"Yes":"Better alone"],["Cats",a.goodWithCats?"Yes":"Better without"],
    ["Garden",a.needsGarden?"Needed":"Not needed"],
    ["Experience",["First-time owner welcome","Some experience helps","Experienced owner"][a.experienceLevel-1]]];

  return (
    <div>
      <button onClick={onBack} style={{display:"flex",alignItems:"center",gap:6,background:"none",
        border:"none",color:C.orangeD,cursor:"pointer",fontSize:14,fontWeight:600,padding:0,
        marginBottom:18,fontFamily:FONT}}>
        <ArrowLeft size={16}/> All animals</button>
      <div style={{display:"grid",gap:18,
        gridTemplateColumns:narrow?"minmax(0,1fr)":"minmax(0,1.6fr) minmax(0,1fr)"}}>
        <div>
          <div style={{border:`1px solid ${C.line}`,borderRadius:16,padding:narrow?17:22}}>
            <div style={{display:"flex",gap:narrow?14:18,flexDirection:narrow?"column":"row",
              alignItems:narrow?"flex-start":"stretch"}}>
              <Portrait a={a} size={narrow?96:116} radius={14}/>
              <div style={{flex:1,minWidth:0}}>
                <h1 style={{fontSize:narrow?26:32,fontWeight:800,margin:0,letterSpacing:"-.03em",
                  lineHeight:1.15}}>{a.name}</h1>
                <p style={{fontSize:narrow?13.5:14.5,color:C.mute,margin:"5px 0 10px"}}>
                  {a.breed} · {age(a.ageMonths)} · {a.shelter}</p>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  <Tag tone={a.species==="cat"?"violet":"orange"}>{a.species==="cat"?"Cat":"Dog"}</Tag>
                  <Tag icon={MapPin}>{a.location}</Tag>
                  {wait>180 && <Tag tone="red" icon={Clock}>Waiting {Math.floor(wait/30)} months</Tag>}
                  {a.goodWithKids && <Tag tone="green">Good with children</Tag>}
                </div>
              </div>
            </div>
            <p style={{fontSize:narrow?14.5:15,color:C.body,lineHeight:1.68,margin:"18px 0 0"}}>{a.description}</p>
          </div>

          <div style={{border:`1px solid ${C.line}`,borderRadius:16,padding:narrow?17:22,marginTop:16}}>
            <h2 style={{fontSize:17,fontWeight:800,margin:"0 0 14px"}}>What we know about {a.name}</h2>
            <div style={{display:"grid",columnGap:26,
              gridTemplateColumns:narrow?"1fr":"repeat(auto-fit,minmax(210px,1fr))"}}>
              {traits.map(([k,v])=>(
                <div key={k} style={{display:"flex",justifyContent:"space-between",gap:12,
                  padding:"9px 0",borderBottom:`1px solid ${C.line}`}}>
                  <span style={{fontSize:13.5,color:C.mute}}>{k}</span>
                  <span style={{fontSize:13.5,fontWeight:600,textAlign:"right"}}>{v}</span>
                </div>))}
            </div>
          </div>

          {similar.length>0 && (
            <div style={{marginTop:16}}>
              <h2 style={{fontSize:16,fontWeight:800,margin:"0 0 11px"}}>Similar animals</h2>
              <div style={{display:"grid",gap:10,
                gridTemplateColumns:`repeat(auto-fill,minmax(${narrow?150:200}px,1fr))`}}>
                {similar.map(s=>(
                  <button key={s.id} onClick={()=>onOpen(s)} style={{display:"flex",alignItems:"center",gap:11,
                    border:`1px solid ${C.line}`,borderRadius:12,padding:11,background:"#fff",
                    cursor:"pointer",textAlign:"left",fontFamily:FONT}}>
                    <Portrait a={s} size={40} radius={9}/>
                    <div style={{minWidth:0}}>
                      <div style={{fontSize:14,fontWeight:700}}>{s.name}</div>
                      <div style={{fontSize:12,color:C.mute}}>{age(s.ageMonths)}</div>
                    </div>
                  </button>))}
              </div>
            </div>)}
        </div>

        <div>
          <div style={{border:`1px solid ${C.orangeB}`,background:C.orangeT,borderRadius:16,padding:narrow?17:20}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
              <Wallet size={17} color={C.orangeD}/>
              <h2 style={{fontSize:15,fontWeight:800,margin:0,color:C.orangeD}}>Monthly running cost</h2>
            </div>
            <p style={{fontSize:narrow?26:30,fontWeight:800,margin:"0 0 3px",color:C.orangeD,
              letterSpacing:"-.02em"}}>R{a.costLow}–R{a.costHigh}</p>
            <p style={{fontSize:13,color:C.body,margin:"0 0 10px"}}>food and routine vet care</p>
            <p style={{fontSize:12.5,color:C.body,lineHeight:1.55,margin:0}}>
              Excludes the shelter's adoption fee and emergency treatment. Shown before you enquire, not after.
            </p>
          </div>

          <div style={{border:`1px solid ${C.line}`,borderRadius:16,padding:narrow?17:20,marginTop:16}}>
            <h2 style={{fontSize:16,fontWeight:800,margin:"0 0 12px"}}>
              {fit?`How ${a.name} fits your life`:"Would this animal suit you?"}</h2>
            {fit ? <FitBar fit={fit} detail/> : (<>
              <p style={{fontSize:13.5,color:C.body,lineHeight:1.6,margin:"0 0 14px"}}>
                Levi asks eight questions, then tells you honestly whether {a.name} would work — including the reasons they might not.
              </p>
              <Btn onClick={onLevi} full>Answer eight questions</Btn>
            </>)}
          </div>

          <div style={{border:`1px solid ${sent?C.greenB:C.line}`,background:sent?C.greenT:"#fff",
            borderRadius:16,padding:narrow?17:20,marginTop:16}}>
            {sent ? (
              <div>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:7}}>
                  <Check size={17} color={C.green}/>
                  <span style={{fontSize:15,fontWeight:800,color:C.green}}>Enquiry sent</span>
                </div>
                <p style={{fontSize:13,color:C.body,lineHeight:1.55,margin:"0 0 10px"}}>
                  {a.shelter} has been notified. {mine.snapshot
                    ? "Your readiness summary went with it, so they already know your setup."
                    : "You haven't done the assessment, so they'll have to ask you the basics."}
                </p>
                <Tag tone={mine.closed?"grey":(mine.stage||"sent")==="adopted"?"green"
                  :(mine.stage||"sent")==="sent"?"amber":"orange"}>
                  {mine.closed?"Closed":STAGES[stageIndex(mine.stage||"sent")].label}
                </Tag>
              </div>
            ) : form ? (
              <div>
                <p style={{fontSize:14.5,fontWeight:800,margin:"0 0 4px"}}>
                  How should {a.shelter.split(" ")[0]} reach you?</p>
                <p style={{fontSize:12.5,color:C.mute,margin:"0 0 13px",lineHeight:1.5}}>
                  Only the shelter sees this.
                </p>
                <Field label="Your name">
                  <input value={who.name} onChange={e=>setWho({...who,name:e.target.value})}
                    placeholder="First and last name" style={inp}/>
                </Field>
                <Field label="Phone or email">
                  <input value={who.contact} onChange={e=>setWho({...who,contact:e.target.value})}
                    placeholder="082 000 0000" style={inp}/>
                </Field>
                <button onClick={()=>setConsent(!consent)}
                  style={{display:"flex",width:"100%",gap:10,alignItems:"flex-start",
                    textAlign:"left",background:"none",border:"none",padding:0,cursor:"pointer",
                    marginBottom:11,fontFamily:FONT}}>
                  <span style={{width:18,height:18,borderRadius:5,flexShrink:0,marginTop:1,
                    display:"flex",alignItems:"center",justifyContent:"center",transition:"all .18s",
                    background:consent?C.green:"#fff",
                    border:`1.5px solid ${consent?C.green:C.lineD}`}}>
                    {consent && <Check size={11} color="#fff" strokeWidth={3.5}/>}</span>
                  <span style={{fontSize:12,color:C.body,lineHeight:1.5}}>
                    I agree that my name, contact details{profile?" and readiness summary":""} may be
                    shared with {a.shelter} so they can respond to this enquiry.
                  </span>
                </button>

                <button onClick={()=>setShowPrivacy(!showPrivacy)}
                  style={{background:"none",border:"none",color:C.orangeD,fontSize:11.5,
                    fontWeight:700,cursor:"pointer",padding:"0 0 10px",fontFamily:FONT}}>
                  {showPrivacy?"Hide":"How we handle your information"}</button>
                {showPrivacy && (
                  <div className="pm-scale" style={{background:C.wash,border:`1px solid ${C.line}`,
                    borderRadius:10,padding:"11px 13px",marginBottom:11}}>
                    <p style={{fontSize:11.5,color:C.body,margin:0,lineHeight:1.6}}>
                      PawMatch passes your details to {a.shelter} only. We keep them to track this
                      enquiry and, if you adopt, to send the day 7, 30 and 90 check-ins. We do not
                      sell your information or share it with anyone else. You can ask us to delete
                      it at any time by emailing hello@pawmatch.co.za. Processed under the
                      Protection of Personal Information Act.
                    </p>
                  </div>)}

                {formErr && <p style={{fontSize:12.5,color:C.red,margin:"0 0 10px"}}>{formErr}</p>}
                <Btn full onClick={()=>{
                  if(!who.name.trim()) return setFormErr("Add your name so they know who is asking.");
                  if(!who.contact.trim()) return setFormErr("Add a phone number or email.");
                  if(!consent) return setFormErr("Please tick the consent box so we can pass this on.");
                  onEnquire(a,{name:who.name.trim(),contact:who.contact.trim()});
                }}>Send to {a.shelter.split(" ")[0]}</Btn>
                <div style={{marginTop:8}}>
                  <Btn kind="ghost" full onClick={()=>{setForm(false);setFormErr("");}}>Cancel</Btn>
                </div>
              </div>
            ) : (<>
              <Btn onClick={()=>setForm(true)} full>Enquire about {a.name}</Btn>
              <div style={{marginTop:9}}>
                <Btn kind="quiet" full onClick={()=>onSave(a.id)}>
                  {saved.includes(a.id)?"Saved":"Save for later"}</Btn>
              </div>
              <p style={{fontSize:12,color:C.mute,lineHeight:1.55,margin:"12px 0 0"}}>
                Your enquiry goes to {a.shelter}. They run their own screening — PawMatch doesn't approve
                adoptions or take any part of the adoption fee.
              </p>
            </>)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Ask Levi ─────────────────────────────────────────────────── */
const QS = [
  {k:"home",q:"Where do you live?",help:"This decides more than people expect.",
   o:[["flat","A flat or apartment"],["townhouse","A townhouse or complex"],["house","A house"]]},
  {k:"garden",q:"What outdoor space do you have?",
   o:[["none","None"],["small","A small yard or courtyard"],["large","A decent garden"]]},
  {k:"kids",q:"Are there children in the home?",
   o:[[false,"No children"],[true,"Yes, children under 12"]]},
  {k:"pets",q:"Any animals already at home?",
   o:[["none","None"],["dog","A dog"],["cat","A cat"],["both","Both"]]},
  {k:"hoursAlone",q:"How long would the animal be alone on a weekday?",
   o:[[2,"Barely at all — I'm mostly home"],[5,"Around half a day"],[9,"A full working day"]]},
  {k:"activity",q:"How active is your life, honestly?",help:"Answer for the life you have, not the one you're planning.",
   o:[[1,"Quiet. Short walks at most"],[3,"Moderate. A daily walk"],[5,"Very active. I run or hike often"]]},
  {k:"experience",q:"Have you had a pet of your own before?",
   o:[[1,"This would be my first"],[2,"One or two before"],[3,"Plenty — I'm confident"]]},
  {k:"budget",q:"What can you comfortably spend a month?",help:"Food and routine vet care. Be realistic.",
   o:[[600,"Up to R600"],[1000,"R600 to R1 000"],[1800,"Over R1 000"]]},
  {k:"species",q:"Dog or cat?",o:[["dog","A dog"],["cat","A cat"],["either","Show me both"]]},
];

function Levi({profile,animals,onSave,onOpen,embedded,step:extStep,setStep:extSetStep}) {
  const [ownStep,setOwnStep] = useState(profile?QS.length:0);
  const step = embedded ? extStep : ownStep;
  const setStep = embedded ? extSetStep : setOwnStep;
  const [ans,setAns] = useState(profile||{});
  const [summary,setSummary] = useState(profile?profile.summary:"");
  const [busy,setBusy] = useState(false);
  const done = step>=QS.length;

  const answer = (k,v) => {
    const n = {...ans,[k]:v};
    if (k==="pets"){ n.hasDog=v==="dog"||v==="both"; n.hasCat=v==="cat"||v==="both"; }
    setAns(n);
    if (step+1>=QS.length) finish(n); else setStep(step+1);
  };

  async function finish(a) {
    setBusy(true);
    const prompt = `You are Levi, a warm and practical pet adoption guide in South Africa. Someone has finished a readiness assessment. Write them a short honest summary — 3 sentences maximum, second person, plain English, no bullets, no greeting, no sign-off.

Say what kind of animal genuinely suits their situation and name one thing to be careful about. Never tell them they cannot adopt; if their situation is limiting, redirect warmly toward what would work.

Answers: home ${a.home}, outdoor space ${a.garden}, children under 12 ${a.kids?"yes":"no"}, animals at home ${a.pets}, hours alone ${a.hoursAlone}, activity ${a.activity}/5, experience ${a.experience}/3, budget R${a.budget}, wants ${a.species}`;
    let text = "Your answers are saved and your matches are ready below.";
    try {
      const r = await fetch("/api/levi",{method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({messages:[{role:"user",content:prompt}]})});
      const d = await r.json();
      const t = (d.content||[]).map(c=>c.type==="text"?c.text:"").join("").trim();
      if (t) text = t;
    } catch(e){ console.error(e); }
    setSummary(text); onSave({...a,summary:text}); setBusy(false); setStep(QS.length);
  }

  const matches = useMemo(()=> !done ? [] :
    animals.filter(a=>!a.adopted).map(a=>({...a,fit:scoreAnimal(a,ans)}))
      .sort((x,y)=>y.fit.score-x.fit.score).slice(0,6), [done,animals,ans]);

  const ACC = embedded ? C.teal : C.orange;
  const ACCT = embedded ? C.tealT : C.orangeT;

  if (busy) return <div style={{textAlign:"center",padding:"60px 20px"}}>
    <Loader2 size={28} color={ACC} className="animate-spin" style={{margin:"0 auto 16px"}}/>
    <p style={{fontSize:20,fontWeight:700,margin:0}}>Levi is reading your answers</p>
    <p style={{fontSize:14,color:C.mute,margin:"6px 0 0"}}>A few seconds</p></div>;

  if (done) return (
    <div>
      <div style={{background:C.navy,borderRadius:16,padding:"24px",marginBottom:20,
        position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",right:-40,bottom:-60,width:180,height:180,
          borderRadius:"50%",background:ACC,opacity:.2}}/>
        <div style={{position:"relative"}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:11}}>
            <Sparkles size={17} color={ACC}/>
            <span style={{fontSize:11.5,fontWeight:700,color:ACC,letterSpacing:".07em",
              textTransform:"uppercase"}}>Your readiness portfolio</span>
          </div>
          <p style={{fontSize:19,lineHeight:1.6,color:"#fff",margin:0,maxWidth:720,fontWeight:500}}>{summary}</p>
          <div style={{marginTop:16}}>
            <Btn sm kind="quiet" onClick={()=>{setStep(0);setSummary("");}}>Answer again</Btn>
          </div>
        </div>
      </div>
      <h2 style={{fontSize:23,fontWeight:800,margin:"0 0 4px",letterSpacing:"-.02em"}}>Animals that suit you</h2>
      <p style={{fontSize:14,color:C.mute,margin:"0 0 16px"}}>
        Scored on your home, routine, experience and budget — with the awkward reasons shown too.</p>
      <div style={{display:"grid",gap:14,gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))"}}>
        {matches.map(a=>(
          <button key={a.id} onClick={()=>onOpen(a)} style={{border:`1px solid ${C.line}`,borderRadius:14,
            padding:17,background:"#fff",cursor:"pointer",textAlign:"left",fontFamily:FONT}}>
            <div style={{display:"flex",gap:13,marginBottom:13}}>
              <Portrait a={a} size={70}/>
              <div style={{flex:1,minWidth:0}}>
                <h3 style={{fontSize:17,fontWeight:800,margin:0}}>{a.name}</h3>
                <p style={{fontSize:12.5,color:C.mute,margin:"2px 0 7px"}}>{a.breed} · {age(a.ageMonths)}</p>
                <Tag icon={MapPin}>{a.location}</Tag>
              </div>
            </div>
            <FitBar fit={a.fit} detail/>
          </button>))}
      </div>
    </div>);

  const Q = QS[step];
  const stageName = ["Environment scan","Household check","Lifestyle review","Final details"][
    embedded ? stageOf(step) : 0];
  return (
    <div style={{maxWidth:embedded?"none":620,margin:"0 auto"}}>
      {!embedded && (
        <div style={{display:"flex",gap:6,marginBottom:24}}>
          {QS.map((_,i)=><div key={i} style={{flex:1,height:4,borderRadius:2,transition:"background .3s",
            background:i<step?C.green:i===step?C.orange:C.line}}/>)}
        </div>)}

      <div key={step} className="pm-scale" style={{background:ACCT,
        border:`1px solid ${embedded?"#BFEBDE":C.orangeB}`,borderRadius:12,
        padding:"14px 16px",marginBottom:22,display:"flex",gap:11}}>
        <Sparkles size={17} color={ACC} style={{flexShrink:0,marginTop:1}}/>
        <div>
          <p style={{fontSize:13.5,fontWeight:800,margin:"0 0 3px",
            color:embedded?C.tealD:C.orangeD}}>
            Step {step+1}: {stageName}</p>
          <p style={{fontSize:12.5,color:C.body,margin:0,lineHeight:1.55}}>
            {Q.help || "Answer for the situation you are actually in — it makes the matching far more useful."}
          </p>
        </div>
      </div>

      <h3 key={"q"+step} className="pm-up" style={{fontSize:embedded?20:26,fontWeight:800,
        lineHeight:1.28,margin:"0 0 16px",letterSpacing:"-.02em"}}>{Q.q}</h3>

      <div style={{display:"flex",flexDirection:"column",gap:9}}>
        {Q.o.map(([v,l],i)=>(
          <button key={String(v)} onClick={()=>answer(Q.k,v)} className="pm-press pm-up"
            style={{background:"#fff",border:`1.5px solid ${C.lineD}`,borderRadius:11,
              padding:"14px 17px",textAlign:"left",cursor:"pointer",fontSize:14.5,fontWeight:600,
              color:C.ink,fontFamily:FONT,display:"flex",alignItems:"center",
              justifyContent:"space-between",gap:10,animationDelay:`${i*45}ms`,
              transition:"border-color .18s, background .18s"}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor=ACC;
              e.currentTarget.style.background=ACCT;}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor=C.lineD;
              e.currentTarget.style.background="#fff";}}>
            {l}<ChevronRight size={16} color={C.faint}/>
          </button>))}
      </div>

      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",
        marginTop:20,gap:10}}>
        {step>0
          ? <button onClick={()=>setStep(step-1)} style={{background:"none",border:"none",
              color:C.mute,fontSize:13.5,cursor:"pointer",padding:0,fontFamily:FONT,
              display:"inline-flex",alignItems:"center",gap:5}}>
              <ArrowLeft size={14}/> Previous</button>
          : <span/>}
        <span style={{fontSize:12,color:C.faint}}>{QS.length-step-1} questions left</span>
      </div>
    </div>);
}

/* ── saved / enquiries ────────────────────────────────────────── */
function Saved({profile,animals,saved,enquiries,adopterId,onUpdate,onOpen,onLevi}) {
  const narrow = useNarrow();
  const [formId,setFormId] = useState(null);
  const onOpenForm = id => setFormId(id);
  const list = animals.filter(a=>saved.includes(a.id));
  const mine = enquiries.filter(e=>e.adopterId===adopterId)
    .sort((a,b)=>new Date(b.sentAt)-new Date(a.sentAt));
  const adopted = mine.filter(e=>(e.stage||"")==="adopted");
  const formEnq = formId ? mine.find(e=>e.id===formId) : null;
  if (formEnq) return (
    <div style={{maxWidth:760,margin:"0 auto"}}>
      <button onClick={()=>setFormId(null)} style={{display:"flex",alignItems:"center",gap:6,
        background:"none",border:"none",color:C.orangeD,cursor:"pointer",fontSize:14,
        fontWeight:700,padding:0,marginBottom:16,fontFamily:FONT}}>
        <ArrowLeft size={16}/> Back to my dashboard</button>
      <div style={{border:`1px solid ${C.line}`,borderRadius:16,padding:narrow?18:24}}>
        <AdoptionForm enq={formEnq}
          readOnly={formEnq.formStatus==="submitted"}
          onSave={d=>onUpdate(formEnq.id,{form:d.form,agreed:d.agreed})}
          onSubmit={d=>{ onUpdate(formEnq.id,{form:d.form,agreed:d.agreed,formStatus:"submitted",
            timeline:[...(formEnq.timeline||[]),{stage:"paperwork",at:new Date().toISOString(),
              note:"Adopter submitted the form",by:"adopter"}]});
            setFormId(null); }}
          onCancel={()=>setFormId(null)}/>
      </div>
    </div>);

  return (
    <div>
      <h1 style={{fontSize:30,fontWeight:800,margin:"0 0 4px",letterSpacing:"-.03em"}}>My dashboard</h1>
      <p style={{fontSize:14.5,color:C.mute,margin:"0 0 22px"}}>
        {adopted.length ? "Your pet, your support plan, and everything you have saved."
                        : "Your readiness profile, shortlist and enquiries."}</p>

      {adopted.map(e=><Journey key={e.id} e={e} onUpdate={onUpdate}/>)}

      <div style={{background:profile?C.greenT:C.orangeT,border:`1px solid ${profile?C.greenB:C.orangeB}`,
        borderRadius:16,padding:22,marginBottom:18}}>
        {profile ? (<>
          <span style={{fontSize:11.5,fontWeight:700,color:C.green,letterSpacing:".07em",
            textTransform:"uppercase"}}>Readiness portfolio</span>
          <p style={{fontSize:17,lineHeight:1.6,margin:"9px 0 13px",fontWeight:500}}>{profile.summary}</p>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            <Tag tone="green">{profile.home}</Tag>
            <Tag tone="green">{profile.garden==="none"?"no garden":profile.garden+" garden"}</Tag>
            <Tag tone="green">{profile.hoursAlone}h alone</Tag>
            <Tag tone="green">activity {profile.activity}/5</Tag>
            <Tag tone="green">up to R{profile.budget}/mo</Tag>
          </div></>) : (<>
          <p style={{fontSize:18,fontWeight:700,margin:"0 0 6px"}}>You haven't spoken to Levi yet</p>
          <p style={{fontSize:14,color:C.body,margin:"0 0 14px"}}>
            Eight questions gets you honest matching and the reasons behind it.</p>
          <Btn onClick={onLevi}>Start with Levi</Btn></>)}
      </div>

      <div style={{display:"grid",gap:18,gridTemplateColumns:"repeat(auto-fit,minmax(330px,1fr))"}}>
        <section>
          <h2 style={{fontSize:17,fontWeight:800,margin:"0 0 11px"}}>
            Shortlist {list.length>0&&`(${list.length})`}</h2>
          {list.length===0
            ? <div style={{border:`1px solid ${C.line}`,borderRadius:13,padding:22}}>
                <p style={{fontSize:14,color:C.mute,margin:0}}>Tap the heart on any animal to keep them here.</p></div>
            : list.map(a=>(
              <button key={a.id} onClick={()=>onOpen(a)} style={{display:"flex",alignItems:"center",gap:13,
                border:`1px solid ${C.line}`,borderRadius:13,padding:13,marginBottom:9,width:"100%",
                background:"#fff",cursor:"pointer",textAlign:"left",fontFamily:FONT}}>
                <Portrait a={a} size={48} radius={10}/>
                <div style={{flex:1,minWidth:0}}>
                  <p style={{fontSize:15.5,fontWeight:700,margin:0}}>{a.name}</p>
                  <p style={{fontSize:12.5,color:C.mute,margin:"2px 0 0"}}>{a.breed} · {a.shelter}</p>
                </div>
                <Heart size={17} color={C.orange} fill={C.orange}/>
              </button>))}
        </section>
        <section>
          <h2 style={{fontSize:17,fontWeight:800,margin:"0 0 11px"}}>
            My enquiries {mine.length>0&&`(${mine.length})`}</h2>
          {mine.length===0
            ? <div style={{border:`1px solid ${C.line}`,borderRadius:13,padding:22}}>
                <p style={{fontSize:14,color:C.mute,margin:0}}>Enquiries you send will appear here.</p></div>
            : mine.map(e=>{
              const stage = e.stage||"sent";
              const closed = Boolean(e.closed);
              const idx = stageIndex(stage);
              const tone = closed?"grey":stage==="adopted"?"green":stage==="sent"?"amber":"orange";
              const label = closed?"Closed":STAGES[idx].label;
              const nextUp = closed ? (e.closedReason||"This enquiry was closed.")
                : {sent:"Waiting for the shelter to make contact.",
                   responded:"The shelter has been in touch and will offer visit times.",
                   visit:e.visit&&e.visit.chosen!=null
                     ? "Your visit is booked. See you there."
                     : "Pick the visit time that suits you.",
                   decision:"You have met. The shelter is confirming whether to proceed.",
                   checks:"The shelter is completing its home checks and policy paperwork.",
                   paperwork:"Complete your form and sign the agreement.",
                   adopted:"Adopted. Your support plan is above."}[stage];
              return (
                <div key={e.id} style={{border:`1px solid ${stage==="paperwork"&&!closed?C.orangeB:C.line}`,
                  borderRadius:13,padding:15,marginBottom:10,background:"#fff"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",
                    gap:10,marginBottom:13}}>
                    <div style={{minWidth:0}}>
                      <p style={{fontSize:15.5,fontWeight:700,margin:0}}>{e.animalName}</p>
                      <p style={{fontSize:12.5,color:C.mute,margin:"2px 0 0"}}>{e.shelter}</p>
                    </div>
                    <Tag tone={tone}>{label}</Tag>
                  </div>

                  <div style={{marginBottom:12}}>
                    <StageTracker stage={stage} closed={closed} compact/>
                  </div>

                  <p style={{fontSize:13,color:C.body,margin:"0 0 10px",lineHeight:1.55}}>{nextUp}</p>

                  {e.visit && (e.visit.slots||[]).length>0 && !closed && (
                    <div style={{background:e.visit.chosen!=null?C.greenT:C.orangeT,
                      border:`1px solid ${e.visit.chosen!=null?C.greenB:C.orangeB}`,borderRadius:11,
                      padding:"12px 14px",marginBottom:11}}>
                      {e.visit.chosen!=null ? (
                        <div style={{display:"flex",gap:9,alignItems:"center"}}>
                          <CalendarCheck size={16} color={C.green} style={{flexShrink:0}}/>
                          <div>
                            <p style={{fontSize:13,fontWeight:700,margin:0,color:C.green}}>
                              Visit booked · {e.visit.slots[e.visit.chosen].date}
                              {e.visit.slots[e.visit.chosen].time?` at ${e.visit.slots[e.visit.chosen].time}`:""}</p>
                            {e.visit.place && <p style={{fontSize:12,color:C.body,margin:"1px 0 0"}}>
                              {e.visit.place}</p>}
                          </div>
                        </div>
                      ) : (<>
                        <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:9}}>
                          <CalendarClock size={16} color={C.orangeD}/>
                          <p style={{fontSize:13,fontWeight:800,margin:0,color:C.orangeD}}>
                            Choose a visit time</p>
                        </div>
                        {e.visit.place && <p style={{fontSize:12,color:C.body,margin:"0 0 9px"}}>
                          At {e.visit.place}</p>}
                        <div style={{display:"flex",flexDirection:"column",gap:7}}>
                          {e.visit.slots.map((sl,i)=>(
                            <button key={i} className="pm-press"
                              onClick={()=>onUpdate(e.id,{
                                visit:{...e.visit,chosen:i,confirmedAt:new Date().toISOString()},
                                timeline:[...(e.timeline||[]),{stage:"visit",
                                  at:new Date().toISOString(),
                                  note:`Adopter chose ${sl.date}${sl.time?" at "+sl.time:""}`,
                                  by:"adopter"}]})}
                              style={{display:"flex",justifyContent:"space-between",
                                alignItems:"center",gap:10,background:"#fff",
                                border:`1px solid ${C.lineD}`,borderRadius:9,padding:"11px 13px",
                                cursor:"pointer",fontFamily:FONT,fontSize:13.5,fontWeight:600,
                                color:C.ink}}>
                              <span>{new Date(sl.date+"T00:00").toLocaleDateString("en-ZA",
                                {weekday:"short",day:"numeric",month:"short"})}
                                {sl.time?` · ${sl.time}`:""}</span>
                              <ArrowRight size={15} color={C.orangeD}/>
                            </button>))}
                        </div>
                      </>)}
                    </div>)}

                  {stage==="paperwork" && !closed && (
                    <div>
                      <div style={{display:"flex",justifyContent:"space-between",gap:10,
                        alignItems:"center",marginBottom:7}}>
                        <span style={{fontSize:12.5,fontWeight:700}}>Your adoption form</span>
                        <span style={{fontSize:12.5,fontWeight:800,
                          color:e.formStatus==="submitted"?C.green:C.orangeD}}>
                          {formProgress(e.form,e.agreed)}%</span>
                      </div>
                      <div style={{height:5,background:C.line,borderRadius:3,overflow:"hidden",
                        marginBottom:11}}>
                        <div style={{width:`${formProgress(e.form,e.agreed)}%`,height:"100%",
                          background:e.formStatus==="submitted"?C.green:C.orange,
                          transition:"width .4s"}}/></div>
                      {e.formStatus==="submitted"
                        ? <Tag tone="green" icon={Check}>Form submitted</Tag>
                        : <Btn sm full onClick={()=>onOpenForm(e.id)}>
                            <IconRow icon={ArrowRight}>
                              {formProgress(e.form,e.agreed)>0?"Continue your form":"Start your form"}
                            </IconRow></Btn>}

                      <div style={{marginTop:12}}>
                        <SignatureBlock role="adopter" sig={(e.signatures||{}).adopter}
                          expectedName={e.adopterName}
                          readOnly={e.formStatus!=="submitted"}
                          onSign={sg=>onUpdate(e.id,{signatures:{...(e.signatures||{}),adopter:sg},
                            timeline:[...(e.timeline||[]),{stage:"paperwork",
                              at:new Date().toISOString(),note:"Adopter signed the agreement",
                              by:"adopter"}]})}/>
                      </div>
                      {(e.signatures||{}).shelter && (
                        <div style={{marginTop:10}}>
                          <SignatureBlock role="shelter" sig={(e.signatures||{}).shelter} readOnly/>
                        </div>)}
                    </div>)}

                  {stage==="checks" && !closed && (
                    <div style={{background:C.wash,border:`1px solid ${C.line}`,borderRadius:11,
                      padding:"12px 14px",marginBottom:11}}>
                      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                        <ClipboardCheck size={15} color={C.orange}/>
                        <p style={{fontSize:12.5,fontWeight:800,margin:0}}>Shelter checks in progress</p>
                      </div>
                      {POLICY_CHECKS.map(c=>{
                        const v=(e.checks||{})[c.k]||{};
                        return (
                          <div key={c.k} style={{display:"flex",gap:8,alignItems:"center",
                            marginBottom:5}}>
                            {v.done ? <Check size={13} color={C.green}/>
                                    : <span style={{width:13,height:13,borderRadius:7,
                                        border:`1.5px solid ${C.lineD}`,flexShrink:0}}/>}
                            <span style={{fontSize:12.5,color:v.done?C.body:C.mute}}>
                              {c.label}{v.date?` · ${v.date}`:""}</span>
                          </div>);
                      })}
                    </div>)}

                  {!closed && (
                    <div style={{marginTop:11}}>
                      <Chat enq={e} as="adopter" compact
                        onSend={t=>onUpdate(e.id,{messages:[...(e.messages||[]),
                          {from:"adopter",text:t,at:new Date().toISOString()}]})}/>
                    </div>)}

                  {e.shelterNote && (
                    <p style={{fontSize:12.5,color:C.body,margin:"10px 0 0",lineHeight:1.5,
                      paddingTop:10,borderTop:`1px solid ${C.line}`}}>
                      <strong>{e.shelter.split(" ")[0]}:</strong> {e.shelterNote}</p>)}
                </div>);
            })}
        </section>
      </div>
    </div>);
}

/* ── chat thread, used by both sides ──────────────────────────── */
function Chat({enq,as,onSend,compact}) {
  const [text,setText] = useState("");
  const msgs = enq.messages || [];
  const endRef = useRef(null);
  useEffect(()=>{
    const el = endRef.current;
    if (el && typeof el.scrollIntoView === "function") {
      try { el.scrollIntoView({block:"nearest"}); } catch (e) { /* not supported */ }
    }
  },[msgs.length]);
  const send = () => { if(!text.trim()) return; onSend(text.trim()); setText(""); };
  const other = as==="shelter" ? enq.adopterName : enq.shelter;
  return (
    <div style={{border:`1px solid ${C.line}`,borderRadius:12,background:"#fff",overflow:"hidden"}}>
      <div style={{padding:"10px 13px",borderBottom:`1px solid ${C.line}`,display:"flex",
        alignItems:"center",gap:8,background:C.wash}}>
        <MessageSquare size={15} color={C.orange}/>
        <span style={{fontSize:12.5,fontWeight:800}}>Messages with {other}</span>
        {msgs.length>0 && <span style={{fontSize:11,color:C.mute}}>{msgs.length}</span>}
      </div>
      <div style={{maxHeight:compact?190:240,overflowY:"auto",padding:"12px 13px"}}>
        {msgs.length===0 ? (
          <p style={{fontSize:12.5,color:C.mute,margin:0,textAlign:"center",padding:"14px 0"}}>
            No messages yet. Anything agreed here stays attached to the enquiry.</p>
        ) : msgs.map((m,i)=>{
          const mine = m.from===as;
          return (
            <div key={i} style={{display:"flex",justifyContent:mine?"flex-end":"flex-start",
              marginBottom:9}}>
              <div style={{maxWidth:"78%"}}>
                <div style={{background:mine?C.orange:C.wash,color:mine?"#fff":C.ink,
                  border:mine?"none":`1px solid ${C.line}`,borderRadius:12,
                  borderBottomRightRadius:mine?4:12,borderBottomLeftRadius:mine?12:4,
                  padding:"9px 12px",fontSize:13,lineHeight:1.5,wordBreak:"break-word"}}>
                  {m.text}</div>
                <p style={{fontSize:10.5,color:C.faint,margin:"3px 2px 0",
                  textAlign:mine?"right":"left"}}>
                  {mine?"You":m.from==="shelter"?enq.shelter.split(" ")[0]:enq.adopterName.split(" ")[0]}
                  {" · "}
                  {new Date(m.at).toLocaleString("en-ZA",{day:"numeric",month:"short",
                    hour:"2-digit",minute:"2-digit"})}</p>
              </div>
            </div>);
        })}
        <div ref={endRef}/>
      </div>
      <div style={{display:"flex",gap:7,padding:"10px 11px",borderTop:`1px solid ${C.line}`}}>
        <input value={text} onChange={e=>setText(e.target.value)}
          onKeyDown={e=>{ if(e.key==="Enter"){ e.preventDefault(); send(); } }}
          placeholder="Write a message…"
          style={{...inp,padding:"9px 12px",fontSize:13}}/>
        <Btn sm onClick={send} disabled={!text.trim()}
          style={{padding:"9px 13px"}}><Send size={14}/></Btn>
      </div>
    </div>
  );
}

/* ── electronic signature ─────────────────────────────────────
   A typed name plus an explicit declaration. South Africa's ECT
   Act recognises this form of signature for an agreement like
   this; it is not an advanced electronic signature. */
function SignatureBlock({sig,role,expectedName,onSign,readOnly}) {
  const [typed,setTyped] = useState("");
  const [ticked,setTicked] = useState(false);
  const [err,setErr] = useState("");
  if (sig && sig.name) return (
    <div style={{border:`1px solid ${C.greenB}`,background:C.greenT,borderRadius:11,
      padding:"13px 15px"}}>
      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
        <Check size={15} color={C.green}/>
        <span style={{fontSize:12,fontWeight:800,color:C.green,letterSpacing:".05em",
          textTransform:"uppercase"}}>Signed by the {role}</span>
      </div>
      <p style={{fontFamily:'"Segoe Script","Bradley Hand",cursive',fontSize:22,
        margin:"0 0 4px",color:C.ink}}>{sig.name}</p>
      <p style={{fontSize:11.5,color:C.mute,margin:0}}>
        {new Date(sig.at).toLocaleString("en-ZA",{dateStyle:"medium",timeStyle:"short"})}
        {sig.ref?` · ref ${sig.ref}`:""}</p>
    </div>);
  if (readOnly) return (
    <div style={{border:`1px dashed ${C.lineD}`,borderRadius:11,padding:"13px 15px"}}>
      <p style={{fontSize:12.5,color:C.mute,margin:0}}>
        Awaiting the {role}'s signature.</p></div>);
  return (
    <div style={{border:`1px solid ${C.lineD}`,borderRadius:11,padding:"13px 15px"}}>
      <p style={{fontSize:12,fontWeight:800,color:C.body,letterSpacing:".05em",
        textTransform:"uppercase",margin:"0 0 9px"}}>Sign as the {role}</p>
      <input value={typed} onChange={e=>{setTyped(e.target.value);setErr("");}}
        placeholder="Type your full name"
        style={{...inp,padding:"10px 12px",marginBottom:10,
          fontFamily:'"Segoe Script","Bradley Hand",cursive',fontSize:18}}/>
      <button onClick={()=>setTicked(!ticked)}
        style={{display:"flex",width:"100%",gap:10,alignItems:"flex-start",textAlign:"left",
          background:"none",border:"none",padding:0,cursor:"pointer",marginBottom:11,
          fontFamily:FONT}}>
        <span style={{width:18,height:18,borderRadius:5,flexShrink:0,marginTop:1,
          display:"flex",alignItems:"center",justifyContent:"center",transition:"all .18s",
          background:ticked?C.green:"#fff",border:`1.5px solid ${ticked?C.green:C.lineD}`}}>
          {ticked && <Check size={11} color="#fff" strokeWidth={3.5}/>}</span>
        <span style={{fontSize:12.5,color:C.body,lineHeight:1.5}}>
          By typing my name I intend this to be my signature on this adoption agreement,
          and I understand it is legally binding.</span>
      </button>
      {err && <p style={{fontSize:12,color:C.red,margin:"0 0 9px",fontWeight:600}}>{err}</p>}
      <Btn sm onClick={()=>{
        if (!typed.trim()) return setErr("Type your full name to sign.");
        if (expectedName && typed.trim().toLowerCase()!==expectedName.trim().toLowerCase())
          return setErr(`Please type your name exactly as it appears: ${expectedName}`);
        if (!ticked) return setErr("Tick the declaration to confirm your intent.");
        onSign({name:typed.trim(),at:new Date().toISOString(),
          ref:"PM-"+Date.now().toString(36).toUpperCase().slice(-6)});
      }}><IconRow icon={PenLine}>Sign</IconRow></Btn>
      <p style={{fontSize:10.5,color:C.faint,margin:"9px 0 0",lineHeight:1.5}}>
        Recognised as an electronic signature under South Africa's ECT Act. Not an advanced
        electronic signature.</p>
    </div>);
}

/* ── stage tracker, shared by both sides ──────────────────────── */
function StageTracker({stage,closed,compact}) {
  const idx = closed ? -1 : stageIndex(stage);
  if (closed) return (
    <div style={{display:"flex",alignItems:"center",gap:9,background:C.wash,
      border:`1px solid ${C.line}`,borderRadius:10,padding:"10px 13px"}}>
      <X size={15} color={C.mute}/>
      <span style={{fontSize:13,fontWeight:700,color:C.body}}>Enquiry closed</span>
    </div>);
  return (
    <div style={{display:"flex",alignItems:"flex-start",width:"100%"}}>
      {STAGES.map((st,i)=>{
        const done = i<idx, now = i===idx;
        return (
          <div key={st.k} style={{display:"flex",alignItems:"flex-start",
            flex:i<STAGES.length-1?1:"0 0 auto",minWidth:0}}>
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:5,minWidth:0}}>
              <span style={{width:compact?20:24,height:compact?20:24,borderRadius:12,flexShrink:0,
                display:"flex",alignItems:"center",justifyContent:"center",
                fontSize:compact?9.5:10.5,fontWeight:800,transition:"all .3s",
                background:done?C.green:now?C.orange:C.line,
                color:done||now?"#fff":C.faint,
                boxShadow:now?`0 0 0 4px ${C.orangeT}`:"none"}}>
                {done ? <Check size={compact?10:12} strokeWidth={3.5}/> : i+1}</span>
              {!compact && <span style={{fontSize:10,fontWeight:now?800:600,textAlign:"center",
                color:now?C.orangeD:done?C.green:C.faint,lineHeight:1.25,maxWidth:66}}>
                {st.short}</span>}
            </div>
            {i<STAGES.length-1 && <span style={{flex:1,height:2,marginTop:compact?9:11,minWidth:10,
              background:done?C.green:C.line,transition:"background .3s"}}/>}
          </div>);
      })}
    </div>
  );
}

/* ── adoption form ────────────────────────────────────────────── */
function AdoptionForm({enq,onSave,onSubmit,onCancel,readOnly,asShelter}) {
  const narrow = useNarrow();
  const [form,setForm] = useState(()=>({...prefillForm(enq),...(enq.form||{})}));
  const [agreed,setAgreed] = useState(enq.agreed||{});
  const [sec,setSec] = useState(0);
  const [err,setErr] = useState("");
  const pre = prefillForm(enq);
  const pct = formProgress(form,agreed);
  const prefilledCount = Object.keys(pre).filter(k=>pre[k]).length;
  const set = (k,v)=>{ setForm(f=>({...f,[k]:v})); setErr(""); };
  const S = FORM_SECTIONS[sec];
  const isLast = sec===FORM_SECTIONS.length;

  function next() {
    if (!isLast) {
      const missing = S.fields.filter(f=>!String(form[f.k]||"").trim());
      if (missing.length) return setErr(`Still to complete: ${missing.map(m=>m.label).join(", ")}`);
      setSec(sec+1); setErr(""); onSave && onSave({form,agreed}); return;
    }
    if (AGREEMENTS.some(a=>!agreed[a.k])) return setErr("Please tick every declaration before submitting.");
    onSubmit({form,agreed});
  }

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,
        marginBottom:14,flexWrap:"wrap"}}>
        <div>
          <p style={{fontSize:16,fontWeight:800,margin:0,letterSpacing:"-.02em"}}>
            Adoption form · {enq.animalName}</p>
          <p style={{fontSize:12.5,color:C.mute,margin:"2px 0 0"}}>
            {enq.shelter} · {enq.adopterName}</p>
        </div>
        <div style={{textAlign:"right"}}>
          <p style={{fontSize:19,fontWeight:800,margin:0,color:pct===100?C.green:C.orangeD}}>{pct}%</p>
          <p style={{fontSize:11,color:C.mute,margin:0}}>complete</p>
        </div>
      </div>

      <div style={{height:5,background:C.line,borderRadius:3,overflow:"hidden",marginBottom:16}}>
        <div style={{width:`${pct}%`,height:"100%",background:pct===100?C.green:C.orange,
          borderRadius:3,transition:"width .4s cubic-bezier(.2,.8,.2,1)"}}/>
      </div>

      {prefilledCount>0 && sec===0 && (
        <div className="pm-scale" style={{background:C.greenT,border:`1px solid ${C.greenB}`,
          borderRadius:11,padding:"12px 14px",marginBottom:16,display:"flex",gap:10}}>
          <Sparkles size={16} color={C.green} style={{flexShrink:0,marginTop:1}}/>
          <p style={{fontSize:13,color:C.body,margin:0,lineHeight:1.55}}>
            <strong style={{color:C.green}}>{prefilledCount} answers carried over</strong> from the
            readiness assessment, so {asShelter?"the adopter":"you"} will not be asked the same
            questions twice. Anything marked green came from there — check it and change it if needed.
          </p>
        </div>)}

      <div style={{display:"flex",gap:5,marginBottom:16,flexWrap:"wrap"}}>
        {[...FORM_SECTIONS.map(x=>x.title),"Declarations"].map((t,i)=>(
          <button key={t} onClick={()=>setSec(i)} className="pm-press"
            style={{padding:"6px 11px",borderRadius:8,border:`1px solid ${sec===i?C.orange:C.line}`,
              background:sec===i?C.orangeT:"#fff",color:sec===i?C.orangeD:C.mute,
              fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:FONT}}>
            {i+1}. {t}</button>))}
      </div>

      {!isLast ? (
        <div key={sec} className="pm-up" style={{display:"grid",gap:13,
          gridTemplateColumns:narrow?"1fr":"1fr 1fr"}}>
          {S.fields.map(f=>{
            const fromLevi = f.pre && pre[f.k];
            return (
              <div key={f.k} style={{gridColumn:f.wide&&!narrow?"1 / -1":"auto"}}>
                <label style={{fontSize:12.5,fontWeight:700,color:C.body,display:"flex",
                  alignItems:"center",gap:7,marginBottom:6}}>
                  {f.label}
                  {fromLevi && <span style={{background:C.greenT,color:C.green,fontSize:9.5,
                    fontWeight:800,padding:"2px 6px",borderRadius:5}}>FROM ASSESSMENT</span>}
                </label>
                {f.opts ? (
                  <select value={form[f.k]||""} onChange={e=>set(f.k,e.target.value)} disabled={readOnly}
                    style={{...inp,padding:"10px 12px",cursor:readOnly?"default":"pointer",
                      background:readOnly?C.wash:"#fff",borderColor:fromLevi?C.greenB:C.lineD}}>
                    <option value="">Choose…</option>
                    {f.opts.map(o=><option key={o} value={o}>{o}</option>)}
                  </select>
                ) : (
                  <input value={form[f.k]||""} onChange={e=>set(f.k,e.target.value)} readOnly={readOnly}
                    style={{...inp,padding:"10px 12px",background:readOnly?C.wash:"#fff",
                      borderColor:fromLevi?C.greenB:C.lineD}}/>
                )}
              </div>);
          })}
        </div>
      ) : (
        <div key="dec" className="pm-up">
          {AGREEMENTS.map(a=>(
            <button key={a.k} disabled={readOnly}
              onClick={()=>setAgreed(g=>({...g,[a.k]:!g[a.k]}))}
              style={{display:"flex",width:"100%",gap:11,alignItems:"flex-start",textAlign:"left",
                padding:"12px 14px",marginBottom:8,borderRadius:11,
                cursor:readOnly?"default":"pointer",
                border:`1px solid ${agreed[a.k]?C.greenB:C.lineD}`,
                background:agreed[a.k]?C.greenT:"#fff",fontFamily:FONT}}>
              <span style={{width:19,height:19,borderRadius:5,flexShrink:0,marginTop:1,
                display:"flex",alignItems:"center",justifyContent:"center",transition:"all .18s",
                background:agreed[a.k]?C.green:"#fff",
                border:`1.5px solid ${agreed[a.k]?C.green:C.lineD}`}}>
                {agreed[a.k] && <Check size={12} color="#fff" strokeWidth={3.5}/>}</span>
              <span style={{fontSize:13.5,color:C.body,lineHeight:1.55}}>{a.text}</span>
            </button>))}
          <p style={{fontSize:11.5,color:C.mute,lineHeight:1.55,margin:"12px 0 0"}}>
            Submitting sends this to {enq.shelter} for review. The shelter runs its own approval
            process — PawMatch does not approve adoptions.
          </p>
        </div>
      )}

      {err && <div style={{background:C.redT,border:"1px solid #F7C4B0",borderRadius:9,
        padding:"10px 13px",marginTop:14,display:"flex",gap:8}}>
        <AlertCircle size={15} color={C.red} style={{flexShrink:0,marginTop:1}}/>
        <span style={{fontSize:12.5,color:C.red}}>{err}</span></div>}

      {!readOnly && (
        <div style={{display:"flex",gap:9,marginTop:18,flexWrap:"wrap"}}>
          {sec>0 && <Btn kind="quiet" onClick={()=>{setSec(sec-1);setErr("");}}>Back</Btn>}
          <Btn onClick={next} kind={isLast?"green":"primary"}>
            {isLast?"Submit to the shelter":"Save and continue"}</Btn>
          {onCancel && <Btn kind="ghost" onClick={()=>{onSave&&onSave({form,agreed});onCancel();}}>
            Save and close</Btn>}
        </div>)}
    </div>
  );
}

/* ── post-adoption journey ────────────────────────────────────── */
function Journey({e,onUpdate}) {
  const [openCheck,setOpenCheck] = useState(null);
  const [score,setScore] = useState(4);
  const [concern,setConcern] = useState(false);
  const [note,setNote] = useState("");
  const day = daysSince(e.adoptedAt, e.demoOffset||0);
  const checkins = e.checkins||{};
  const redeemed = e.redeemed||[];
  const flagged = Object.values(checkins).some(c=>c&&c.concern);

  function submit(k) {
    onUpdate(e.id,{checkins:{...checkins,[k]:{score,concern,note,at:new Date().toISOString()}}});
    if (concern && !e.referral) onUpdate(e.id,{referral:{offeredAt:new Date().toISOString(),accepted:false},
      checkins:{...checkins,[k]:{score,concern,note,at:new Date().toISOString()}}});
    setOpenCheck(null); setScore(4); setConcern(false); setNote("");
  }
  const jump = () => {
    const next = CHECKINS.find(c=>!checkins[c.k]);
    if (next) onUpdate(e.id,{demoOffset:(e.demoOffset||0)+(next.day-day)+1});
  };

  return (
    <div style={{border:`1px solid ${C.greenB}`,borderRadius:16,overflow:"hidden",marginBottom:18}}>
      <div style={{background:C.greenT,padding:"18px 20px",display:"flex",gap:12,
        alignItems:"center",flexWrap:"wrap"}}>
        <div style={{width:40,height:40,borderRadius:12,background:C.green,display:"flex",
          alignItems:"center",justifyContent:"center",flexShrink:0}}>
          <PartyPopper size={20} color="#fff"/></div>
        <div style={{flex:1,minWidth:180}}>
          <p style={{fontSize:17,fontWeight:800,margin:0}}>{e.animalName} is home</p>
          <p style={{fontSize:13,color:C.body,margin:"2px 0 0"}}>
            Day {Math.max(0,day)} · adopted from {e.shelter}</p>
        </div>
        <Btn sm kind="quiet" onClick={jump}>Skip ahead (demo)</Btn>
      </div>

      <div style={{padding:"18px 20px"}}>
        <p style={{fontSize:11.5,fontWeight:700,color:C.orangeD,letterSpacing:".06em",
          textTransform:"uppercase",margin:"0 0 10px"}}>Your starter pack</p>
        <div style={{display:"grid",gap:8,gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",
          marginBottom:20}}>
          {STARTER_PACK.map(item=>{
            const done = redeemed.includes(item.id);
            return (
              <button key={item.id}
                onClick={()=>onUpdate(e.id,{redeemed:done?redeemed.filter(x=>x!==item.id):[...redeemed,item.id]})}
                style={{display:"flex",gap:10,alignItems:"center",textAlign:"left",padding:"11px 13px",
                  borderRadius:11,border:`1px solid ${done?C.greenB:C.lineD}`,
                  background:done?C.greenT:"#fff",cursor:"pointer",fontFamily:FONT}}>
                <div style={{width:30,height:30,borderRadius:9,flexShrink:0,
                  background:done?C.green:C.orangeT,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  {done ? <Check size={15} color="#fff"/>
                        : item.id==="vet" ? <Stethoscope size={15} color={C.orange}/>
                        : <Gift size={15} color={C.orange}/>}
                </div>
                <div style={{minWidth:0}}>
                  <p style={{fontSize:13.5,fontWeight:700,margin:0,
                    textDecoration:done?"line-through":"none",color:done?C.mute:C.ink}}>{item.label}</p>
                  <p style={{fontSize:11.5,color:C.mute,margin:"1px 0 0"}}>
                    {done?"Redeemed":"Free, funded by "+item.partner}</p>
                </div>
              </button>);
          })}
        </div>

        <p style={{fontSize:11.5,fontWeight:700,color:C.orangeD,letterSpacing:".06em",
          textTransform:"uppercase",margin:"0 0 10px"}}>How it is going</p>
        {CHECKINS.map((c,i)=>{
          const doneC = checkins[c.k];
          const due = day>=c.day && !doneC;
          const locked = day<c.day && !doneC;
          const isOpen = openCheck===c.k;
          return (
            <div key={c.k} style={{display:"flex",gap:12,marginBottom:i<2?4:0}}>
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",flexShrink:0}}>
                <div style={{width:26,height:26,borderRadius:13,display:"flex",alignItems:"center",
                  justifyContent:"center",background:doneC?C.green:due?C.orange:C.line,
                  border:`2px solid ${doneC?C.green:due?C.orange:C.line}`}}>
                  {doneC ? <Check size={13} color="#fff"/>
                    : <span style={{fontSize:11,fontWeight:800,color:due?"#fff":C.faint}}>{c.day}</span>}
                </div>
                {i<2 && <div style={{width:2,flex:1,minHeight:26,
                  background:doneC?C.greenB:C.line}}/>}
              </div>
              <div style={{flex:1,minWidth:0,paddingBottom:i<2?14:0}}>
                <p style={{fontSize:14,fontWeight:700,margin:0,color:locked?C.faint:C.ink}}>
                  {c.title} check-in</p>
                <p style={{fontSize:12.5,color:locked?C.faint:C.mute,margin:"2px 0 0",lineHeight:1.45}}>
                  {doneC ? `Answered · settling ${doneC.score}/5${doneC.concern?" · concern raised":""}`
                    : locked ? `Opens on day ${c.day}` : c.blurb}
                </p>
                {due && !isOpen && (
                  <div style={{marginTop:8}}>
                    <Btn sm onClick={()=>setOpenCheck(c.k)}>Answer three questions</Btn>
                  </div>)}
                {isOpen && (
                  <div style={{marginTop:10,border:`1px solid ${C.lineD}`,borderRadius:12,padding:14}}>
                    <p style={{fontSize:13,fontWeight:700,margin:"0 0 7px"}}>
                      How is {e.animalName} settling in?</p>
                    <div style={{display:"flex",gap:6,marginBottom:14}}>
                      {[1,2,3,4,5].map(n=>(
                        <button key={n} onClick={()=>setScore(n)}
                          style={{flex:1,padding:"9px 0",borderRadius:9,cursor:"pointer",fontFamily:FONT,
                            fontSize:14,fontWeight:700,border:`1px solid ${score===n?C.orange:C.lineD}`,
                            background:score===n?C.orange:"#fff",color:score===n?"#fff":C.body}}>{n}</button>))}
                    </div>
                    <p style={{fontSize:13,fontWeight:700,margin:"0 0 7px"}}>Anything worrying you?</p>
                    <div style={{display:"flex",gap:8,marginBottom:14}}>
                      <button onClick={()=>setConcern(false)} style={{flex:1,padding:"10px",borderRadius:9,
                        cursor:"pointer",fontFamily:FONT,fontSize:13.5,fontWeight:600,
                        border:`1px solid ${!concern?C.green:C.lineD}`,
                        background:!concern?C.greenT:"#fff",color:!concern?C.green:C.body}}>
                        No, all good</button>
                      <button onClick={()=>setConcern(true)} style={{flex:1,padding:"10px",borderRadius:9,
                        cursor:"pointer",fontFamily:FONT,fontSize:13.5,fontWeight:600,
                        border:`1px solid ${concern?C.red:C.lineD}`,
                        background:concern?C.redT:"#fff",color:concern?C.red:C.body}}>
                        Yes, something is off</button>
                    </div>
                    <p style={{fontSize:13,fontWeight:700,margin:"0 0 7px"}}>Anything you need help with?</p>
                    <textarea value={note} onChange={ev=>setNote(ev.target.value)} rows={2}
                      placeholder="Optional" style={{...inp,resize:"vertical",marginBottom:12}}/>
                    <div style={{display:"flex",gap:8}}>
                      <Btn sm onClick={()=>submit(c.k)}>Send</Btn>
                      <Btn sm kind="ghost" onClick={()=>setOpenCheck(null)}>Cancel</Btn>
                    </div>
                  </div>)}
              </div>
            </div>);
        })}

        {flagged && (
          <div style={{marginTop:16,background:C.amberT,border:"1px solid #F5D9A8",
            borderRadius:12,padding:15}}>
            <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
              <AlertCircle size={17} color={C.amber} style={{flexShrink:0,marginTop:1}}/>
              <div style={{flex:1,minWidth:0}}>
                <p style={{fontSize:14,fontWeight:800,margin:"0 0 4px",color:C.amber}}>
                  A behaviourist can help with this</p>
                <p style={{fontSize:13,color:C.body,margin:"0 0 11px",lineHeight:1.55}}>
                  You flagged a concern, so your first session is free — funded by PawMatch, not by you.
                  Most issues raised this early are fixable.
                </p>
                {e.referral && e.referral.accepted
                  ? <Tag tone="green" icon={Check}>Session booked</Tag>
                  : <Btn sm onClick={()=>onUpdate(e.id,{referral:{...(e.referral||{}),accepted:true}})}>
                      Book my free session</Btn>}
              </div>
            </div>
          </div>)}
      </div>
    </div>);
}

/* ── shelter sign in / sign up ────────────────────────────────── */
function ShelterAuth({accounts,onRegister,onLogin}) {
  const [mode,setMode] = useState("in");
  const [shelter,setShelter] = useState("");
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [pw,setPw] = useState("");
  const [err,setErr] = useState("");

  const demo = accounts.find(a=>a.email==="demo@pawmatch.co.za");

  function submit() {
    setErr("");
    if (mode==="up") {
      if (!shelter) return setErr("Choose your shelter from the list.");
      if (!name.trim()) return setErr("Add your name.");
      if (!/\S+@\S+\.\S+/.test(email)) return setErr("That email doesn't look right.");
      if (pw.length<4) return setErr("Use at least four characters.");
      if (accounts.some(a=>a.email===email.toLowerCase())) return setErr("That email is already registered.");
      const s = SHELTERS.find(x=>x.name===shelter);
      onRegister({shelter,contact:name.trim(),email:email.toLowerCase(),pw,
        city:s?s.city:"",province:s?s.province:"",joined:new Date().toISOString().slice(0,10)});
    } else {
      const acc = accounts.find(a=>a.email===email.trim().toLowerCase());
      if (!acc) return setErr("No account with that email. Create one instead.");
      if (acc.pw!==pw) return setErr("Wrong password.");
      onLogin(acc.email);
    }
  }

  function makeDemo() {
    onRegister({shelter:DEMO_SHELTER,contact:"Demo Manager",
      email:"demo@pawmatch.co.za",pw:"pawmatch",city:"Sample listings",province:"",
      joined:new Date().toISOString().slice(0,10)});
  }

  return (
    <div style={{maxWidth:460,margin:"20px auto"}}>
      <div style={{textAlign:"center",marginBottom:24}}>
        <div style={{width:52,height:52,borderRadius:14,background:C.orangeT,display:"flex",
          alignItems:"center",justifyContent:"center",margin:"0 auto 14px"}}>
          <Building2 size={26} color={C.orange}/></div>
        <h1 style={{fontSize:27,fontWeight:800,margin:"0 0 6px",letterSpacing:"-.03em"}}>
          {mode==="in"?"Shelter sign in":"Register your shelter"}</h1>
        <p style={{fontSize:14.5,color:C.mute,margin:0}}>
          {mode==="in"?"Manage your listings and see enquiries.":"Free, permanently. No card, no contract."}</p>
      </div>

      <div style={{border:`1px solid ${C.line}`,borderRadius:16,padding:22}}>
        {mode==="up" && (<>
          <Field label="Your shelter or rescue" hint="Not listed? Search anyway and use your own name.">
            <ShelterPicker value={shelter} onChange={setShelter}/>
          </Field>
          <Field label="Your name">
            <input value={name} onChange={e=>setName(e.target.value)}
              placeholder="Who manages the listings" style={inp}/>
          </Field>
        </>)}
        <Field label="Email">
          <input value={email} onChange={e=>setEmail(e.target.value)} type="email"
            placeholder="you@shelter.co.za" style={inp}/>
        </Field>
        <Field label="Password">
          <input value={pw} onChange={e=>setPw(e.target.value)} type="password"
            placeholder="At least four characters" style={inp}/>
        </Field>
        {err && <div style={{background:C.redT,border:"1px solid #F7C4B0",borderRadius:9,
          padding:"10px 13px",marginBottom:13,display:"flex",gap:8}}>
          <AlertCircle size={15} color={C.red} style={{flexShrink:0,marginTop:1}}/>
          <span style={{fontSize:13,color:C.red}}>{err}</span></div>}
        <Btn full onClick={submit}>{mode==="in"?"Sign in":"Create account"}</Btn>
        <p style={{textAlign:"center",fontSize:13.5,color:C.mute,margin:"14px 0 0"}}>
          {mode==="in"?"New here? ":"Already registered? "}
          <button onClick={()=>{setMode(mode==="in"?"up":"in");setErr("");}}
            style={{background:"none",border:"none",color:C.orangeD,fontWeight:700,cursor:"pointer",
              fontSize:13.5,padding:0,fontFamily:FONT}}>
            {mode==="in"?"Register your shelter":"Sign in"}</button>
        </p>
      </div>

      <div style={{background:C.wash,border:`1px solid ${C.line}`,borderRadius:14,padding:18,marginTop:16}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
          <Lock size={15} color={C.mute}/>
          <span style={{fontSize:13.5,fontWeight:700}}>Demo account</span>
        </div>
        {demo ? (<>
          <p style={{fontSize:13,color:C.body,margin:"0 0 10px",lineHeight:1.55}}>
            Sign in with <strong>demo@pawmatch.co.za</strong> and password <strong>pawmatch</strong> to
            see the shelter view as <strong>{DEMO_SHELTER}</strong>, which owns all the sample animals.
          </p>
          <Btn sm kind="quiet" onClick={()=>onLogin("demo@pawmatch.co.za")}>Sign in as the demo shelter</Btn>
        </>) : (<>
          <p style={{fontSize:13,color:C.body,margin:"0 0 10px",lineHeight:1.55}}>
            Creates <strong>{DEMO_SHELTER}</strong> — the account that owns every sample animal, kept
            separate from any real shelter you register.
          </p>
          <Btn sm kind="quiet" onClick={makeDemo}>Create the demo shelter</Btn>
        </>)}
        <p style={{fontSize:11.5,color:C.faint,margin:"11px 0 0",lineHeight:1.5}}>
          Demo only — passwords are stored in plain text and there is no real security. Do not reuse a real password.
        </p>
      </div>
    </div>);
}

/* ── shelter admin ────────────────────────────────────────────── */
function EnquiryInbox({me,enquiries,onUpdate,onAdopted}) {
  const narrow = useNarrow();
  const [openId,setOpenId] = useState(null);
  const [formFor,setFormFor] = useState(null);
  const [visitDraft,setVisitDraft] = useState({place:"",slots:[{date:"",time:""}]});
  const [closeDraft,setCloseDraft] = useState("");

  const mine = enquiries.filter(e=>e.shelter===me.shelter)
    .sort((x,y)=>new Date(y.sentAt)-new Date(x.sentAt));
  const needsMe = mine.filter(e=>!e.closed && e.stage!=="adopted" &&
    ["sent","visit","decision","paperwork"].includes(e.stage||"sent") );

  const log = (e,stage,note) => onUpdate(e.id,{
    stage, timeline:[...(e.timeline||[]),{stage,at:new Date().toISOString(),note,by:"shelter"}]});

  if (mine.length===0) return (
    <div style={{border:`1px dashed ${C.lineD}`,borderRadius:14,padding:"26px 20px",
      textAlign:"center",marginBottom:22}}>
      <Inbox size={20} color={C.faint} style={{margin:"0 auto 9px",display:"block"}}/>
      <p style={{fontSize:15,fontWeight:700,margin:"0 0 4px"}}>No enquiries yet</p>
      <p style={{fontSize:13.5,color:C.mute,margin:0}}>
        When someone enquires about one of your animals it lands here, with their readiness summary attached.
      </p>
    </div>);

  if (formFor) {
    const e = mine.find(x=>x.id===formFor);
    if (e) return (
      <div style={{border:`1px solid ${C.orangeB}`,borderRadius:16,padding:narrow?18:22,
        marginBottom:22}}>
        <button onClick={()=>setFormFor(null)} style={{display:"flex",alignItems:"center",gap:6,
          background:"none",border:"none",color:C.orangeD,cursor:"pointer",fontSize:13.5,
          fontWeight:700,padding:0,marginBottom:16,fontFamily:FONT}}>
          <ArrowLeft size={15}/> Back to enquiries</button>
        <AdoptionForm enq={e} asShelter readOnly={e.formStatus==="submitted"||e.stage==="adopted"}
          onSave={d=>onUpdate(e.id,{form:d.form,agreed:d.agreed})}
          onSubmit={d=>{ onUpdate(e.id,{form:d.form,agreed:d.agreed,formStatus:"submitted"});
            log(e,"paperwork","Form completed with the shelter"); setFormFor(null); }}
          onCancel={()=>setFormFor(null)}/>
      </div>);
  }

  return (
    <div style={{marginBottom:24}}>
      <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:12,flexWrap:"wrap"}}>
        <h2 style={{fontSize:19,fontWeight:800,margin:0,letterSpacing:"-.02em"}}>Adoption pipeline</h2>
        {needsMe.length>0 && <Tag tone="orange">{needsMe.length} waiting on you</Tag>}
      </div>

      {mine.map(e=>{
        const stage = e.stage || "sent";
        const open = openId===e.id;
        const closed = Boolean(e.closed);
        const idx = stageIndex(stage);
        const tone = closed?"grey":stage==="adopted"?"green":
          ["sent","visit","decision","paperwork"].includes(stage)?"amber":"orange";
        const label = closed?"Closed":STAGES[idx].label;

        return (
          <div key={e.id} style={{border:`1px solid ${!closed&&stage==="sent"?C.orangeB:C.line}`,
            borderRadius:14,marginBottom:10,background:"#fff",overflow:"hidden"}}>
            <button onClick={()=>setOpenId(open?null:e.id)} className="pm-press"
              style={{display:"flex",width:"100%",gap:13,padding:14,border:"none",background:"#fff",
                cursor:"pointer",textAlign:"left",alignItems:"center",fontFamily:FONT}}>
              <div style={{width:38,height:38,borderRadius:11,flexShrink:0,
                background:closed?C.wash:stage==="adopted"?C.greenT:C.orangeT,
                display:"flex",alignItems:"center",justifyContent:"center"}}>
                {stage==="adopted" ? <HeartHandshake size={17} color={C.green}/>
                  : <Inbox size={17} color={closed?C.mute:C.orange}/>}</div>
              <div style={{flex:1,minWidth:0}}>
                <p style={{fontSize:15,fontWeight:700,margin:0}}>
                  {e.adopterName} · {e.animalName}</p>
                <p style={{fontSize:12.5,color:C.mute,margin:"2px 0 0"}}>
                  {e.adopterContact} · {daysSince(e.sentAt)===0?"today":daysSince(e.sentAt)+" days ago"}
                </p>
              </div>
              <Tag tone={tone}>{label}</Tag>
              <ChevronRight size={16} color={C.faint} className="pm-chev"
                style={{transform:open?"rotate(90deg)":"none",flexShrink:0}}/>
            </button>

            {open && (
              <div className="pm-in" style={{borderTop:`1px solid ${C.line}`,padding:16,
                background:C.wash}}>
                <div style={{background:"#fff",border:`1px solid ${C.line}`,borderRadius:12,
                  padding:"16px 14px",marginBottom:14}}>
                  <StageTracker stage={stage} closed={closed}/>
                </div>

                {/* readiness summary */}
                {e.snapshot ? (
                  <div style={{marginBottom:14}}>
                    <p style={{fontSize:11,fontWeight:800,color:C.green,letterSpacing:".07em",
                      textTransform:"uppercase",margin:"0 0 7px"}}>Readiness summary</p>
                    <p style={{fontSize:13.5,lineHeight:1.6,margin:"0 0 10px"}}>{e.snapshot.summary}</p>
                    <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                      <Tag tone="green">{e.snapshot.home}</Tag>
                      <Tag tone="green">{e.snapshot.garden==="none"?"no garden":e.snapshot.garden+" garden"}</Tag>
                      <Tag tone="green">{e.snapshot.hoursAlone}h alone</Tag>
                      <Tag tone="green">activity {e.snapshot.activity}/5</Tag>
                      <Tag tone="green">experience {e.snapshot.experience}/3</Tag>
                      {e.snapshot.kids && <Tag tone="amber">children at home</Tag>}
                      {e.snapshot.pets!=="none" && <Tag tone="amber">has a {e.snapshot.pets}</Tag>}
                    </div>
                  </div>
                ) : (
                  <div style={{background:C.amberT,border:"1px solid #F5D9A8",borderRadius:10,
                    padding:"11px 14px",marginBottom:14}}>
                    <p style={{fontSize:13,color:C.amber,margin:0}}>
                      No assessment completed, so there is no readiness summary. You will need to ask the basics.
                    </p></div>)}

                {/* visit details once set */}
                {e.visit && (e.visit.slots||[]).length>0 && (
                  <div style={{background:"#fff",border:`1px solid ${C.line}`,borderRadius:11,
                    padding:"12px 14px",marginBottom:14,display:"flex",gap:10,alignItems:"flex-start"}}>
                    <CalendarCheck size={17} color={e.visit.chosen!=null?C.green:C.orange}
                      style={{flexShrink:0,marginTop:1}}/>
                    <div style={{minWidth:0}}>
                      {e.visit.chosen!=null ? (<>
                        <p style={{fontSize:13.5,fontWeight:700,margin:0}}>
                          Visit booked · {e.visit.slots[e.visit.chosen].date}
                          {e.visit.slots[e.visit.chosen].time?` at ${e.visit.slots[e.visit.chosen].time}`:""}</p>
                        {e.visit.place && <p style={{fontSize:12.5,color:C.mute,margin:"2px 0 0"}}>
                          {e.visit.place}</p>}
                      </>) : (<>
                        <p style={{fontSize:13.5,fontWeight:700,margin:"0 0 4px"}}>
                          {e.visit.slots.length} time{e.visit.slots.length===1?"":"s"} offered,
                          awaiting a choice</p>
                        {e.visit.slots.map((sl,i)=>(
                          <p key={i} style={{fontSize:12.5,color:C.mute,margin:"1px 0 0"}}>
                            {sl.date}{sl.time?` at ${sl.time}`:""}</p>))}
                      </>)}
                    </div>
                  </div>)}

                {/* stage actions */}
                {closed ? (
                  <p style={{fontSize:13,color:C.mute,margin:0}}>
                    Closed{e.closedReason?` — ${e.closedReason}`:""}.</p>
                ) : stage==="sent" ? (
                  <Actions>
                    <Btn sm onClick={()=>log(e,"responded","Shelter made contact")}>
                      <IconRow icon={Phone}>I have contacted them</IconRow></Btn>
                    <CloseBtn onClose={r=>onUpdate(e.id,{closed:true,closedReason:r,
                      timeline:[...(e.timeline||[]),{stage:"closed",at:new Date().toISOString(),note:r,by:"shelter"}]})}
                      draft={closeDraft} setDraft={setCloseDraft}/>
                  </Actions>
                ) : stage==="responded" ? (
                  <div>
                    <p style={{fontSize:13,fontWeight:700,margin:"0 0 3px"}}>
                      Offer visit times</p>
                    <p style={{fontSize:12.5,color:C.mute,margin:"0 0 11px",lineHeight:1.5}}>
                      Give two or three options. The adopter picks the one that suits them.</p>
                    {(visitDraft.slots||[{date:"",time:""}]).map((sl,si)=>(
                      <div key={si} style={{display:"grid",gap:8,marginBottom:8,
                        gridTemplateColumns:narrow?"1fr 1fr":"1fr 1fr auto"}}>
                        <input type="date" value={sl.date}
                          onChange={ev=>{const n=[...(visitDraft.slots||[{date:"",time:""}])];
                            n[si]={...n[si],date:ev.target.value};
                            setVisitDraft({...visitDraft,slots:n});}}
                          style={{...inp,padding:"9px 11px",fontSize:13}}/>
                        <input type="time" value={sl.time}
                          onChange={ev=>{const n=[...(visitDraft.slots||[{date:"",time:""}])];
                            n[si]={...n[si],time:ev.target.value};
                            setVisitDraft({...visitDraft,slots:n});}}
                          style={{...inp,padding:"9px 11px",fontSize:13}}/>
                        {!narrow && si>0 && (
                          <button onClick={()=>{const n=(visitDraft.slots||[]).filter((_,i)=>i!==si);
                            setVisitDraft({...visitDraft,slots:n});}}
                            style={{border:`1px solid ${C.lineD}`,background:"#fff",borderRadius:9,
                              padding:"0 10px",cursor:"pointer"}}>
                            <X size={14} color={C.mute}/></button>)}
                      </div>))}
                    {(visitDraft.slots||[{}]).length<3 && (
                      <Btn sm kind="ghost" onClick={()=>setVisitDraft({...visitDraft,
                        slots:[...(visitDraft.slots||[{date:"",time:""}]),{date:"",time:""}]})}>
                        <IconRow icon={Plus}>Add another time</IconRow></Btn>)}
                    <input placeholder="Where — e.g. the shelter, Reuven"
                      value={visitDraft.place}
                      onChange={ev=>setVisitDraft({...visitDraft,place:ev.target.value})}
                      style={{...inp,padding:"9px 11px",fontSize:13,margin:"10px 0 12px"}}/>
                    <Actions>
                      <Btn sm disabled={!(visitDraft.slots||[]).some(x=>x.date)} onClick={()=>{
                        const slots=(visitDraft.slots||[]).filter(x=>x.date);
                        onUpdate(e.id,{visit:{slots,place:visitDraft.place,chosen:null,
                          proposedAt:new Date().toISOString()},stage:"visit",
                          timeline:[...(e.timeline||[]),{stage:"visit",at:new Date().toISOString(),
                            note:`${slots.length} visit time${slots.length===1?"":"s"} offered`,by:"shelter"}]});
                        setVisitDraft({date:"",time:"",place:"",slots:[{date:"",time:""}]});
                      }}><IconRow icon={CalendarClock}>Send these times</IconRow></Btn>
                      <CloseBtn onClose={r=>onUpdate(e.id,{closed:true,closedReason:r})}
                        draft={closeDraft} setDraft={setCloseDraft}/>
                    </Actions>
                  </div>
                ) : stage==="visit" ? (
                  <div>
                    {e.visit && e.visit.chosen==null ? (
                      <p style={{fontSize:13,color:C.mute,margin:"0 0 11px"}}>
                        Waiting for {e.adopterName.split(" ")[0]} to pick one of your times.</p>
                    ) : (
                      <p style={{fontSize:13,color:C.body,margin:"0 0 11px",fontWeight:600}}>
                        Booked. Mark it done once you have met.</p>)}
                    <Actions>
                      <Btn sm disabled={!e.visit||e.visit.chosen==null}
                        onClick={()=>log(e,"decision","Visit completed")}>
                        <IconRow icon={Check}>The visit happened</IconRow></Btn>
                      <CloseBtn onClose={r=>onUpdate(e.id,{closed:true,closedReason:r})}
                        draft={closeDraft} setDraft={setCloseDraft}/>
                    </Actions>
                  </div>
                ) : stage==="decision" ? (
                  <div>
                    <p style={{fontSize:13,fontWeight:700,margin:"0 0 9px"}}>
                      Are both sides happy to proceed?</p>
                    <Actions>
                      <Btn sm kind="green" onClick={()=>log(e,"checks","Proceeding to checks")}>
                        <IconRow icon={ArrowRight}>Yes, start the checks</IconRow></Btn>
                      <CloseBtn label="Not proceeding"
                        onClose={r=>onUpdate(e.id,{closed:true,closedReason:r})}
                        draft={closeDraft} setDraft={setCloseDraft}/>
                    </Actions>
                  </div>
                ) : stage==="checks" ? (
                  <div>
                    <p style={{fontSize:13,fontWeight:700,margin:"0 0 3px"}}>
                      Your shelter's checks</p>
                    <p style={{fontSize:12.5,color:C.mute,margin:"0 0 12px",lineHeight:1.5}}>
                      Record what you have done under your own adoption policy. PawMatch does not
                      approve adoptions — this is your record, kept with the enquiry.
                    </p>
                    {POLICY_CHECKS.map(c=>{
                      const v = (e.checks||{})[c.k] || {};
                      return (
                        <div key={c.k} style={{background:"#fff",border:`1px solid ${v.done?C.greenB:C.line}`,
                          borderRadius:11,padding:"11px 13px",marginBottom:8}}>
                          <button onClick={()=>onUpdate(e.id,{checks:{...(e.checks||{}),
                            [c.k]:{...v,done:!v.done,at:!v.done?new Date().toISOString():null}}})}
                            style={{display:"flex",width:"100%",gap:10,alignItems:"flex-start",
                              background:"none",border:"none",padding:0,cursor:"pointer",
                              textAlign:"left",fontFamily:FONT}}>
                            <span style={{width:18,height:18,borderRadius:5,flexShrink:0,marginTop:1,
                              display:"flex",alignItems:"center",justifyContent:"center",
                              transition:"all .18s",background:v.done?C.green:"#fff",
                              border:`1.5px solid ${v.done?C.green:C.lineD}`}}>
                              {v.done && <Check size={11} color="#fff" strokeWidth={3.5}/>}</span>
                            <span style={{flex:1,minWidth:0}}>
                              <span style={{fontSize:13.5,fontWeight:600,color:C.ink,display:"block"}}>
                                {c.label}</span>
                              {c.help && <span style={{fontSize:11.5,color:C.mute,display:"block",
                                marginTop:2}}>{c.help}</span>}
                            </span>
                          </button>
                          {c.dated && v.done && (
                            <div style={{display:"grid",gap:8,marginTop:10,
                              gridTemplateColumns:narrow?"1fr":"1fr 1.4fr"}}>
                              <input type="date" value={v.date||""}
                                onChange={ev=>onUpdate(e.id,{checks:{...(e.checks||{}),
                                  [c.k]:{...v,date:ev.target.value}}})}
                                style={{...inp,padding:"8px 10px",fontSize:12.5}}/>
                              <input placeholder="Who conducted it, and the outcome"
                                value={v.note||""}
                                onChange={ev=>onUpdate(e.id,{checks:{...(e.checks||{}),
                                  [c.k]:{...v,note:ev.target.value}}})}
                                style={{...inp,padding:"8px 10px",fontSize:12.5}}/>
                            </div>)}
                        </div>);
                    })}
                    {(() => {
                      const done = POLICY_CHECKS.filter(c=>(e.checks||{})[c.k] &&
                        (e.checks||{})[c.k].done).length;
                      const insp = (e.checks||{}).inspection;
                      const inspOk = !insp || !insp.done || Boolean(insp.date);
                      return (<>
                        <p style={{fontSize:12.5,color:C.mute,margin:"4px 0 11px"}}>
                          {done} of {POLICY_CHECKS.length} recorded
                          {!inspOk && " · add the inspection date"}</p>
                        <Actions>
                          <Btn sm kind="green" disabled={done<POLICY_CHECKS.length || !inspOk}
                            onClick={()=>{ onUpdate(e.id,{form:prefillForm(e),
                              formStatus:"adopter_draft"});
                              log(e,"paperwork","Checks complete, moving to signing"); }}>
                            <IconRow icon={ArrowRight}>Checks done, go to signing</IconRow></Btn>
                          <CloseBtn onClose={r=>onUpdate(e.id,{closed:true,closedReason:r})}
                            draft={closeDraft} setDraft={setCloseDraft}/>
                        </Actions>
                      </>);
                    })()}
                  </div>
                ) : stage==="paperwork" ? (
                  <div>
                    <div style={{background:"#fff",border:`1px solid ${C.line}`,borderRadius:11,
                      padding:"12px 14px",marginBottom:12}}>
                      <div style={{display:"flex",justifyContent:"space-between",gap:10,
                        alignItems:"center",marginBottom:8}}>
                        <span style={{fontSize:13,fontWeight:700}}>Adoption form</span>
                        <span style={{fontSize:12.5,fontWeight:800,
                          color:e.formStatus==="submitted"?C.green:C.orangeD}}>
                          {formProgress(e.form,e.agreed)}% complete</span>
                      </div>
                      <div style={{height:5,background:C.line,borderRadius:3,overflow:"hidden"}}>
                        <div style={{width:`${formProgress(e.form,e.agreed)}%`,height:"100%",
                          background:e.formStatus==="submitted"?C.green:C.orange,
                          transition:"width .4s"}}/></div>
                      <p style={{fontSize:12,color:C.mute,margin:"8px 0 0"}}>
                        {e.formStatus==="submitted"
                          ? "Submitted by the adopter and ready for your review."
                          : "The adopter can complete this from their dashboard, or you can fill it in together."}
                      </p>
                    </div>
                    <Actions>
                      <Btn sm kind="quiet" onClick={()=>setFormFor(e.id)}>
                        <IconRow icon={Eye}>
                          {e.formStatus==="submitted"?"Review the form":"Open the form"}</IconRow></Btn>
                    </Actions>

                    <div style={{display:"grid",gap:10,margin:"14px 0 12px",
                      gridTemplateColumns:narrow?"1fr":"1fr 1fr"}}>
                      <SignatureBlock role="adopter" sig={(e.signatures||{}).adopter}
                        readOnly expectedName={e.adopterName}/>
                      <SignatureBlock role="shelter" sig={(e.signatures||{}).shelter}
                        expectedName={me.contact}
                        readOnly={formProgress(e.form,e.agreed)<100 ||
                          !(e.signatures||{}).adopter}
                        onSign={sg=>onUpdate(e.id,{signatures:{...(e.signatures||{}),shelter:sg},
                          timeline:[...(e.timeline||[]),{stage:"paperwork",
                            at:new Date().toISOString(),note:"Shelter signed the agreement",
                            by:"shelter"}]})}/>
                    </div>

                    <Actions>
                      <Btn sm kind="green"
                        disabled={formProgress(e.form,e.agreed)<100 ||
                          !(e.signatures||{}).adopter || !(e.signatures||{}).shelter}
                        onClick={()=>{ onAdopted(e.animalId,true);
                          log(e,"adopted","Adoption completed"); }}>
                        <IconRow icon={HeartHandshake}>{e.animalName} went home</IconRow></Btn>
                      <CloseBtn onClose={r=>onUpdate(e.id,{closed:true,closedReason:r})}
                        draft={closeDraft} setDraft={setCloseDraft}/>
                    </Actions>
                    {(formProgress(e.form,e.agreed)<100 || !(e.signatures||{}).adopter
                      || !(e.signatures||{}).shelter) &&
                      <p style={{fontSize:11.5,color:C.mute,margin:"9px 0 0",lineHeight:1.5}}>
                        The form must be complete and both parties must sign before the adoption
                        can be marked done.</p>}
                  </div>
                ) : (
                  <div>
                    <p style={{fontSize:13.5,color:C.green,fontWeight:700,margin:"0 0 6px"}}>
                      Adopted. PawMatch now runs the day 7, 30 and 90 check-ins.</p>
                    <Btn sm kind="quiet" onClick={()=>setFormFor(e.id)}>
                      <IconRow icon={Eye}>View the signed form</IconRow></Btn>
                  </div>
                )}

                <div style={{marginTop:16}}>
                  <Chat enq={e} as="shelter" compact
                    onSend={t=>onUpdate(e.id,{messages:[...(e.messages||[]),
                      {from:"shelter",text:t,at:new Date().toISOString()}]})}/>
                </div>

                {/* audit trail */}
                {(e.timeline||[]).length>0 && (
                  <div style={{marginTop:16,paddingTop:13,borderTop:`1px solid ${C.line}`}}>
                    <p style={{fontSize:11,fontWeight:800,color:C.mute,letterSpacing:".07em",
                      textTransform:"uppercase",margin:"0 0 9px"}}>History</p>
                    {[...(e.timeline||[])].reverse().map((t,i)=>(
                      <div key={i} style={{display:"flex",gap:9,marginBottom:6,alignItems:"baseline"}}>
                        <span style={{width:5,height:5,borderRadius:3,background:C.faint,
                          flexShrink:0,marginTop:6}}/>
                        <span style={{fontSize:12.5,color:C.body,flex:1}}>{t.note}</span>
                        <span style={{fontSize:11.5,color:C.faint,whiteSpace:"nowrap"}}>
                          {new Date(t.at).toLocaleDateString("en-ZA",{day:"numeric",month:"short"})}</span>
                      </div>))}
                  </div>)}
              </div>
            )}
          </div>);
      })}
    </div>);
}

const Actions = ({children}) => (
  <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>{children}</div>);
const IconRow = ({icon:Ic,children}) => (
  <span style={{display:"inline-flex",alignItems:"center",gap:6}}><Ic size={13}/>{children}</span>);

function CloseBtn({onClose,draft,setDraft,label}) {
  const [open,setOpen] = useState(false);
  if (!open) return <Btn sm kind="ghost" onClick={()=>setOpen(true)}>{label||"Close enquiry"}</Btn>;
  return (
    <span style={{display:"inline-flex",gap:7,alignItems:"center",flexWrap:"wrap"}}>
      <select value={draft} onChange={e=>setDraft(e.target.value)}
        style={{...inp,width:"auto",padding:"7px 10px",fontSize:12.5,cursor:"pointer"}}>
        <option value="">Reason…</option>
        <option>Adopter changed their mind</option>
        <option>Not the right match</option>
        <option>Home not suitable</option>
        <option>No response from adopter</option>
        <option>Animal adopted by someone else</option>
      </select>
      <Btn sm kind="quiet" onClick={()=>{ if(draft){ onClose(draft); setOpen(false); setDraft(""); } }}>
        Confirm</Btn>
      <Btn sm kind="ghost" onClick={()=>setOpen(false)}>Cancel</Btn>
    </span>);
}

function ShelterAdmin({me,animals,enquiries,onUpdate,onPublish,onAdopted,onRemove,onReset,onResetAll,onClearAll,onClearDemo,onLogout}) {
  const [wipeMode,setWipeMode] = useState(null);   // "clear" | "empty" | "seed"
  const [wipePw,setWipePw] = useState("");
  const [wipeErr,setWipeErr] = useState("");
  const [wipeOk,setWipeOk] = useState("");
  const [raw,setRaw] = useState("");
  const [imageUrl,setImageUrl] = useState("");
  const [draft,setDraft] = useState(null);
  const [busy,setBusy] = useState(false);
  const [err,setErr] = useState("");
  const [ok,setOk] = useState("");
  const [confirmId,setConfirmId] = useState(null);

  const mine = animals.filter(a=>a.shelter===me.shelter);
  const live = mine.filter(a=>!a.adopted);
  const gone = mine.filter(a=>a.adopted);

  async function build() {
    if (!raw.trim()) return;
    setBusy(true); setErr(""); setOk("");
    const prompt = `Turn this shelter's description of an animal into structured data. Respond with ONLY a JSON object, no markdown fences, no commentary.

Description: "${raw}"

Schema: {"name":string,"species":"dog"|"cat","breed":string,"ageMonths":number,"size":"small"|"medium"|"large","energy":1-5,"goodWithKids":boolean,"goodWithDogs":boolean,"goodWithCats":boolean,"needsGarden":boolean,"experienceLevel":1-3,"description":string,"costLow":number,"costHigh":number,"confidence":{"field":"high"|"low"}}

Rules: description rewritten warmly in 2-3 sentences keeping every stated fact, never inventing temperament. costLow and costHigh realistic monthly rand for this size and species, food plus routine vet care. Anything not stated, infer reasonably and mark that field "low" in confidence. experienceLevel 1 = first-time owner welcome, 3 = experienced owner needed.`;
    try {
      const r = await fetch("/api/levi",{method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({messages:[{role:"user",content:prompt}]})});
      const d = await r.json();
      const t = (d.content||[]).map(c=>c.type==="text"?c.text:"").join("");
      setDraft(JSON.parse(t.replace(/```json|```/g,"").trim()));
    } catch(e){ setErr("Couldn't read that. Try including the animal's name, rough age and temperament."); }
    setBusy(false);
  }

  function publish() {
    const a = {...draft,id:"u"+Date.now(),shelter:me.shelter,location:me.city||"South Africa",
      imageUrl:imageUrl||undefined,listedAt:new Date().toISOString().slice(0,10)};
    delete a.confidence;
    onPublish(a); setDraft(null); setRaw(""); setImageUrl("");
    setOk(`${a.name} is live and visible to adopters now.`);
  }

  const lowConf = draft&&draft.confidence
    ? Object.entries(draft.confidence).filter(([,v])=>v==="low").map(([k])=>k) : [];
  const needReply = enquiries.filter(e=>e.shelter===me.shelter && !e.closed &&
    ["sent","visit","decision","paperwork"].includes(e.stage||"sent")).length;
  const stats = [["Live listings",live.length],["Waiting on you",needReply],
    ["Adopted",gone.length]];

  return (
    <div style={{maxWidth:880,margin:"0 auto"}}>
      <div style={{background:C.ink,borderRadius:16,padding:"22px 24px",marginBottom:20,
        display:"flex",justifyContent:"space-between",gap:16,flexWrap:"wrap",alignItems:"center"}}>
        <div>
          <p style={{fontSize:11.5,fontWeight:700,color:C.orange,letterSpacing:".07em",
            textTransform:"uppercase",margin:"0 0 5px"}}>Shelter account</p>
          <h1 style={{fontSize:24,fontWeight:800,margin:0,color:"#fff",letterSpacing:"-.02em"}}>{me.shelter}</h1>
          <p style={{fontSize:13.5,color:"#98A2B3",margin:"4px 0 0"}}>
            {me.contact} · {me.city}{me.province?", "+me.province:""}</p>
        </div>
        <div style={{display:"flex",gap:22,alignItems:"center",flexWrap:"wrap"}}>
          {stats.map(([l,v])=>(
            <div key={l}><div style={{fontSize:21,fontWeight:800,color:"#fff"}}>{v}</div>
              <div style={{fontSize:11.5,color:"#98A2B3"}}>{l}</div></div>))}
          <Btn sm kind="quiet" onClick={onLogout}>
            <span style={{display:"inline-flex",alignItems:"center",gap:6}}><LogOut size={13}/> Sign out</span>
          </Btn>
        </div>
      </div>

      {ok && <div style={{background:C.greenT,border:`1px solid ${C.greenB}`,borderRadius:11,
        padding:"12px 16px",marginBottom:16,display:"flex",gap:9,alignItems:"center"}}>
        <Check size={17} color={C.green}/>
        <span style={{fontSize:14,color:C.green,fontWeight:600}}>{ok}</span></div>}

      <EnquiryInbox me={me} enquiries={enquiries} onUpdate={onUpdate} onAdopted={onAdopted}/>

      {!draft ? (
        <div style={{border:`1px solid ${C.line}`,borderRadius:16,padding:22,marginBottom:22}}>
          <h2 style={{fontSize:19,fontWeight:800,margin:"0 0 5px",letterSpacing:"-.02em"}}>Add an animal</h2>
          <p style={{fontSize:14,color:C.mute,margin:"0 0 16px",lineHeight:1.55}}>
            Describe them the way you'd say it out loud. In the live product this is a WhatsApp voice note.
          </p>
          <Field label="Tell us about the animal">
            <textarea value={raw} onChange={e=>setRaw(e.target.value)} rows={4}
              placeholder="This is Bandit, about two, bull terrier cross. Very playful, loves other dogs but chases cats. Needs a decent yard. Good with our volunteers' kids."
              style={{...inp,resize:"vertical",lineHeight:1.6}}/>
          </Field>
          <Field label="Photo (optional)">
            <PhotoUpload value={imageUrl} onChange={setImageUrl}/>
          </Field>
          {err && <div style={{background:C.redT,border:"1px solid #F7C4B0",borderRadius:9,
            padding:"10px 13px",marginBottom:13,display:"flex",gap:8}}>
            <AlertCircle size={15} color={C.red} style={{flexShrink:0,marginTop:1}}/>
            <span style={{fontSize:13,color:C.red}}>{err}</span></div>}
          <Btn onClick={build} disabled={busy||!raw.trim()}>
            {busy?<span style={{display:"inline-flex",alignItems:"center",gap:8}}>
              <Loader2 size={15} className="animate-spin"/> Reading it…</span>:"Build the listing"}
          </Btn>
        </div>
      ) : (
        <div style={{border:`1px solid ${C.orangeB}`,borderRadius:16,padding:22,marginBottom:22}}>
          <div style={{display:"flex",justifyContent:"space-between",gap:12,marginBottom:16}}>
            <h2 style={{fontSize:19,fontWeight:800,margin:0,letterSpacing:"-.02em"}}>Check before it goes live</h2>
            <Btn sm kind="ghost" onClick={()=>setDraft(null)}>Start over</Btn>
          </div>
          {lowConf.length>0 && (
            <div style={{background:C.amberT,border:"1px solid #F5D9A8",borderRadius:10,
              padding:"11px 14px",marginBottom:16}}>
              <p style={{fontSize:13,color:C.amber,margin:0,lineHeight:1.5}}>
                <strong>Worth checking:</strong> we inferred {lowConf.join(", ")} rather than reading it from your description.
              </p></div>)}
          <div style={{display:"flex",gap:16,marginBottom:16}}>
            <Portrait a={{...draft,imageUrl:imageUrl||undefined}} size={92}/>
            <div style={{flex:1,minWidth:0}}>
              <input value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})}
                style={{...inp,fontSize:21,fontWeight:800,padding:"7px 11px",marginBottom:7}}/>
              <p style={{fontSize:13.5,color:C.mute,margin:0}}>
                {draft.breed} · {age(draft.ageMonths)} · {draft.size} · {me.shelter}</p>
            </div>
          </div>
          <Field label="Photo">
            <PhotoUpload value={imageUrl} onChange={setImageUrl}/>
          </Field>
          <Field label="Description">
            <textarea value={draft.description} rows={3}
              onChange={e=>setDraft({...draft,description:e.target.value})}
              style={{...inp,resize:"vertical",lineHeight:1.6}}/>
          </Field>
          <div style={{display:"grid",gap:9,gridTemplateColumns:"repeat(auto-fit,minmax(155px,1fr))",marginBottom:16}}>
            {[["goodWithKids","Good with children"],["goodWithDogs","Good with dogs"],
              ["goodWithCats","Good with cats"],["needsGarden","Needs a garden"]].map(([k,l])=>(
              <button key={k} onClick={()=>setDraft({...draft,[k]:!draft[k]})}
                style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,
                  background:draft[k]?C.greenT:"#fff",border:`1px solid ${draft[k]?C.greenB:C.lineD}`,
                  borderRadius:10,padding:"11px 13px",cursor:"pointer",fontSize:13.5,fontWeight:600,
                  color:draft[k]?C.green:C.mute,fontFamily:FONT}}>
                {l}{draft[k]?<Check size={15} color={C.green}/>:<X size={15} color={C.faint}/>}
              </button>))}
          </div>
          <div style={{display:"grid",gap:12,gridTemplateColumns:"1fr 1fr"}}>
            <Field label="Monthly cost from (R)">
              <input type="number" value={draft.costLow}
                onChange={e=>setDraft({...draft,costLow:+e.target.value})} style={inp}/></Field>
            <Field label="Monthly cost to (R)">
              <input type="number" value={draft.costHigh}
                onChange={e=>setDraft({...draft,costHigh:+e.target.value})} style={inp}/></Field>
          </div>
          <div style={{display:"flex",gap:10}}>
            <Btn kind="green" onClick={publish}>
              <span style={{display:"inline-flex",alignItems:"center",gap:7}}>
                <Plus size={16}/> Publish {draft.name}</span></Btn>
            <Btn kind="quiet" onClick={()=>setDraft(null)}>Cancel</Btn>
          </div>
        </div>
      )}

      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",gap:12,marginBottom:12}}>
        <div>
          <h2 style={{fontSize:19,fontWeight:800,margin:0,letterSpacing:"-.02em"}}>Your listings</h2>
          <p style={{fontSize:13.5,color:C.mute,margin:"3px 0 0"}}>
            {live.length} looking for homes{gone.length>0&&` · ${gone.length} adopted`}</p>
        </div>
        <Btn sm kind="quiet" onClick={onReset}>
          <span style={{display:"inline-flex",alignItems:"center",gap:6}}>
            <RotateCcw size={13}/> Reset demo data</span></Btn>
      </div>

      {mine.length===0 && (
        <div style={{border:`1px dashed ${C.lineD}`,borderRadius:13,padding:"30px 22px",textAlign:"center"}}>
          <p style={{fontSize:15,fontWeight:700,margin:"0 0 5px"}}>No animals listed yet</p>
          <p style={{fontSize:13.5,color:C.mute,margin:0}}>Add your first one above — it takes about thirty seconds.</p>
        </div>)}

      {[...live,...gone].map(a=>(
        <div key={a.id} style={{border:`1px solid ${C.line}`,borderRadius:13,padding:13,marginBottom:9,
          opacity:a.adopted?0.6:1,display:"flex",alignItems:"center",gap:13,flexWrap:"wrap"}}>
          <Portrait a={a} size={44} radius={10}/>
          <div style={{flex:1,minWidth:150}}>
            <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
              <p style={{fontSize:15.5,fontWeight:700,margin:0}}>{a.name}</p>
              {a.adopted && <Tag tone="green" icon={HeartHandshake}>Adopted</Tag>}
              {!a.adopted && daysListed(a.listedAt)>180 &&
                <Tag tone="red" icon={Clock}>{Math.floor(daysListed(a.listedAt)/30)} months</Tag>}
            </div>
            <p style={{fontSize:12.5,color:C.mute,margin:"2px 0 0"}}>{a.breed} · listed {a.listedAt}</p>
          </div>
          {confirmId===a.id ? (
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:13,color:C.red,fontWeight:600}}>Delete for good?</span>
              <Btn sm onClick={()=>{onRemove(a.id);setConfirmId(null);}}
                style={{background:C.red,borderColor:C.red}}>Delete</Btn>
              <Btn sm kind="ghost" onClick={()=>setConfirmId(null)}>Keep</Btn>
            </div>
          ) : (
            <div style={{display:"flex",gap:7}}>
              <Btn sm kind={a.adopted?"quiet":"green"} onClick={()=>onAdopted(a.id,!a.adopted)}>
                <span style={{display:"inline-flex",alignItems:"center",gap:5}}>
                  {a.adopted?<><RotateCcw size={13}/> Relist</>:<><HeartHandshake size={13}/> Adopted</>}
                </span></Btn>
              <button onClick={()=>setConfirmId(a.id)} style={{border:`1px solid ${C.lineD}`,
                background:"#fff",borderRadius:9,padding:"7px 9px",cursor:"pointer",display:"flex"}}>
                <Trash2 size={14} color={C.mute}/></button>
            </div>)}
        </div>))}

      <p style={{fontSize:12,color:C.mute,lineHeight:1.6,margin:"14px 0 0"}}>
        Marking an animal adopted keeps the record and removes them from the site — that is what feeds
        return-rate reporting later. Delete is for listings made by mistake and cannot be undone.
      </p>

      <div style={{marginTop:30,border:"1px solid #F7C4B0",borderRadius:14,padding:18,
        background:C.redT}}>
        <div style={{display:"flex",gap:11,alignItems:"flex-start"}}>
          <AlertCircle size={18} color={C.red} style={{flexShrink:0,marginTop:2}}/>
          <div style={{flex:1,minWidth:0}}>
            <p style={{fontSize:15,fontWeight:800,margin:"0 0 4px",color:C.red}}>Demo controls</p>
            <p style={{fontSize:13,color:C.body,margin:"0 0 8px",lineHeight:1.55}}>
              Every sample animal belongs to <strong>{DEMO_SHELTER}</strong>, so you can clear them
              in one go without touching anything a real shelter has listed.
            </p>
            <div style={{display:"flex",gap:14,flexWrap:"wrap",marginBottom:14}}>
              <span style={{fontSize:12,color:C.mute}}>
                <strong style={{color:C.body}}>{animals.filter(a=>a.shelter===DEMO_SHELTER).length}</strong>{" "}
                sample listing{animals.filter(a=>a.shelter===DEMO_SHELTER).length===1?"":"s"}</span>
              <span style={{fontSize:12,color:C.mute}}>
                <strong style={{color:C.body}}>{animals.filter(a=>a.shelter!==DEMO_SHELTER).length}</strong>{" "}
                real listing{animals.filter(a=>a.shelter!==DEMO_SHELTER).length===1?"":"s"}</span>
            </div>

            {wipeOk && (
              <div style={{background:C.greenT,border:`1px solid ${C.greenB}`,borderRadius:9,
                padding:"10px 13px",marginBottom:12,display:"flex",gap:8,alignItems:"center"}}>
                <Check size={15} color={C.green}/>
                <span style={{fontSize:13,color:C.green,fontWeight:600}}>{wipeOk}</span></div>)}

            {!wipeMode ? (
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                <Btn sm onClick={()=>{setWipeMode("demo");setWipeOk("");}}
                  style={{background:C.red,borderColor:C.red}}>
                  <span style={{display:"inline-flex",alignItems:"center",gap:6}}>
                    <Trash2 size={13}/> Delete the sample animals</span></Btn>
                <Btn sm kind="quiet" onClick={()=>{setWipeMode("seed");setWipeOk("");}}>
                  <span style={{display:"inline-flex",alignItems:"center",gap:6}}>
                    <RotateCcw size={13}/> Restore the samples</span></Btn>
                <Btn sm kind="quiet" onClick={()=>{setWipeMode("clear");setWipeOk("");}}>
                  Delete every listing</Btn>
                <Btn sm kind="quiet" onClick={()=>{setWipeMode("empty");setWipeOk("");}}>
                  Wipe everything</Btn>
              </div>
            ) : (
              <div style={{maxWidth:380}}>
                <p style={{fontSize:13,fontWeight:700,margin:"0 0 3px",color:C.red}}>
                  {wipeMode==="demo" ? `Delete the ${animals.filter(a=>a.shelter===DEMO_SHELTER).length} sample animals?`
                    : wipeMode==="clear" ? `Delete all ${animals.length} listings?`
                    : wipeMode==="seed" ? "Reset everything back to the samples?"
                    : "Wipe everything and start with no animals at all?"}
                </p>
                <p style={{fontSize:12.5,color:C.body,margin:"0 0 11px",lineHeight:1.5}}>
                  {wipeMode==="demo"
                    ? `Removes only listings belonging to ${DEMO_SHELTER}. Anything a real shelter has listed is left exactly as it is, and you stay signed in.`
                    : wipeMode==="clear"
                    ? "Removes every animal from every shelter, real ones included. Accounts, enquiries and adoption journeys are kept."
                    : wipeMode==="seed"
                    ? "Clears listings, enquiries, journeys, profiles and shelter accounts, then puts the samples back. You will be signed out."
                    : "Clears everything including the samples, so you can add only your own animals. You will be signed out."}
                </p>
                <input type="password" autoFocus value={wipePw}
                  onChange={ev=>{setWipePw(ev.target.value);setWipeErr("");}}
                  onKeyDown={async ev=>{ if(ev.key==="Enter"){
                    const ok = wipeMode==="demo" ? await onClearDemo(wipePw)
                      : wipeMode==="clear" ? await onClearAll(wipePw)
                      : await onResetAll(wipePw, wipeMode==="empty"?"empty":"seed");
                    if(!ok){ setWipeErr("Wrong password."); setWipePw(""); }
                    else { const m=wipeMode; setWipeMode(null); setWipePw("");
                      setWipeOk(m==="demo"?"Sample animals removed. Real listings untouched."
                        :m==="clear"?"All listings deleted.":"Done."); } }}}
                  placeholder="Reset password" style={{...inp,marginBottom:9}}/>
                {wipeErr && <p style={{fontSize:12.5,color:C.red,margin:"0 0 9px",
                  fontWeight:600}}>{wipeErr}</p>}
                <div style={{display:"flex",gap:8}}>
                  <Btn sm onClick={async ()=>{
                    const ok = wipeMode==="demo" ? await onClearDemo(wipePw)
                      : wipeMode==="clear" ? await onClearAll(wipePw)
                      : await onResetAll(wipePw, wipeMode==="empty"?"empty":"seed");
                    if(!ok){ setWipeErr("Wrong password."); setWipePw(""); }
                    else { const m=wipeMode; setWipeMode(null); setWipePw("");
                      setWipeOk(m==="demo"?"Sample animals removed. Real listings untouched."
                        :m==="clear"?"All listings deleted.":"Done."); }
                  }} style={{background:C.red,borderColor:C.red}}>
                    {wipeMode==="demo"||wipeMode==="clear"?"Delete them":"Confirm"}</Btn>
                  <Btn sm kind="ghost" onClick={()=>{setWipeMode(null);setWipePw("");setWipeErr("");}}>
                    Cancel</Btn>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>);
}
