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
function upd(){const std=!(S.cs.sk|0);[pgB,pgH,pgT].forEach(m=>m.scale.setScalar(G.body&&std?.001:1));if(G.body)G.body.visible=std;cur&&(pg.remove(cur),cur=null);const h=G.hat[S.cs.hat|0];if(h&&!(S.eq&&S.eq.hat)){cur=h.clone();pg.add(cur)}hatM&&(hatM.visible=!cur&&!(S.eq&&S.eq.hat))}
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
let tzM={hat:null,back:null};
const pm=c=>new THREE.MeshBasicMaterial({color:c});
function prim(k){const g=new THREE.Group,A=(a,m,y)=>{const o=new THREE.Mesh(a,pm(m));o.position.y=y||0;g.add(o)};
if(k=="hut"){A(new THREE.CylinderGeometry(.58,.58,.04,24),0xe8c04a,0);A(new THREE.CylinderGeometry(.27,.3,.26,20),0xe8c04a,.15);A(new THREE.CylinderGeometry(.305,.305,.07,20),0xcc2222,.07);g.position.y=.98}
else{A(new THREE.SphereGeometry(.24,14,14),k=="feu"?0xff6a00:0xff4fa3,0);A(new THREE.CylinderGeometry(.03,.03,.15,6),0x3a8f3a,.26);g.position.set(0,.3,-.45)}return g}
function back(){["hat","back"].forEach(s=>{const k=S.eq[s];if(tzM[s]&&tzM[s].k!=k){pg.remove(tzM[s].o);tzM[s]=null}
if(k&&!tzM[s]){const d=SH[k],m=tzM[s]={k,o:new THREE.Group};m.o.add(prim(k));pg.add(m.o);
NG||new THREE.GLTFLoader().load(d[3],g=>{const z=new THREE.Box3().setFromObject(g.scene).getSize(new THREE.Vector3());if(!(z.x>0&&z.y>0))return;const w=fit(g.scene,d[4],1);s=="hat"?w.position.y=.95:(w.position.set(0,.3,-.45),w.rotation.y=Math.PI);if(tzM[s]==m){m.o.children.slice().forEach(c=>m.o.remove(c));m.o.add(w)}},0,e=>console.warn(d[3],e))}});upd()}
back();

