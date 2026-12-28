"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const C=require("./demo/catalog.js"),R=require("./demo/records.js");
const B=require("./demo/model.js"),V=require("./demo/views.js"),P=require("./demo/preview.js");
const tick=ms=>({type:"tick",ms});
const set=(type,value)=>({type,value});
const left=type=>({type,step:-1});
function draw(s) {
  const html=V.render(s);
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
  assert.equal(ids.length,new Set(ids).size,"Repeated ID on screen "+s.screen);
  assert.ok(ids.includes(s.focus),"Missing button "+s.focus+" on screen "+s.screen);
  assert.ok(ids.includes("heading"));
  assert.doesNotMatch(html,/undefined|NaN|\[object Object\]/);
  assert.ok(V.titleNames[s.screen]);
  assert.ok(R.valid(s.data));
  return html;
}
function travel(start,...actions){
  let s=start;
  for (const action of actions){
    s=B.reduce(s,action);
    draw(s);
  }
  return s;
}
const play=(...actions)=>travel(B.initial(),...actions);
const demo=play("profiles","profile-1");
const entry=play("start","skip");
const bell=travel(entry,tick(3750),"approach");
const pause=travel(bell,"pause");
const changed=travel(bell,"stepAway","pause");
const saved=travel(changed,"save","saveHere");
const sets=play("settings");
const own=s=>R.book(s.data);
const prefs=s=>R.options(s.data);
const memory=()=>{
  let data=null;
  return {getItem(){return data;},setItem(key,v){data=v;}};
};

