/* Tiefsee-Zocker Add-on: GLB-Modelle, Namensschild mit Level/Titel, Casino-Chips kaufen, Fadenkreuz, Spielsüchtig-Glück */
(()=>{
window.LUCK=()=>(S.lvl||1)>=100?10:1;
/* Glück x10: seltene Fische häufiger */
rollFish=function(){const L=LUCK(),w=FISH.map(t=>t[2]*(t[2]<5?L:1));let e=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<FISH.length;i++){e-=w[i];if(e<0)return FISH[i]}return FISH[0]};
/* Namensschild: Name + Level + Titel */
tagUpd=function(){const e=document.createElement("canvas");e.width=256;e.height=96;const t=e.getContext("2d");t.fillStyle="#000a";t.fillRect(0,4,256,90);t.textAlign="center";t.fillStyle=S.adm?"#ffd23d":"#fff";t.font="bold 32px sans-serif";t.fillText(S.nm,128,36);t.fillStyle="#7fd6ff";t.font="bold 22px sans-serif";t.fillText("Lv "+(S.lvl||1),128,62);t.fillStyle="#ffc83d";t.font="bold 20px sans-serif";t.fillText(rankOf(),128,86);tag.material.map=new THREE.CanvasTexture(e);tag.material.needsUpdate=true;tag.scale.set(2.4,.9,1);tag.position.y=1.9};
const _ax=addXp;addXp=function(n){const l=S.lvl||1;_ax(n);if((S.lvl||1)!=l){S.sc=(S.sc||0)+3*((S.lvl||1)-l);tagUpd()}};
tagUpd();
/* Fadenkreuz statt Cursor (PC, Arena/Papier-Arena); Linksklick schießt */
const fine=matchMedia("(pointer:fine)").matches,ch=document.createElement("div");
ch.style.cssText="position:fixed;left:50%;top:50%;width:22px;height:22px;margin:-11px;pointer-events:none;z-index:50;display:none";
ch.innerHTML='<i style="position:absolute;left:10px;top:0;width:2px;height:22px;background:#fff"></i><i style="position:absolute;top:10px;left:0;height:2px;width:22px;background:#fff"></i>';document.body.appendChild(ch);
setInterval(()=>{const on=fine&&zone>=2&&!view;ch.style.display=on?"block":"none";cv.style.cursor=on?"none":"";if(!on&&document.pointerLockElement)document.exitPointerLock()},100);
cv.addEventListener("click",()=>{fine&&zone>=2&&!view&&!document.pointerLockElement&&cv.requestPointerLock()});
addEventListener("mousemove",e=>{document.pointerLockElement==cv&&(yaw-=e.movementX*.003,pitch=Math.min(1.3,Math.max(.1,pitch+e.movementY*.003)))});
/* GLB-Modelle */
const NG=!THREE.GLTFLoader;NG&&console.warn("GLTFLoader fehlt");
const GL=NG?{load(){}}:new THREE.GLTFLoader(),G={body:null,hat:{}},HF={1:"kopfbedeckung_muetze",2:"kopfbedeckung_krone",3:"kopfbedeckung_taucherhelm"};let cur=null;
function fit(o,size,byWidth){const b=new THREE.Box3().setFromObject(o),s=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3()),w=new THREE.Group();o.position.set(-c.x,-b.min.y,-c.z);w.add(o);w.scale.setScalar(size/Math.max(byWidth?Math.max(s.x,s.z):s.y,.001));return w}
function upd(){const std=!(S.cs.sk|0);[pgB,pgH,pgT].forEach(m=>m.scale.setScalar(G.body&&std?.001:1));if(G.body)G.body.visible=std;cur&&(pg.remove(cur),cur=null);const h=G.hat[S.cs.hat|0];if(h){cur=h.clone();pg.add(cur)}hatM&&(hatM.visible=!cur)}
const _ca=cApply;cApply=function(){_ca();upd()};
GL.load("taucher_skin_standard.glb",g=>{const w=fit(g.scene,1.5);w.position.y=-.5;G.body=w;pg.add(w);upd()},0,e=>console.warn("Skin-GLB fehlt",e));
Object.keys(HF).forEach(k=>GL.load(HF[k]+".glb",g=>{const w=fit(g.scene,.75,1);w.position.y=.95;G.hat[k]=w;upd()},0,e=>console.warn(HF[k],e)));

