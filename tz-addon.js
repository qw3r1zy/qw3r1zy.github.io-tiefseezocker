/* Tiefsee-Zocker Add-on: GLB-Modelle, Namensschild mit Level/Titel, Casino-Chips kaufen, Fadenkreuz, Spielsüchtig-Glück */
(()=>{
window.LUCK=()=>(S.lvl||1)>=100?10:1;
/* Glück x10: seltene Fische häufiger */
rollFish=function(){const L=LUCK(),w=FISH.map(t=>t[2]*(t[2]<5?L:1));let e=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<FISH.length;i++){e-=w[i];if(e<0)return FISH[i]}return FISH[0]};
/* Namensschild: Name + Level + Titel */
tagUpd=function(){const e=document.createElement("canvas");e.width=256;e.height=96;const t=e.getContext("2d");t.fillStyle="#000a";t.fillRect(0,4,256,90);t.textAlign="center";t.fillStyle=S.adm?"#ffd23d":"#fff";t.font="bold 32px sans-serif";t.fillText(S.nm,128,36);t.fillStyle="#7fd6ff";t.font="bold 22px sans-serif";t.fillText("Lv "+(S.lvl||1),128,62);t.fillStyle="#ffc83d";t.font="bold 20px sans-serif";t.fillText(rankOf(),128,86);tag.material.map=new THREE.CanvasTexture(e);tag.material.needsUpdate=true;tag.scale.set(2.4,.9,1);tag.position.y=1.9};
const _ax=addXp;addXp=function(n){const l=S.lvl||1;_ax(n);if((S.lvl||1)!=l)tagUpd()};
tagUpd();
/* Fadenkreuz statt Cursor (PC, Arena/Papier-Arena); Linksklick schießt */
const fine=matchMedia("(pointer:fine)").matches,ch=document.createElement("div");
ch.style.cssText="position:fixed;left:50%;top:50%;width:22px;height:22px;margin:-11px;pointer-events:none;z-index:50;display:none";
ch.innerHTML='<i style="position:absolute;left:10px;top:0;width:2px;height:22px;background:#fff"></i><i style="position:absolute;top:10px;left:0;height:2px;width:22px;background:#fff"></i>';document.body.appendChild(ch);
setInterval(()=>{const on=fine&&zone>=2&&!view;ch.style.display=on?"block":"none";cv.style.cursor=on?"none":"";if(!on&&document.pointerLockElement)document.exitPointerLock()},100);
cv.addEventListener("click",()=>{fine&&zone>=2&&!view&&!document.pointerLockElement&&cv.requestPointerLock()});
addEventListener("mousemove",e=>{document.pointerLockElement==cv&&(yaw-=e.movementX*.003,pitch=Math.min(1.3,Math.max(.1,pitch+e.movementY*.003)))});
/* GLB-Modelle */
if(!THREE.GLTFLoader)return console.warn("GLTFLoader fehlt");
const GL=new THREE.GLTFLoader(),G={body:null,hat:{}},HF={1:"kopfbedeckung_muetze",2:"kopfbedeckung_krone",3:"kopfbedeckung_taucherhelm"};let cur=null;
function fit(o,size,byWidth){const b=new THREE.Box3().setFromObject(o),s=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3()),w=new THREE.Group();o.position.set(-c.x,-b.min.y,-c.z);w.add(o);w.scale.setScalar(size/Math.max(byWidth?Math.max(s.x,s.z):s.y,.001));return w}
function upd(){const std=!(S.cs.sk|0);[pgB,pgH,pgT].forEach(m=>m.scale.setScalar(G.body&&std?.001:1));if(G.body)G.body.visible=std;cur&&(pg.remove(cur),cur=null);const h=G.hat[S.cs.hat|0];if(h){cur=h.clone();pg.add(cur)}hatM&&(hatM.visible=!cur)}
const _ca=cApply;cApply=function(){_ca();upd()};
GL.load("taucher_skin_standard.glb",g=>{const w=fit(g.scene,1.5);w.position.y=-.5;G.body=w;pg.add(w);upd()},0,e=>console.warn("Skin-GLB fehlt",e));
Object.keys(HF).forEach(k=>GL.load(HF[k]+".glb",g=>{const w=fit(g.scene,.75,1);w.position.y=.95;G.hat[k]=w;upd()},0,e=>console.warn(HF[k],e)));
})();