test("An empty profile offers no Continue and the introduction leaves the warning unrevealed",()=>{
  const start=play("continue");
  assert.equal(start.focus,"start");
  assert.doesNotMatch(draw(start),/Continue/);
  for(const s of [play("start"),play("start","learn"),play("start","settings"),entry]){
    assert.doesNotMatch(draw(s),/Do not ring|They will hear/);
  }
  assert.match(draw(bell),/Do not ring/);
});
test("Players can adjust text and skip the lesson before entering the scene",()=>{
  const s=play("start","settings","preset-0","captionLang","apply");
  assert.equal(s.screen,"intro");
  assert.equal(s.focus,"settings");
  assert.equal(prefs(s).scale,125);
  const scene=draw(travel(s,"skip","approach"));
  assert.ok(scene.includes(R.ru.line));
  assert.match(scene,/lang="ru"/);
});
test("Practice honors a new key and leaves progress unchanged",()=>{
  const s=play("settings","tab-controls","key_act",set("assign","KeyQ"),"apply","start","learn");
  assert.match(draw(s),/<kbd>Q<\/kbd>/);
  assert.equal(B.shortcut(s,"KeyE"),null);
  const solved=travel(s,B.shortcut(s,"KeyQ"));
  assert.ok(solved.lessonDone);
  assert.equal(R.latest(solved.data),undefined);
  const world=travel(solved,"skip");
  assert.equal(B.shortcut(world,"KeyQ"),"approach");
});
test("Replaying the lesson during pause preserves choice, lantern and time",()=>{
  const s=travel(changed,"replay","learn","practice",tick(45000),"skip");
  assert.equal(s.screen,"pause");
  assert.deepEqual(s.run,changed.run);
  assert.deepEqual(s.data,changed.data);
});
test("Skipping the introduction keeps practice available",()=>{
  const s=play("settings","tab-game","lessons","apply","start");
  assert.equal(s.screen,"world");
  assert.equal(travel(s,"pause","replay","learn").screen,"lesson");
});
test("The clock runs in the scene and ignores empty or invalid intervals",()=>{
  for(const ms of [0,-500,Infinity,NaN])assert.equal(B.reduce(bell,tick(ms)),bell);
  assert.equal(R.time(59999),"00:59");
  assert.equal(R.time(60000),"01:00");
  assert.equal(R.time(6000000),"100:00");
});
test("Nested dialogs and the journal stop time and world actions",()=>{
  for(const path of [["journal"],["pause"],["pause","save"],["pause","load"],["pause","settings","contrast","back"],["pause","bench"]]){
    const s=travel(bell,...path);
    const later=travel(s,tick(80000),"stepAway","light");
    assert.deepEqual(later.run,bell.run);
  }
  assert.equal(travel(pause,tick(60000),"resume",tick(250)).run.ms,4000);
});
test("Focus loss and disconnection return to a safe pause",()=>{
  assert.equal(travel(bell,"window-blur","window-blur").screen,"pause");
  const s=travel(bell,"bench","unplug","keyboard");
  assert.equal(s.screen,"pause");
  assert.deepEqual(s.run,bell.run);
  assert.equal(travel(bell,"bench","art","back").screen,"pause");
});
test("The strike can be canceled and confirming it changes the outcome",()=>{
  const ready=travel(bell,"strike");
  assert.equal(ready.focus,"back");
  assert.deepEqual(travel(ready,"back").run,bell.run);
  assert.equal(travel(ready,"strike").run.place,"struck");
  const s=travel(pause,"settings","tab-game","guard","apply","resume","strike");
  assert.equal(s.run.place,"struck");
});
test("Elapsed time alone leaves the checkpoint unchanged",()=>{
  for(const ms of [125,20000]){
    const s=travel(bell,tick(ms),"pause");
    assert.ok(!B.dirty(s));
    assert.equal(travel(s,"exit").screen,"home");
  }
  assert.ok(B.dirty(travel(bell,"light")));
  assert.ok(B.dirty(changed));
});
test("Manual saves and autosaves are independent",()=>{
  const {slots}=own(saved);
  assert.equal(slots.m1.cur.place,"quiet");
  assert.equal(slots.auto.cur.place,"bell");
  assert.equal(travel(saved,"exit","continue").run.place,"quiet");
  assert.deepEqual(travel(saved,"exit","load","pick-auto","loadHere").run,bell.run);
});
test("An explicitly selected earlier save becomes the resume point without a rewrite",()=>{
  const s=travel(demo,"load","pick-m1","loadHere","pause","exit");
  assert.equal(R.latest(s.data),"auto");
  assert.equal(R.resumeId(s.data),"m1");
  assert.deepEqual(own(s).slots,own(demo).slots);
  assert.equal(travel(s,"continue").run.place,"entry");
});
test("A new game explains the upcoming autosave change in advance",()=>{
  const s=travel(demo,"start");
  assert.equal(s.screen,"newRun");
  assert.equal(s.focus,"back");
  assert.deepEqual(travel(s,"back").data,demo.data);
  const fresh=travel(s,"fresh","skip","approach");
  assert.deepEqual(own(fresh).slots.auto.prev,own(demo).slots.auto.cur);
  assert.deepEqual(own(fresh).slots.m2,own(demo).slots.m2);
});
test("Overwriting a manual save requires confirmation and the old version can be restored",()=>{
  const s=travel(saved,"resume","return","pause","save","pick-m1","saveHere");
  assert.equal(s.screen,"confirm");
  assert.deepEqual(travel(s,"back").data,saved.data);
  const updated=travel(s,"accept");
  assert.equal(own(updated).slots.m1.cur.place,"entry");
  const restored=travel(updated,"load","pick-m1","restore","accept");
  assert.equal(own(restored).slots.m1.cur.place,"quiet");
  assert.equal(own(restored).slots.m1.prev.place,"entry");
});
test("Deletion and recovery are available from the main menu and Pause",()=>{
  for(const start of [demo,travel(demo,"continue","pause")]){
    const q=travel(start,"load","pick-m2","remove");
    assert.equal(q.focus,"back");
    assert.match(draw(q),/Delete save/);
    const erased=travel(q,"accept");
    assert.equal(own(erased).slots.m2.cur,null);
    assert.equal(own(erased).slots.m2.prev.place,"quiet");
    const fixed=travel(erased,"restore","accept");
    assert.equal(own(fixed).slots.m2.cur.place,"quiet");
  }
});
test("Manual actions cannot overwrite or delete the autosave",()=>{
  const s=travel(pause,"save","pick-auto");
  assert.equal(s.library.target,"m1");
  assert.equal(travel(pause,"load","pick-auto","remove").screen,"saves");
});
test("A player can cancel loading another save after changing the world",()=>{
  const s=travel(changed,"load","pick-auto","loadHere");
  assert.equal(s.screen,"confirm");
  assert.deepEqual(travel(s,"back","back").run,changed.run);
  assert.equal(travel(s,"accept").run.place,"bell");
});
test("Autosave failure leaves the scene playable without creating a save",()=>{
  const s=play("bench","fail","back","start","skip","approach");
  assert.ok(s.error&&B.dirty(s));
  assert.equal(R.latest(s.data),undefined);
  assert.equal(travel(s,"pause","exit","abandon").focus,"start");
});
test("An exit failure preserves work and a successful retry closes the session",()=>{
  const s=travel(changed,"bench","fail","back","exit","saveExit","saveHere");
  assert.ok(s.error);
  assert.equal(s.screen,"saves");
  assert.deepEqual(s.run,changed.run);
  assert.deepEqual(s.data,changed.data);
  const retry=travel(s,"back","back","bench","fail","back","exit","saveExit","saveHere");
  assert.equal(retry.screen,"home");
  assert.equal(travel(retry,"continue").run.place,"quiet");
});
test("Opening either side of a conflict or a recovered copy preserves the profile",()=>{
  for(const [id,scenario] of Object.entries(R.scenarios)){
    const s=travel(demo,"bench",id);
    assert.equal(s.library.target,"case");
    assert.match(draw(s),new RegExp(scenario.title.replace("?","")));
    if(id==="newer")assert.equal(B.reduce(s,"open-0"),s);
    scenario.choices.forEach((choice,i)=>{
      const opened=travel(s,"open-"+i);
      assert.equal(opened.run.place,choice[1]);
      assert.ok(opened.run.practice);
      assert.deepEqual(travel(opened,"return","approach","pause","exit","abandon").data,demo.data);
    });
  }
});
test("Opening a practice copy from Pause protects unsaved choices",()=>{
  const s=travel(changed,"bench","offline","open-0");
  assert.equal(s.screen,"confirm");
  assert.equal(travel(s,"back","back").run.place,"quiet");
  assert.ok(travel(s,"accept").run.practice);
});

