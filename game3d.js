import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const wrap=document.getElementById('stage3d');
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
wrap.appendChild(renderer.domElement);
const scene=new THREE.Scene();
scene.background=new THREE.Color(0xcfe8f7);
scene.fog=new THREE.Fog(0xcfe8f7,14,26);
const camera=new THREE.PerspectiveCamera(42,1,.1,60);
camera.position.set(0,3.1,8.6); camera.lookAt(0,1.05,0);
scene.add(new THREE.HemisphereLight(0xffffff,0x9a6a45,1.15));
const sun=new THREE.DirectionalLight(0xfff2dd,2.4); sun.position.set(4,7,5);
sun.castShadow=true; sun.shadow.mapSize.set(1024,1024);
sun.shadow.camera.left=-6;sun.shadow.camera.right=6;sun.shadow.camera.top=6;sun.shadow.camera.bottom=-6;
scene.add(sun);
const fill=new THREE.DirectionalLight(0xbfe0ff,.55); fill.position.set(-4,3,4); scene.add(fill);

const M=(c,r=.85)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
function box(w,h,d,c,x=0,y=0,z=0,ry=0){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}
function cyl(rt,rb,h,c,x=0,y=0,z=0,seg=24){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),M(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}
function sph(r,c,x=0,y=0,z=0){const m=new THREE.Mesh(new THREE.SphereGeometry(r,24,18),M(c,.6));m.position.set(x,y,z);m.castShadow=true;scene.add(m);return m}

// Salón
const floor=box(13,.18,10,0xb98355,0,-.09,0); floor.material=M(0xb98355,.95);
for(let i=-5;i<=5;i++) box(13,.012,.035,0x9c6c40,0,.006,i*.92);
box(13,6,.25,0xd9edf7,0,3,-3.4);
box(.25,6,10,0xcfe6f2,-4.6,3,0); box(.25,6,10,0xcfe6f2,4.6,3,0);
// ventana con luz
box(3.4,2.7,.08,0xffffff,-2.15,3.15,-3.24); box(3.05,2.35,.06,0xaedcff,-2.15,3.15,-3.19);
box(.08,2.35,.07,0xffffff,-2.15,3.15,-3.15); box(3.05,.08,.07,0xffffff,-2.15,3.15,-3.15);
sph(.34,0xffe9a8,-3.05,3.85,-3.1);
const rug=cyl(2.55,2.55,.045,0xf3eadc,0,.025,.35,48); rug.scale.z=.72;
const rug2=cyl(2.15,2.15,.05,0xe8dcc8,0,.032,.35,48); rug2.scale.z=.72;
// sofá
const sofa=new THREE.Group(); scene.add(sofa); sofa.position.set(2.55,0,-2.35); sofa.rotation.y=-.12;
function sbox(parent,w,h,d,c,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c,.95));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
sbox(sofa,2.9,.62,1.15,0xe8d8c8,0,.48,0); sbox(sofa,2.9,1.15,.32,0xdfcbb6,0,1.12,-.48);
sbox(sofa,.42,.95,1.15,0xdfcbb6,-1.45,.82,0); sbox(sofa,.42,.95,1.15,0xdfcbb6,1.45,.82,0);
sbox(sofa,1.25,.28,.95,0xf2e4d2,-.68,.86,.05); sbox(sofa,1.25,.28,.95,0xf2e4d2,.68,.86,.05);
sbox(sofa,.62,.62,.18,0xf58a2e,-.85,1.18,-.28); sbox(sofa,.62,.62,.18,0x7ea6e8,.85,1.18,-.28);
// sillón, mesita, lámpara, planta, cuadro
box(1.25,.55,1.05,0xf0e2d0,-3.15,.42,-2.15,.35); box(1.25,1.05,.28,0xe6d3bd,-3.38,.95,-2.55,.35);
cyl(.62,.62,.09,0xd8b58c,.95,.62,-2.5); cyl(.07,.09,.62,0x9c6c40,.95,.31,-2.5);
cyl(.05,.05,1.9,0x8a8f96,3.95,.95,-2.7); const shade=cyl(.34,.46,.55,0xfff0d6,3.95,2.05,-2.7);
cyl(.34,.26,.5,0xc96f4a,-4.0,.25,-1.2);
for(let i=0;i<7;i++){const leaf=sph(.22,0x4e9b57,-4.0+Math.sin(i*2.2)*.28,.85+((i*37)%50)/90,-1.2+Math.cos(i*2.2)*.28);leaf.scale.y=1.5}
box(1.5,1.05,.07,0xffffff,1.15,3.45,-3.24); box(1.3,.85,.06,0xf6c9d8,1.15,3.45,-3.19); sph(.22,0xf58a2e,1.15,3.55,-3.13);
// camita
const bed=new THREE.Group(); bed.position.set(-2.75,0,1.15); scene.add(bed);
const bedBase=new THREE.Mesh(new THREE.CylinderGeometry(.92,.92,.28,36),M(0xffffff,.95)); bedBase.position.y=.14;bedBase.castShadow=bedBase.receiveShadow=true;bed.add(bedBase);
const bedIn=new THREE.Mesh(new THREE.CylinderGeometry(.68,.68,.3,36),M(0xf6d9e8,.95)); bedIn.position.y=.17;bed.add(bedIn);
const bedRim=new THREE.Mesh(new THREE.TorusGeometry(.82,.16,12,36),M(0xffffff,.95)); bedRim.rotation.x=Math.PI/2;bedRim.position.y=.3;bedRim.castShadow=true;bed.add(bedRim);