/* ===== Shop-Münzen, Shop, Index ===== */
S.sc=S.sc||0;S.own=S.own||{};S.eq=S.eq||{};S.ix=S.ix||{};S.mx=S.mx||0;
const SH={hut:["\u{1F452} Ruffys Strohhut",150,"hat","ruffy_strohhut.glb",.85],feu:["\u{1F525} Feuerfrucht (R\xFCcken)",120,"back","mera_mera_no_mi_feuerfrucht.glb",.5],gum:["\u{1F348} Gum-Gum-Frucht (R\xFCcken)",200,"back","gum_gum_frucht.glb",.5]};
const FN=["Sardine","Forelle","Karpfen","Hecht","Goldener Koi","Tiefsee-Krake","Phantom-Aal","Mondfisch","Leviathan"],SW=["Holzschwert","Eisenschwert","Stahlschwert","Kristallklinge","Magmaklinge","Drachenklinge","G\xF6tterschwert"],CH=[1e3,1e4,1e5,1e6];
const IX=[];FN.forEach((n,i)=>IX.push(["\u{1F41F} Fische","f"+i,n,()=>S.seen&&S.seen[n],i<5?2:6]));
SW.forEach((n,i)=>IX.push(["\u2694 Waffen","w"+i,n,()=>(S.wp|0)>=i&&(i>0||S.wp!=null),4+i]));
(S.inv&&S.inv.own||[]).forEach(k=>IX.push(["\u2694 Waffen","o"+k,(typeof WD!="undefined"&&WD[k]?WD[k].n:k),()=>1,6]));
CH.forEach(c=>IX.push(["\u{1FA99} Seltene Chips","c"+c,fmt(c)+" Chips besessen",()=>S.mx>=c,10]));
Object.keys(SH).forEach(k=>IX.push(["\u{1F6CD} Shop-Items","s"+k,SH[k][0],()=>S.own[k],5]));
setInterval(()=>{S.mx=Math.max(S.mx,S.chips)},1000);
const bar=document.createElement("div");bar.style.cssText="position:fixed;top:110px;left:8px;z-index:30;display:flex;flex-direction:column;gap:6px";
bar.innerHTML='<button class="b" onclick="openM(\'tzs\')">\u{1F6CD} Kosmetik-Shop</button><button class="b" onclick="openM(\'tzi\')">\u{1F4D6} Index</button>';document.body.appendChild(bar);
window.tzBuy=k=>{if(S.own[k])return;if(S.sc<SH[k][1])return toast("Zu wenig Shop-M\xFCnzen");S.sc-=SH[k][1];S.own[k]=1;save();tzEq(k,1);render()};
window.tzEq=(k,on)=>{const s=SH[k][2];S.eq[s]=on?k:null;save();back();if(view=="cust")cuR()};
window.tzClaim=k=>{const e=IX.find(x=>x[1]==k);if(!e||S.ix[k]||!e[3]())return;S.ix[k]=1;S.sc+=e[4];save();toast("+"+e[4]+" Shop-M\xFCnzen");render()};
const _r2=render;render=function(){_r2();const b=$("mb");
if(view=="tzs")b.innerHTML='<h3>\u{1F6CD} Shop</h3><p>\u{1F7E1} Shop-M\xFCnzen: <b>'+S.sc+'</b></p><small>M\xFCnzen: Level-Aufstieg, Kills, Index</small>'+Object.keys(SH).map(k=>'<div class="r"><span>'+SH[k][0]+'</span>'+(S.own[k]?'<button onclick="tzEq(\''+k+'\','+(S.eq[SH[k][2]]==k?0:1)+');render()">'+(S.eq[SH[k][2]]==k?"Ablegen":"Anlegen")+'</button>':'<button '+(S.sc<SH[k][1]?"disabled":"")+' onclick="tzBuy(\''+k+'\')">'+SH[k][1]+' \u{1F7E1}</button>')+'</div>').join("");
if(view=="tzi"){let h='<h3>\u{1F4D6} Index</h3><p>\u{1F7E1} <b>'+S.sc+'</b></p>',c="";IX.forEach(e=>{if(e[0]!=c)h+='<h4>'+(c=e[0])+'</h4>';const f=e[3]();h+='<div class="r"><span>'+(f?e[2]:"\u2753 ???")+'</span>'+(S.ix[e[1]]?"\u2705":'<button '+(f?"":"disabled")+' onclick="tzClaim(\''+e[1]+'\')">+'+e[4]+' \u{1F7E1}</button>')+'</div>'});b.innerHTML=h}};
const _cu=cuR;cuR=function(){_cu();const o=Object.keys(S.own);o.length&&$("mb").insertAdjacentHTML("beforeend",'<h4>\u{1F6CD} Shop-Items</h4>'+o.map(k=>'<div class="r"><span>'+SH[k][0]+'</span><button onclick="tzEq(\''+k+'\','+(S.eq[SH[k][2]]==k?0:1)+')">'+(S.eq[SH[k][2]]==k?"Ablegen":"Anlegen")+'</button></div>').join(""))};
const SL={};let tzM={hat:null,back:null};
function back(){if(!THREE.GLTFLoader)return;["hat","back"].forEach(s=>{const k=S.eq[s];if(tzM[s]&&tzM[s].k!=k){pg.remove(tzM[s].o);tzM[s]=null}if(k&&!tzM[s]){const d=SH[k];tzM[s]={k,o:new THREE.Group};pg.add(tzM[s].o);const m=tzM[s];new THREE.GLTFLoader().load(d[3],g=>{const w=fit(g.scene,d[4],1);s=="hat"?w.position.y=.95:(w.position.set(0,.3,-.45),w.rotation.y=Math.PI);m.o.add(w)},0,e=>console.warn(d[3],e))}})}
back();
})();