test("Each row across seven categories has a valid value and reachable focus",()=>{
  const visited=new Set();
  for(const group of Object.keys(C.tabs)){
    const tab=travel(sets,"tab-"+group);
    for(const scheme of group==="controls"?[tab,travel(tab,"input")]:[tab]){
      for(const k of C.section(group,scheme.draft)){
        visited.add(k);
        const rule=C.config[k];
        const down=rule.range&&scheme.draft[k]===rule.choices.at(-1);
        const after=travel(scheme,down?left(k):k);
        assert.ok(C.config[k].choices.includes(after.draft[k]));
        if (C.config[k].binding)assert.equal(after.screen,"binding");
        else if(!C.locked(scheme.draft,k,false)) {
          assert.notEqual(after.draft[k],scheme.draft[k],"Field unchanged "+k);
          assert.equal(B.changes(after).includes(k),after.draft[k]!==prefs(scheme)[k],"Incorrect comparison for "+k);
        }
      }
    }
  }
  assert.equal(visited.size,C.ids.length);
  assert.equal(visited.size,57);
});
test("Apply and cancel return focus to the originating control",()=>{
  for(const start of [B.initial(),pause,play("start")]){
    const s=travel(start,"settings","tab-text","scale","cues","back");
    assert.equal(s.screen,"review");
    const cancelled=travel(s,"discard"), applied=travel(s,"back","apply");
    for(const end of [cancelled,applied]){
      assert.equal(end.screen,start.screen);
      assert.equal(end.focus,"settings");
      assert.deepEqual(end.run,start.run);
      assert.equal(end.draft,null);
    }
    assert.deepEqual(cancelled.data,start.data);
    assert.equal(prefs(applied).scale,125);
    assert.equal(prefs(applied).cues,false);
  }
});
test("Reset affects one category and cancel restores personal settings",()=>{
  const s=travel(sets,"tab-sound","preset-0","tab-text","preset-0","apply");
  const edit=travel(s,"settings","tab-sound","reset");
  assert.equal(edit.draft.scale,125);
  assert.equal(edit.draft.music,C.def.music);
  assert.deepEqual(travel(edit,"back","discard").data,s.data);
});
test("A graphics preset allows individual edits and comparison preserves the draft",()=>{
  const s=travel(sets,"tab-graphics","preset-2","fog");
  assert.equal(s.draft.textures,"High");
  assert.equal(s.draft.fog,"Off");
  const before=travel(s,"compare");
  assert.notEqual(P.study(before),P.study(s));
  assert.deepEqual(travel(before,"compare").draft,s.draft);
});
test("Dynamic resolution locks render scale and retains its earlier value",()=>{
  const s=travel(sets,"tab-graphics",set("renderScale",75),"dynamic","renderScale");
  assert.equal(s.draft.renderScale,75);
  assert.match(s.message,/dynamic resolution/);
  assert.equal(travel(s,"dynamic",left("renderScale")).draft.renderScale,70);
});
test("Device limits preserve personal choices and vice versa",()=>{
  const s=travel(sets,"resolution","hz","hdr","apply","keep","bench","portable","back","settings");
  assert.equal(C.effective(s.draft,true).resolution,"1280 × 720");
  assert.equal(C.effective(s.draft,true).hdr,false);
  const revert=travel(s,"resolution","reset","apply","bench","portable","back");
  assert.equal(prefs(revert).resolution,"2560 × 1440");
  assert.equal(prefs(revert).hz,120);
  assert.equal(prefs(revert).hdr,true);
});
test("The sample display limits refresh rate at maximum resolution",()=>{
  const s=travel(sets,"hz","resolution","resolution","hz");
  assert.equal(s.draft.hz,60);
  assert.ok(C.locked(s.draft,"hz",false));
});
test("Timeout, cancel and focus loss roll back only display mode fields",()=>{
  const s=travel(sets,"mode","hdr","brightness","tab-text","scale","apply");
  assert.equal(s.screen,"trial");
  for (const stop of ["back","revert","window-blur",tick(20001)]){
    const end=travel(s,stop);
    assert.equal(end.screen,"settings");
    assert.equal(end.draft.mode,C.def.mode);
    assert.equal(end.draft.hdr,false);
    assert.equal(end.draft.scale,125);
    assert.equal(end.draft.brightness,105);
    assert.equal(end.data,s.data);
  }
});
test("Extending or confirming a display test keeps the game paused",()=>{
  const s=travel(pause,"settings","resolution","review","apply","extend",tick(21000));
  assert.equal(s.screen,"trial");
  assert.equal(s.remaining,19000);
  const done=travel(s,"keep");
  assert.equal(done.screen,"pause");
  assert.equal(prefs(done).resolution,"2560 × 1440");
  assert.equal(done.run.ms,pause.run.ms);
});
test("Two profiles share graphics and retain separate preferences and saves",()=>{
  const personal=travel(saved,"exit","settings","tab-text","scale","tab-graphics","preset-2","apply");
  const other=travel(personal,"profiles","profile-1");
  assert.equal(prefs(other).scale,100);
  assert.equal(prefs(other).textures,"High");
  assert.equal(own(other).slots.m1.cur.place,"entry");
  const back=travel(other,"profiles","profile-0");
  assert.equal(prefs(back).scale,125);
  assert.deepEqual(own(back).slots,own(personal).slots);
});
test("Both layouts distinguish swapping assigned buttons from canceling",()=>{
  for(const [prefix,id,value] of [["key_","KeyE","KeyF"],["pad_","X","Y"]]){
    const s=travel(sets,"tab-controls",...(prefix==="pad_"?["input"]:[]),prefix+"act",set("assign",value));
    assert.equal(s.screen,"swap");
    assert.equal(travel(s,"back").draft[prefix+"act"],id);
    const exchanged=travel(s,"exchange");
    assert.equal(exchanged.draft[prefix+"light"],id);
    assert.equal(exchanged.draft[prefix+"act"],value);
    assert.ok(C.valid(exchanged.draft,"profile"));
  }
});
test("Invalid input, cancel and reset keep focus visible",()=>{
  const s=travel(sets,"tab-controls","key_act",set("assign","Escape"));
  assert.ok(s.error);
  const reset=travel(s,"window-blur","input","pad_act",set("assign","RB"),"reset","review","back");
  assert.equal(reset.focus,"input");
  assert.equal(reset.draft.input,"Keyboard");
});
test("The camera respects sensitivity, inversion and marker bounds",()=>{
  const move={type:"aim",x:6,y:6};
  const s=travel(sets,"tab-camera",set("sense",150),"invert",move);
  assert.deepEqual(s.aim,{x:59,y:43});
  assert.deepEqual(travel(s,"compare",move).aim,{x:65,y:49});
  assert.deepEqual(travel(s,{type:"aim",x:900,y:900}).aim,{x:95,y:5});
});
test("Master and group levels are independent",()=>{
  const s=travel(sets,"tab-sound","preset-0");
  assert.equal(C.meter(s.draft,"music"),24);
  const off=travel(s,set("master",0));
  assert.equal(C.meter(off.draft,"music"),0);
  assert.equal(off.draft.music,30);
});
test("Subtitle language, speaker name and sound captions can change independently",()=>{
  const s=travel(pause,"settings","tab-text","speaker","cues","captionLang","apply","resume");
  assert.equal(C.def.captionLang,"English");
  assert.match(draw(bell),/Do not ring the bell\. They will hear\./);
  assert.match(draw(bell),/Beam creaking/);
  assert.ok(draw(s).includes(R.ru.line));
  assert.match(draw(s),/lang="ru"/);
  assert.ok(!draw(s).includes(R.ru.keeper) && !draw(s).includes(R.ru.beam));
  const en=travel(s,"pause","settings","tab-text","captionLang","apply","resume");
  assert.match(draw(en),/Do not ring/);
  assert.doesNotMatch(draw(en),/Keeper|Beam creaking/);
});
test("Saves and bindings survive a restart when storage is available",()=>{
  const store=memory();
  const session=R.connect(()=>store);
  const s=travel(saved,"settings","tab-controls","key_act",set("assign","KeyQ"),"apply");
  assert.equal(session.commit(s.data),"");
  const again=R.connect(()=>store);
  assert.deepEqual(again.data,s.data);
  assert.equal(B.shortcut(travel(B.initial(again.data),"continue"),"KeyQ"),"return");
});
test("Unknown versions, malformed text and invalid actions leave source data intact",()=>{
  const dup=R.makeData();
  dup.books[0].prefs.key_act=dup.books[0].prefs.key_light;
  for(const raw of ["{",JSON.stringify({...R.makeData(),version:9}),JSON.stringify(dup)]){
    const store=memory();
    store.setItem("unused",raw);
    const session=R.connect(()=>store);
    assert.equal(session.local,false);
    session.commit(saved.data);
    assert.equal(store.getItem(),raw);
  }
  assert.equal(R.connect(()=>{throw new Error("denied");}).local,false);
});
test("A stale tab cannot overwrite new progress",()=>{
  const store=memory(), first=R.connect(()=>store),second=R.connect(()=>store);
  assert.equal(first.commit(saved.data),"");
  assert.match(second.commit(demo.data),/another tab/);
  assert.deepEqual(R.connect(()=>store).data,saved.data);
});
test("Storage failure leaves a retry path without false success",()=>{
  const fail=()=>"No space left";
  const s=travel(changed,"exit","saveExit");
  const no=B.transaction(s,"saveHere",fail);
  assert.equal(no.screen,"saves");
  assert.ok(no.error);
  assert.deepEqual(no.data,s.data);
  assert.equal(B.transaction(no,"saveHere",()=>"").screen,"home");
  const auto=B.transaction(entry,"approach",fail);
  assert.equal(auto.run.place,"bell");
  assert.ok(B.dirty(auto));
  assert.equal(R.latest(auto.data),undefined);
  const blocked=B.transaction(travel(sets,"resolution","apply"),"keep",fail);
  assert.ok(blocked.error);
  assert.equal(blocked.screen,"settings");
  assert.equal(blocked.draft.resolution,C.def.resolution);
});
test("Waiting, failure and an empty profile have distinct presentations",()=>{
  const s=play("bench","scan");
  assert.match(draw(s),/Checking saves/);
  assert.doesNotMatch(draw(s),/No saves yet|Continue|Start game/);
  const failed=travel(s,"scanError");
  assert.match(draw(failed),/Check interrupted/);
  assert.doesNotMatch(draw(failed),/No saves yet/);
  const done=travel(failed,"retryScan","scanOk");
  assert.match(draw(done),/No saves yet/);
  assert.equal(travel(done,"leaveScan").screen,"home");
  assert.deepEqual(done.data,s.data);
});
test("A late reply after retry or a profile change cannot alter the current result",()=>{
  const old=play("bench","scan");
  const response={type:"read-result",attempt:old.scan.attempt,profile:old.scan.profile,result:"ok"};
  const retry=travel(old,"scanError","retryScan");
  assert.equal(travel(retry,response),retry);
  const other=travel(retry,"back","back","profiles","profile-1","bench","scan");
  assert.equal(travel(other,{...response,attempt:other.scan.attempt}),other);
  const done=travel(other,"scanOk");
  assert.match(draw(done),/Saves found/);
  assert.equal(travel(done,"openFound","loadHere").run.place,"bell");
});
test("Replies during setup preserve the draft and a paused test keeps time stopped",()=>{
  const scan=travel(changed,"bench","scan");
  const inSettings=travel(scan,"settings","tab-sound","preset-0",tick(7000));
  const result=travel(inSettings,{type:"read-result",attempt:scan.scan.attempt,profile:scan.data.active,result:"ok"});
  assert.equal(result.screen,"settings");
  assert.deepEqual(result.draft,inSettings.draft);
  assert.equal(result.focus,inSettings.focus);
  const end=travel(result,"apply");
  assert.match(draw(end),/Saves found/);
  assert.equal(prefs(end).music,30);
  const loading=travel(end,"openFound","loadHere");
  assert.equal(loading.screen,"confirm");
  const back=travel(loading,"back","back");
  assert.equal(back.screen,"pause");
  assert.deepEqual(back.run,changed.run);
});
test("Focus loss and motion blur work independently",()=>{
  const s=travel(sets,"tab-camera","blur");
  assert.equal(s.draft.blur,true);
  assert.deepEqual(travel(s,"window-blur").draft,s.draft);
  const applied=travel(s,"apply","start","skip","window-blur");
  assert.equal(applied.screen,"pause");
  assert.equal(prefs(applied).blur,true);
});
test("Restoring a neighboring backup keeps Continue at the selected save",()=>{
  for(const start of [demo,travel(demo,"load","pick-m1","loadHere","pause")]){
    const s=travel(start,"load","pick-m2","remove","accept","restore","accept");
    assert.equal(R.latest(s.data),"m2");
    assert.equal(R.resumeId(s.data),R.resumeId(start.data));
    assert.deepEqual(start.run,s.run);
    const fresh=B.initial(JSON.parse(JSON.stringify(s.data)));
    assert.equal(travel(fresh,"continue").run.place,travel(B.initial(start.data),"continue").run.place);
    assert.equal(travel(s,"loadHere","pause","exit","continue").run.place,"quiet");
  }
});
test("Restoring the last deleted save makes Continue available again",()=>{
  const only=travel(entry,"pause","save","saveHere","exit");
  const gone=travel(only,"load","pick-m1","remove","accept");
  assert.equal(R.resumeId(gone.data),undefined);
  assert.doesNotMatch(draw(travel(gone,"back")),/id="continue"/);
  assert.equal(B.initial(gone.data).focus,"start");
  const fixed=travel(gone,"restore","accept","back");
  assert.equal(fixed.focus,"load");
  assert.equal(B.initial(fixed.data).focus,"continue");
  assert.equal(R.resumeId(fixed.data),"m1");
});
test("Draft movement leaves saves, time and hall bindings unchanged",()=>{
  const controls=travel(changed,"settings","tab-controls","key_act",set("assign","KeyW"),"exchange");
  const start=travel(controls,"tryWalk",tick(15000));
  assert.equal(B.shortcut(start,"KeyW"),"walk-act");
  assert.equal(B.shortcut(start,"KeyE"),"walk-forward");
  assert.equal(B.shortcut(start,"KeyD"),"walk-right");
  const early=travel(start,"walk-act");
  assert.ok(!early.walk.lit);
  const done=travel(early,...["KeyE","KeyE","KeyD","KeyD","KeyW"].map(code=>B.shortcut(start,code)));
  assert.equal(done.walk.lit,true);
  assert.equal(done.walk.steps,4);
  assert.equal(B.shortcut(done,"KeyW"),null);
  const end=travel(done,"back","back","discard");
  assert.equal(end.screen,"pause");
  assert.deepEqual(end.data,changed.data);
  assert.deepEqual(end.run,changed.run);
  assert.equal(B.shortcut(travel(end,"resume"),"KeyW"),null);
});
test("On-screen gamepad directions work at the edge and after restarting practice",()=>{
  const start=travel(sets,"tab-controls","input","tryWalk");
  assert.match(draw(start),/D-pad ↑/);
  const leftEdge=travel(start,"walk-left","walk-left");
  assert.equal(leftEdge.walk.x,0);
  assert.equal(leftEdge.walk.steps,1);
  const done=travel(leftEdge,"restartWalk","walk-right","walk-forward","walk-forward","walk-right","walk-act");
  assert.equal(done.walk.lit,true);
  assert.equal(travel(done,"back").focus,"tryWalk");
  assert.deepEqual(travel(done,"restartWalk").walk,start.walk);
  assert.equal(prefs(travel(done,"back","apply")).input,"Gamepad");
});
test("Adding movement preserves an existing W action binding",()=>{
  const legacy=R.makeData();
  for(const book of legacy.books){
    for(const k of Object.keys(C.movement))for(const device of ["key_","pad_"])delete book.prefs[device+k];
  }
  legacy.books[0].prefs.key_act="KeyW";
  const raw=JSON.stringify(legacy);
  const storage=memory();
  storage.setItem("old",raw);
  const session=R.connect(()=>storage);
  assert.equal(session.local,true);
  assert.equal(storage.getItem(),raw);
  assert.equal(R.options(session.data).key_act,"KeyW");
  assert.notEqual(R.options(session.data).key_forward,"KeyW");
  assert.equal(session.data.books[1].prefs.key_forward,"KeyW");
  assert.deepEqual(session.data.books[1].slots,legacy.books[1].slots);
  assert.equal(session.commit(session.data),"");
  assert.deepEqual(R.connect(()=>storage).data,session.data);
});

