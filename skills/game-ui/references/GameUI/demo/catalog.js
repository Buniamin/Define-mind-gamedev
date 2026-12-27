(function (root, build) {
  const data = build();
  if (typeof module === "object" && module.exports) module.exports = data;
  else root.BelfryConfig = data;
})(globalThis, function () {
  "use strict";
  const tabs = {
    display: "Display", graphics: "Graphics", camera: "Camera", controls: "Controls",
    sound: "Audio", text: "Text", game: "Game"
  };
  const gear = ["display", "graphics"];
  const config = {};
  const def = {};
  const add = (tab, id, label, choices, initial, hint, extra = {}) => {
    config[id] = {tab, id, label, choices, hint, ...extra};
    def[id] = initial;
  };
  const range = (tab,id,label,start,end,step,initial,unit,hint) => {
    add(tab,id,label,Array.from({length:(end-start)/step+1},(_,n)=>start+step*n),initial,hint,{unit,range:true});
  };
  const toggle = (tab,id,label,initial,hint) => add(tab,id,label,[false,true],initial,hint);
  const quality = ["Low","Medium","High"];
  const resolutions = ["1280 × 720","1920 × 1080","2560 × 1440","3840 × 2160"];
  add("display","mode","Display mode",["Windowed","Borderless","Fullscreen"],"Borderless",
    "Windowed mode keeps a frame. Fullscreen uses a separate display mode. Only the preview changes here.");
  add("display","resolution","Resolution",resolutions,resolutions[1],
    "The number of pixels in the image. Confirm changes before keeping them. Labels and buttons stay the same size.");
  add("display","hz","Refresh rate",[60,120,144],60,
    "How often the screen refreshes. Available rates depend on the sample device.",{unit:" Hz"});
  toggle("display","vsync","VSync",true,
    "Sync frames to the display refresh. Compare screen tearing and responsiveness.");
  add("display","limit","Frame rate limit",["30","60","90","120","Unlimited"],"60",
    "The highest frame rate allowed. Actual performance may be lower.");
  toggle("display","hdr","HDR",false,"High dynamic range needs a compatible display. Test it separately from normal brightness.");
  range("display","brightness","Brightness",60,140,5,100,"%","Keep a faint detail visible in shadow. Can you tell the two brightest patches apart?");
  add("graphics","textures","Textures",quality,"Medium","Surface detail up close. Compare stone and metal. Detailed textures use more video memory.");
  add("graphics","shadows","Shadows",["Off",...quality],"Medium","Sharpness and reach of shadows. Look at the edge of the opening and the foot of the lantern.");
  add("graphics","reflections","Reflections",["Off",...quality],"Medium","Light on wet stone and water. Check whether it draws your eye away from the path.");
  add("graphics","fog","Volumetric fog",["Off","Light","Dense"],"Light","Depth and visibility of the distant shore. Compare the silhouette of the lighthouse.");
  add("graphics","aa","Anti-aliasing",["Off","FXAA","TAA"],"TAA","Smooths jagged edges. Check sharpness and trailing during movement separately.");
  toggle("graphics","dynamic","Dynamic resolution",false,"The game adjusts its internal resolution. Turn this off to return to your saved render scale.");
  range("graphics","renderScale","Render scale",50,100,5,90,"%","The resolution of the world inside the frame. Lower values soften detail. Menu text stays sharp.");
  range("camera","fov","Field of view",60,110,5,90,"°","A wider angle shows more to either side. Notice how large the landmark appears.");
  range("camera","sense","Sensitivity",25,200,5,100,"%","Use the arrows under the preview. Compare how far the marker moves in one step.");
  toggle("camera","invert","Invert vertical look",false,"Reverse up and down. Try it on the marker.");
  range("camera","shake","Camera shake",0,100,10,30,"%","Strength of the jolt on impact. The preview deliberately stays still.");
  toggle("camera","blur","Motion blur",false,"Smooths camera motion. Turn this off for sharper edges as you turn.");
  range("camera","deadzone","Stick dead zone",0,40,5,10,"%","Ignores small movements around the center. A large dead zone makes fine control harder.");
  add("controls","input","Button prompts",["Keyboard","Gamepad"],"Keyboard",
    "Choose a layout for prompts, practice and the scene. The two layouts are saved separately.");
  const movement = {forward:[0,-1],left:[-1,0],backward:[0,1],right:[1,0]};
  const bindings = {act:"Interact",light:"Lantern",journal:"Journal",break:"Pause",
    forward:"Forward",left:"Left",backward:"Backward",right:"Right"};
  const keys = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789".split("").map(v=>/[0-9]/.test(v) ? "Digit"+v : "Key"+v);
  const pad = ["A","B","X","Y","LB","RB","LT","RT","Menu","View","D-pad ↑","D-pad ←","D-pad ↓","D-pad →"];
  Object.keys(bindings).forEach((action,i) => {
    const hint = Object.hasOwn(movement,action)?
      "Take a step in Test layout. In the hall you move by choosing story actions.":
      "Choose a button. If it is taken, you can swap actions. Esc always cancels.";
    add("controls","key_"+action,bindings[action],keys,["KeyE","KeyF","KeyJ","KeyP","KeyW","KeyA","KeyS","KeyD"][i],hint,{binding:"key"});
    add("controls","pad_"+action,bindings[action],pad,["X","Y","LB","Menu","D-pad ↑","D-pad ←","D-pad ↓","D-pad →"][i],hint,{binding:"pad"});
  });
  range("controls","rumble","Vibration",0,100,10,60,"%","Gamepad feedback strength. Set to zero to turn vibration off.");
  range("sound","master","Master volume",0,100,5,80,"%","Adjust all groups together. This preview shows relative levels only.");
  range("sound","voice","Dialogue",0,100,5,100,"%","The Keeper’s voice. Check its balance against the sea.");
  range("sound","music","Music",0,100,5,60,"%","Music under dialogue and in the main menu.");
  range("sound","effects","Ambience and effects",0,100,5,75,"%","Footsteps, wind, bell and reflections in the hall.");
  range("sound","interface","Interface",0,100,5,50,"%","Sounds for navigation, confirmation and errors.");
  add("sound","dynamics","Dynamic range",["Night","Standard","Wide"],"Standard","Night mode brings loud and quiet sounds closer together. Your mixer settings stay the same.");
  add("sound","output","Output",["Headphones","Stereo","Mono"],"Stereo","Listening format. In mono, check whether captions convey the direction of sounds.");
  add("text","scale","Interface size",[100,125,150],100,"Size of controls and explanations. Subtitle size has its own setting.",{unit:"%"});
  toggle("text","contrast","High contrast",false,"Stronger backgrounds and selection outlines. World brightness stays the same.");
  add("text","captionSize","Subtitle size",[100,125,150],100,"How large dialogue appears on screen.",{unit:"%"});
  add("text","captionLang","Subtitle language",["English","Russian"],"English","Changes dialogue and sound captions in the hall. The demo menus stay in English.");
  toggle("text","speaker","Speaker name",true,"Show who is talking to you.");
  toggle("text","cues","Sound captions",true,"Describe important sounds in square brackets.");
  add("text","backing","Subtitle background",["Dark","Solid"],"Dark","Keeps words readable on bright scenes. High contrast always uses a solid background.");
  add("game","help","Hall hints",["No hints","Objective","Objective and button"],"Objective","Show the current objective with an optional action button. The journal is always available.");
  toggle("game","goals","Objective under Continue",true,"Only show an objective already known in this save.");
  toggle("game","guard","Confirm bell strike",true,"Ask once more before ringing the bell. Other choices stay quick.");
  toggle("game","auto","Autosave",true,"Update a separate checkpoint as you approach the bell. Manual saves stay intact.");
  toggle("game","lessons","Show introduction",true,"Offer a short lesson when starting a new game. Replay it later from Pause.");

  const presets = {
    graphics: {
      "Performance": {textures:"Low",shadows:"Off",reflections:"Off",fog:"Off",aa:"FXAA",dynamic:false,renderScale:65},
      "Balanced": {textures:"Medium",shadows:"Medium",reflections:"Medium",fog:"Light",aa:"TAA",dynamic:false,renderScale:90},
      "Detail": {textures:"High",shadows:"High",reflections:"High",fog:"Dense",aa:"TAA",dynamic:false,renderScale:100}
    },
    camera: {"Steady camera":{shake:0,blur:false}},
    sound: {"Dialogue first":{voice:100,music:30,effects:40,dynamics:"Night"}},
    text: {"Large and clear":{scale:125,contrast:true}},
    game: {"Explore on your own":{help:"No hints",goals:false,guard:false}}
  };
  const risky = ["mode","resolution","hz","hdr"];
  const ids = Object.keys(config);
  const scope = id => gear.includes(config[id].tab) ? "device" : "profile";
  const select = (obj,which) => Object.fromEntries(ids.filter(k=>scope(k)===which).map(k=>[k,obj[k]]));
  const binding = (obj,action) => (obj.input === "Gamepad" ? "pad_" : "key_") + action;
  const show = (id,v) => {
    if (typeof v === "boolean") return v ? "On" : "Off";
    if (config[id].binding === "key") return v.replace(/^Key|^Digit/,"");
    return String(v)+(config[id].unit||"");
  };
  const labels = id => config[id].label + (config[id].binding ? (config[id].binding==="key"?" · key":" · gamepad") : "");
  const choices = (obj,id) => {
    if(id==="hz" && obj.resolution===resolutions[3]) return [60];
    return config[id].choices;
  };
  function locked(obj,id,portable) {
    if (portable && ["mode","resolution","hz","hdr"].includes(id)) return "The handheld display uses one mode. Your choice for the large display is saved.";
    if (id==="hz" && obj.resolution===resolutions[3]) return "At 3840 × 2160 this sample display supports only 60 Hz.";
    if (id==="renderScale" && obj.dynamic) return "Turn off dynamic resolution to set the scale manually.";
    if (id==="backing" && obj.contrast) return "High contrast uses a solid subtitle background.";
    return "";
  }
  function effective(values,portable) {
    const obj={...values};
    if (portable) Object.assign(obj,{mode:"Fullscreen",resolution:resolutions[0],hz:60,hdr:false});
    if (obj.resolution===resolutions[3]) obj.hz=60;
    if (obj.contrast) obj.backing="Solid";
    return obj;
  }
  function section(tab,obj) {
    return ids.filter(k=>config[k].tab===tab && (!config[k].binding || k===binding(obj,k.split("_")[1])));
  }
  const same = (obj,patch) => Object.keys(patch).every(k=>obj[k]===patch[k]);
  const changed = (prev,draft) => draft ? ids.filter(k=>prev[k]!==draft[k]) : [];
  const valid = (obj,which) => obj && ids.filter(k=>scope(k)===which).every(k=>Object.hasOwn(obj,k)&&config[k].choices.includes(obj[k])) &&
    (which!=="profile" || ["key_","pad_"].every(prefix=>new Set(Object.keys(bindings).map(a=>obj[prefix+a])).size===Object.keys(bindings).length));
  function edit(obj,id,delta,exact) {
    const values=choices(obj,id);
    const index = values.indexOf(obj[id]);
    const target = config[id].range ? Math.max(0,Math.min(values.length-1,index+delta)) : (index+delta+values.length)%values.length;
    const value=exact===undefined?values[target]:exact;
    if (!values.includes(value)) return obj;
    const result={...obj,[id]:value};
    if (id==="resolution" && result.resolution===resolutions[3]) result.hz=60;
    return result;
  }
  function meter(values,id) { return Math.round(values.master * values[id]/100); }
  return {tabs,config,def,ids,presets,risky,bindings,movement,keys,pad,scope,select,binding,show,labels,choices,locked,effective,section,same,changed,valid,edit,meter};
});
