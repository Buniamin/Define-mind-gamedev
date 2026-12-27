(function(){
  "use strict";
  const C=window.BelfryConfig,R=window.BelfryRecords,B=window.Belfry,P=window.BelfryPreview,V=window.BelfryViews;
  const app=document.getElementById("app"),status=document.getElementById("status");
  const session=R.connect(()=>window.localStorage);
  let s={...B.initial(session.data),message:session.note,error:!!session.note};
  let last=performance.now(),lastClick="";
  const held=new Set();
  const b=id=>document.getElementById(id);
  const wideViews=["settings","saves","bench","scan","walk","intro","lesson","trial","review"];
  const shift={left:{x:-6},right:{x:6},up:{y:-6},down:{y:6},center:{center:true}};
  function showStudy(){
    if(s.screen==="settings"&&b("study"))b("study").innerHTML=P.study(s);
  }
  function see(el){
    if(!el)return;
    const rect=el.getBoundingClientRect();
    const footer=app.querySelector(".configuration .actions");
    const bottom=footer && getComputedStyle(footer).position==="sticky" && !footer.contains(el)?
      Math.min(window.innerHeight,footer.getBoundingClientRect().top):window.innerHeight;
    if(rect.top<6||rect.bottom>bottom-6)el.scrollIntoView({block:"nearest"});
    if(footer&&!footer.contains(el)){
      const gap=el.getBoundingClientRect().bottom-footer.getBoundingClientRect().top;
      if(gap>-8&&footer.getBoundingClientRect().top>90)window.scrollBy(0,gap+12);
    }
  }
  function render(prev){
    const page=s.screen;
    const cfg=s.draft||R.options(s.data);
    const name=V.titleNames[page];
    document.title="Tower of Silence · "+name;
    document.documentElement.className="size-"+cfg.scale;
    document.body.className=[page,s.lab.art?"art":"plain",cfg.contrast?"contrast":"",
      wideViews.includes(page)?"wideView":"",s.run?.lamp&&page==="world"?"lamplit":""].join(" ");
    app.innerHTML=V.render(s,session.local);
    const active=b(s.focus);
    if(!active||!app.contains(active))throw new Error("Missing action "+s.focus+" on "+page);
    if(s.message){
      const notice=document.createElement("p");
      notice.className=s.error?"message warn":"message";
      notice.textContent=s.message;
      const place=app.querySelector(".configuration .actions");
      if(place)place.before(notice);
      else if(s.error&&active.classList.contains("choice"))active.after(notice);
      else if(s.error&&app.querySelector(".savedInfo"))app.querySelector(".savedInfo").append(notice);
      else app.querySelector(".stage").append(notice);
    }
    if(page!==prev)window.scrollTo(0,0);
    active.focus({preventScroll:true});
    see(active);
    if(s.message){
      const box=app.querySelector(".message").getBoundingClientRect();
      const room=Math.max(0,active.getBoundingClientRect().top-12);
      const needed=Math.max(0,box.bottom-window.innerHeight+12);
      if(needed)window.scrollBy(0,Math.min(needed,room));
    }
    const location=page==="world"?R.places[s.run.place].title:"";
    const change=page==="settings"?"Changes · "+B.changes(s).length:"";
    status.textContent=[page!==prev?name:"",location,change,s.message].filter(Boolean).join(". ");
  }
  function tick(){
    const now=performance.now();
    const old=s;
    s=B.reduce(s,{type:"tick",ms:Math.max(0,now-last)});
    last=now;
    if(s.screen!==old.screen){render(old.screen);return false;}
    if(s.screen==="world"&&R.time(s.run.ms)!==R.time(old.run.ms))b("elapsed").textContent=R.time(s.run.ms);
    if(s.screen==="trial"&&Math.ceil(s.remaining/1000)!==Math.ceil(old.remaining/1000))b("timer").textContent=Math.ceil(s.remaining/1000);
    return true;
  }
  function send(event){
    if(!tick())return;
    const old=s;
    s=B.transaction(s,event,session.commit);
    if(s!==old)render(old.screen);
  }

  // A drag retains the original DOM input until release.
  app.addEventListener("input",e=>{
    const el=e.target;
    if(s.screen!=="settings"||el.type!=="range")return;
    const key=el.id;
    s=B.reduce(s,{type:key,value:el.valueAsNumber});
    const label=el.closest("label");
    label.classList.toggle("edited",R.options(s.data)[key]!==s.draft[key]);
    const value=C.show(key,s.draft[key]);
    label.querySelector("output").textContent=value;
    el.setAttribute("aria-valuetext",value);
    b("review").textContent="All changes · "+B.changes(s).length;
    const tab=b("tab-"+s.section);
    const changed=B.changes(s).some(k=>C.config[k].tab===s.section);
    tab.textContent=C.tabs[s.section]+(changed?" •":"");
    tab.setAttribute("aria-label",C.tabs[s.section]+(changed?", has changes":""));
    Object.values(C.presets[s.section]||{}).forEach((p,i)=>b("preset-"+i).setAttribute("aria-pressed",String(C.same(s.draft,p))));
    const compare=b("compare");
    if(compare)compare.textContent="Show original";
    app.querySelector(".message")?.remove();
    const sampleTitle=app.querySelector(".sampleBar h2");
    if(sampleTitle)sampleTitle.textContent=s.section==="sound"?"Mix preview":s.section==="controls"?"In-game buttons":"Preview";
    showStudy();
  });
  app.addEventListener("focusin",e=>{
    const el=e.target;
    if(s.screen!=="settings")return;
    if(C.config[el.id]&&s.selected!==el.id){
      s=B.reduce(s,{type:"select",key:el.id});
      showStudy();
    }
    see(el);
  });

  app.addEventListener("click",e=>{
    const el=e.target.closest("button");
    if(!el)return;
    if(e.detail>1&&el.id!==lastClick)return;
    lastClick=el.id;
    if(s.screen==="settings"&&["toSample","toActions","toTabs"].includes(el.id)){
      const selector=el.id==="toSample"?".sample":el.id==="toActions"?".actions":".tabStrip";
      const area=app.querySelector(selector);
      const target=b(el.id==="toSample"?"compare":el.id==="toActions"?"apply":"tab-"+s.section);
      target.focus({preventScroll:true});
      area.scrollIntoView({block:el.id==="toActions"?"end":"start"});
      see(target);
      return;
    }
    if(el.id.startsWith("aim-")){
      s=B.reduce(s,{type:"aim",...shift[el.id.slice(4)]});
      showStudy();return;
    }
    if(el.id.startsWith("bind-")){send({type:"assign",value:el.id.slice(5)});return;}
    send({type:el.id,step:e.target.closest("[data-step]")?-1:1});
  });

  document.addEventListener("keydown",e=>{
    if(e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;
    const a=document.activeElement;
    const key=e.key;
    const shortcut=B.shortcut(s,e.code);
    if(key==="Escape"||key==="Enter"||key===" "){
      if(key!=="Escape"&&!app.contains(a))return;
      e.preventDefault();
      if(held.has(e.code)||e.repeat)return;
      held.add(e.code);
      if(key==="Escape")send("back");
      else if(a.tagName==="BUTTON")a.click();
      else if(a.type==="range")send("review");
      return;
    }
    if(shortcut&&C.keys.includes(e.code)){
      e.preventDefault();
      if(e.repeat||held.has(e.code))return;
      held.add(e.code);
      send(shortcut);
      return;
    }
    if(["ArrowUp","ArrowDown"].includes(key)){
      e.preventDefault();
      const buttons=[...app.querySelectorAll("button:not([disabled]), input[type=range]")].filter(el=>el.getClientRects().length);
      const index=buttons.indexOf(a);
      const direction=key==="ArrowDown"?1:-1;
      const target=buttons[index<0?0:(index+direction+buttons.length)%buttons.length];
      target.focus({preventScroll:true});
      see(target);
    } else if(s.screen==="settings"&&(key==="ArrowLeft"||key==="ArrowRight")){
      const step=key==="ArrowLeft"?-1:1;
      if(a.classList.contains("sectionTab")){
        const ids=Object.keys(C.tabs);
        e.preventDefault();
        send("tab-"+ids[(ids.indexOf(s.section)+step+ids.length)%ids.length]);
      }else if(C.config[a.id]&&!C.config[a.id].binding&&a.type!=="range"){
        e.preventDefault();
        if(!e.repeat)send({type:a.id,step});
      }
    }
  });
  document.addEventListener("keyup",e=>held.delete(e.code));
  function interrupt(){
    held.clear();
    send("window-blur");
  }
  window.addEventListener("blur",interrupt);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)interrupt();});
  window.addEventListener("pagehide",interrupt);
  render("");
  setInterval(tick,120);
})();
