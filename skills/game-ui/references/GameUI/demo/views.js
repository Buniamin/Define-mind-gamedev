(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./catalog.js"),require("./records.js"),require("./model.js"),require("./preview.js"));
  else root.BelfryViews = factory(root.BelfryConfig,root.BelfryRecords,root.Belfry,root.BelfryPreview);
})(globalThis, function (C,R,B,P) {
  "use strict";
  const titleNames={scan:"Checking saves",newRun:"New playthrough",home:"Main menu",profiles:"Profiles",intro:"Introduction",lesson:"Practice",world:"Hall by the Sea",
    journal:"Journal",strikeCheck:"Confirm strike",pause:"Pause",exit:"Return to menu",bench:"Test panel",unplug:"Gamepad connection",walk:"Movement test",
    settings:"Settings",binding:"Assign button",swap:"Button conflict",review:"Changes",trial:"Display test",saves:"Saves",confirm:"Confirmation"};
  const icon=name=>`<svg class="icon ${name}" aria-hidden="true"><use href="#${name}"/></svg>`;
  const star=icon("compass");
  const h=title=>`<h1 id="heading">${title}</h1>`;
  const tag=t=>`<p class="tag">${t}</p>`;
  const note=t=>`<p class="note">${t}</p>`;
  const button=(id,txt,cls="outline")=>`<button type="button" id="${id}" class="slim ${cls}">${txt}</button>`;
  const choose=(id,txt,cls="")=>`<button type="button" id="${id}" class="choice ${cls}">${star}<span>${txt}</span></button>`;
  const first=(id,txt)=>button(id,txt,"primary");
  const row=(id,txt,val)=>`<button type="button" id="${id}" class="row" aria-pressed="${val}"><span>${txt}</span><strong>${val?"On":"Off"}</strong></button>`;
  const choices=txt=>`<div class="choices">${txt}</div>`;
  const buttons=txt=>`<div class="actions">${txt}</div>`;
  const card=(title,caption,actions,extra="")=>`<section class="column dialog">${extra}${h(title)}<p class="copy">${caption}</p>${choices(actions)}</section>`;
  const where=r=>`${R.places[r.place].title} · ${R.time(r.ms)}`;
  const stamp=r=>r.stamp?new Date(r.stamp).toLocaleString("en-GB",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}):"Sample playthrough";
  const avatar=data=>R.names[data.active];
  const key=(o,name)=>`<kbd>${P.cue(o,name)}</kbd>`;
  const current=data=>R.book(data).slots[R.resumeId(data)]?.cur;
  const profileBtn=(data)=>button("profiles",star+avatar(data),"tool");
  function home(s,o) {
    const slot=current(s.data);
    const record=slot ? `${choose("continue","Continue")}
      <div class="record"><p>${R.slots[R.resumeId(s.data)]} · ${where(slot)}</p>
      ${o.goals?`<p class="goal">${R.places[slot.place].goal}</p>`:""}</div>`:"";
    return `<section class="column home"><div class="brand">
      <div class="seal" aria-hidden="true">${star}</div>
      <h1 id="heading">Tower of<br><span>Silence</span></h1><div class="rule" aria-hidden="true"></div></div>
      ${choices(record+choose("start",slot?"New game":"Start game")+choose("load","Saves")+choose("settings","Settings"))}
      </section>`;
  }
  function profiles(s){
    return `<section class="column dialog">${tag("Your settings and saves")}${h("Who’s playing?")}
      <div class="profileRows">${R.names.map((name,i)=>{
        const point=current({...s.data,active:i});
        return `<button class="entryRow" type="button" id="profile-${i}" aria-pressed="${s.data.active===i}">
          <b>${name}${s.data.active===i?" · You":""}</b><span>${point?where(point):"From the start"}</span></button>`;
      }).join("")}</div>
      ${note("The Keeper has a sample playthrough. Each profile has its own hints, controls and saves. Display and graphics settings are shared.")}
      ${buttons(button("back","Back"))}</section>`;
  }
  function teaching(s,o){
    const lesson=s.screen==="lesson";
    const from=s.introFrom==="pause";
    const act=key(o,"act");
    const action=from?"Back to pause":"Enter the hall";
    const cleared=lesson&&s.lessonDone;
    return `<section class="panel guided">
      ${tag((from?"Pause · ":"")+(lesson?"Practice · No saves":"Introduction · Chapter I"))}
      ${h(lesson?(cleared?"The beacon is lit":"Light the beacon"):"Before the tide")}
      <div class="split">
        <div class="instructions">
          <p class="copy">${!lesson?"The lighthouse on the distant island has gone dark. The Keeper awaits you in the hall by the sea. Hear the Keeper out before you give the signal.":
            cleared?"You can see the light from shore. In the hall, use the same button to approach the bell.":`This is a practice lantern. Press ${act} or choose the action below. Your progress is safe here.`}</p>
          ${choices((lesson?(cleared?"":choose("practice","Light the lantern "+act)):choose("learn","Try the controls"))+
            choose("skip",!lesson&&!from?"Go straight to the hall":lesson&&!cleared?"Skip practice":action)+
            (!lesson?choose("settings","Settings"):"")+(lesson||!from?choose("back",lesson?"Back to intro":"Main menu"):""))}
          ${!lesson&&!from?note("With autosave on, a new checkpoint will be saved at the bell. Your manual saves will stay intact."):""}
        </div>
        <div class="illustration">${P.coast(o,cleared)}
          ${note(lesson?`Interact ${act} · Journal ${key(o,"journal")} · Pause ${key(o,"break")}`:"You can replay the lesson from Pause.")}</div>
      </div></section>`;
  }
  function world(s,o){
    const p=s.run.place, english=o.captionLang==="English";
    const lines={
      entry:[R.ru.entry,"The wind rocks the lantern. The Keeper is by the bell."],
      quiet:[R.ru.quiet,"You step to the window. The island lies still."],
      struck:[R.ru.struck,"Bronze rings out. A light answers from the distant island."]
    };
    const goal=R.places[p].goal;
    const action={entry:["approach","Approach the bell"],bell:["stepAway","Step away"],quiet:["return","Return to the entrance"],struck:["return","Return to the entrance"]}[p];
    const hint=o.help==="Objective and button"?" "+key(o,"act"):"";
    const body=p==="bell"?P.caption(o,"bell"):`<div lang="${english?"en":"ru"}" class="line caption font${o.captionSize} ${o.backing==="Solid"?"opaque":""}"><p>${lines[p][+english]}</p>
      ${o.cues?`<p class="cue">[${R.places[p].cue[+english]}]</p>`:""}</div>`;
    return `<section class="column scene">
      ${tag(s.run.practice?"Practice copy · Autosave off":"Hall by the Sea")}${h(R.places[p].title)}
      ${o.help==="No hints"?"":note(goal)}
      ${body}
      ${choices(choose(action[0],action[1]+hint)+(p==="bell"?choose("strike","Ring the bell"):""))}
      <div class="shortcuts">
        ${button("light",key(o,"light")+(s.run.lamp?" Put out the lantern":" Light the lantern"),"compact")}
        ${button("journal",key(o,"journal")+" Journal","compact")}
        ${button("pause",key(o,"break")+" Pause","compact")}
      </div></section>`;
  }
  function pause(s) {
    const point=current(s.data);
    return `<section class="column paused">${tag("Time paused · "+avatar(s.data))}${h("Pause")}
      <p class="copy">${where(s.run)}${s.run.practice?" · Practice copy":""}</p>
      ${choices(choose("resume","Resume")+choose("settings","Settings")+choose("save","Save game")+
        choose("load","Load game")+choose("replay","Intro and tutorial")+choose("exit","Main menu"))}
      <div class="history">${point?"Continue from · "+where(point):"No checkpoints yet."}
      ${B.dirty(s)?"<br>You have unsaved changes.":""}</div></section>`;
  }

  function saveDetails(s,l){
    const {mode,target}=l;
    if(target==="case"){
      const q=R.scenarios[l.scenario];
      return `${tag("Sample scenario")}<h2>${q.title}</h2><p class="copy">${q.body}</p>
        <div class="choices">${q.choices.map(([label,place,ms,lamp],i)=>`<button type="button" id="open-${i}" class="entryRow"><b>${label}</b>
          <span>${where({place,ms})} · ${lamp?"Lantern lit":"Lantern out"}</span></button>`).join("")}
         ${button("other","Back to my saves","textButton")}</div>`;
    }
    const {cur,prev}=R.book(s.data).slots[target];
    const save=mode==="save";
    const src=save?s.run:cur;
    const title=src?R.places[src.place].title:"Empty slot";
    const info=src ? `<dl>
      <div><dt>Time in the hall</dt><dd>${R.time(src.ms)}</dd></div>
      <div><dt>Lantern</dt><dd>${src.lamp?"Lit":"Out"}</dd></div>
      ${save?"":`<div><dt>Saved</dt><dd>${stamp(src)}</dd></div>`}
      </dl><p>${R.places[src.place].goal}</p>` : note("You can save here from Pause.");
    const detail=save?(cur?note("Current save · "+where(cur)):""):prev?note("Backup available · "+where(prev)):"";
    return `${tag(save?"What will be saved":R.slots[target])}<h2>${title}</h2>${info}${detail}
      <div class="recordActions">${save?first("saveHere",cur?"Overwrite save…":"Save here"):
        (cur?first("loadHere","Load"):"")+(prev?button("restore","Restore backup…"):"")+
        (cur&&target!=="auto"?button("remove","Delete…","textButton risk"):"")}</div>`;
  }
  function saves(s) {
    const l=s.library;
    const save=l.mode==="save";
    const targets=Object.keys(R.slots).filter(id=>!save||id!=="auto");
    if(l.scenario)targets.unshift("case");
    const entries=targets.map(id=>{
      const row=R.book(s.data).slots[id];
      const title=id==="case"?"Test · "+R.scenarios[l.scenario].label:R.slots[id];
      const desc=id==="case"?"Separate playthrough":row.cur?where(row.cur):row.prev?"Deleted · Backup available":"Empty";
      return `<button class="entryRow" type="button" id="pick-${id}" aria-pressed="${l.target===id}"><b>${title}</b>
        <span>${desc}</span></button>`;
    }).join("");
    return `<section class="panel library">
      ${tag(avatar(s.data)+" · "+(s.run?"Pause":"Main menu"))}
      ${h(save?(l.from==="exit"?"Save and exit":"Save game"):"Saves")}
      <div class="split"><div class="slotList">${entries}</div>
        <section class="savedInfo">${saveDetails(s,l)}</section></div>
      ${buttons(button("back","Back"))}</section>`;
  }
  function confirm(s){
    const {target}=s.library;
    const cur=R.book(s.data).slots[target]?.cur;
    const prev=R.book(s.data).slots[target]?.prev;
    const destination=R.slots[target];
    const point=s.confirm.point;
    const nextRun=point?where(point):"";
    const map={
      overwrite:["Overwrite save?",`${destination} · ${cur?where(cur):""}. New save · ${s.run?where(s.run):""}. The current save will become a backup.${prev?" This replaces the older backup.":""}`,"Overwrite"],
      remove:["Delete save?",`${destination} · ${cur?where(cur):""}. You can restore this save until you use this slot again.${prev?" The older backup will be lost.":""}`,"Delete"],
      restore:["Restore backup?",`${destination} · ${prev?where(prev):""}. ${cur?"The current save will become the backup.":"The deleted save will return to the list."}`,"Restore"],
      load:["Load another save?","You’ll lose your unsaved choice in this hall. You’ll return to “"+nextRun+"”.","Load"],
      practice:["Open a practice copy?","You’ll lose your unsaved choice. You’ll open “"+nextRun+"”.","Open copy"]
    };
    const [heading,body,act]=map[s.confirm.what];
    return card(heading,body,choose("back","Back to saves")+choose("accept",act,"risk"));
  }
  function bench(s) {
    return `<section class="panel testPanel">${tag("Test conditions")}${h("Test panel")}
      <div class="split"><section><h2>Open a story</h2>
        <p class="copy">Choose a scenario. Your profile saves will stay intact.</p>
        ${choices(Object.entries(R.scenarios).map(([id,q])=>choose(id,q.label)).join("")+choose("scan","Slow save check")+
          (s.run?choose("unplug","Disconnect gamepad"):""))}</section>
        <section><h2>Test options</h2>
          ${row("portable","Handheld display",s.lab.portable)}
          ${row("fail","Simulate save failure",s.lab.fail)}
          ${row("art","Hall backdrop",s.lab.art)}
          ${note("Handheld display · 1280 × 720, 60 Hz, SDR. The large display will restore your earlier settings. Simulated failure affects game saves only.")}
          ${note("Test conditions reset when the page reloads. Network events are simulated locally.")}
        </section></div>${buttons(first("back",s.origin==="pause"?"Back to pause":"Back to menu"))}</section>`;
  }

  function scan(s){
    const {from,status,attempt}=s.scan;
    const waiting=status==="waiting", failed=status==="error";
    const point=status==="ok"?current(s.data):null;
    const title=waiting?"Checking saves":failed?"Check interrupted":point?"Saves found":"No saves yet";
    const line=waiting?"We’re still finding where you left off. You can open Settings while you wait.":
      failed?"We couldn’t get the list. Retry or return to the test panel. Your saves are intact.":
      point?"Continue from · "+where(point):"Check complete. This profile has no checkpoints yet.";
    const follow=failed?choose("retryScan","Retry check"):point?choose("openFound","Choose a save"):
      waiting?"":choose("leaveScan",from==="pause"?"Back to pause":"Main menu");
    return `<section class="panel guided">
      ${tag(avatar(s.data)+" · Saves")}${h(title)}
      <div class="split"><section>
        <p class="copy" role="status">${line}</p>
        ${choices(choose("settings","Settings")+follow+choose("back","Back to test panel"))}
      </section><section class="savedInfo">
        ${tag("Test conditions · Request "+attempt)}<h2>Storage response</h2>
        ${waiting?note("You control the timing. Choose how this attempt ends.")+
          choices(choose("scanError","Show error")+choose("scanOk","Finish check")):
          note(failed?"No response. Try again.":"Showing results for this profile. Your saves are unchanged.")}
      </section></div></section>`;
  }

  function walk(s){
    const w=s.walk,o=s.draft;
    const dx=w.goalX-w.x,dy=w.goalY-w.y;
    const hint=[dy?(dy<0?"Forward":"Backward")+" × "+Math.abs(dy):"",dx?(dx<0?"Left":"Right")+" × "+Math.abs(dx):""].filter(Boolean).join(" · ");
    const summary=w.lit?"Layout tested. You can return to the controls.":hint||"You’re at the lantern. Choose Light.";
    const tiles=Array.from({length:25},(_,n)=>{
      const x=n%5,y=Math.floor(n/5),here=x===w.x&&y===w.y,goal=x===w.goalX&&y===w.goalY;
      return `<div class="tile ${goal?"goalTile":""} ${here?"playerTile":""}">${goal?`<svg viewBox="0 0 40 44" fill="none" aria-hidden="true"><path d="M15 10V7a5 5 0 0 1 10 0v3M7 16h26L23 9h-6zM12 16v18h16V16m-18 19h20l3 5H7z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M20 18q7 9 0 14q-7-5 0-14" fill="currentColor"/></svg>`:
        here?star:""}</div>`;
    }).join("");
    const step=(name)=>button("walk-"+name,key(o,name)+" "+C.bindings[name],"outline step "+name);
    return `<section class="panel guided walkPanel">${tag("Movement test · Draft · "+o.input)}
      ${h(w.lit?"Lantern lit":"Walk to the lantern")}
      <div class="split">
        <div class="walkMap">
          <div class="tiles ${w.lit?"lit":""}" aria-hidden="true">${tiles}</div>
          ${note("A gold outline marks your position.")}
        </div>
        <section class="directions"><p class="copy" role="status">${summary}</p>
          ${note("Steps · "+w.steps+". Time in the hall and saves stay unchanged.")}
          ${w.lit?"":`<div class="walkButtons">${step("forward")+step("left")+step("backward")+step("right")}</div>
            ${first("walk-act",key(o,"act")+" Light")}`}
          ${note(w.lit?"Changes stay in the draft until you apply them.":o.input==="Keyboard"?"Use your assigned keys or the on-screen buttons. One press takes one step.":"Use the on-screen gamepad buttons.")}
          ${buttons(button("back","Back to layout")+button("restartWalk","Start over","textButton"))}
        </section>
      </div></section>`;
  }
  function option(s,id) {
    const o=C.effective(s.draft,s.lab.portable), cfg=C.config[id];
    const lock=C.locked(s.draft,id,s.lab.portable);
    const changed=s.draft[id]!==R.options(s.data)[id];
    const css=`setting ${changed?"edited":""} ${lock?"locked":""}`;
    const value=C.show(id,o[id]);
    const label=`<span class="optionName">${cfg.label}${changed?'<span class="sr-only"> · Changed</span>':""}</span>`;
    if(cfg.range&&!lock){
      const vals=cfg.choices;
      return `<label class="${css} slide">${label}
        <input type="range" id="${id}" aria-label="${cfg.label}" aria-valuetext="${value}" min="${vals[0]}" max="${vals.at(-1)}" step="${vals[1]-vals[0]}" value="${o[id]}">
        <output for="${id}">${value}</output></label>`;
    }
    const a=typeof o[id]==="boolean"?`aria-pressed="${o[id]}"`:"";
    const tabbed=cfg.binding?`<kbd>${value}</kbd>`:lock?`<strong>${value} · Locked</strong>`:
      `<span class="nudge"><span class="prev" data-step="-1" aria-hidden="true">‹</span><strong>${value}</strong><span aria-hidden="true">›</span></span>`;
    return `<button type="button" class="${css}" id="${id}" ${a} ${lock?'aria-disabled="true"':""}>${label}${tabbed}</button>`;
  }
  function settings(s) {
    const tab=s.section, delta=B.changes(s).length, owner=s.origin==="pause"?"Pause":s.origin==="intro"?"Introduction":s.origin==="scan"?"Save check":"Main menu";
    const device=C.scope(C.section(tab,s.draft)[0])==="device";
    const source=device?(s.lab.portable?"Handheld display":"Large display"):"Profile · "+avatar(s.data);
    const tabs=Object.entries(C.tabs).map(([id,label])=>{
      const hasEdits=B.changes(s).some(k=>C.config[k].tab===id);
      return `<button id="tab-${id}" type="button" class="sectionTab" aria-label="${label}${hasEdits?", has changes":""}" aria-pressed="${tab===id}">${label}${hasEdits?'<span class="dot" aria-hidden="true"> •</span>':""}</button>`;
    }).join("");
    const presets=Object.entries(C.presets[tab]||{}).map(([label,patch],i)=>`<button type="button" id="preset-${i}" class="preset" aria-pressed="${C.same(s.draft,patch)}">${label}</button>`).join("");
    const caption=tab==="sound"?"Mix preview":tab==="controls"?"In-game buttons":tab==="text"?"Sample dialogue":"Preview";
    const intro=`<div class="panelTitle">${h("Settings")}<p>${owner} · ${source}</p></div>`;
    const steering=`<div class="steer" aria-label="Test camera">
      ${[["left","←","Left"],["up","↑","Up"],["down","↓","Down"],["right","→","Right"],["center","◎","Center"]].map(([id,txt,label])=>`<button id="aim-${id}" type="button" aria-label="${label}">${txt}</button>`).join("")}
      <span>Move the marker</span></div>`;
    return `<section class="panel configuration">${intro}
      <nav aria-label="Settings categories" class="tabStrip">${tabs}</nav>
      <div class="quickLinks">${button("toSample","Go to preview","textButton")+button("toActions","Go to Apply","textButton")}</div>
      <div class="split">
        <section class="controls" aria-label="${C.tabs[tab]}">
          ${tab==="controls"?button("tryWalk","Test layout","outline tryWalk"):""}
          ${presets?`<div class="presets">${presets}</div>`:""}
          ${C.section(tab,s.draft).map(k=>option(s,k)).join("")}
          ${button("reset","Reset category","textButton")}
        </section>
        <section class="sample">
          <div class="sampleBar"><h2>${s.compare?"Before changes":caption}</h2>
            ${button("compare",s.compare?"Back to changes":"Show original","compare")}</div>
          <div id="study" aria-live="off">${P.study(s)}</div>
          ${tab==="camera"?steering:""}
        </section>
      </div>
      ${buttons(first("apply",B.pendingVideo(s)?"Test display mode":"Apply")+button("back","Back")+
        button("review","All changes · "+delta,"textButton reviewBtn")+button("toTabs","Categories","textButton jumpToTabs"))}
    </section>`;
  }
  function review(s) {
    const previous=R.options(s.data),diff=B.changes(s);
    return `<section class="panel reviewPanel">${tag(s.origin==="pause"?"Pause · Time stopped":"Settings")}${h("Your changes")}
      <div class="diffList">${diff.length?diff.map(k=>`<div><span>${C.labels(k)} <small>· ${C.scope(k)==="profile"?avatar(s.data):"Device"}</small></span><b>${C.show(k,previous[k])} → ${C.show(k,s.draft[k])}</b></div>`).join(""):note("All values match the originals.")}</div>
      ${buttons(button("back","Back to changes")+(diff.length?first("apply",B.pendingVideo(s)?"Test display mode":"Apply")+button("discard","Discard changes","textButton risk"):""))}</section>`;
  }
  function trial(s) {
    const draft=s.draft;
    return `<section class="panel guided">${tag("Display test · Inside the demo")}${h("Keep these display settings?")}
      <div class="split"><section>
      <p class="copy">${draft.resolution} · ${draft.hz} Hz · ${draft.mode} · ${draft.hdr?"HDR":"SDR"}</p>
      <p>Reverting to the previous mode in <b id="timer" class="timer">${Math.ceil(s.remaining/1000)}</b> s.</p>
      ${note("Esc restores the previous mode. Other changes stay in the draft. Keep and apply accepts all your changes.")}
      ${choices(choose("revert","Restore previous mode")+choose("keep","Keep and apply")+choose("extend","Add 20 seconds"))}</section>
      <div class="illustration">${P.coast(draft)}${note("The desktop window and its resolution stay unchanged.")}</div></div></section>`;
  }
  function binding(s) {
    const keyboard=s.binding.startsWith("key_");
    const label=C.config[s.binding].label;
    const current=C.show(s.binding,s.draft[s.binding]);
    if(s.screen==="swap"){
      return card("Swap buttons?",`${label} will use ${C.show(s.swap,s.draft[s.swap])}. “${C.config[s.swap].label}” will move to ${current}.`,
       choose("back","Keep current layout")+choose("exchange","Swap"));
    }
    const pool=keyboard?["KeyE","KeyF","KeyJ","KeyP","KeyW","KeyA","KeyS","KeyD","KeyQ","KeyR","KeyG","KeyH"]:C.pad;
    return `<section class="column dialog">${tag("Controls · "+(keyboard?"Keyboard":"Gamepad"))}${h(label)}
      <p class="copy">Current button · <kbd>${current}</kbd>. ${keyboard?"Press a letter or number on your keyboard, or choose an example.":"Select a button on the gamepad diagram."}</p>
      <div class="bindKeys">${pool.map(k=>button("bind-"+k,C.show(s.binding,k))).join("")}</div>
      ${buttons(button("back","Cancel"))}</section>`;
  }

  function content(s,o) {
    switch(s.screen){
      case "home":return home(s,o);
      case "newRun":return card("Start over?","On the next autosave, “"+where(R.book(s.data).slots.auto.cur)+"” will become the backup. The older automatic backup will be replaced. Manual saves will stay intact.",
        choose("back","Back to my story")+choose("fresh","Start a new game"));
      case "profiles":return profiles(s);
      case "intro":case "lesson":return teaching(s,o);
      case "world":return world(s,o);
      case "journal":return card("Journal",R.places[s.run.place].goal,choose("back","Return to the hall"),tag("Time paused · "+where(s.run)))+`<section class="column">${P.pairs(o)}</section>`;
      case "strikeCheck":return card("Ring the bell?","The sound will carry across the islands. You can still step away.",choose("back","Back to the choice")+choose("strike","Ring","risk"));
      case "pause":return pause(s);
      case "exit":return card("Exit to the menu?",current(s.data)?
         "If you leave without saving, your current choice will be lost. Continue will take you to “"+where(current(s.data))+"”.":"If you leave without saving, you’ll start from the beginning.",
         choose("back","Stay paused")+choose("saveExit","Save and exit")+choose("abandon","Exit without saving","risk"));
      case "saves":return saves(s);
      case "confirm":return confirm(s);
      case "bench":return bench(s);
      case "scan":return scan(s);
      case "walk":return walk(s);
      case "unplug":return card("Gamepad disconnected","This is a simulation. Time is paused. Choose how to continue.",
        choose("back","Reconnect")+choose("keyboard","Switch to keyboard"));
      case "settings":return settings(s);
      case "review":return review(s);
      case "trial":return trial(s);
      case "binding":case "swap":return binding(s);
      default:throw new Error("Unknown screen "+s.screen);
    }
  }
  function render(s,local=true){
    const page=s.screen;
    const o=R.options(s.data);
    const clock=page==="world"?`<span class="clock">Time in the hall <b id="elapsed">${R.time(s.run.ms)}</b></span>`:"";
    const back=page==="world"?"Pause":page==="pause"?"Resume":page==="trial"?"Restore display":"Back";
    const tools=["home","world","pause"].includes(page)?`<div class="tools">${clock}${page==="home"?profileBtn(s.data):""}${button("bench",icon("sliders")+"Test panel","tool")}</div>`:"";
    const compact=page==="settings";
    const footer=`<footer><span><kbd>↑ ↓</kbd> Navigate</span>${compact?'<span><kbd>← →</kbd> Adjust</span>':""}
      <span><kbd>Enter</kbd> Select</span>${page!=="home"?`<span><kbd>Esc</kbd> ${back}</span>`:""}
      ${["home","profiles","saves","bench"].includes(page)?`<span class="modeLabel">${local?"Demo · Saved in this browser":"Demo · Until you reload"}</span>`:""}
      </footer>`;
    return `<div class="stage">${content(s,o)}</div>${tools}${footer}`;
  }
  return {render,titleNames,settings};
});
