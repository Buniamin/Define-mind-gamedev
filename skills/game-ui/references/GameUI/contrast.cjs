"use strict";
// Only the named declarations of the default theme. This is not a CSS engine.
// https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const css = fs.readFileSync(path.join(__dirname,"demo","style.css"),"utf8");
const rules = [...css.matchAll(/(?:^|\n)([^{}\n]+)\s*\{([^{}]*)\}/g)];
function property(selector, name) {
  const candidates = rules.filter(match => match[1].trim() === selector);
  const values = candidates.flatMap(match => match[2].trim().split(";"))
    .map(item => item.split(":").map(x => x.trim())).filter(row => row[0] === name);
  assert.equal(values.length,1,"Check the rule for " + selector + " / " + name);
  const value = values[0][1];
  const variable = value.match(/^var\((--[\w-]+)\)$/);
  return variable ? property(":root", variable[1]) : value;
}
function rgb(code) {
  if (code === "white") code = "#ffffff";
  if (code === "black") code = "#000000";
  assert.match(code,/^#([\da-f]{6}|[\da-f]{8})$/i);
  const [r,g,b,a = 255] = code.slice(1).match(/../g).map(x => parseInt(x,16));
  return {channels:[r,g,b], opacity:a/255};
}
function luminance(channels) {
  const [r,g,b] = channels.map(x => x/255).map(x => x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4);
  return r*.2126 + g*.7152 + b*.0722;
}
function check(label, textRule, panelRule, paint) {
  const fg = rgb(property(textRule,"color"));
  const bg = rgb(property(panelRule,paint));
  assert.equal(fg.opacity,1);
  // Dark backing over white gives the lightest possible sRGB background.
  // Round each channel up so byte rounding cannot improve the estimate.
  const lightest = bg.channels.map(c=>Math.ceil(bg.opacity*c+(1-bg.opacity)*255));
  const a = luminance(fg.channels), b = luminance(lightest);
  if (bg.opacity < 1) assert.ok(a>b,"For dark text check a dark background too");
  const ratio = (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
  console.log(label + " — " + ratio.toFixed(2));
  assert.ok(ratio >= 4.5,label + " falls below the 4.5 to 1 target");
}
assert.equal(luminance([0,0,0]),0);
assert.equal(luminance([255,255,255]),1);
check("Dialogue",".line",".line","background-color");
check("Speaker",".line strong, .cue",".line","background-color");
check("Sound caption",".line .cue",".line","background-color");
check("Apply",".primary",".primary","background");
check("Action key",".directions .primary kbd",".directions .primary kbd","background");
check("Message",".message",".message","background");
check("Warning",".message",".message.warn","background");
check("Clock label",".clock, .tool",".clock, .tool","background-color");
check("Clock digits",".tool .icon, .clock b",".clock, .tool","background-color");