// Props
function makeBowl(color=0xe84f4f){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.34,.22,.22,28),M(color,.5));b.position.y=.11;b.castShadow=true;g.add(b);
 const food=new THREE.Mesh(new THREE.CylinderGeometry(.29,.29,.07,28),M(0x8a5a33,.95));food.position.y=.22;g.add(food);g.userData.food=food;scene.add(g);return g}
const bowl=makeBowl(); bowl.position.set(1.75,0,1.35);
const ball=sph(.19,0xe84f4f,-1.35,.19,1.35); const ballStripe=new THREE.Mesh(new THREE.TorusGeometry(.19,.04,10,28),M(0xffffff,.6));ball.add(ballStripe);
const chicken=new THREE.Group(); chicken.position.set(-1.9,0,1.15);chicken.scale.setScalar(.72); scene.add(chicken);
{const body=new THREE.Mesh(new THREE.SphereGeometry(.24,20,16),M(0xffd23f,.55));body.scale.set(1,1.25,.85);body.position.y=.3;body.castShadow=true;chicken.add(body);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.16,18,14),M(0xffd23f,.55));head.position.set(0,.62,.08);chicken.add(head);
 const beak=new THREE.Mesh(new THREE.ConeGeometry(.09,.2,14),M(0xf58a2e,.55));beak.rotation.x=Math.PI/2;beak.position.set(0,.6,.28);chicken.add(beak);
 const comb=new THREE.Mesh(new THREE.SphereGeometry(.09,12,10),M(0xe84f4f,.55));comb.position.set(0,.79,.05);chicken.add(comb);}
const rope=new THREE.Group(); rope.position.set(2.65,0,.55); scene.add(rope);
{const t=new THREE.Mesh(new THREE.TorusGeometry(.3,.07,10,28),M(0x7ea6e8,.8));t.rotation.x=Math.PI/2;t.position.y=.08;t.castShadow=true;rope.add(t)}
const frisbee=cyl(.34,.34,.06,0x35c759,3.0,.05,1.75,32);
const plush=new THREE.Group(); plush.position.set(-3.25,0,.1); scene.add(plush);
{const b=new THREE.Mesh(new THREE.SphereGeometry(.3,20,16),M(0xc98a5e,.95));b.position.y=.34;b.scale.y=1.15;b.castShadow=true;plush.add(b);
 const h=new THREE.Mesh(new THREE.SphereGeometry(.23,18,14),M(0xd9a06e,.95));h.position.y=.78;plush.add(h);
 [-1,1].forEach(s=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.1,12,10),M(0xc98a5e,.95));e.position.set(.18*s,.96,0);plush.add(e)})}
