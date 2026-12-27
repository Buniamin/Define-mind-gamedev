(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./catalog.js"));
  else root.BelfryRecords = factory(root.BelfryConfig);
})(globalThis, function (C) {
  "use strict";
  // Stored option values are localized. Leave the original edition's data untouched.
  const storeKey="GameUI.belfry.sandbox.v2.en";
  // Optional Russian subtitle track. English is the default for the entire UI.
  const ru=Object.freeze({
    entry:"Ветер качает фонарь. Смотритель стоит у колокола.",
    quiet:"Вы отходите к окну. На дальнем острове спокойно.",
    struck:"Бронза гудит. На дальнем острове загорается ответный свет.",
    line:"Не бей в колокол. Они услышат.",keeper:"Смотритель",
    sample:"На каменной стене горит фонарь.",speaker:"Пример диалога",water:"Шум воды",
    wind:"Слышен ветер",beam:"Скрипит балка",sea:"Шумит море",echo:"Далёкое эхо"
  });
  const names=["Wanderer","Keeper"];
  const slots={auto:"Autosave",m1:"Save 1",m2:"Save 2",m3:"Save 3"};
  const places={
    entry:{title:"At the entrance",goal:"Approach the bell.",cue:[ru.wind,"Wind blowing"]},
    bell:{title:"At the bell",goal:"Decide whether to ring the bell.",cue:[ru.beam,"Beam creaking"]},
    quiet:{title:"At the window",goal:"Return to the entrance.",cue:[ru.sea,"Waves rolling in"]},
    struck:{title:"After the strike",goal:"Return to the entrance.",cue:[ru.echo,"Distant echo"]}
  };
  const scenarios={
    conflict:{label:"Two versions",title:"Which story do you want to open?",body:"The versions differ. Choose one to explore. Both original saves will stay intact.",
      choices:[["On this device","bell",812000,true],["In the cloud","quiet",928000,false]]},
    broken:{label:"Damaged save",title:"Cannot read this save",body:"The main data is damaged. Open an earlier backup without replacing the original.",
      choices:[["Open backup","entry",300000,false]]},
    newer:{label:"Different version",title:"A newer game version is required",body:"Version 1.3 cannot read a save from 1.4. Update the game or choose another save. Your original data is intact.",choices:[]},
    offline:{label:"Offline",title:"Cloud unavailable",body:"This device still has a local copy. The remote version is unknown. You can open the local copy separately.",
      choices:[["Play locally","bell",723000,false]]}
  };
  function emptyBook() {
    return {prefs:C.select(C.def,"profile"),resumeId:null,slots:Object.fromEntries(Object.keys(slots).map(k=>[k,{cur:null,prev:null}]))};
  }
  function makeData(){
    const books=[emptyBook(),emptyBook()];
    const demo=(place,ms,seq,lamp)=>({place,ms,seq,lamp,stamp:0});
    books[1].slots.auto.cur=demo("bell",735000,3,true);
    books[1].slots.m1.cur=demo("entry",301000,1,false);
    books[1].slots.m2.cur=demo("quiet",574000,2,true);
    return {version:2,seq:3,active:0,device:C.select(C.def,"device"),books};
  }
  const safeInt=n=>Number.isSafeInteger(n)&&n>=0;
  // Early 0.2 drafts had four actions. Preserve them when adding movement.
  function addMovement(data) {
    if(data?.version!==2||!Array.isArray(data.books))return data;
    for(const b of data.books){
      const prefs=b?.prefs;
      if(!prefs||typeof prefs!=="object")continue;
      const additions=Object.keys(C.movement).flatMap(action=>["key_"+action,"pad_"+action]);
      if(additions.some(k=>Object.hasOwn(prefs,k)))continue;
      for(const k of additions){
        const used=new Set(Object.values(prefs));
        prefs[k]=[C.def[k],...C.config[k].choices].find(v=>!used.has(v));
      }
    }
    return data;
  }
  const validRec=(r,seq)=>r===null || (r && typeof r.place==="string" && Object.hasOwn(places,r.place) &&
    Number.isFinite(r.ms)&&r.ms>=0&&r.ms<1e12&&typeof r.lamp==="boolean"&&safeInt(r.stamp)&&r.stamp<=8640000000000000&&safeInt(r.seq)&&r.seq<=seq);
  function valid(data) {
    return !!(data&&data.version===2&&[0,1].includes(data.active)&&safeInt(data.seq)&&C.valid(data.device,"device")&&
      Array.isArray(data.books)&&data.books.length===2&&data.books.every(b=>b&&C.valid(b.prefs,"profile")&&b.slots&&
        (b.resumeId==null||(typeof b.resumeId==="string"&&Object.hasOwn(slots,b.resumeId)))&&
        Object.keys(slots).every(k=>b.slots[k]&&validRec(b.slots[k].cur,data.seq)&&validRec(b.slots[k].prev,data.seq))));
  }
  function connect(getStorage) {
    const fallback=note=>({data:makeData(),local:false,note,commit:()=>""});
    let store, last, data;
    try {
      store=getStorage();
      last=store.getItem(storeKey);
    } catch {
      return fallback("Storage is unavailable. This session lasts until the page reloads.");
    }
    try {
      data=last===null ? makeData() : addMovement(JSON.parse(last));
      if (!valid(data)) throw new Error("format");
    } catch {
      return fallback("Could not read the previous session. It remains untouched. You are using a temporary session.");
    }
    return {data,local:true,note:"",commit(next){
      try {
        if(!valid(next)) return "Could not validate the data. Your previous save is intact.";
        if(store.getItem(storeKey)!==last) return "There are changes in another tab. Nothing was replaced. Return to that tab or reload this page.";
        const raw=JSON.stringify(next);
        store.setItem(storeKey,raw);
        last=raw;
        return "";
      } catch {
        return "The browser could not save. Your previous settings are intact. Check available space and try again.";
      }
    }};
  }
  const book=data=>data.books[data.active];
  const options=data=>({...C.select(data.device,"device"),...C.select(book(data).prefs,"profile")});
  const latest=data=>Object.keys(slots).filter(id=>book(data).slots[id].cur).sort((a,b)=>book(data).slots[b].cur.seq-book(data).slots[a].cur.seq)[0];
  const resumeId=data=>book(data).slots[book(data).resumeId]?.cur ? book(data).resumeId : latest(data);
  const updateBook=(data,patch)=>({...data,books:data.books.map((b,i)=>i===data.active?{...b,...patch}:b)});
  const setPrefs=(data,obj)=>({...updateBook(data,{prefs:C.select(obj,"profile")}),device:C.select(obj,"device")});
  const remember=(data,id)=>resumeId(data)===id?data:updateBook(data,{resumeId:id});
  function changedSlot(data,id,row,select=false){
    // Repair or deletion of an unrelated slot is not a request to resume there.
    const previous=resumeId(data);
    const chosen=select?id:previous===id&&!row.cur?null:previous;
    return updateBook({...data,seq:data.seq+1},{
      resumeId:chosen??null,slots:{...book(data).slots,[id]:row}});
  }
  function record(data,id,run,stamp){
    const prev=book(data).slots[id];
    const cur={place:run.place,ms:run.ms,lamp:run.lamp,seq:data.seq+1,stamp};
    return changedSlot(data,id,{cur,prev:prev.cur||prev.prev},true);
  }
  function replace(data,id,restore){
    const {cur,prev}=book(data).slots[id];
    if (restore && !prev || !restore && !cur) return data;
    return changedSlot(data,id,{cur:restore?{...prev,seq:data.seq+1}:null,prev:cur});
  }
  const runFrom=r=>({place:r.place,lamp:r.lamp,ms:r.ms,practice:false});
  const samePlace=(a,b)=>!!(a&&b&&a.place===b.place&&a.lamp===b.lamp);
  function time(ms) {
    const n=Math.floor(ms/1000);
    return [Math.floor(n/60),n%60].map(x=>String(x).padStart(2,"0")).join(":");
  }
  return {ru,names,slots,places,scenarios,makeData,valid,connect,book,options,latest,resumeId,remember,setPrefs,record,replace,runFrom,samePlace,time};
});
