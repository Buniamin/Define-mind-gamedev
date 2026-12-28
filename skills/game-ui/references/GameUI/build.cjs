"use strict";
// The runnable page and the manual share the same settings catalog.
const fs=require("node:fs");
const path=require("node:path");
const assert=require("node:assert/strict");
const C=require("./demo/catalog.js");
// Normalize text on input so both LF and CRLF checkouts produce identical HTML.
const readText=file=>fs.readFileSync(file,"utf8").replace(/\r\n/g,"\n");
const source=name=>readText(path.join(__dirname,"demo",name));
const code=value=>"\x60"+value+"\x60";
function choices(id){
  const d=C.config[id],v=d.choices;
  if(d.range)return C.show(id,v[0])+" … "+C.show(id,v.at(-1))+", step "+C.show(id,v[1]-v[0]);
  if(d.binding==="key")return "A–Z, 0–9";
  return v.map(x=>C.show(id,x)).join(" / ");
}
function catalog(){
  const total=Object.keys(C.tabs).reduce((sum,t)=>sum+C.section(t,C.def).length,0);
  const lines=["# Tower of Silence settings by category","",
    "[Start](README.md) · [Designing settings](settings.md) · [Lab exercises](lab.md) · [Open the demo](demo/index.html)","",
    `The seven categories show ${total} rows for a single active layout. Separate keyboard and gamepad bindings cover ${Object.keys(C.bindings).length} actions. The catalog contains ${C.ids.length} fields.`,"",
    "Names, ranges, hints and presets come from the [demo catalog](demo/catalog.js). To regenerate this file, run "+code("node build.cjs --write")+" from a working copy of GameUI. These are example values. Choose settings for your own game based on its devices and rules.",""];
  for(const [tab,title] of Object.entries(C.tabs)){
    const rows=C.ids.filter(k=>C.config[k].tab===tab);
    const who=C.scope(rows[0])==="device"?"Shared by both profiles.":"Saved for the active profile.";
    lines.push("## "+title,"",who,"","| Setting and field | Default | Options | Player hint |","|---|---|---|---|");
    for(const k of rows){
      const d=C.config[k];
      assert(d.choices.includes(C.def[k]),k);
      lines.push(`| ${C.labels(k)} ${code(k)} | ${C.show(k,C.def[k])} | ${choices(k)} | ${d.hint} |`);
    }
    lines.push("");
    for(const [name,values] of Object.entries(C.presets[tab]||{})){
      const fields=Object.entries(values).map(([id,val])=>{
        assert.equal(C.config[id].tab,tab);
        assert(C.config[id].choices.includes(val));
        return C.labels(id).toLowerCase()+" — "+C.show(id,val);
      });
      lines.push("- **"+name+"** changes the following settings — "+fields.join(", ")+".");
    }
    if(C.presets[tab])lines.push("");
  }
  lines.push("## Linked settings","",
    "- These settings need separate confirmation — "+C.risky.map(k=>C.labels(k).toLowerCase()).join(", ")+". Reverting them keeps other edits in the draft.",
    "- At 3840 × 2160 the large display supports only 60 Hz. The handheld trial temporarily uses fullscreen at 1280 × 720, 60 Hz and SDR.",
    "- Dynamic resolution locks render scale. High contrast makes the subtitle background solid. Turning the constraint off restores the previous choice.",
    "- Bindings are unique within each layout. Swapping requires confirmation. Resetting Controls affects both layouts.",
    "- The illustrative meter shows master volume times group level divided by 100, rounded to a whole percentage.","");
  return lines.join("\n");
}
function standalone(){
  const picture=fs.readFileSync(path.join(__dirname,"demo","belfry.webp")).toString("base64");
  const css=':root{--plate:url("data:image/webp;base64,'+picture+'")}\n'+
    source("style.css").replaceAll('url("belfry.webp")',"var(--plate)");
  const scripts=[];
  let html=source("index.html").replace(/ *<script defer src="([a-z]+\.js)"><\/script>\n/g,(_,file)=>{
    scripts.push(source(file));return "";
  });
  assert.equal(scripts.length,6);
  assert(!/<\/script/i.test(scripts.join("")));
  html=html.replace("img-src 'self' data:; script-src 'self'; style-src 'self'",
    "img-src data:; script-src 'unsafe-inline'; style-src 'unsafe-inline'");
  html=html.replace('<link rel="stylesheet" href="style.css">',()=>"<style>\n"+css+"\n</style>")
    .replace("</body>",()=>"<script>\n"+scripts.join("\n;\n")+"\n</script>\n</body>");
  assert(!html.includes("belfry.webp")&&!html.includes("<script defer"));
  assert.equal(html.split("data:image/webp;base64,").length,2);
  return html;
}
module.exports={catalog,standalone};
if(require.main===module){
  const args=process.argv.slice(2);
  const doc=path.join(__dirname,"catalog.md");
  const single=path.join(__dirname,"dist","Tower-of-Silence.html");
  const check=(pathName,data)=>assert(readText(pathName)===data,pathName+" needs to be rebuilt");
  if(args.length===1&&args[0]==="--write"){
    fs.mkdirSync(path.dirname(single),{recursive:true});
    fs.writeFileSync(doc,catalog());
    fs.writeFileSync(single,standalone());
    console.log("Updated catalog.md and the standalone 0.2 demo.");
  }else if(!args.length||args.length===1&&args[0]==="--check"){
    check(doc,catalog());
    const html=standalone();
    if(fs.existsSync(single))check(single,html);
    console.log("Catalog matches. The standalone page builds from the source directory.");
  }else throw Error("Expected --check or --write");
}