const brush=new THREE.Group(); brush.visible=false; scene.add(brush);
{const h=new THREE.Mesh(new THREE.BoxGeometry(.12,.5,.08),M(0xf27ba7,.6));brush.add(h);
 const hd=new THREE.Mesh(new THREE.BoxGeometry(.34,.3,.1),M(0xffc2da,.6));hd.position.y=.38;brush.add(hd)}
const tub=new THREE.Group(); tub.visible=false; tub.position.set(0,0,.55); scene.add(tub);
{const t=new THREE.Mesh(new THREE.CylinderGeometry(1.05,.82,.62,36),M(0xffffff,.45));t.position.y=.31;t.castShadow=true;tub.add(t);
 const water=new THREE.Mesh(new THREE.CylinderGeometry(.94,.94,.1,36),M(0x9fd8ff,.25));water.position.y=.58;tub.add(water);
 for(let i=0;i<22;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.07+Math.random()*.09,12,10),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.2,transparent:true,opacity:.85}));
  const a=Math.random()*6.28,r=Math.random()*.78;b.position.set(Math.cos(a)*r,.66+Math.random()*.14,Math.sin(a)*r);tub.add(b)}}
const bubbles=[];
for(let i=0;i<26;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.05+Math.random()*.08,12,10),new THREE.MeshStandardMaterial({color:0xdff4ff,transparent:true,opacity:.75,roughness:.1}));
 b.visible=false;scene.add(b);bubbles.push(b)}
const hearts3=[];
for(let i=0;i<14;i++){const h=sph(.055,0xff6f9f,0,-10,0);h.scale.set(1,1.15,.55);h.visible=false;hearts3.push(h)}

// Perro Quaternius CC0
let dog=null,mixer=null,actions={},bones={},ready=false;
const dogRoot=new THREE.Group(); scene.add(dogRoot); dogRoot.position.set(0,0,.55);
let heading=0; // mirando a cámara (+Z del modelo se rota)
const clock=new THREE.Clock();
let mode='idle', modeT=0, target=null, speed=0, stubborn=false, sleeping=false, poseBlend=0, poseName=null;
let nextDecision=2.5, barkAt=0, blinkAt=2, blinkT=0, earTwitchAt=3, callMode=false;
let propFollow=null, propOffset=new THREE.Vector3();
const eyeL=sph(.032,0x1a1a22,0,-10,0), eyeR=sph(.032,0x1a1a22,0,-10,0);
eyeL.castShadow=eyeR.castShadow=false;

new GLTFLoader().load('assets/husky3d.glb',g=>{
  dog=g.scene; dogRoot.add(dog);
  const bb=new THREE.Box3().setFromObject(dog); const size=bb.getSize(new THREE.Vector3());
  const s=1.28/Math.max(size.y,.001); dog.scale.setScalar(s);
  dog.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{if(m&&m.color)m.color.lerp(new THREE.Color(0xffffff),.55)})} if(o.isBone)bones[o.name]=o});
  mixer=new THREE.AnimationMixer(dog);
  for(const clip of g.animations){ if(clip.name.includes('|'))continue; actions[clip.name]=mixer.clipAction(clip); }
  play('Idle',0); ready=true;
  window.pet3d.ready=true;
},undefined,e=>{console.error('dog load',e); wrap.dataset.error='dog'});

