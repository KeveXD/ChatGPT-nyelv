"use strict";
const $=id=>document.getElementById(id);
const data={
en:[
{input:"Nem akarok lemaradni.",common:[["I don't want to miss out.","Nem akarok kimaradni valamiből."],["I don't want to fall behind.","Nem akarok lemaradni a többiektől."],["I want to keep up.","Szeretném tartani a lépést."]],advanced:[["I don't want to be left behind.","Attól tartok, hogy mások előrébb jutnak."],["I want to stay ahead of the curve.","Szeretnék a fejlődés élvonalában maradni."],["I'm keen to keep abreast of developments.","Szeretném követni a legfrissebb fejleményeket."]],grammar:["A ‘miss out on’ után azt mondd, amiből kimaradnál: I don't want to miss out on this opportunity.","A ‘fall behind’ a haladásról szól; a ‘keep up with’ valaki vagy valami tempójának követése."],synonyms:[["miss out","kimaradni egy élményből"],["fall behind","lemaradni a fejlődésben"],["keep pace with","lépést tartani valamivel"]],examples:[["I'm afraid I'll miss out on the best part.","Attól tartok, kimaradok a legjobb részből."],["I try to keep up with the latest AI tools.","Próbálok lépést tartani a legújabb AI-eszközökkel."],["She fell behind with her studies.","Lemaradt a tanulmányaival."]]},
{input:"Majd meglátjuk.",common:[["We'll see.","Majd meglátjuk."],["Let's see what happens.","Nézzük meg, mi történik."],["Time will tell.","Az idő majd megmutatja."]],advanced:[["We'll have to wait and see.","Meg kell várnunk, hogyan alakul."],["It remains to be seen.","Még nem lehet tudni, mi lesz."],["Only time will reveal the outcome.","Csak idővel derül ki az eredmény."]],grammar:["A ‘we'll’ a ‘we will’ rövid alakja; jövő idejű döntéshez vagy várakozáshoz használható.","Az ‘it remains to be seen’ formálisabb és személytelen."],synonyms:[["wait and see","kivárni"],["time will tell","az idő megmutatja"],["remain to be seen","még kérdéses"]],examples:[["We'll see if it works.","Majd meglátjuk, működik-e."],["It remains to be seen whether the plan succeeds.","Még nem lehet tudni, hogy beválik-e a terv."]]},
{input:"Szeretnék következetesebb lenni.",common:[["I'd like to be more consistent.","Szeretnék következetesebb lenni."],["I want to stick to my routine.","Szeretném tartani a rutinomat."],["I want to be more disciplined.","Fegyelmezettebb szeretnék lenni."]],advanced:[["I'd like to cultivate greater consistency.","Tudatosabban szeretnék következetességet kialakítani."],["I want to establish more sustainable habits.","Fenntarthatóbb szokásokat szeretnék kialakítani."],["I aim to follow through on my commitments more reliably.","Megbízhatóbban szeretném teljesíteni a vállalásaimat."]],grammar:["A ‘would like to’ udvarias, kevésbé erős, mint a ‘want to’.","A ‘stick to’ után főnév vagy -ing alak következik: stick to studying daily."],synonyms:[["consistent","következetes"],["disciplined","fegyelmezett"],["follow through","végigvinni valamit"]],examples:[["I want to stick to my study plan.","Szeretném tartani a tanulási tervemet."],["Consistency matters more than perfection.","A következetesség fontosabb, mint a tökéletesség."]]}
],de:[
{input:"Szeretnék egy kávét.",common:[["Ich möchte einen Kaffee.","Szeretnék egy kávét."],["Einen Kaffee, bitte.","Egy kávét, kérem."],["Ich hätte gern einen Kaffee.","Szeretnék egy kávét. (udvarias)"]],advanced:[],grammar:["A ‘möchte’ azt jelenti: szeretnék. Az ‘ich’ az én.","A Kaffee hímnemű: der Kaffee. Tárgyesetben ‘einen Kaffee’, nem ‘ein Kaffee’."],synonyms:[["möchten","szeretnék"],["gern haben","szívesen kérnék"],["bestellen","rendelni"]],examples:[["Ich möchte ein Wasser.","Szeretnék egy vizet."],["Einen Tee, bitte.","Egy teát, kérem."],["Ich hätte gern die Rechnung.","Szeretném a számlát."]]},
{input:"Ma nem érek rá.",common:[["Ich habe heute keine Zeit.","Ma nincs időm."],["Heute kann ich nicht.","Ma nem tudok."],["Ich bin heute beschäftigt.","Ma elfoglalt vagyok."]],advanced:[],grammar:["A ‘keine’ tagadja a ‘die Zeit’ főnevet: keine Zeit.","A ‘Heute kann ich nicht’ mondatban a ragozott ige a második mondatrészen áll, ezért ‘Heute kann ich’, nem ‘Heute ich kann’."],synonyms:[["Zeit haben","ráérni"],["beschäftigt","elfoglalt"],["nicht können","nem tudni / nem lehet"]],examples:[["Hast du morgen Zeit?","Holnap ráérsz?"],["Heute habe ich viel zu tun.","Ma sok dolgom van."],["Ich kann am Freitag.","Pénteken ráérek."]]},
{input:"Hol van a pályaudvar?",common:[["Wo ist der Bahnhof?","Hol van a pályaudvar?"],["Wie komme ich zum Bahnhof?","Hogyan jutok el a pályaudvarra?"],["Entschuldigung, wo ist der Bahnhof?","Elnézést, hol van a pályaudvar?"]],advanced:[],grammar:["A ‘wo’ helyre kérdez: hol? A ‘wie’ módra: hogyan?","A ‘zu dem’ rövid alakja ‘zum’. Der Bahnhof részes esetben dem Bahnhof."],synonyms:[["Bahnhof","pályaudvar"],["Haltestelle","megálló"],["der Weg","az út"]],examples:[["Wo ist die Haltestelle?","Hol van a megálló?"],["Wie komme ich zum Hotel?","Hogyan jutok a szállodához?"]]}
]};
let lang="en",reverse=false,active="translate",current=null,practiceIndex=0,installEvent=null;
function getSaved(){try{const a=JSON.parse(localStorage.getItem("nyelv-saved-v1")||"[]");return Array.isArray(a)?a:[]}catch{return []}}
function putSaved(list){try{localStorage.setItem("nyelv-saved-v1",JSON.stringify(list));$("savedCount").textContent=list.length;return true}catch{toast("A helyi tárolás nem érhető el.");return false}}
function toast(msg){$("toast").textContent=msg;$("toast").style.display="block";clearTimeout(toast.timer);toast.timer=setTimeout(()=>$("toast").style.display="none",3000)}
const el=(tag,txt,cls)=>{let n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
const button=(txt,fn)=>{const b=el("button",txt);b.type="button";b.onclick=fn;return b};
function speak(txt,l){if(!("speechSynthesis" in window)){toast("A felolvasást ez a böngésző nem támogatja.");return}let u=new SpeechSynthesisUtterance(txt);u.lang=l==="en"?"en-GB":l==="de"?"de-DE":"hu-HU";u.rate=.88;speechSynthesis.cancel();speechSynthesis.speak(u)}
async function copy(txt){try{await navigator.clipboard.writeText(txt);toast("Másolva");return true}catch{toast("A böngésző nem engedte a másolást. Jelöld ki és másold kézzel.");return false}}
function setView(v){active=v;document.querySelectorAll(".view").forEach(n=>n.hidden=n.id!==v);document.querySelectorAll(".nav button").forEach(b=>b.dataset.view===v?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));if(v==="saved")showSaved();if(v==="practice")showPractice();window.scrollTo({top:0,behavior:"smooth"})}
function clean(s){return String(s||"").trim().toLowerCase().replace(/[.!?]+$/,"")}
function setLang(l){lang=l;reverse=false;renderMode();$("textInput").value="";$("count").textContent="0 / 1600";$("result").replaceChildren();current=null}
function renderMode(){document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));const name=lang==="en"?"Angol":"Német";$("direction").textContent=(reverse?name+" → Magyar":"Magyar → "+name)+" ⇄";$("inputLabel").textContent=reverse?"Melyik kifejezést szeretnéd megérteni?":"Mit szeretnél mondani?";const box=$("examples");box.replaceChildren();for(const item of data[lang]){let x=reverse?item.common[0][0]:item.input;box.append(button(x,()=>{$("textInput").value=x;updateCount();showDemo()}))}}
function updateCount(){$("count").textContent=$("textInput").value.length+" / 1600"}
function save(text,meaning,l,original){let list=getSaved();if(list.some(x=>x.text===text&&x.language===l)){toast("Ez már szerepel a szótáradban.");return}list.unshift({id:Date.now()+"-"+Math.random().toString(36).slice(2,7),text,meaning,language:l,original});if(putSaved(list))toast("Elmentve a szótáradba")}
function translation(item,group,lesson){const t=el("div",undefined,"translation");t.append(el("strong",item[0]),el("small",item[1]||""));const tools=el("div",undefined,"tools");tools.append(button("🔊 Hallgatás",()=>speak(item[0],lesson.direction==="reverse"?"hu":lesson.language)),button("Másolás",()=>copy(item[0])),button("☆ Mentés",()=>save(item[0],item[1]||(lesson.direction==="forward"?lesson.source:""),lesson.direction==="reverse"?"hu":lesson.language,lesson.source)));t.append(tools);group.append(t)}
function renderLesson(l){current=l;const r=$("result");r.replaceChildren();const panel=el("div",undefined,"panel result-wrap");const head=el("div",undefined,"result-head");const title=el("div");title.append(el("div","02 / MEGOLDÁSOK","section-label"),el("h2",l.source));head.append(title,el("span",l.real?"Valódi ChatGPT-válasz":"Demó · mintaadatok","result-badge"+(l.real?" real":"")));panel.append(head);if(l.note)panel.append(el("p",l.note,"notice"));let grid=el("div",undefined,"results-grid");let g=el("div",undefined,"result-group");g.append(el("h3",l.language==="en"?"Természetes · 3 változat":"Egyszerű · A1–A2"));l.common.forEach(x=>translation(x,g,l));grid.append(g);if(l.advanced.length){let ad=el("div",undefined,"result-group advanced");ad.append(el("h3","Haladó · 3 változat"));l.advanced.forEach(x=>translation(x,ad,l));grid.append(ad)}panel.append(grid);const extras=el("div",undefined,"extras-grid");const grammar=el("div",undefined,"extra");grammar.append(el("h3","Nyelvtani magyarázat"));const ul=el("ul");(l.grammar.length?l.grammar:["Ehhez a kifejezéshez nincs további nyelvtani megjegyzés."]).forEach(x=>ul.append(el("li",x)));grammar.append(ul);if(l.showGrammar)extras.append(grammar);const syn=el("div",undefined,"extra");syn.append(el("h3","Szinonimák és rokon kifejezések"));l.synonyms.forEach(x=>{const p=el("div",undefined,"example");p.append(el("p",x[0]),el("small",x[1]));syn.append(p)});extras.append(syn);const ex=el("div",undefined,"extra");ex.append(el("h3","Példamondatok"));l.examples.forEach(x=>{const p=el("div",undefined,"example");p.append(el("p",x[0]),el("small",x[1]),button("🔊",()=>speak(x[0],l.language)));ex.append(p)});extras.append(ex);panel.append(extras);r.append(panel)}
function lessonFor(item,source,note){let l={...item,source,language:lang,direction:reverse?"reverse":"forward",showGrammar:$("grammar").checked,real:false,note};if(reverse){l.common=item.common.map(x=>[item.input,x[0]]);l.advanced=lang==="en"?item.advanced.map(x=>[item.input,x[0]]):[]}return l}
function showDemo(){const q=$("textInput").value.trim();if(!q){toast("Írj be előbb egy kifejezést.");$("textInput").focus();return}const match=data[lang].find(x=>clean(reverse?x.common[0][0]:x.input)===clean(q));if(match){renderLesson(lessonFor(match,q,"Előre elkészített demófordítás. A fizetős AI ugyanilyen elrendezésben adna friss, személyre szabott választ."))}else{const sample=data[lang][0];renderLesson(lessonFor(sample,reverse?sample.common[0][0]:sample.input,"A beírt szöveghez nincs előre elkészített demó. Ez egy külön példamondat mintaválasza, nem az általad beírt szöveg fordítása. Valódi fordításhoz kattints a ChatGPT gombra."))}setTimeout(()=>$("result").scrollIntoView({behavior:"smooth",block:"start"}),50)}
function makePrompt(){const input=$("textInput").value.trim(),language=lang==="en"?"angol":"német";return "Te vagy a személyes nyelvtanárom. Magyar anyanyelvű vagyok. A célnyelv "+language+". Irány: "+(reverse?language+" szöveg magyar jelentése és árnyalatai":"magyar szöveg "+language+" fordítása")+". "+(lang==="en"?"Adj pontosan 3 hétköznapi, természetes és 3 magasabb szintű, idiomatikus, de az eredeti értelmet megőrző megoldást. Jelezd a stílust és az árnyalatot.":"Adj 1–3 egyszerű, A1–A2 szinten használható megoldást. Ne használj feleslegesen bonyolult nyelvet. Ha főnév, add meg a névelőt és többes számot.")+" Minden példamondat alatt szerepeljen a magyar fordítás. "+($("grammar").checked?"Magyarázd el magyarul a fontos nyelvtant, ragozást és szóhasználatot.":"A nyelvtani rész opcionális.")+" Adj magyar magyarázatú szinonimákat, és 2–4 rövid példamondatot. Ne találj ki erőltetett változatokat. A teljes választ egyetlen érvényes JSON objektumként add vissza a következő szerkezetben: {\"common\":[[\"fordítás\",\"magyar jelentés vagy árnyalat\"]],\"advanced\":[[\"fordítás\",\"magyar magyarázat\"]],\"grammar\":[\"magyarázat\"],\"synonyms\":[[\"szó\",\"magyar jelentés\"]],\"examples\":[[\"célnyelvi mondat\",\"magyar fordítás\"]]}. Németnél advanced legyen üres tömb. Ne írj más szöveget a JSON mellé. A feldolgozandó szöveg: "+JSON.stringify(input)}
function openDialog(){if(!$("textInput").value.trim()){toast("Előbb írj be egy szót vagy mondatot.");return}$("promptText").value=makePrompt();$("importText").value="";$("importStatus").textContent="";$("chatDialog").showModal()}
function parseImport(raw){const text=raw.trim().replace(/^\x60\x60\x60(?:json)?\s*/i,"").replace(/\s*\x60\x60\x60$/,"");const o=JSON.parse(text);const pairs=k=>Array.isArray(o[k])?o[k].filter(v=>Array.isArray(v)&&typeof v[0]==="string"&&typeof v[1]==="string").slice(0,12):[];const common=pairs("common");if(!common.length)throw Error("A common mezőben nincs fordítás.");return {common,advanced:pairs("advanced"),grammar:Array.isArray(o.grammar)?o.grammar.filter(x=>typeof x==="string").slice(0,12):[],synonyms:pairs("synonyms"),examples:pairs("examples"),source:$("textInput").value.trim(),language:lang,direction:reverse?"reverse":"forward",showGrammar:$("grammar").checked,real:true,note:"A ChatGPT-ből általad beillesztett válasz."}}
function showSaved(){const q=clean($("savedSearch").value),list=getSaved().filter(x=>!q||clean([x.text,x.meaning,x.original].join(" ")).includes(q));const box=$("savedList");box.replaceChildren();if(!list.length){box.append(el("p","Még nincs itt kifejezés. A fordítás alatt a ☆ Mentés gombbal tudsz hozzáadni.","empty"));return}for(const x of list){const row=el("div",undefined,"saved-item"),part=el("div");part.append(el("strong",x.text),el("small",x.meaning+" · "+x.language.toUpperCase()));const tools=el("div",undefined,"tools");tools.append(button("🔊",()=>speak(x.text,x.language)),button("Eltávolítás",()=>{putSaved(getSaved().filter(z=>z.id!==x.id));showSaved()}));row.append(part,tools);box.append(row)}}
function practiceItems(){let a=getSaved();return a.length?a: data[lang].map(x=>({text:x.common[0][0],meaning:x.input,language:lang}))}
function showPractice(){let a=practiceItems();let x=a[practiceIndex%a.length];$("practiceMeta").textContent=(practiceIndex%a.length+1)+" / "+a.length+" · "+x.language.toUpperCase();$("question").textContent=x.meaning||x.original||"Mit jelent?";$("answer").replaceChildren(el("p",x.text),button("🔊 Hallgatás",()=>speak(x.text,x.language)));$("answer").hidden=true;$("reveal").textContent="Megmutatom a választ"}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>setLang(b.dataset.lang));document.querySelectorAll(".nav button").forEach(b=>b.onclick=()=>setView(b.dataset.view));$("direction").onclick=()=>{reverse=!reverse;renderMode();$("textInput").value="";updateCount();$("result").replaceChildren()};$("textInput").oninput=updateCount;$("textInput").onkeydown=e=>{if(e.ctrlKey&&e.key==="Enter")showDemo()};$("translateBtn").onclick=showDemo;$("chatBtn").onclick=openDialog;$("copyPrompt").onclick=()=>copy($("promptText").value);$("openChat").onclick=()=>{copy($("promptText").value)};$("importBtn").onclick=()=>{try{const l=parseImport($("importText").value);$("chatDialog").close();renderLesson(l);$("result").scrollIntoView({behavior:"smooth"})}catch(e){$("importStatus").textContent="Nem sikerült beolvasni: "+e.message}};$("savedSearch").oninput=showSaved;$("export").onclick=()=>{const blob=new Blob([JSON.stringify(getSaved(),null,2)],{type:"application/json"});const u=URL.createObjectURL(blob),a=el("a");a.href=u;a.download="nyelv-szotar.json";a.click();URL.revokeObjectURL(u)};$("reveal").onclick=()=>{$("answer").hidden=false;$("reveal").textContent="Válasz megjelenítve"};$("next").onclick=()=>{practiceIndex++;showPractice()};$("help").onclick=()=>$("helpDialog").showModal();window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvent=e;$("install").hidden=false});$("install").onclick=async()=>{if(installEvent){await installEvent.prompt();installEvent=null;$("install").hidden=true}else $("helpDialog").showModal()};if("serviceWorker" in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("./sw.js").catch(()=>{});$("savedCount").textContent=getSaved().length;renderMode();updateCount();

// Browser-native dictation. No microphone is opened until the user taps the button.
const SpeechEngine=window.SpeechRecognition||window.webkitSpeechRecognition;
let recognition=null;
const voiceInput=$("textInput"),mic=$("mic"),micLabel=$("micLabel"),micStatus=$("micStatus");
function voiceStatus(message){micStatus.textContent=message;micStatus.hidden=!message}
function voiceState(listening){
  mic.setAttribute("aria-pressed",String(listening));
  mic.setAttribute("aria-label",listening?"Diktálás leállítása":"Diktálás indítása");
  micLabel.textContent=listening?"Leállítás":"Diktálás";
}
function cancelDictation(){
  const session=recognition;
  if(!session)return;
  recognition=null;
  try{session.abort()}catch{}
  voiceState(false);voiceStatus("");
}
function startDictation(){
  if(recognition){
    voiceState(false);voiceStatus("Feldolgozás…");
    try{recognition.stop()}catch{cancelDictation()}
    return;
  }
  if(!SpeechEngine){
    voiceInput.focus();
    voiceStatus("A böngésző nem támogatja a diktálást. Használd a billentyűzet mikrofonját vagy nyisd meg Chrome-ban / Safariban.");
    return;
  }
  let session;
  try{session=new SpeechEngine()}catch{voiceStatus("A diktálás nem érhető el ezen az eszközön.");return}
  recognition=session;
  const initial=voiceInput.value;
  const prefix=initial.trimEnd()+(initial.trim()?" ":"");
  let gotResult=false,failed=false,finalText="";
  session.lang=reverse?(lang==="en"?"en-GB":"de-DE"):"hu-HU";
  session.interimResults=true;
  session.continuous=false;
  session.maxAlternatives=1;
  voiceState(true);voiceStatus("Mikrofon indítása…");
  session.onstart=()=>{if(recognition===session)voiceStatus("Figyelek… Mondd a mondatot.")};
  session.onresult=event=>{
    if(recognition!==session)return;
    let interim="",final="";
    for(let i=0;i<event.results.length;i++){
      const part=event.results[i];
      if(part.isFinal)final+=(final?" ":"")+part[0].transcript.trim();
      else interim+=(interim?" ":"")+part[0].transcript.trim();
    }
    finalText=final;
    const captured=[final,interim].filter(Boolean).join(" ");
    if(captured){
      gotResult=true;
      voiceInput.value=(prefix+captured).slice(0,1600);
      updateCount();
      if(final&&!interim)voiceStatus("Szöveg felismerve.");
    }
  };
  session.onerror=event=>{
    if(recognition!==session)return;
    failed=true;
    const errors={
      "not-allowed":"A mikrofon nincs engedélyezve. Engedélyezd a böngészőben, majd próbáld újra.",
      "service-not-allowed":"A beszédfelismerés nem engedélyezett. Használd a billentyűzet mikrofonját.",
      "audio-capture":"Nem található működő mikrofon.",
      "no-speech":"Nem hallottam beszédet. Próbáld újra.",
      "network":"A beszédfelismeréshez internetkapcsolat szükséges lehet.",
      "language-not-supported":"Ez a diktálási nyelv nem támogatott a böngésződben."
    };
    voiceStatus(errors[event.error]||"A diktálás megszakadt. Próbáld meg újra.");
    recognition=null;voiceState(false);
  };
  session.onend=()=>{
    if(recognition!==session)return;
    recognition=null;voiceState(false);
    if(!failed){
      if(finalText)voiceInput.value=(prefix+finalText).slice(0,1600);
      updateCount();
      voiceStatus(gotResult?"Kész. Javíthatod a szöveget, majd fordíthatod.":"Nem érkezett szöveg. Próbáld újra.");
    }
  };
  try{session.start()}catch{recognition=null;voiceState(false);voiceStatus("A mikrofon nem indítható. Ellenőrizd a böngésző engedélyeit.")}
}
mic.addEventListener("click",startDictation);
document.querySelectorAll("[data-lang], #direction, .nav button, #translateBtn, #chatBtn, #examples").forEach(control=>control.addEventListener("click",cancelDictation,true));
voiceInput.addEventListener("input",cancelDictation);
document.addEventListener("visibilitychange",()=>{if(document.hidden)cancelDictation()});
window.addEventListener("pagehide",cancelDictation);
