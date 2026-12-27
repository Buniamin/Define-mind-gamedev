(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./catalog.js"),require("./records.js"));
  else root.BelfryPreview = factory(root.BelfryConfig,root.BelfryRecords);
})(globalThis, function (C,R) {
  "use strict";
  // A single original test frame. The same geometry serves the tutorial, camera and graphics examples.
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
  const tier=v=>({"Off":0,"Low":1,"Medium":2,"High":3}[v]||0);
  function coast(o,lit=true,aim=null) {
    const t=tier(o.textures), shadow=tier(o.shadows), reflect=tier(o.reflections);
    const fog=({"Off":0,"Light":.23,"Dense":.59})[o.fog];
    const fov=aim?o.fov:100;
    const w=580*fov/110,h=w*.5;
    const sea=repeat(12+t*18,i=>`<path d="M${(i*101+41)%590} ${177+(i*9.7)%88}h${4+i*27%42}" stroke="${i%2?"#aacedd":"#071e32"}" opacity=".${1+i%3}" stroke-width="${1+(i%2)*.5}"/>`);
    const glints=lit?repeat(10*reflect,i=>`<path d="M${354+(i*31)%30-14-(i%6)*3} ${178+(i*11)%65}h${2+(i%7)*3}" stroke="#ffcf79" stroke-width="1.6" stroke-linecap="round" opacity=".${3+i%4}"/>`):"";
    const stars=repeat(12+t*14,i=>`<circle cx="${(i*239+57)%580}" cy="${i*97%100}" r="${.35+i%4*.25}" fill="#ffe6b5" opacity=".${3+i%6}"/>`);
    const seams=repeat(t*3,i=>`<path d="M${347-i*.42} ${111+i*4.2}h${15+i*.9}" stroke="#617782" stroke-width=".75"/>`);
    const glow=lit?`<path d="M355 93 0 49V122L355 99Z" fill="url(#beam)" opacity=".58"/><circle cx="355" cy="96" r="59" fill="url(#halo)"/>`:"";
    const aimMarker=aim?`<g transform="translate(${(aim.x-50)*w/100} ${(aim.y-50)*h/100}) translate(290 145) scale(${w/580})" stroke="#fff" stroke-width="1.8" fill="none"><circle r="9" stroke="#142339" stroke-width="4"/><circle r="9"/><path d="M-13 0h6m14 0h6M0 -13v6m0 14v6"/></g>`:"";
    const blur=o.dynamic ? .42 : Math.max(0,100-o.renderScale)*.043;
    return `<svg class="sea" role="img" aria-label="A lighthouse on a rocky shore. ${lit?"The light is on.":"The lantern is out."}" viewBox="${290-w/2} ${145-h/2} ${w} ${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#0b1e38"/><stop offset=".56" stop-color="#436489"/><stop offset=".84" stop-color="#ca8e79"/><stop offset="1" stop-color="#ffcf86"/></linearGradient>
        <linearGradient id="water" x2=".25" y2="1"><stop stop-color="#4d889c"/><stop offset="1" stop-color="#0c253d"/></linearGradient>
        <linearGradient id="beam"><stop stop-color="#ffcb76" stop-opacity="0"/><stop offset="1" stop-color="#ffe994"/></linearGradient>
        <radialGradient id="halo"><stop stop-color="#fffdae"/><stop offset=".16" stop-color="#ffc363" stop-opacity=".72"/><stop offset="1" stop-color="#ef8333" stop-opacity="0"/></radialGradient>
        <filter id="sampleSoft"><feGaussianBlur stdDeviation="${blur}"/></filter>
      </defs>
      <g filter="url(#sampleSoft)" shape-rendering="${o.aa==="Off"?"crispEdges":"geometricPrecision"}">
      <rect width="580" height="182" fill="url(#sky)"/>${stars}
      <circle cx="192" cy="83" r="25" fill="#ffe7bc"/><circle cx="202" cy="76" r="23" fill="#294567"/>
      <path d="M0 162 36 135 67 149 103 136 112 140 149 109 202 150 229 143 245 156 269 150 303 166 350 152 388 147 410 123 432 128 456 106 492 133 534 117 580 136V180H0Z" fill="#525d76"/>
      <path d="M0 174 73 122 120 143 137 139 151 157 190 163 207 175 354 175 442 141 473 155 508 137 580 164 V185H0Z" fill="#384e68"/>
      <path d="M0 137Q155 162 335 153T580 126V179H0Z" fill="#ffc198" opacity=".19"/>
      <rect y="175" width="580" height="115" fill="url(#water)"/>${sea}${glints}
      <path d="M259 178 290 168 315 164 324 151 343 147 380 150 405 166 441 178Z" fill="#182f43"/>
      <path d="M338 154 346 103H364L373 154Z" fill="#d3c2a2"/><path d="M355 104H364L373 154H355Z" fill="#536578"/>
      ${seams}<path d="M344 102V90L355 82 366 90V102ZM341 102H369V107H341Z" fill="#172a3c"/>
      <path d="M347 92H363V101H347Z" fill="${lit?"#ffdc74":"#53738c"}"/><path d="M351 90V103M359 90V103" stroke="#203344" stroke-width="2"/>
      <rect x="349" y="120" width="4" height="8" fill="#213c4e"/><rect x="346" y="139" width="6" height="12" fill="#1f3346"/>
      ${glow}
      <path d="M0 135Q94 112 186 137T375 126T580 111V192Q389 174 173 194T0 170Z" fill="#cedeeb" opacity="${fog}"/>
      <path d="M0 121 38 137 67 176 87 177 104 197 143 205 156 225 231 246 306 280 452 250 475 218 497 216 517 185 580 136 V290H0Z" fill="#162c40"/>
      <path d="M0 152 47 183 68 206 107 209 122 226 199 249 211 270 327 287 496 240 555 179 580 182V290H0Z" fill="#0d1c2d"/>
      <path d="M0 255 580 235V290H0Z" fill="#172e41"/>
      ${shadow?`<path d="M0 272 580 240V286H0Z" fill="#061424" opacity="${.18+shadow*.16}"/>`:""}
      ${repeat(t*4,i=>`<path d="M${i*63} 256l-38 35" stroke="#0b1925" stroke-width="2"/>`)}
      <path d="M0 0H580V290H555V118Q516 27 390 0H180Q65 21 30 118V290H0Z" fill="#0b1724"/>
      </g>
      ${o.brightness<100?`<rect width="580" height="290" fill="#00051a" opacity="${(100-o.brightness)/85}"/>`:`<rect width="580" height="290" fill="#fff8dc" opacity="${(o.brightness-100)/130}"/>`}
      ${aimMarker}</svg>`;
  }

  const cue=(o,key)=>C.show(C.binding(o,key),o[C.binding(o,key)]);
  function caption(o,mode){
    const en=o.captionLang==="English";
    const scene=mode==="bell";
    const text=scene?(en?"Do not ring the bell. They will hear.":R.ru.line):(en?"A lamp shines on the stone wall.":R.ru.sample);
    const sound=scene?R.places.bell.cue[+en]:(en?"Waves":R.ru.water);
    return `<div class="line caption font${o.captionSize} ${o.backing==="Solid"?"opaque":""}" lang="${en?"en":"ru"}">
      ${o.speaker?`<strong>${scene?(en?"Keeper":R.ru.keeper):(en?"Sample voice":R.ru.speaker)}</strong>`:""}
      <p>${text}</p>${o.cues?`<p class="cue">[${sound}]</p>`:""}</div>`;
  }
  const pairs=(o,all=false)=>Object.entries(C.bindings).filter(([k])=>all||!Object.hasOwn(C.movement,k))
    .map(([key,name])=>`<div class="bindingPair"><span>${name}</span><kbd>${cue(o,key)}</kbd></div>`).join("");
  function image(s,o) {
    switch(s.section){
      case "text":return `<div class="sampleImage">${caption(o,"neutral")}</div>`;
      case "controls":return `<div class="bindingList">${pairs(o,true)}</div>`;
      case "game":return `<div class="gameSample">${coast(o)}<div class="line"><strong>At the entrance</strong>
        <p>${o.help==="No hints"?"Objective hidden":R.places.entry.goal} ${o.help==="Objective and button"?`<kbd>${cue(o,"act")}</kbd>`:""}</p></div></div>`;
      case "sound":return `<div class="levels">
        ${["voice","effects","music","interface"].map(k=>`<div><label for="meter-${k}">${C.config[k].label} <span>${C.meter(o,k)}%</span></label>
        <meter min="0" max="100" id="meter-${k}" value="${C.meter(o,k)}"></meter></div>`).join("")}
        <small>Levels after master volume · ${o.output}<br>Visual guide only. No audio plays.</small></div>`;
      case "camera":return coast(o,true,s.aim);
      case "graphics":return coast(o)+`<p class="detail">${o.dynamic?"Auto scale":o.renderScale+"%"} · ${o.aa} · Shadows · ${o.shadows.toLowerCase()}</p>`;
      default:return coast(o)+`<div class="calibration" aria-label="Brightness scale">${repeat(9,i=>`<i class="tone${i}"></i>`)}</div>
        <p class="detail">${o.resolution} · ${o.hz} Hz · ${o.hdr?"HDR":"SDR"} · ${o.mode}</p>`;
    }
  }
  function study(s){
    const original=R.options(s.data);
    const draft=C.effective(s.draft,s.lab.portable);
    const o=s.compare?C.effective(original,s.lab.portable):draft;
    const name=C.config[s.selected];
    const blocked=C.locked(s.draft,s.selected,s.lab.portable);
    const delta=original[name.id]===s.draft[name.id]?"":`<div class="delta">${C.show(name.id,original[name.id])} → ${C.show(name.id,s.draft[name.id])}</div>`;
    return `<div class="studyImage">${image(s,o)}</div>
      <div class="explain"><h2>${name.label}</h2>${delta}
      <p>${blocked||name.hint}</p></div>`;
  }
  return {coast,caption,pairs,study,cue};
});