test("Reproducible tour of all screens including errors and interruptions",()=>{
  let seed=730457;
  const next=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const sample=a=>a[Math.floor(a.length*next())];
  const screens=new Set();
  for(let i=0;i<120;i++){
    let s=i%2?demo:B.initial();
    const log=[];
    for(let j=0;j<210;j++){
      screens.add(s.screen);
      try{
        const html=draw(s);
        const targets=Array.from(html.matchAll(/<(?:button|input) [^>]*?id="([^"]+)"/g),m=>m[1]);
        assert.ok(targets.includes(s.focus),"Focus must point to a button or slider");
        const k=sample(targets), before=s;
        let e=k.startsWith("bind-")?set("assign",k.slice(5)):k.startsWith("aim-")?{type:"aim",x:6,y:0}:{type:k};
        if(next()<.04)e={type:"window-blur"};
        if(next()<.055)e=tick(20130);
        e.now=1798280000000+i*210+j;
        log.push(e.type);
        s=e.type!=="tick"&&next()<.025?B.transaction(s,e,()=>"Retry save"):B.reduce(s,e);
        if(["walk","lesson"].includes(before.screen))assert.deepEqual(before.data,s.data);
      }catch(error){
        error.message+=" · run "+i+" · step "+j+" · "+s.screen+" · "+log.slice(-12).join(" → ");
        throw error;
      }
    }
    draw(s);
  }
  assert.deepEqual([...screens].sort(),Object.keys(V.titleNames).sort());
});