let current=null;
function play(name,fade=.35,once=false){
  const a=actions[name]||actions.Idle; if(!a||a===current)return;
  a.reset(); a.setLoop(once?THREE.LoopOnce:THREE.LoopRepeat,once?1:Infinity);
  a.clampWhenFinished=once; a.enabled=true; a.setEffectiveWeight(1); a.play();
  if(current)current.crossFadeTo(a,fade,false); current=a;
}
function setMode(m,dur=0){mode=m;modeT=dur}
function faceTo(x,z,dt,rate=7){
  const want=Math.atan2(x-dogRoot.position.x,z-dogRoot.position.z);
  let d=want-heading; while(d>Math.PI)d-=Math.PI*2; while(d<-Math.PI)d+=Math.PI*2;
  heading+=d*Math.min(1,dt*rate);while(heading>Math.PI)heading-=Math.PI*2;while(heading<-Math.PI)heading+=Math.PI*2;
}
function moveToward(x,z,dt,sp,arrive=.18){
  const dx=x-dogRoot.position.x,dz=z-dogRoot.position.z,dist=Math.hypot(dx,dz);
  faceTo(x,z,dt);
  if(dist>arrive){const step=Math.min(dist,sp*dt);dogRoot.position.x+=dx/dist*step;dogRoot.position.z+=dz/dist*step;return false}
  return true;
}
const spots=[[-2.4,.9],[2.3,.8],[-1.4,-1.1],[1.6,-1.2],[0,1.7],[-3, -.2],[3,-.3],[.6,.2],[-.8,1.9],[2.7,1.6]];
function decide(){
  if(sleeping)return;
  const r=Math.random();
  stubborn=false; propFollow=null; brush.visible=false; tub.visible=false;
  if(r<.30){const p=spots[Math.floor(Math.random()*spots.length)];target=p;setMode(Math.random()<.45?'run':'walk');play(mode==='run'?'Gallop':'Walk')}
  else if(r<.42){setMode('jump',1.15);play('Jump_ToIdle',.2,true);bark(.7)}
  else if(r<.54){setMode('sit',3.2);play('Idle')}
  else if(r<.64){setMode('lie',4.2);play('Idle_2_HeadLow')}
  else if(r<.74){setMode('fetch',0);target=[ball.position.x,ball.position.z];play('Gallop')}
  else if(r<.82){setMode('bowl',0);target=[bowl.position.x,bowl.position.z];play('Walk')}
  else if(r<.90){setMode('bark',1.6);play('Idle_2');bark(1)}
  else{stubborn=true;setMode('stubborn',4);play('Idle_2_HeadLow');growl()}
  nextDecision=2.2+Math.random()*3.2;
}
let audioCtx=null;
function tone(f0,f1,dur,type='sawtooth',vol=.08){
  try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
   const t=audioCtx.currentTime,o=audioCtx.createOscillator(),g=audioCtx.createGain(),fl=audioCtx.createBiquadFilter();
   o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(f1,1),t+dur);
   fl.type='lowpass';fl.frequency.value=900;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.03);
   g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(fl).connect(g).connect(audioCtx.destination);o.start(t);o.stop(t+dur+.02)}catch(e){}
}
function bark(n=1){for(let i=0;i<n;i++)setTimeout(()=>tone(520,180,.16,'sawtooth',.07),i*220)}
function growl(){tone(95,70,.8,'sawtooth',.06);setTimeout(()=>tone(85,65,.7,'sawtooth',.05),350)}
function whine(){tone(700,980,.35,'sine',.05)}

function heartsBurst(){
  hearts3.forEach((h,i)=>{h.visible=true;h.position.set(dogRoot.position.x+(Math.random()-.5)*1.1,1.25+Math.random()*.5,dogRoot.position.z+.35);
   h.userData.v=.55+Math.random()*.5;h.userData.life=1.5});
}
function bubbleBurst(){
  bubbles.forEach(b=>{b.visible=true;b.position.set(dogRoot.position.x+(Math.random()-.5)*1.2,.7+Math.random()*.7,dogRoot.position.z+(Math.random()-.5)*.8);
   b.userData.v=.35+Math.random()*.5;b.userData.life=2.2});
}

