(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./catalog.js"),require("./records.js"));
  else root.Belfry = factory(root.BelfryConfig,root.BelfryRecords);
})(globalThis, function (C,R) {
  "use strict";
  function initial(data=R.makeData()){
    return {data,screen:"home",focus:R.latest(data)?"continue":"start",message:"",error:false,run:null,baseline:null,
      lab:{art:true,fail:false,portable:false},origin:null,introFrom:null,lessonDone:false,
      section:"display",draft:null,selected:"mode",compare:false,aim:{x:50,y:52},binding:null,swap:null,remaining:0,
      library:null,confirm:null,scan:null,requestNo:0,walk:null,extra:null};
  }
  const dirty=s=>!!s.run&&!R.samePlace(s.run,s.baseline);
  const changes=s=>C.changed(R.options(s.data),s.draft);
  const clockMs=20000;
  const walkStart=()=>({x:1,y:3,goalX:3,goalY:1,lit:false,steps:0});
  const pendingVideo=s=>!s.lab.portable&&changes(s).some(id=>C.risky.includes(id));
  const stageKeys={entry:"approach",bell:"stepAway",quiet:"return",struck:"return"};
  const go=(s,screen,focus,patch={})=>({...s,screen,focus,message:"",error:false,...patch});
  const fault=(s,message,focus=s.focus)=>({...s,focus,message,error:true});
  const home=(s,message="")=>go(s,"home",R.latest(s.data)?"continue":"start",{run:null,baseline:null,library:null,extra:null,confirm:null,scan:null,introFrom:null,message});
  const waiting=(s,message="")=>go(s,"pause","resume",{message});
  const begin=s=>go(s,"world","approach",{run:{place:"entry",lamp:false,ms:0,practice:false},baseline:null,introFrom:null,lessonDone:false});
  const launch=s=>R.options(s.data).lessons?go(s,"intro","learn",{introFrom:"home"}):begin(s);
  const leaveIntro=s=>s.introFrom==="pause"?go(s,"pause","replay",{introFrom:null}):begin(s);
  const afterIntro=s=>s.introFrom==="pause"?go(s,"pause","replay",{introFrom:null}):go(s,"home","start",{introFrom:null});
  function loadPoint(s,point,practice=false){
    const run={...R.runFrom(point),practice};
    const data=!practice&&s.library?R.remember(s.data,s.library.target):s.data;
    return go(s,"world","pause",{data,run,baseline:{...run},library:null,extra:null,confirm:null,
      message:practice?"Practice copy open. Autosave is off.":""});
  }
  function openBook(s,mode,from,scenario=null){
    const first=mode==="load" ? R.resumeId(s.data)||"m1" : ["m1","m2","m3"].find(k=>!R.book(s.data).slots[k].cur)||"m1";
    const target=scenario?"case":first;
    return go(s,"saves","pick-"+target,{library:{mode,from,scenario,target},confirm:null});
  }
  function startScan(s,from) {
    const requestNo=s.requestNo+1;
    return go(s,"scan","settings",{requestNo,origin:null,
      scan:{from,profile:s.data.active,attempt:requestNo,status:"waiting"}});
  }
  function answerScan(s,e){
    const r=s.scan;
    if(!r||r.status!=="waiting"||r.attempt!==e.attempt||r.profile!==e.profile||
        r.profile!==s.data.active||!["ok","error"].includes(e.result))return s;
    // A delayed reply can update the ticket, never steal focus from a nested screen.
    return {...s,scan:{...r,status:e.result},message:"",error:false};
  }
  function leaveBook(s){
    const target=s.library.from;
    const focus=target==="exit"?"saveExit":s.library.mode==="load"?"load":"save";
    return go(s,target,focus,{library:null,confirm:null});
  }
  const confirm=(s,what,source,point=null)=>go(s,"confirm","back",{confirm:{what,source,point}});
  const saveError=(s,focus)=>fault(s,"Save failed. The scene and previous saves are intact. Turn off the simulated failure in the test panel to retry.",focus);
  function saveHere(s,now){
    const {target,from}=s.library;
    if (s.lab.fail) return saveError(go(s,"saves","saveHere",{confirm:null}),"saveHere");
    const data=R.record(s.data,target,s.run,now);
    const next={...s,data,baseline:{...s.run},library:null,confirm:null};
    const msg=R.slots[target]+" · Saved.";
    return from==="exit"?home(next,msg):go(next,"pause","save",{message:msg});
  }
  function graphicsBack(s,reason){
    const original=R.options(s.data);
    const draft={...s.draft};
    for (const k of C.risky) draft[k]=original[k];
    return go(s,"settings","mode",{draft,section:"display",selected:"mode",remaining:0,compare:false,message:reason});
  }
  function finishSettings(s,apply){
    const data=apply?R.setPrefs(s.data,s.draft):s.data;
    const message=changes(s).length?(apply?"Settings applied.":"Changes discarded."):"";
    return go(s,s.origin,"settings",{data,draft:null,origin:null,binding:null,swap:null,remaining:0,compare:false,message});
  }
  function edit(s,patch,id){
    const draft={...s.draft,...patch};
    const rows=C.section(s.section,draft);
    const chosen=C.config[id]?id:s.selected;
    return go(s,"settings",id,{draft,selected:rows.includes(chosen)?chosen:rows[0],compare:false});
  }
  function newBinding(s,value) {
    const id=s.binding;
    const rule=C.config[id];
    if (!rule.choices.includes(value)) return fault(s,"Choose a letter or number. Press Esc to cancel.","back");
    const conflict=C.ids.find(k=>k!==id&&C.config[k].binding===rule.binding&&s.draft[k]===value);
    if (conflict) return go(s,"swap","back",{swap:conflict});
    return {...edit(s,{[id]:value},id),binding:null,swap:null};
  }

  function reduce(s,event) {
    const e=typeof event==="string"?{type:event}:event;
    const id=e.type;
    const now=e.now??Date.now();
    const o=R.options(s.data);
    if (id==="tick"){
      if(!Number.isFinite(e.ms)||e.ms<=0) return s;
      if(s.screen==="world") return {...s,run:{...s.run,ms:s.run.ms+e.ms}};
      if(s.screen==="trial") return s.remaining<=e.ms?graphicsBack(s,"Time is up. Previous display mode restored."):{...s,remaining:s.remaining-e.ms};
      return s;
    }
    if(id==="window-blur"){
      if(s.screen==="world") return waiting(s,"Window lost focus. The world is waiting for you.");
      if(s.screen==="trial") return graphicsBack(s,"Window lost focus. Display mode restored.");
      if(["binding","swap"].includes(s.screen)) return go(s,"settings",s.binding,{binding:null,swap:null});
      return s;
    }
    if(id==="read-result")return answerScan(s,e);
    if(id==="settings"&&["home","intro","pause","scan"].includes(s.screen)){
      const section=s.screen==="intro"?"text":s.section;
      const first=C.section(section,o)[0];
      return go(s,"settings",first,{draft:{...o},section,selected:first,origin:s.screen,compare:false,aim:{x:50,y:52}});
    }
    if(id==="bench"&&["home","pause","world"].includes(s.screen)){
      return go(s,"bench","conflict",{origin:s.screen==="world"?"pause":s.screen});
    }
    if(id==="load"&&["home","pause"].includes(s.screen)) return openBook(s,"load",s.screen);
    switch (s.screen){
      case "home":
        if(id==="profiles")return go(s,"profiles","profile-"+s.data.active);
        if(id==="start")return o.auto&&R.book(s.data).slots.auto.cur ? go(s,"newRun","back") : launch(s);
        if(id==="continue"&&R.resumeId(s.data))return loadPoint(s,R.book(s.data).slots[R.resumeId(s.data)].cur);
        break;
      case "newRun":
        if(id==="back")return go(s,"home","start");
        if(id==="fresh")return launch(s);
        break;
      case "profiles":
        if(id==="back")return go(s,"home","profiles");
        if(["profile-0","profile-1"].includes(id))return home({...s,data:{...s.data,active:Number(id.slice(-1))}});
        break;
      case "intro":
        if(id==="learn")return go(s,"lesson","practice",{lessonDone:false});
        if(id==="skip")return leaveIntro(s);
        if(id==="back")return afterIntro(s);
        break;
      case "lesson":
        if(id==="practice")return go(s,"lesson","skip",{lessonDone:true});
        if(id==="skip")return leaveIntro(s);
        if(id==="back")return go(s,"intro","learn",{lessonDone:false});
        break;
      case "world": {
        if(id==="pause"||id==="back")return waiting(s);
        if(id==="journal")return go(s,"journal","back");
        if(id==="light")return go(s,"world","light",{run:{...s.run,lamp:!s.run.lamp}});
        const place=s.run.place;
        const next=(p)=>go(s,"world",stageKeys[p],{run:{...s.run,place:p}});
        if(id==="approach"&&place==="entry"){
          const n=next("bell");
          if(!o.auto||s.run.practice)return n;
          if(s.lab.fail)return fault(n,"Autosave failed. You can pause and save manually.");
          return {...n,data:R.record(s.data,"auto",n.run,now),baseline:{...n.run},message:"Checkpoint saved."};
        }
        if(place==="bell"&&id==="stepAway")return next("quiet");
        if(place==="bell"&&id==="strike")return o.guard?go(s,"strikeCheck","back"):next("struck");
        if(["quiet","struck"].includes(place)&&id==="return")return next("entry");
        break;
      }
      case "journal":
        if (id==="back"||id==="journal")return go(s,"world","journal");
        break;
      case "strikeCheck":
        if(id==="back")return go(s,"world","stepAway");
        if(id==="strike")return go(s,"world","return",{run:{...s.run,place:"struck"}});
        break;
      case "pause":
        if(id==="resume"||id==="back"||id==="pause")return go(s,"world","pause");
        if(id==="save")return openBook(s,"save","pause");
        if(id==="replay")return go(s,"intro","learn",{introFrom:"pause"});
        if(id==="exit")return dirty(s)?go(s,"exit","back"):home(s);
        break;
      case "exit":
        if(id==="back")return go(s,"pause","exit");
        if(id==="saveExit")return openBook(s,"save","exit");
        if(id==="abandon")return home(s);
        break;

      case "saves": {
        const {mode,target,scenario}=s.library;
        const choose=id.startsWith("pick-")?id.slice(5):null;
        if(id==="back")return leaveBook(s);
        if(choose&&(Object.hasOwn(R.slots,choose)||(scenario&&choose==="case"))){
          if(choose==="auto"&&mode==="save")return s;
          return go(s,"saves",id,{library:{...s.library,target:choose}});
        }
        if(target==="case"){
          const option=R.scenarios[scenario]?.choices.find((x,i)=>id==="open-"+i);
          if(option&&mode==="load"){
            const [,place,ms,lamp]=option;
            const point={place,ms,lamp};
            return dirty(s)?confirm(s,"practice",id,point):loadPoint(s,point,true);
          }
          if(id==="other")return openBook(s,"load",s.library.from);
          break;
        }
        const {cur,prev}=R.book(s.data).slots[target];
        if(id==="saveHere"&&mode==="save"&&target!=="auto"&&s.run)return cur?confirm(s,"overwrite",id):saveHere(s,now);
        if(id==="loadHere"&&mode==="load"&&cur)return dirty(s)?confirm(s,"load",id,cur):loadPoint(s,cur);
        if(id==="remove"&&mode==="load"&&cur&&target!=="auto")return confirm(s,"remove",id);
        if(id==="restore"&&mode==="load"&&prev)return confirm(s,"restore",id);
        break;
      }
      case "confirm": {
        const {what,source,point}=s.confirm;
        if(id==="back")return go(s,"saves",source,{confirm:null});
        if(id!=="accept")break;
        if(what==="overwrite")return saveHere(s,now);
        if(what==="load"||what==="practice")return loadPoint(s,point,what==="practice");
        if(s.lab.fail)return saveError(go(s,"saves",source,{confirm:null}),source);
        const target=s.library.target;
        const data=R.replace(s.data,target,what==="restore");
        const available=s.run?.practice||Object.values(R.book(data).slots).some(row=>row.cur&&R.samePlace(row.cur,s.baseline));
        const restored=R.resumeId(data)===target?"Backup restored. Continue will take you here.":"Backup restored. Select Load to open it.";
        return go(s,"saves","pick-"+target,{data,confirm:null,baseline:available?s.baseline:null,
          message:what==="restore"?restored:"Save removed. You can restore it until you save to this slot again."});
      }
      case "bench":
        if(id==="back")return go(s,s.origin,"bench",{origin:null});
        if(id==="scan")return startScan(s,s.origin);
        if(["art","fail","portable"].includes(id))return go(s,"bench",id,{lab:{...s.lab,[id]:!s.lab[id]}});
        if(Object.hasOwn(R.scenarios,id))return openBook({...s,origin:null},"load",s.origin,id);
        if(id==="unplug"&&s.run)return go(s,"unplug","back",{origin:null});
        break;
      case "scan": {
        const {from,status,attempt,profile}=s.scan;
        if(id==="back")return go(s,"bench","scan",{origin:from,scan:null});
        if(id==="retryScan"&&status==="error")return startScan(s,from);
        if(id==="scanOk"||id==="scanError")
          return answerScan(s,{attempt,profile,result:id==="scanOk"?"ok":"error"});
        if(id==="openFound"&&status==="ok"&&R.resumeId(s.data))
          return openBook({...s,scan:null},"load",from);
        if(id==="leaveScan"&&status==="ok")return go(s,from,"bench",{scan:null});
        break;
      }
      case "unplug":
        if(id==="back")return waiting(s,"Controls restored. Time is paused.");
        if(id==="keyboard")return waiting({...s,data:R.setPrefs(s.data,{...o,input:"Keyboard"})},"Prompts switched to keyboard.");
        break;
      case "walk": {
        const w=s.walk;
        if(id==="back")return go(s,"settings","tryWalk",{walk:null});
        if(id==="restartWalk")return go(s,"walk","walk-forward",{walk:walkStart()});
        if(id==="walk-act"){
          if(w.x!==w.goalX||w.y!==w.goalY)return go(s,"walk",id,{message:"Move to the lantern first."});
          return go(s,"walk","back",{walk:{...w,lit:true}});
        }
        const direction=id.startsWith("walk-")?id.slice(5):"";
        if(Object.hasOwn(C.movement,direction)&&!w.lit){
          const [dx,dy]=C.movement[direction];
          const x=w.x+dx,y=w.y+dy;
          if(x<0||x>4||y<0||y>4)return go(s,"walk",id,{message:"Edge of the practice area. Try another direction."});
          return go(s,"walk",id,{walk:{...w,x,y,steps:w.steps+1}});
        }
        break;
      }
      case "settings": {
        if(id==="tryWalk"&&s.section==="controls")
          return go(s,"walk","walk-forward",{walk:walkStart(),compare:false});
        if(id.startsWith("tab-")&&Object.hasOwn(C.tabs,id.slice(4))){
          const section=id.slice(4);
          return go(s,"settings",id,{section,selected:C.section(section,s.draft)[0],compare:false});
        }
        if(id==="reset"){
          const patch=Object.fromEntries(C.ids.filter(k=>C.config[k].tab===s.section&&!(s.lab.portable&&C.risky.includes(k))).map(k=>[k,C.def[k]]));
          return edit(s,patch,id);
        }
        if(id==="compare")return go(s,"settings",id,{compare:!s.compare});
        if(id.startsWith("preset-")){
          const patch=Object.values(C.presets[s.section]||{})[Number(id.slice(7))];
          if(patch)return edit(s,patch,id);
        }
        if(id==="aim"&&s.section==="camera"){
          const clamp=x=>Math.max(5,Math.min(95,x));
          const dx=Number.isFinite(e.x)?e.x:0, dy=Number.isFinite(e.y)?e.y:0;
          const camera=s.compare?o:s.draft;
          return {...s,aim:e.center?{x:50,y:52}:{x:clamp(s.aim.x+dx*camera.sense/100),y:clamp(s.aim.y+dy*camera.sense/100*(camera.invert?-1:1))}};
        }
        if(id==="select"&&C.section(s.section,s.draft).includes(e.key))return {...s,selected:e.key};
        if(C.section(s.section,s.draft).includes(id)){
          const reason=C.locked(s.draft,id,s.lab.portable);
          if(reason)return go(s,"settings",id,{selected:id,message:reason});
          if(C.config[id].binding)return go(s,"binding","back",{binding:id,swap:null,selected:id,compare:false});
          const draft=C.edit(s.draft,id,e.step===-1?-1:1,e.value);
          return edit(s,draft,id);
        }
        if(id==="back")return changes(s).length?go(s,"review","back",{compare:false}):finishSettings(s,false);
        if(id==="review")return go(s,"review","back",{compare:false});
        if(id==="apply")return pendingVideo(s)?go(s,"trial","revert",{remaining:clockMs,compare:false}):finishSettings(s,true);
        break;
      }
      case "binding":
        if(id==="back")return go(s,"settings",s.binding,{binding:null});
        if(id==="assign")return newBinding(s,e.value);
        break;
      case "swap":
        if(id==="back")return go(s,"settings",s.binding,{binding:null,swap:null});
        if(id==="exchange")return {...edit(s,{[s.binding]:s.draft[s.swap],[s.swap]:s.draft[s.binding]},s.binding),binding:null,swap:null};
        break;
      case "review":
        if(id==="apply")return pendingVideo(s)?go(s,"trial","revert",{remaining:clockMs}):finishSettings(s,true);
        if(id==="discard")return finishSettings(s,false);
        if(id==="back")return go(s,"settings",s.selected);
        break;
      case "trial":
        if(id==="keep")return finishSettings(s,true);
        if(id==="extend")return {...s,remaining:s.remaining+clockMs};
        if(id==="back"||id==="revert")return graphicsBack(s,"Previous display mode restored. Other changes remain in your draft.");
        break;
    }
    return s;
  }

  function transaction(s,event,commit){
    const next=reduce(s,event);
    if(next.data===s.data)return next;
    const error=commit(next.data);
    if(!error)return next;
    if(next.screen==="world"&&s.screen==="world")return fault({...next,data:s.data,baseline:s.baseline},error);
    if(s.screen==="trial")return fault(graphicsBack(s,""),error,"mode");
    return fault(s,error);
  }
  function shortcut(s,code){
    if(s.screen==="binding"&&s.binding.startsWith("key_"))return {type:"assign",value:code};
    const o=s.screen==="walk"?s.draft:R.options(s.data);
    const key=Object.keys(C.bindings).find(k=>o["key_"+k]===code);
    if(s.screen==="walk")return !s.walk.lit&&(key==="act"||Object.hasOwn(C.movement,key))?"walk-"+key:null;
    if(Object.hasOwn(C.movement,key))return null;
    if(s.screen==="lesson"&&key==="act")return "practice";
    if(s.screen==="journal"&&key==="journal")return "journal";
    if(s.screen==="pause"&&key==="break")return "pause";
    if(s.screen!=="world"||!key)return null;
    return key==="break"?"pause":key==="act"?stageKeys[s.run.place]:key;
  }
  return {initial,dirty,changes,reduce,transaction,shortcut,pendingVideo,clockMs};
});