/* ===== Feste Arena-Bl\u00F6cke ===== */
let COL=[],ct=0;
function scan(){COL=[];sc.children.forEach(m=>{const g=m.geometry&&m.geometry.parameters;if(m.isMesh&&m.geometry.type=="BoxGeometry"&&g.height>=1&&g.width<=3.2&&g.depth<=3.2&&m.position.y>.4&&m.position.y<1&&Math.abs(m.position.x)>500)COL.push(m)})}
const _cz=clampZone;clampZone=function(){_cz();if(typeof zone=="undefined"||zone<2)return;if(performance.now()-ct>2000){ct=performance.now();scan()}COL.forEach(m=>{const g=m.geometry.parameters,c=Math.cos(m.rotation.y),s=Math.sin(m.rotation.y),dx=p.x-m.position.x,dz=p.z-m.position.z,lx=c*dx-s*dz,lz=s*dx+c*dz,hx=g.width/2+.45,hz=g.depth/2+.45;if(Math.abs(lx)<hx&&Math.abs(lz)<hz){let nx=lx,nz=lz;hx-Math.abs(lx)<hz-Math.abs(lz)?nx=(lx<0?-1:1)*hx:nz=(lz<0?-1:1)*hz;p.x=m.position.x+c*nx+s*nz;p.z=m.position.z-s*nx+c*nz}})};
/* ===== One-Piece-Event ===== */
const IXc=-17,IZc=17,IY=26,IR=7,fl={air:0,on:0,ch:0},Z0=()=>typeof zone=="undefined"||zone==0;let fr=null;
window.NS=()=>Date.now()<(S.noSwim||0);
window.FLYU=(t,o)=>{if(!Z0()){o||(p.y=0,p.vy=0);return}const onI=Math.hypot(p.x-IXc,p.z-IZc)<IR;
if(fl.air){p.vy-=22*t;p.y+=p.vy*t;if(onI&&p.vy<=0&&p.y<=IY){p.y=IY;p.vy=0;fl.air=0;fl.on=1}else if(p.y<=0){p.y=0;p.vy=0;fl.air=0}}
else if(fl.on){if(onI)p.y=IY;else{fl.on=0;fl.air=1;p.vy=0}}
else if(!o||NS()){p.y=0;p.vy=0}};
const bM=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o||1,fog:false});
const isl=new THREE.Mesh(new THREE.CylinderGeometry(IR,IR-2,1.4,24),new THREE.MeshBasicMaterial({color:0x6bbf59}));isl.position.set(IXc,IY-.7,IZc);sc.add(isl);
const rock=new THREE.Mesh(new THREE.ConeGeometry(IR-2,5,16),new THREE.MeshBasicMaterial({color:0x8a6a45}));rock.rotation.x=Math.PI;rock.position.set(IXc,IY-3.9,IZc);sc.add(rock);
const rg=new THREE.Mesh(new THREE.RingGeometry(2.2,3,32),bM(0xffe066,.9));rg.rotation.x=-Math.PI/2;rg.position.set(IXc,.06,IZc);sc.add(rg);
const bm=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.6,IY,20,1,true),bM(0xffe066,.12));bm.position.set(IXc,IY/2,IZc);sc.add(bm);
const loot=[];[0,0,0,0,1,2].forEach((k,i)=>{const m=new THREE.Mesh(k==1?new THREE.OctahedronGeometry(.45):k==2?new THREE.BoxGeometry(.7,.7,.7):new THREE.CylinderGeometry(.5,.5,.12,16),bM(k==0?0xffd23d:k==1?0x4da6ff:0x5fd35f));const a=i*1.05;m.position.set(IXc+Math.cos(a)*4.5,IY+1.1,IZc+Math.sin(a)*4.5);m.userData={k,t:0};sc.add(m);loot.push(m)});
function spawnFruit(adm){if(!Z0()&&adm)return toast("Geh in die Hauptwelt (Becken), dann nochmal dr\u00FCcken");if(fr){sc.remove(fr);fr=null}
const g=new THREE.Group,ball=new THREE.Mesh(new THREE.SphereGeometry(.8,16,16),bM(0xffe066,.55)),beam=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,16,8),bM(0xffffaa,.35));beam.position.set(0,8,0);g.add(ball);g.add(beam);
if(adm)g.position.set(p.x+2.5,.6,p.z+2.5);else g.position.set((Math.random()-.5)*8,.6,(Math.random()-.5)*8);
sc.add(g);fr=g;if(THREE.GLTFLoader)new THREE.GLTFLoader().load("gum_gum_frucht.glb",o=>{const z=new THREE.Box3().setFromObject(o.scene).getSize(new THREE.Vector3());if(z.x>0&&z.y>0)g.add(fit(o.scene,.9,1))},0,()=>{});toast("\u{1F348} Eine leuchtende Frucht ist aufgetaucht!")}
window.tzFruit=()=>spawnFruit(true);
setInterval(()=>{Z0()&&!fr&&!NS()&&Math.random()<LUCK()/10&&spawnFruit(false)},60000);
(function lp(){requestAnimationFrame(lp);if(!Z0())return;const T=performance.now()/1e3;
if(fr){fr.rotation.y=T*2;fr.position.y=.6+Math.sin(T*3)*.15;if(Math.hypot(p.x-fr.position.x,p.z-fr.position.z)<1.8&&p.y>-3){sc.remove(fr);fr=null;S.noSwim=Date.now()+6e5;S.own.gum=1;save();keyPop("\u{1F348} Gum-Gum-Frucht!<br><small>10 Min kein Schwimmen \u2013 nutze \u26A1 Aufladen &amp; springe auf die Insel</small>")}}
loot.forEach(m=>{m.rotation.y=T*2;if(!m.visible){T>m.userData.t&&(m.visible=true);return}if(m.position.distanceTo(pg.position)<1.7){m.visible=false;m.userData.t=T+45;const k=m.userData.k,W=(S.w|0)+1;if(k==0){S.chips+=300*W;toast("+"+fmt(300*W)+" Chips")}else if(k==1){S.sc=(S.sc||0)+2;toast("+2 \u{1F7E1} Shop-M\u00FCnzen")}else{S.money+=5e3*W;toast("+$"+fmt(5e3*W))}save()}})})();
bar.insertAdjacentHTML("beforeend",'<button id="tzj" class="b" style="display:none" onclick="tzJump()">\u26A1 Aufladen</button>');
window.tzJump=()=>{if(fl.air||fl.ch||!NS())return;fl.ch=1;let n=0;const iv=setInterval(()=>{n++;$("tzj").textContent="\u26A1 "+"\u25A0".repeat(n)+"\u25A1".repeat(6-n);if(n>=6){clearInterval(iv);fl.ch=0;p.vy=Math.sqrt(2*22*(IY+4));fl.air=1;fl.on=0;toast("\u{1F680} Sprung!")}},250)};
setInterval(()=>{const b=$("tzj"),on=NS()&&Z0();b.style.display=on?"":"none";if(on&&!fl.ch){const r=Math.ceil(((S.noSwim||0)-Date.now())/1e3);b.textContent="\u26A1 Aufladen \u00B7 "+Math.floor(r/60)+":"+String(r%60).padStart(2,"0")}},500);

