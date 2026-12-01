(()=>{
const parent=document.currentScript, names=["7X.glb.part-01-1f2d54cf6cbe2409.js","7X.glb.part-02-3aeb0ffc89b4830d.js","7X.glb.part-03-f27b05ad132a2cc9.js","7X.glb.part-04-de788cfe9394d542.js","7X.glb.part-05-52751d712365aa3d.js","7X.glb.part-06-99c9c2ded846d385.js","7X.glb.part-07-b3f9407bf8488bd6.js","7X.glb.part-08-2723a6c37bf764ad.js","7X.glb.part-09-6dda82acde78fa74.js","7X.glb.part-10-fa54fe79cf360555.js","7X.glb.part-11-c1b61dddd7212df0.js"], receiver="zeekrUpload_762fd1c31e7b95b7";
const parts=new Array(names.length), elements=[];let finished=0,done=false;
function clear(){delete window[receiver];for(const el of elements)el.remove();}
function fail(){if(done)return;done=true;clear();parent.dispatchEvent(new Event('error'));}
window[receiver]=(i,data)=>{if(!done&&Number.isInteger(i)&&i>=0&&i<parts.length&&typeof data==='string')parts[i]=data;};
for(let i=0;i<names.length;i++){
  const el=document.createElement('script');elements.push(el);el.async=true;
  el.onerror=fail;el.onload=()=>{
    if(done)return;
    if(typeof parts[i]!=='string'){fail();return;}
    if(++finished===parts.length){
      try{window.zeekrRegisterAsset("assets/models/7X.glb",parts.join(''),true);done=true;clear();}
      catch(error){fail();}
    }
  };
  el.src=new URL(names[i],parent.src).href;document.head.append(el);
}
})();