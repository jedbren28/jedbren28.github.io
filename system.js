// Connected System - Architect JB Philippines
const FIELDS = ["footprint","floors","bedrooms","bathrooms","package","hlength","hwidth","length","width","front","back","left","right"];

function saveSystem(){
  FIELDS.forEach(id=>{
    const el=document.getElementById(id);
    if(el) localStorage.setItem("jb_"+id, el.value);
  });
  // Package name, para tugma sa Compare / Design / Site Design
  const pack=document.getElementById("package");
  if(pack) localStorage.setItem("selectedPackage", pack.options[pack.selectedIndex].text);
}

function loadSystem(){
  FIELDS.forEach(id=>{
    const el=document.getElementById(id);
    const saved=localStorage.getItem("jb_"+id);
    if(el && saved!==null) el.value=saved;
  });
  const pack=document.getElementById("package");
  const savedPack=localStorage.getItem("selectedPackage");
  if(pack && savedPack){
    [...pack.options].forEach(o=>{ if(o.text===savedPack) pack.value=o.value; });
  }
}

document.addEventListener("DOMContentLoaded",()=>{
  loadSystem();
  FIELDS.forEach(id=>{
    const el=document.getElementById(id);
    if(el){
      el.addEventListener("input",()=>{ saveSystem(); if(typeof compute==="function")compute(); if(typeof draw==="function")draw(); });
      el.addEventListener("change",()=>{ saveSystem(); if(typeof compute==="function")compute(); if(typeof draw==="function")draw(); });
    }
  });
  if(typeof compute==="function")compute();
  if(typeof draw==="function")draw();
});