const fs=require("node:fs"), path=require("node:path"), os=require("node:os");
const {spawnSync}=require("node:child_process");
const build=require("./build.cjs");

function crlfCopy(t){
  const root=fs.mkdtempSync(path.join(os.tmpdir(),"gameui-crlf-"));
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  fs.cpSync(path.join(__dirname,"demo"),path.join(root,"demo"),{recursive:true});
  for(const file of ["build.cjs","catalog.md"]){
    fs.copyFileSync(path.join(__dirname,file),path.join(root,file));
  }
  const files=["build.cjs","catalog.md",
    ...fs.readdirSync(path.join(root,"demo"))
      .filter(name=>/\.(js|html|css)$/.test(name))
      .map(name=>path.join("demo",name))];
  for(const file of files){
    const p=path.join(root,file);
    fs.writeFileSync(p,fs.readFileSync(p,"utf8").replace(/\r?\n/g,"\r\n"));
  }
  return root;
}
function runBuild(root,command){
  const result=spawnSync(process.execPath,["build.cjs",command],{cwd:root,encoding:"utf8"});
  assert.ifError(result.error);
  return result;
}
function successfulBuild(root,command){
  const result=runBuild(root,command);
  assert.equal(result.status,0,result.stderr||result.stdout);
}
test("CRLF checkout checks and builds the same byte-identical standalone HTML",t=>{
  const root=crlfCopy(t);
  assert.ok(fs.readFileSync(path.join(root,"demo","index.html"),"utf8").includes("\r\n"));
  successfulBuild(root,"--check");
  successfulBuild(root,"--write");
  const html=fs.readFileSync(path.join(root,"dist","Tower-of-Silence.html"));
  assert.deepEqual(html,Buffer.from(build.standalone()));
  assert.deepEqual(fs.readFileSync(path.join(root,"catalog.md")),Buffer.from(build.catalog()));
  successfulBuild(root,"--check");
  // A CRLF-generated copy must compare equally, but changed content must not.
  const page=path.join(root,"dist","Tower-of-Silence.html");
  fs.writeFileSync(page,html.toString("utf8").replace(/\n/g,"\r\n"));
  successfulBuild(root,"--check");
  fs.appendFileSync(page,"<!-- stale -->");
  const stale=runBuild(root,"--check");
  assert.notEqual(stale.status,0);
  assert.match(stale.stderr,/needs to be rebuilt/);
});

test("Line-ending normalization cannot hide a stale catalog",t=>{
  const root=crlfCopy(t);
  fs.appendFileSync(path.join(root,"catalog.md"),"Stale catalog\r\n");
  const result=runBuild(root,"--check");
  assert.notEqual(result.status,0);
  assert.match(result.stderr,/needs to be rebuilt/);
});