const ACT={
  eat(){setMode('eat',6);target=[bowl.position.x,bowl.position.z+.75];play('Walk')},
  playBall(){setMode('play',7);play('Gallop');target=[ball.position.x,ball.position.z]},
  walk(){setMode('walkies',9);play('Gallop');target=[-2.8,1.4]},
  bath(){tub.visible=true;setMode('bath',7);target=[0,.55];play('Walk')},
  brush(){brush.visible=true;setMode('brush',6);play('Idle')},
  nails(){setMode('sit',6);play('Idle');whine()},
  dry(){setMode('shake',5);play('Idle_2')},
  sleep(){sleeping=true;setMode('sleep',0);target=[-2.75,1.15];play('Walk')},
  wake(){sleeping=false;setMode('jump',1.2);play('Jump_ToIdle',.2,true);bark(1)},
  cuddle(){setMode('jump',1.3);play('Jump_ToIdle',.2,true);heartsBurst();whine()},
  sick(){setMode('lie',7);play('Idle_2_HeadLow');growl()},
  message(){setMode('runToCam',0);play('Gallop');bark(2)},
};
window.pet3d={
  ready:false,
  act(name){
    if(!ready)return;
    stubborn=false;
    const map={'comer':'eat','comida-pienso':'eat','comida-pollo':'eat','comida-salmon':'eat','comida-fruta':'eat','jugar':'playBall','juguete-pollo':'playBall','juguete-cuerda':'playBall','juguete-peluche':'playBall','juguete-frisbee':'playBall','pasear':'walk','bano':'bath','aseo-lavar':'bath','aseo-peinar':'brush','aseo-unas':'nails','aseo-secar':'dry','dormir':'sleep','salto':'cuddle','empacho':'sick'};
    const fn=ACT[map[name]||name]; if(fn)fn();
    nextDecision=8;
  },
  touch(){
    if(!ready||sleeping)return;
    heartsBurst();
    if(stubborn){growl();setMode('stubborn',2.5);return}
    setMode('jump',1.25);play('Jump_ToIdle',.18,true);bark(1);
  },
  call(){
    if(!ready)return;
    stubborn=false; sleeping=false; callMode=true;
    setMode('come',0); play('Gallop'); bark(1); heartsBurst();
  },
  trick(){ if(!ready||sleeping)return; const opts=['sit','lie','jump','bark','spin'];
    const o=opts[Math.floor(Math.random()*opts.length)];
    if(o==='spin'){setMode('spin',1.6);play('Gallop')} else if(o==='bark'){setMode('bark',1.6);play('Idle_2');bark(2)}
    else if(o==='jump'){setMode('jump',1.25);play('Jump_ToIdle',.18,true)}
    else {setMode(o,3);play(o==='lie'?'Idle_2_HeadLow':'Idle')} heartsBurst(); },
  goTo(nx){ if(!ready||sleeping)return; const x=Math.max(-3,Math.min(3,nx*5.4)); target=[x,1.2]; setMode('run'); play('Gallop'); },
  setSleeping(v){ if(v&&!sleeping)ACT.sleep(); if(!v&&sleeping)ACT.wake(); },
  state:()=>({ready,mode,stubborn,sleeping,x:+dogRoot.position.x.toFixed(2),z:+dogRoot.position.z.toFixed(2),heading:+heading.toFixed(2),clip:current?current.getClip().name:null})
};

function resize(){
  const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;
  renderer.setSize(w,h); camera.aspect=w/h; camera.updateProjectionMatrix();
  camera.position.z=w/h<.62?9.6:8.2;
}
addEventListener('resize',resize); resize();