/* ===== Admin: Shop-M\u00FCnzen, Frucht ===== */
window.tzAdmS=()=>{const v=parseFloat($("tzav").value);if(isNaN(v))return toast("Zahl eingeben");if(ADM.to){const n=(LB.list.find(i=>i.id==ADM.to)||{}).name;if(!n){ADM.to=null;return toast("Spieler nicht online")}lobbySend({type:"gift",to:ADM.to,kind:"s",amt:v});ADM.to=null;toast("Gesendet an "+n+" \u2714");render()}else{S.sc=Math.max(0,(S.sc||0)+v);save();toast("OK");render()}};
const _ad=admR;admR=function(){_ad();ADM.on&&$("mb").insertAdjacentHTML("beforeend",'<h4>\u{1F7E1} Shop-M\u00FCnzen</h4><small>Empf\u00E4nger oben w\u00E4hlen, sonst du selbst (negativ = abziehen)</small><input id="tzav" type="number" value="100" style="width:100%;box-sizing:border-box;padding:10px;margin:6px 0"><div class="g"><button class="b" onclick="tzAdmS()">+ Shop-M\u00FCnzen</button></div><h4>\u{1F348} One-Piece</h4><div class="g"><button class="b" onclick="tzFruit()">Frucht spawnen</button><button onclick="S.noSwim=Date.now()+6e5;S.own.gum=1;save();toast(\'Frucht-Effekt 10 Min\')">Effekt direkt</button></div>')};
/* ===== Handel ===== */
const TR=window.TR={in:null,sel:null,f:{gm:0,gc:0,gs:0,wm:0,wc:0,ws:0},gi:[],wi:[]};S.trOut=S.trOut||null;
const NB=x=>{x=Math.floor(Number(x));return isFinite(x)&&x>0?x:0},cl=o=>({m:NB(o&&o.m),c:NB(o&&o.c),s:NB(o&&o.s),i:((o&&o.i)||[]).filter(k=>SH[k])});
const canB=o=>S.money>=o.m&&S.chips>=o.c&&(S.sc||0)>=o.s&&o.i.every(k=>S.own[k]);
const tkB=o=>{S.money-=o.m;S.chips-=o.c;S.sc=(S.sc||0)-o.s;o.i.forEach(k=>{delete S.own[k];["hat","back"].forEach(s=>S.eq[s]==k&&(S.eq[s]=null))});back()};
const gvB=o=>{S.money+=o.m;S.chips+=o.c;S.sc=(S.sc||0)+o.s;o.i.forEach(k=>S.own[k]=1)};
const fb=o=>[o.m?"$"+fmt(o.m):"",o.c?"\u{1FA99} "+fmt(o.c):"",o.s?"\u{1F7E1} "+fmt(o.s):"",...o.i.map(k=>SH[k][0])].filter(x=>x).join(" \u00B7 ")||"nichts";
const esc=s=>String(s).replace(/</g,"&lt;");
const snd=(to,pl)=>lobbySend({type:"gift",to,kind:"tr",amt:0,pl});
window.tzTradeIn=d=>{const x=d.pl;if(!x)return;
if(x.t=="offer"){TR.in={id:x.id,from:d.fid,name:d.from,give:cl(x.give),want:cl(x.want)};toast("\u{1F91D} Handelsanfrage von "+d.from);view||openM("tzt");view=="tzt"&&render()}
else if(x.t=="cancel"){TR.in&&TR.in.id==x.id&&(TR.in=null);view=="tzt"&&render()}
else if(S.trOut&&S.trOut.id==x.id&&d.fid==S.trOut.to){const o=S.trOut;S.trOut=null;if(x.t=="no"){gvB(o.give);toast("Handel abgelehnt \u2013 zur\u00FCckerstattet")}else if(x.t=="ok"){gvB(o.want);toast("\u{1F91D} Handel abgeschlossen!")}save();view=="tzt"&&render()}};
window.tzTg=(a,k)=>{const i=TR[a].indexOf(k);i<0?TR[a].push(k):TR[a].splice(i,1);render()};
window.tzSend=()=>{const pt=(LB.list||[]).find(x=>x.id==TR.sel);if(!pt)return toast("Partner w\u00E4hlen");const g=cl({m:TR.f.gm,c:TR.f.gc,s:TR.f.gs,i:TR.gi.filter(k=>S.own[k])}),w=cl({m:TR.f.wm,c:TR.f.wc,s:TR.f.ws,i:TR.wi});if(!canB(g))return toast("Du hast nicht genug");const id=Date.now()+Math.random().toString(36).slice(2,6);tkB(g);S.trOut={id,give:g,want:w,to:pt.id,nm:pt.name||"Taucher"};save();snd(pt.id,{t:"offer",id,give:g,want:w});toast("Angebot gesendet");render()};
window.tzAcc=()=>{const x=TR.in;if(!x)return;if(!canB(x.want))return toast("Du hast nicht genug");tkB(x.want);gvB(x.give);save();snd(x.from,{t:"ok",id:x.id});TR.in=null;toast("\u{1F91D} Handel abgeschlossen!");render()};
window.tzNo=()=>{const x=TR.in;if(!x)return;snd(x.from,{t:"no",id:x.id});TR.in=null;render()};
window.tzCancel=()=>{const o=S.trOut;if(!o)return;gvB(o.give);snd(o.to,{t:"cancel",id:o.id});S.trOut=null;save();toast("Abgebrochen \u2013 zur\u00FCckerstattet");render()};
const inp=(l,k)=>'<div class="r"><span>'+l+'</span><input type="number" min="0" value="'+TR.f[k]+'" oninput="TR.f.'+k+'=this.value" style="width:110px;color:#000;background:#fff;border-radius:6px;border:1px solid #888;padding:6px"></div>';
const tg=(a,k)=>'<button '+(TR[a].includes(k)?'class="b"':'')+' onclick="tzTg(\''+a+'\',\''+k+'\')">'+SH[k][0]+'</button>';
const _r3=render;render=function(){_r3();if(view!="tzt")return;let h='<h3>\u{1F91D} Handel</h3>';
if(TR.in){const x=TR.in;h+='<p><b>'+esc(x.name)+'</b> bietet dir:<br>'+fb(x.give)+'<br>und m\u00F6chte von dir:<br>'+fb(x.want)+'</p><div class="g"><button class="b" onclick="tzAcc()">\u2705 Annehmen</button><button onclick="tzNo()">\u274C Ablehnen</button></div>'}
else if(S.trOut){const o=S.trOut;h+='<p>Warte auf <b>'+esc(o.nm)+'</b> \u2026<br>Du gibst: '+fb(o.give)+'<br>Du bekommst: '+fb(o.want)+'</p><div class="g"><button onclick="tzCancel()">Abbrechen (Erstattung)</button></div>'}
else{const os=(typeof LB!="undefined"&&LB.list||[]).filter(x=>x.id!=LB.myId);h+='<small>Partner (online):</small><div class="g">'+(os.length?os.map(x=>'<button '+(TR.sel==x.id?'class="b"':'')+' onclick="TR.sel=\''+x.id+'\';render()">'+esc(x.name||"Taucher")+'</button>').join(""):'<small>Niemand online</small>')+'</div><h4>Du gibst</h4>'+inp("$ Geld","gm")+inp("\u{1FA99} Chips","gc")+inp("\u{1F7E1} Shop-M\u00FCnzen","gs")+'<div class="g">'+Object.keys(S.own).filter(k=>S.own[k]&&SH[k]).map(k=>tg("gi",k)).join("")+'</div><h4>Du m\u00F6chtest</h4>'+inp("$ Geld","wm")+inp("\u{1FA99} Chips","wc")+inp("\u{1F7E1} Shop-M\u00FCnzen","ws")+'<div class="g">'+Object.keys(SH).map(k=>tg("wi",k)).join("")+'</div><div class="g"><button class="b" onclick="tzSend()">Angebot senden</button></div><small>Dein Angebot wird sofort reserviert und bei Ablehnung/Abbruch erstattet.</small>'}
$("mb").innerHTML=h};
bar.insertAdjacentHTML("beforeend",'<button class="b" onclick="openM(\'tzt\')">\u{1F91D} Handel</button>');
})();