const tmpV=new THREE.Vector3(), tmpQ=new THREE.Quaternion();
function animate(){
  requestAnimationFrame(animate);
  const dt=Math.min(clock.getDelta(),.1), t=clock.elapsedTime;
  if(mixer)mixer.update(dt);
  dogRoot.rotation.y=heading;
  // FSM enérgica continua
  if(ready){
    modeT-=dt;
    if(mode==='walk'||mode==='run'){
      if(target&&moveToward(target[0],target[1],dt,mode==='run'?2.5:1.25)){setMode('idle',.4);play(Math.random()<.5?'Idle':'Idle_2')}
    }else if(mode==='fetch'||mode==='play'){
      const toy=ball;
      if(!propFollow){ if(moveToward(toy.position.x,toy.position.z,dt,2.7,.3)){propFollow=toy;play('Gallop')} }
      else if(moveToward(0,1.55,dt,2.7,.25)){propFollow=null;setMode('jump',1.2);play('Jump_ToIdle',.2,true);bark(1);toy.position.y=.24}
    }else if(mode==='bowl'){
      if(!propFollow){ if(moveToward(bowl.position.x,bowl.position.z,dt,1.5,.42)){propFollow=bowl;play('Walk')} }
      else if(moveToward(0,1.45,dt,1.5,.25)){propFollow=null;setMode('eatHere',4);play('Eating')}
    }else if(mode==='eat'){
      if(target&&moveToward(target[0],target[1],dt,2.0,.15)){target=null;play('Eating');faceTo(bowl.position.x,bowl.position.z,dt,10)}
      if(modeT<=0){setMode('idle',.5);play('Idle')}
    }else if(mode==='eatHere'){ if(modeT<=0){setMode('idle',.5);play('Idle')} }
    else if(mode==='bath'){
      if(target&&moveToward(target[0],target[1],dt,2.0,.12)){target=null;play('Idle_2');bubbleBurst()}
      if(Math.random()<dt*1.4)bubbleBurst();
      if(modeT<=0){tub.visible=false;setMode('shake',2.2);play('Idle_2')}
    }else if(mode==='brush'){
      brush.position.set(dogRoot.position.x+.55,1.15+Math.sin(t*5)*.22,dogRoot.position.z+.25);
      brush.rotation.z=Math.sin(t*5)*.5;
      if(modeT<=0){brush.visible=false;setMode('idle',.5);play('Idle')}
    }else if(mode==='shake'){
      dogRoot.rotation.y=heading+Math.sin(t*26)*.16;
      if(Math.random()<dt*3)bubbleBurst();
      if(modeT<=0){setMode('jump',1.1);play('Jump_ToIdle',.2,true)}
    }else if(mode==='walkies'){
      if(target&&moveToward(target[0],target[1],dt,2.6,.25)){
        target=target[0]<0?[2.8,1.2]:[-2.8,1.4];
      }
      if(modeT<=0){setMode('idle',.5);play('Idle')}
    }else if(mode==='come'||mode==='runToCam'){
      if(moveToward(0,1.30,dt,3.0,.15)){callMode=false;faceTo(0,9,dt,10);setMode('jump',1.3);play('Jump_ToIdle',.2,true);bark(2);heartsBurst()}
    }else if(mode==='sleep'){
      if(target&&moveToward(target[0],target[1],dt,1.2,.15)){target=null;play('Idle_2_HeadLow')}
    }else if(mode==='spin'){ heading+=dt*7; if(modeT<=0){setMode('jump',1.1);play('Jump_ToIdle',.2,true);bark(1)} }
    else if(modeT<=0&&!sleeping){
      if(mode!=='idle'){setMode('idle',.35);play('Idle')}
    }
    if(!sleeping&&mode==='idle'){
      nextDecision-=dt;
      if(nextDecision<=0)decide();
    }
    // poses suaves sentarse/tumbarse/dormir/empacho (huesos, sin saltos)
    const wantPose=(mode==='sit'||mode==='stubborn')?'sit':(mode==='lie'||mode==='sleep')?'lie':null;
    poseBlend+= ((wantPose?1:0)-poseBlend)*Math.min(1,dt*3.2);
    if(wantPose)poseName=wantPose;
    if(poseBlend>.01&&bones.Body){
      const p=poseBlend;
      if(poseName==='sit'){
        bones.Body.rotation.x-= .62*p; bones.Body.position.y-= .14*p;
        if(bones['BackUpperLeg.L'])bones['BackUpperLeg.L'].rotation.x+=1.15*p;
        if(bones['BackUpperLeg.R'])bones['BackUpperLeg.R'].rotation.x+=1.15*p;
        if(bones.Neck1)bones.Neck1.rotation.x+=.35*p;
      }else{
        bones.Body.rotation.x-= .18*p; bones.Body.position.y-= .20*p;
        if(bones['FrontUpperLeg.L'])bones['FrontUpperLeg.L'].rotation.x+=1.25*p;
        if(bones['FrontUpperLeg.R'])bones['FrontUpperLeg.R'].rotation.x+=1.25*p;
        if(bones['BackUpperLeg.L'])bones['BackUpperLeg.L'].rotation.x+=1.3*p;
        if(bones['BackUpperLeg.R'])bones['BackUpperLeg.R'].rotation.x+=1.3*p;
        if(bones.Neck1)bones.Neck1.rotation.x+=.5*p;
      }
    }
    // cola siempre, orejas, respiración, cabeza viva
    const wagSpeed=mode==='jump'||mode==='play'||mode==='fetch'?16:(stubborn?3:9);
    ['Tail1','Tail2','Tail3','Tail4','Tail5','Tail6'].forEach((n,i)=>{
      if(bones[n])bones[n].rotation.y+=Math.sin(t*wagSpeed-i*.55)*.34;
    });
    earTwitchAt-=dt;
    const twitch=earTwitchAt<0?.35:0; if(earTwitchAt<-.25)earTwitchAt=2+Math.random()*4;
    if(bones['Ear1.L'])bones['Ear1.L'].rotation.z+=Math.sin(t*2.1)*.06+twitch*Math.sin(t*40)*.3;
    if(bones['Ear1.R'])bones['Ear1.R'].rotation.z-=Math.sin(t*2.3+1)*.06;
    if(bones.Torso){const br=1+Math.sin(t*(sleeping?1.4:2.6))*.025;bones.Torso.scale.set(br,br,1)}
    if(bones.Head&&mode==='idle'){bones.Head.rotation.y+=Math.sin(t*.7)*.16;bones.Head.rotation.x+=Math.sin(t*1.1)*.05}
    if(mode==='bark'&&bones.Head)bones.Head.rotation.x-=Math.abs(Math.sin(t*10))*.22;
    // ojos + parpadeo pegados a la cabeza
    if(bones.Head){
      bones.Head.getWorldPosition(tmpV); bones.Head.getWorldQuaternion(tmpQ);
      const fwd=new THREE.Vector3(0,0,1).applyQuaternion(tmpQ);
      const right=new THREE.Vector3(1,0,0).applyQuaternion(tmpQ);
      const up=new THREE.Vector3(0,1,0).applyQuaternion(tmpQ);
      blinkAt-=dt; if(blinkAt<=0){blinkT=.16;blinkAt=1.8+Math.random()*3}
      if(blinkT>0)blinkT-=dt;
      const eyeScale=blinkT>0?.12:1;
      [[eyeL,-1],[eyeR,1]].forEach(([eye,s])=>{
        eye.position.copy(tmpV).addScaledVector(fwd,.30).addScaledVector(right,.105*s).addScaledVector(up,.055);
        eye.scale.set(1,eyeScale,1);
      });
    }
    if(propFollow){
      const fwd=new THREE.Vector3(Math.sin(heading),0,Math.cos(heading));
      propFollow.position.set(dogRoot.position.x+fwd.x*.72,propFollow===bowl?.34:.42,dogRoot.position.z+fwd.z*.72);
      if(propFollow===ball)ball.rotation.x+=dt*7;
    }
  }
  hearts3.forEach(h=>{if(h.visible){h.position.y+=h.userData.v*dt;h.rotation.y+=dt*3;h.userData.life-=dt;if(h.userData.life<=0)h.visible=false}});
  bubbles.forEach(b=>{if(b.visible){b.position.y+=b.userData.v*dt;b.position.x+=Math.sin(t*3+b.id)*dt*.12;b.userData.life-=dt;if(b.userData.life<=0)b.visible=false}});
  ballStripe.rotation.y+=dt*.4;
  renderer.render(scene,camera);
}
animate();
