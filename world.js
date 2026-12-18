import * as T from './engine.js'
export function start(canvas,onHit,field){
 const scene=new T.Scene(),over=new T.OrthographicCamera(-12,12,10,-10,.1,180),r=new T.WebGLRenderer({canvas,antialias:true,alpha:false})
 r.setPixelRatio(Math.min(devicePixelRatio,1.65))
 const sun=new T.DirectionalLight(0xffefd6,2.3),sky=new T.HemisphereLight(0xfffaff,0x99c9df,1.9)
 sun.position.set(-9,18,7);scene.add(sun,sky)
 let seed=72,rand=()=>((seed=16807*seed%2147483647)/2147483647)
 const mat=new Map(),geo=new Map(),box=new T.BoxGeometry(),orb=new T.IcosahedronGeometry(1,0),ball=new T.SphereGeometry(1,18,12)
 function group(parent,x=0,y=0,z=0){let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
 function paint(c){if(!mat.has(c))mat.set(c,new T.MeshStandardMaterial({color:c}));return mat.get(c)}
 function shape(parent,g,c,x,y,z,w,h=w,d=w){
 if(!mat.has(c))mat.set(c,new T.MeshStandardMaterial({color:c,flatShading:true}))
 let m=new T.Mesh(g,mat.get(c));m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m}
 const B=(p,c,...a)=>shape(p,box,c,...a),O=(p,c,...a)=>shape(p,orb,c,...a),S=(p,c,...a)=>shape(p,ball,c,...a)
 function C(p,c,x,y,z,w,h,t=1,n=12){let k=t+','+n;if(!geo.has(k))geo.set(k,new T.CylinderGeometry(t,1,1,n));return shape(p,geo.get(k),c,x,y,z,w,h,w)}
 const blue=0x254573,cream=0xfff2cd,coral=0xff6748,gold=0xffba36,mint=0x40ddcb,brown=0x915338
 const water=B(scene,0x219ec5,0,-1.15,0,200,.4,200),waves=[],trees=[],places=[],targets=[],chests=[],towers=[],cars=[],clouds=[],parks=[]
 for(let i=0;i<155;i++)waves.push(B(scene,i%2?0x58d7df:0x39bbd2,rand()*110-55,-.92,rand()*110-55,.4+rand(),.04,.11))
 function tree(p,x,z,k){
 let g=group(p,x,0,z);g.scale.setScalar(k);C(g,brown,0,.64,0,.17,1.28,1,7)
 if(rand()<.5){C(g,0x107d63,0,1.42,0,.84,1.85,0,7);C(g,0x39ba68,0,2,0,.62,1.58,0,7)}
 else {O(g,0x189970,0,1.55,0,.92,1.06,.94);O(g,rand()<.7?0x81cf4c:gold,.16,2,.04,.73)}
 C(g,0x55ad61,0,.02,0,.78,.025);trees.push(g)}
 function house(p,x,z,k,c){
 let g=group(p,x,0,z);g.scale.setScalar(k)
 B(g,cream,0,.92,0,2.9,1.84,2.3);B(g,blue,0,.23,0,3,.43,2.4)
 C(g,c,0,2.34,0,2.45,1.22,.14,4).rotation.y=Math.PI/4
 B(g,brown,0,.69,1.17,.65,1.34,.12)
 for(let u of [-1,1]){B(g,blue,u,1,1.18,.61,.76,.11);B(g,0x8cf5ed,u,1,1.25,.44,.57,.08);B(g,blue,u*1.46,1,0,.08,.74,.82)}
 B(g,brown,.89,2.56,-.5,.41,1.4,.47);return g}
 const colors=[coral,0x9b69ee,0x24b2dc,0x4680db,0x13b6a7,coral,gold,0x75c84c,0x5263cc,0xde5078]
 for(let i=0;i<10;i++){
 let a=i*Math.PI/5,x=Math.sin(a)*34,z=Math.cos(a)*34,g=group(scene,x,0,z);places.push(g)
 C(g,0x59dad6,0,-.88,0,10.9,.22,.97,16);C(g,0xffcc85,0,-.57,0,10.45,.72,.93,16);C(g,i===1?0xbac0ce:0x83d653,0,-.16,0,9.76,.34,1,16)
 B(g,0xf3d398,0,.035,2.4,1.55,.06,6);C(g,0xf7dc99,0,.05,0,3.24,.09)
 let site=group(g,0,0,-.68);site.userData.hit=['site',i];targets.push(site)
 let tower=group(site);towers.push(tower)
 C(tower,blue,0,.25,0,2.39,.48,1,8);C(tower,cream,0,1.49,0,2.09,2.25,1,8);C(tower,colors[i],0,2.68,0,2.37,.42,1,8)
 for(let j=0;j<8;j++){let f=group(tower);f.rotation.y=(j+.5)*Math.PI/4;B(f,blue,0,1.58,1.94,1.16,1.3,.12);B(f,mint,0,1.6,2,.91,1,.08)}
 if(i===9){C(tower,cream,0,4.42,0,.81,3.1);C(tower,coral,0,6.6,0,.84,1.36,0);B(tower,coral,0,3.64,0,3,1,.36)}
 else if(i===1||i===8){for(let l=-1;l<=1;l++)O(tower,colors[i],l,3.32,0,.84,l?1.7:2.62,.8)}
 else if(i===5||i===6){for(let l of [-1,1]){C(tower,coral,l,4,0,.46,2.3);C(tower,cream,l,4.61,0,.48,.41)}}
 else {S(tower,i===0?0x28bbc0:colors[i],0,2.88,0,1.86,1.6,1.86);C(tower,gold,0,4.44,0,.24,.43);C(tower,cream,0,5.12,0,.057,1.28);B(tower,coral,.47,5.47,0,.93,.54,.09)}
 let park=group(g,3.68,0,2.14);parks.push(park);C(park,cream,0,.2,0,1.21,.4);C(park,0x32cdeb,0,.43,0,1.07,.1);C(park,0x98faff,0,.81,0,.17,.75);S(park,0x73eafa,0,1.3,0,.34)
 for(let j=0;j<14;j++){let b=j*2.4;if(Math.abs(Math.cos(b))<.19)continue;tree(g,Math.cos(b)*8.48,Math.sin(b)*8.48,.5+rand()*.83)}
 let chest=group(g,-3.4,.15,2);chests.push(chest);chest.userData.hit=['chest',i];targets.push(chest)
 B(chest,brown,0,.43,0,1.36,.89,.91);for(let h of [.13,.73])B(chest,gold,0,h,0,1.41,.14,.95);B(chest,gold,0,.54,.49,.28,.31,.06)
 let bridge=group(scene,x/2,-.19,z/2);bridge.rotation.y=a;B(bridge,brown,0,0,0,3.4,.34,17);for(let j=-8;j<=8;j++)B(bridge,0xecaa5f,0,.18,j,3.5,.11,.93)
 }
 C(scene,0xffd290,0,-.47,0,10,.87);C(scene,0x73cd69,0,-.05,0,9.61,.16)
 C(scene,blue,0,.04,0,7,.12,1,48);C(scene,0x91d771,0,.11,0,5,.14,1,48)
 let city=[];for(let i=0;i<16;i++){let a=i*2.4,g=group(scene,Math.sin(a)*(i<5?2:4),.15,Math.cos(a)*(i<5?2:4));city.push(g);house(g,0,0,.53,colors[i%10]);if(i>3){B(g,cream,0,1.7,0,1.44,3,1.45);for(let j=1;j<=3;j++)B(g,blue,0,j-.15,0,1.49,.56,1.49)}}
 for(let i=0;i<4;i++){let g=group(scene);cars.push(g);B(g,colors[i],0,.45,0,1.45,.51,.71);B(g,cream,0,.84,0,.85,.38,.64)}
 for(let i=0;i<8;i++){let g=group(scene,rand()*60-30,7,-15-rand()*20);clouds.push(g);for(let j=-1;j<2;j++)O(g,0xffffff,j*1.27,0,0,1.65,j?.75:1.33,1.1)}
 let steam=[],mills=[],ore=[],labels=[]
 for(let i=0;i<10;i++){
 let g=places[i]
 if(i===1||i===8){for(let k=0;k<6;k++)O(g,k%2?0x895fff:0x4fffe9,3+k*.28,.47,.2+Math.sin(k),.43,1+rand(),.51)}
 if(i===2){C(g,0x30bcee,3,.05,-2,2,.1);for(let j=0;j<4;j++)O(g,0xe6f5ff,2+j*.4,.14,-2,.22,.08,.12)}
 if(i===5||i===6)for(let k=0;k<4;k++)steam.push(O(g,0xe3f5f6,k%2?1:-1,6,-.68,.4))
 if(i===6||i===7){C(g,cream,3.6,1.6,-2,.2,3.2,.6);let mill=group(g,3.6,3.23,-1.8);mills.push(mill);for(let k=0;k<3;k++){let arm=group(mill);arm.rotation.z=k*2*Math.PI/3;B(arm,cream,0,.76,0,.22,1.56,.09)}}
 let rock=group(g,5.7,.68,2.9);rock.userData.hit=['ore',i];targets.push(rock);ore.push(rock);O(rock,0x80faff,0,0,0,.43,.65,.43)
 }
 let player=group(scene,0,.1,40),coat=C(player,coral,0,.8,0,.47,.93,.72),head=S(player,0xeab07b,0,1.53,0,.5),cap=S(player,blue,0,1.78,0,.54,.34,.53),legs=[],arms=[],bot=group(scene)
 B(player,blue,0,1.55,.43,.87,.25,.19);B(player,mint,0,1.56,.54,.67,.12,.04)
 for(let u of [-1,1]){legs.push(B(player,blue,u*.19,.28,0,.27,.58,.3));arms.push(S(player,cream,u*.49,.83,0,.17,.34,.19))}
 S(bot,cream,0,0,0,.43,.39,.41);B(bot,blue,0,0,.33,.63,.27,.18);for(let u of [-1,1])S(bot,mint,u*.13,0,.45,.06)
 let pin=group(scene);O(pin,gold,0,0,0,.53,.82,.53);O(pin,cream,0,0,.37,.24,.37,.24)
 const cam=new T.PerspectiveCamera(59,1,.08,155),fog=new T.Fog(0x99e5ff,21,62)
 scene.background=new T.Color(0x91ddff)
 const pos=player.position,focus=pos.clone(),keys=new Set(),joy={x:0,z:0},stick=document.querySelector('#stick'),use=document.querySelector('#use')
 let home=true,wide=false,night=false,rain=false,active=0,area=0,state,yaw=0,pitch=.42,dist=7,velocity=0,height=0,sea=false,near,goal,travel,drag,stickId,last=0,step=0
 const busy=()=>home||document.querySelector('dialog[open]'),clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
 const drops=Array.from({length:65},()=>B(scene,0xb3faff,0,0,0,.025,.53,.025))
 const raft=group(scene),shadow=C(scene,0x438c58,0,0,0,.6,.026),pack=B(player,blue,0,.92,-.39,.63,.69,.27)
 B(player,gold,0,.94,-.54,.4,.13,.07);B(player,blue,0,1.73,.41,.87,.11,.45)
 for(let u of [-1,1]){B(raft,coral,u*.69,.08,0,.28,.37,2.3);B(raft,cream,u*.69,.18,.12,.31,.22,.76)}
 B(raft,blue,0,0,0,1.32,.25,2.24);B(raft,gold,0,.14,0,1.06,.13,2.03)
 const markers=[],radars=[],helpers=[],rings=[],blocks=[],waypoints=[[-2.16,4.31],[2.16,4.31],[4.7,-2.6],[-4.35,-3.68],[-6,.35]]
 function sign(g,s){
 let cv=document.createElement('canvas');cv.width=cv.height=128;let c=cv.getContext('2d');c.fillStyle='#0e3554';c.beginPath();c.arc(64,64,57,0,7);c.fill();c.lineWidth=7;c.strokeStyle='#fff9ce';c.stroke();c.fillStyle='white';c.font='bold 68px sans-serif';c.textAlign='center';c.fillText(s,64,88)
 let tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace
 let m=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true}));m.scale.set(1,1,1);m.position.y=1;g.add(m)}
 function obstacle(g,radius){let v=g.getWorldPosition(new T.Vector3());blocks.push({g,x:v.x,z:v.z,radius})}
 for(let i=0;i<10;i++){
 let g=places[i];obstacle(towers[i],2.71)
 let keeper=group(g,-2.7,.12,1.2);helpers.push(keeper);C(keeper,colors[i],0,.72,0,.44,1.2,.65);S(keeper,brown,0,1.63,0,.47);C(keeper,gold,0,1.98,0,.66,.13);C(keeper,gold,0,2.1,0,.41,.3)
 for(let d of [-1,1]){S(keeper,blue,d*.16,1.65,.435,.055);B(keeper,blue,d*.21,.19,0,.24,.38,.36)}
 keeper.userData.hit=['keeper',i];targets.push(keeper)
 let dock=group(g,0,0,3.08);radars.push(dock);C(dock,blue,0,.15,0,1,.26);C(dock,mint,0,.31,0,.87,.09)
 let rotor=group(dock,0,2.6,0);C(rotor,cream,0,-.94,0,.18,2.36,.68);S(rotor,gold,0,0,0,.28)
 for(let j=0;j<3;j++){let arm=group(rotor);arm.rotation.y=j*2.094;B(arm,colors[i],0,-.25,.74,.34,.15,1.15)}
 dock.userData.hit=['dock',i];targets.push(dock)
 markers.push(field[i][0].map((s,j)=>{
 let [x,z]=waypoints[j],m=group(g,x,1,z);S(m,({O:coral,H:cream,C:blue,N:0x5978f4,S:gold})[s]||mint,0,0,0,.46)
 let ring=shape(m,new T.TorusGeometry(.58,.04,6,20),gold,0,0,0,1);ring.rotation.x=1.57;sign(m,s)
 m.userData.hit=['atom',i,j];targets.push(m);return m}))
 for(let j=0;j<3;j++){
 let m=group(g,(j-1)*2.65,1.84,-6);shape(m,new T.TorusGeometry(1.03,.092,6,26),gold,0,0,0,1);m.rotation.y=Math.PI/2;rings.push(m)}
 }
 for(let g of city)obstacle(g,1.18)
 for(let g of trees)obstacle(g,.49)
 // Remote workshop stage. It uses the same player and movement controls as the island.
 let indoor=-1,firstPerson=false,carrying=false,turn=0
 const workshop=group(scene,140,0,0),belt=[],fans=[],walls=[]
 workshop.visible=false
 B(workshop,blue,0,-.16,0,15,.45,14)
 for(let j=-6;j<=6;j++){B(workshop,0x517798,j,.074,0,.025,.02,14);B(workshop,0x517798,0,.074,j,15,.02,.025)}
 for(let j=0;j<4;j++){
  let wall=group(workshop);walls.push(wall);wall.rotation.y=j*Math.PI/2
  for(let side of [-1,1]){
   B(wall,cream,side*4.4,1.9,-6.9,6,3.8,.24);B(wall,blue,side*4.4,2,-6.72,5,2,.15)
   B(wall,0x58dbef,side*4.4,2,-6.63,4.76,1.8,.12)
   B(wall,coral,side*1.41,1.9,-6.65,.22,3.7,.4)
  }
  if(j!==2)B(wall,blue,0,1.85,-6.9,2.8,3.7,.25)
  B(wall,mint,0,3.88,-6.8,14.6,.24,.4)
 }
 const exit=group(workshop,0,.14,5.7),pickup=group(workshop,-3,.15,1),desk=group(workshop,3,.15,-2)
 C(exit,gold,0,0,0,1.17,.1)
 for(let g of [pickup,desk]){
   C(g,cream,0,.44,0,1,.88,.84);C(g,blue,0,.95,0,1.16,.2);C(g,mint,0,1.07,0,.92,.06)
 }
 const specimen=group(workshop,-3,1.85,1)
 const delivery=group(workshop,0,.96,-4.85)
 B(delivery,blue,0,0,0,11,.43,1.4)
 for(let j=0;j<12;j++)belt.push(B(delivery,j%3===0?gold:mint,0,.44,0,.57,.5,.61))
 for(let side of [-1,1]){
   B(delivery,cream,side*4,-.45,0,.6,.9,1)
   let rotor=group(delivery,side*4,1.55,-1.3);fans.push(rotor)
   C(rotor,blue,0,0,0,1,.2).rotation.x=1.57
   for(let j=0;j<4;j++){let blade=group(rotor);blade.rotation.z=j*Math.PI/2;B(blade,mint,0,.5,.16,.24,.81,.18)}
 }
 // Each district owns a room plan, demonstration machine and specimen.
 const labs=[],stations=[
  ['Canopy weather station',-4,1,3,-2],['Geode vault',-3,-2,4,1],
  ['Filtration hall',-4,2,2,-2],['Orbital theatre',-2,0,4,-1],
  ['Catalyst gallery',-4,-1,3,2],['Packing mill',-3,1,3,-2],
  ['Turbine hall',-2,-2,4,2],['Helix conservatory',-4,2,4,-2],
  ['Wafer cleanroom',-4,0,2,-1],['Lunar dock',-3,-1,4,1]]
 function equip(i){
  if(labs[i])return labs[i]
  const root=group(workshop),c=colors[i],model=group(root,0,.12,-5.22),updates=[]
  const add=fn=>updates.push(fn)
  const post=(g,x,z,h,color)=>C(g,color,x,h/2,z,.13,h)
  const many=(n,fn)=>{for(let j=0;j<n;j++)fn(j)}
  const ring=(g,x,y,z,r,col)=>{
    let m=new T.Mesh(new T.TorusGeometry(r,.06,7,40),paint(col));g.add(m);m.position.set(x,y,z);return m
  }
  const link=(g,p,q,c,r=.07)=>{
    let a=new T.Vector3(...p),b=new T.Vector3(...q),v=b.clone().sub(a),m=C(g,c,...a.lerp(b,.5).toArray(),r,v.length())
    m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
  }
  for(let side of [-1,1]){
   B(root,c,side*6.74,1,0,.35,2,11)
   many(5,j=>{B(root,cream,side*6.67,1.5,j*2.5-5,.45,3,.19);B(root,c,side*6.42,2.94,j*2.5-5,.17,.18,1.8)})
  }
  const [,ax,az,bx,bz]=stations[i]
  for(const [x,z,color] of [[ax,az,gold],[bx,bz,mint]]){
   let halo=ring(root,x,.11,z,1.43,color);halo.rotation.x=1.57
   many(8,j=>B(root,color,x*(j/8),.103,z*j/8,.17,.025,.17))
  }
  const sample=group(specimen)
  if(i===0){
   for(let x of [-4.8,-3.3,3.3,4.8]){post(model,x,0,2,brown);many(3,j=>C(model,j===2?0x9cde52:0x419958,x,1.65+j*.75,0,1.15-j*.18,1.6,.1,7))}
   post(model,0,0,3,cream);const anemo=group(model,0,3,0)
   many(4,j=>{let arm=group(anemo);arm.rotation.y=j*1.57;B(arm,mint,.8,0,0,1.6,.1,.1);S(arm,gold,1.6,0,0,.26)})
   add(t=>anemo.rotation.y=t*2)
   C(sample,brown,0,0,0,.35,.5,1.4);O(sample,0x8edc42,0,.43,0,.43)
  }else if(i===1){
   many(24,j=>{let h=1+Math.sin(j*7)**2*3,x=(j%12-5.5)*.9
    let g=group(model,x,0,j<12?-.58:.7);g.rotation.z=.23*Math.sin(j)
    C(g,j%2?c:0x6647be,0,h/2,0,.46,h,1,6);C(g,j%2?0xedacff:mint,0,h+.36,0,.46,.72,0,6)})
   let beam=B(model,mint,0,2,1.35,11,.08,.09);add(t=>beam.position.y=2+1.5*Math.sin(t))
   C(sample,c,0,0,0,.44,.63,1,6);C(sample,0xe5cbff,0,.54,0,.44,.47,0,6)
  }else if(i===2){
   many(3,j=>{let x=(j-1)*3.6;C(model,cream,x,.2,0,1.18,.4)
    let water=C(model,[brown,0x459abb,0x4ce2fc][j],x,1,0,1,1)
    add(t=>{let h=1.4+.64*Math.sin(t*1.4-j);water.scale.y=h;water.position.y=.4+h/2})
    for(let s of [-1,1])post(model,x+s,0,3.2,cream)
    C(model,c,x,3.25,0,1.12,.34)
    many(5,k=>{let b=S(model,mint,x+Math.cos(k*5)*.68,2,.5,.095);add(t=>b.position.y=3-((t*2+k*.42)%2.1))})})
   B(model,cream,0,3.62,0,8,.25,.3)
   S(sample,c,0,0,0,.47);C(sample,c,0,.44,0,.38,.58,0)
  }else if(i===3){
   let atom=group(model,0,2.35,0)
   many(9,j=>O(atom,j%2?coral:gold,.47*Math.cos(j*4),.46*Math.sin(j*4),.32*Math.cos(j),.42))
   many(3,j=>{let pivot=group(atom);pivot.rotation.z=j*Math.PI/3;pivot.rotation.x=.32;let orbit=group(pivot);orbit.rotation.x=1.16;ring(orbit,0,0,0,2.3,mint)
    let electron=S(orbit,cream,0,0,0,.21);add(t=>electron.position.set(2.3*Math.cos(t*2+j),2.3*Math.sin(t*2+j),0))})
   add(t=>atom.rotation.y=.28*Math.sin(t))
   S(sample,coral,0,0,0,.29);ring(sample,0,0,0,.6,mint);S(sample,cream,.6,0,0,.13)
  }else if(i===4){
   B(model,cream,0,.52,0,10,.97,1.7)
   many(5,j=>{let x=2*j-4,k=[coral,gold,c,0xb573fb,0x6faaff][j]
    S(model,k,x,1.72,0,.78);C(model,cream,x,2.7,0,.27,1.1)
    C(model,k,x,3.23,0,.4,.18)
    many(3,n=>{let bubble=S(model,k,x,3,0,.11);add(t=>{bubble.position.y=3.4+(t+n*.5+j)%1.5;bubble.position.x=x+.2*Math.sin(3*t+n)})})})
   S(sample,c,0,0,0,.43);C(sample,cream,0,.48,0,.17,.48)
  }else if(i===5){
   for(let x of [-5,5]){B(model,gold,x,2,0,.6,4,.65);many(5,j=>B(model,blue,x,j*.8,.35,.6,.23,.06))}
   B(model,coral,0,4,0,11,.46,.55);let hoist=group(model)
   post(hoist,0,0,1.36,blue);B(hoist,cream,0,0,0,1.65,.3,.6)
   add(t=>hoist.position.set(3.9*Math.sin(t*.7),2.5+.17*Math.cos(t*3),.3))
   B(sample,gold,0,0,0,.91,.82,.85);B(sample,coral,0,0,0,.14,.9,.9)
  }else if(i===6){
   many(3,j=>{let x=(j-1)*3.75;post(model,x,0,2.4,cream)
    let rotor=group(model,x,2.4,.3);S(rotor,gold,0,0,0,.36)
    many(3,k=>{let a=group(rotor);a.rotation.z=k*2*Math.PI/3;B(a,cream,0,.93,0,.29,1.53,.14);B(a,c,0,1.65,0,.29,.25,.18)})
    add(t=>rotor.rotation.z=t*(1+j*.7))})
   C(sample,gold,0,0,0,.38,.9);C(sample,cream,0,.5,0,.16,.18)
  }else if(i===7){
   let helix=group(model,0,2.35,0)
   many(26,j=>{let x=(j-12.5)*.41,y=Math.sin(j*.52)*1.22,z=Math.cos(j*.52)*1.22
    link(helix,[x,y,z],[x,-y,-z],j%2?gold:cream)
    for(let s of [-1,1]){S(helix,s>0?coral:mint,x,s*y,s*z,.19)
      if(j)link(helix,[x,s*y,s*z],[x-.41,s*1.22*Math.sin((j-1)*.52),s*1.22*Math.cos((j-1)*.52)],c,.11)}})
   add(t=>helix.rotation.x=t*.6)
   for(let s of [-1,1])O(sample,c,s*.22,.2,0,.3,.54,.17).rotation.z=-s*.7
  }else if(i===8){
   B(model,0x17685d,0,2,0,11,4,.4)
   for(let s of [-1,1])many(7,j=>{B(model,gold,s*3.5,.48+j*.5,.24,3.5,.09,.1);B(model,cream,s*1.9,.48+j*.5,.32,.7,.2,.1)
    let pulse=S(model,mint,0,.48+j*.5,.35,.11);add(t=>pulse.position.x=s*(2+(t*2+j)%3))})
   B(model,blue,0,2,.35,3.5,3.5,.37);B(model,c,0,2,.57,2.7,2.7,.12)
   B(sample,blue,0,0,0,1,.25,1);many(5,j=>B(sample,gold,j*.2-.4,0,0,.08,.11,1.37))
  }else{
   B(model,0x102044,0,2,0,12,4,.2)
   many(36,j=>S(model,cream,5.6*Math.cos(11*j),2+1.8*Math.sin(j*7),.18,.04))
   let planet=group(model,-2,2,.4);S(planet,0x408fea,0,0,0,1.53)
   many(13,j=>O(planet,0x66c789,1.35*Math.cos(j*5),.57*Math.sin(j),1.35*Math.sin(j*5),.28,.35,.35))
   add(t=>planet.rotation.y=t*.41)
   let rocket=group(model,2,1.8,.6);C(rocket,cream,0,0,0,.52,2);C(rocket,coral,0,1.5,0,.52,1,0);S(rocket,blue,0,.38,.47,.21)
   for(let s of [-1,1])C(rocket,gold,.56*s,-.62,0,.25,1.35,.32)
   add(t=>rocket.position.y=1.78+.22*Math.sin(t*3))
   S(sample,0xb3b9dd,0,0,0,.46);ring(sample,0,0,0,.67,gold).rotation.x=1.2
  }
  return labs[i]={root,sample,updates}
 }
 function configure(i){
  const lab=equip(i),[,x,z,u,v]=stations[i]
  labs.forEach(a=>{a.root.visible=a.sample.visible=a===lab})
  delivery.visible=i===5
  pickup.position.set(x,.15,z);desk.position.set(u,.15,v)
  workshop.children[0].material=paint([0x265344,0x382765,0x125271,0x182b58,0x145552,0x584247,0x423959,0x215646,0x23345f,0x1a2443][i])
 }
 const citizens=Array.from({length:7},(_,i)=>{
   let g=group(scene);C(g,colors[i],0,.58,0,.31,.78,.74);S(g,i%2?brown:0xf2b879,0,1.19,0,.29);C(g,cream,0,1.42,0,.36,.15)
   for(let s of [-1,1]){B(g,blue,s*.15,.16,0,.16,.32,.2);B(g,colors[i],s*.32,.72,0,.14,.5,.19)}
   return g
 })
 const freighter=group(scene)
 B(freighter,coral,0,0,0,2,.86,4.3);B(freighter,cream,0,.6,-1.2,1.67,.8,1.3);B(freighter,blue,0,.7,-.5,1.4,.35,.12)
 for(let j=0;j<6;j++)B(freighter,j%2?gold:mint,j%2-.5,.8,.1+Math.floor(j/2)*.86,.8,.72,.73)
 const builds=Array.from({length:12},(_,i)=>{
  let a=i*Math.PI/6,g=group(scene,Math.sin(a)*8,.11,Math.cos(a)*8)
  C(g,blue,0,.4,0,.67,.8);C(g,colors[i%10],0,1.1,0,.53,.7);S(g,mint,0,1.55,0,.34);g.visible=false;return g
 })
 function roomAction(){
  if(near?.[0]==='exit'){outside(indoor);return}
  if(near?.[0]==='pickup'){carrying=true;turn=0;return}
  if(near?.[0]==='deliver'){carrying=false;onHit('workbench',indoor);return}
  if(carrying)turn+=Math.PI/4
  else face()
 }
 function outside(i){indoor=-1;workshop.visible=false;firstPerson=false;carrying=false;reset();pos.copy(places[i].position);pos.z+=5;area=i;pos.y=.12;sea=false;dist=7;pitch=.39;yaw=0;near=null}
 function roomStep(t){
   sea=false
   let dest=carrying?desk:pickup
   goal=dest.getWorldPosition(new T.Vector3());pin.position.copy(goal);pin.position.y=3+Math.sin(t*3)*.2
   near=distance(exit.getWorldPosition(new T.Vector3()))<1.5?['exit']:distance(goal)<2.15?[carrying?'deliver':'pickup']:null
   use.textContent=near?.[0]==='exit'?'Exit':near?(carrying?'Deliver':'Pick up'):carrying?'Rotate':'Face goal'
   document.querySelector('#task').textContent=stations[indoor][0]+' · '+(carrying?'Deliver right':'Pick up left')+' · '+Math.round(distance(goal))+' m'
   document.querySelector('#dir').style.transform='rotate('+(yaw-Math.atan2(pos.x-goal.x,pos.z-goal.z))+'rad)'
   if(carrying)specimen.position.set(pos.x-140-Math.sin(yaw)*1.2,1.18+height,pos.z-Math.cos(yaw)*1.2)
   else specimen.position.set(pickup.position.x,1.86+.1*Math.sin(2*t),pickup.position.z)
   labs[indoor].updates.forEach(run=>run(t))
   specimen.rotation.y=carrying?turn:t
   belt.forEach((b,i)=>b.position.x=((i*.9+t*1.4)%10.8)-5.4)
   fans.forEach(f=>f.rotation.z=t*2)
   walls.forEach((g,i)=>g.visible=firstPerson||Math.cos(yaw-i*Math.PI/2)>-.35)
 }


 function resize(){
 let a=innerWidth/innerHeight,k=wide?47:10;k=Math.max(k,(wide?46:7)/a);Object.assign(over,{left:-k*a,right:k*a,top:k,bottom:-k});over.updateProjectionMatrix()
 cam.aspect=a;cam.fov=a<.8?69:58;cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight,false)}
 addEventListener('resize',resize);resize()
 function reset(){keys.clear();joy.x=joy.z=0;stickId=null;drag=null;stick.firstChild.style.transform='';travel=null}
 addEventListener('blur',reset);document.addEventListener('visibilitychange',reset)
 const leaveMap=()=>{if(wide){wide=false;resize()}}
 function jump(){if(busy())return;leaveMap();if(height<=0&&!sea)velocity=7.5}
 function face(){leaveMap();if(goal){yaw=Math.atan2(pos.x-goal.x,pos.z-goal.z);pitch=.38;dist=7}}
 document.querySelector("#compass").onclick=face
 function interact(){if(busy())return;leaveMap();if(indoor>=0){reset();roomAction();return}if(near){reset();onHit(...near)}else face()}
 document.querySelector('#jump').onclick=jump;use.onclick=interact
 document.querySelector('#view').onclick=()=>{if(wide)leaveMap();else if(firstPerson){firstPerson=false;dist=indoor>=0?4.5:7;pitch=.39}else if(dist>8||indoor>=0){firstPerson=true;pitch=.1}else{pitch=.78;dist=11}}
 addEventListener('keydown',e=>{if(busy())return
 if(['Space','KeyE','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault()
 if(!e.repeat&&e.code==='Space')jump();if(!e.repeat&&e.code==='KeyE')interact();keys.add(e.code)})
 addEventListener('keyup',e=>keys.delete(e.code))
 function tilt(e){if(e.pointerId!==stickId)return;let rect=stick.getBoundingClientRect(),x=e.clientX-rect.x-rect.width/2,z=e.clientY-rect.y-rect.height/2,k=Math.max(1,Math.hypot(x,z)/(rect.width*.33))
 joy.x=x/k/(rect.width*.33);joy.z=z/k/(rect.width*.33);stick.firstChild.style.transform='translate('+x/k+'px,'+z/k+'px)'}
 stick.onpointerdown=e=>{leaveMap();stickId=e.pointerId;stick.setPointerCapture(stickId);tilt(e)}
 stick.onpointermove=tilt;stick.onlostpointercapture=stick.onpointercancel=stick.onpointerup=e=>{if(stickId===e.pointerId){joy.x=joy.z=0;stick.firstChild.style.transform='';stickId=null}}
 let ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0)
 canvas.onpointerdown=e=>{if(busy())return;canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,turn:false}}
 canvas.onpointermove=e=>{if(drag?.id!==e.pointerId||wide)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(!drag.turn&&Math.hypot(dx,dy)<5)return;drag.turn=true;yaw-=dx*.009;pitch=clamp(pitch+dy*.006,firstPerson?-.8:.1,1.12);drag.x=e.clientX;drag.y=e.clientY}
 canvas.onwheel=e=>{if(!home)dist=clamp(dist+e.deltaY*.007,4,12)}
 canvas.onpointerup=e=>{if(!drag||drag.id!==e.pointerId||busy())return;let tap=!drag.turn;drag=null;if(wide){leaveMap();return}if(!tap)return
 ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam)
 if(indoor>=0){let hit=ray.ray.intersectPlane(plane,new T.Vector3());if(hit)travel=hit;return}
 for(let h of ray.intersectObjects(targets,true)){let g=h.object;while(g&&!g.userData.hit)g=g.parent;if(!g?.visible)continue
 let a=g.userData.hit,v=g.getWorldPosition(new T.Vector3());if(distance(v)<(a[0]==='site'?3.65:2.05)){reset();onHit(...a);return}travel=v;return}
 let v=ray.ray.intersectPlane(plane,new T.Vector3());if(v&&v.length()<49)travel=v}
 function distance(v){return Math.hypot(pos.x-v.x,pos.z-v.z)}
 function move(dx,dz){pos.x+=dx;pos.z+=dz
 if(indoor>=0){
  pos.x=clamp(pos.x,133.8,146.2);pos.z=clamp(pos.z,-3.25,6.1)
  for(let g of [pickup,desk]){let v=g.getWorldPosition(new T.Vector3()),d=distance(v);if(d<1.28&&d>0){pos.x=v.x+1.28*(pos.x-v.x)/d;pos.z=v.z+1.28*(pos.z-v.z)/d}}
  return
 }
 for(let b of blocks){if(!b.g.visible)continue;let x=pos.x-b.x,z=pos.z-b.z,d=Math.hypot(x,z);if(d<b.radius&&d>.0001){pos.x+=x*(b.radius/d-1);pos.z+=z*(b.radius/d-1)}}
 let d=Math.hypot(pos.x,pos.z);if(d>49){pos.x*=49/d;pos.z*=49/d}}
 function fieldStep(t){
 if(indoor>=0){roomStep(t);return}
 let d=Infinity,i=10;places.forEach((g,j)=>{let x=distance(g.position);if(x<d){i=j;d=x}})
 let radius=Math.hypot(pos.x,pos.z),bridge=radius<25&&Math.abs(Math.sin(Math.atan2(pos.x,pos.z)-Math.round(Math.atan2(pos.x,pos.z)*5/Math.PI)*Math.PI/5)*radius)<1.72
 sea=radius>9.6&&d>9.55&&!bridge
 let here=d<9.8?i:radius<9.7?10:-1
 if(area!==here){area=here;onHit('arrive',area)}
 near=null;let best=Infinity,label='Face goal',objective='',target=null
 function check(g,info,text,limit=2){if(!g.visible)return;let delta=distance(g.getWorldPosition(new T.Vector3()));if(delta<limit&&delta<best){near=info;label=text;best=delta}}
 if(area>=0&&area<10&&area<=active){
 let bag=state.samples[i]||[],done=state.power.includes(i),next=markers[i].find(g=>g.visible)
 target=done?helpers[i]:next||radars[i]
 objective=done?'Station powered • Talk to the keeper':next?'Find '+field[i][0][markers[i].indexOf(next)]+' • '+bag.length+'/'+markers[i].length+' atoms for '+field[i][1]:'Deliver '+field[i][1]+' to the pad'
 check(towers[i],['site',i],'Enter lab',3.55);check(helpers[i],['keeper',i],'Talk')
 check(chests[i],['chest',i],'Open chest');check(ore[i],['ore',i],'Mine')
 if(!next)check(radars[i],['dock',i],done?'Use lab':'Activate')
 markers[i].forEach((m,j)=>check(m,['atom',i,j],'Collect '+field[i][0][j],1.92))
 if(height>.64&&!home)for(let j=i*3;j<i*3+3;j++){let g=rings[j];if(g.visible&&distance(g.getWorldPosition(new T.Vector3()))<.96)onHit('ring',i,j)}
 }else{target=places[active];objective=area>=0&&area<10?'Locked • Finish level '+area*20:sea?'Skiff • Sail to the beacon':'Return to the island beacon'}
 goal=target.getWorldPosition(new T.Vector3());pin.position.copy(goal);pin.position.y=(target===places[active]?7:2.96)+Math.sin(t*3)*.21;pin.rotation.y=t
 let arrow=document.querySelector('#dir');arrow.style.transform='rotate('+(yaw-Math.atan2(pos.x-goal.x,pos.z-goal.z))+'rad)'
 document.querySelector('#task').textContent=wide?'Tap the map to return':objective+' · '+Math.round(distance(goal))+' m'
 use.textContent=wide?'Return':label;use.classList.toggle('ready',!!near)
 }
 let burstTime=-1,burstAt=new T.Vector3()
 const sparks=Array.from({length:20},(_,i)=>O(scene,[gold,cream,mint][i%3],0,0,0,.11))
 const surfaces=[...towers,...trees,...city],hidden=new Set()
 function draw(ms){
 requestAnimationFrame(draw);if(ms-last<16||document.hidden)return
 let dt=Math.min(.08,(ms-last)/1000),t=ms/1000;last=ms
 if(document.querySelector('dialog[open]')){reset();return}
 sparks.forEach((g,i)=>{let u=(t-burstTime)*1.45;g.visible=u>=0&&u<1
 if(g.visible){g.position.copy(burstAt);g.position.x+=Math.cos(i*2.4)*u*2;g.position.z+=Math.sin(i*2.4)*u*2;g.position.y+=.6+u*(5+i%3)-5*u*u;g.scale.setScalar(.15*(1-u))}})
 for(let o of hidden)o.visible=true;hidden.clear()
 mills.forEach(g=>g.rotation.z=t)
 steam.forEach((g,i)=>{let f=(t*.6+i*.23)%1;g.position.y=5+f*2.1;g.position.z=-.68-f;g.scale.setScalar(.1+.32*Math.sin(f*Math.PI))})
 for(let g of ore){g.rotation.y=t;g.position.y=.8+Math.sin(t*2)*.16}
 markers.forEach((ms,i)=>{ms.forEach((g,j)=>g.position.y=1+Math.sin(t*3+j)*.12);radars[i].children[2].rotation.y=t;helpers[i].rotation.y=Math.atan2(pos.x-places[i].position.x+2.7,pos.z-places[i].position.z-1.2)})
 let moving=false
 if(!home){
 const down=(...codes)=>codes.some(k=>keys.has(k))?1:0
 yaw+=dt*2*(down('KeyQ')-down('KeyR'))
 let x=joy.x+down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),z=joy.z+down('KeyS','ArrowDown')-down('KeyW','ArrowUp')
 let len=Math.hypot(x,z),dx=0,dz=0,speed=sea?10:down('ShiftLeft','ShiftRight')?8:5.6
 if(len>.09){leaveMap();travel=null;let k=Math.max(1,len);dx=(x*Math.cos(yaw)+z*Math.sin(yaw))/k;dz=(z*Math.cos(yaw)-x*Math.sin(yaw))/k}
 else if(travel){let d=distance(travel);if(d<.15)travel=null;else{dx=(travel.x-pos.x)/d;dz=(travel.z-pos.z)/d;speed=Math.min(speed,d/dt)}}
 if(dx||dz){let before=pos.clone();move(dx*speed*dt,dz*speed*dt);moving=distance(before)>.001;if(!moving)travel=null
 let diff=Math.atan2(dx,dz)-player.rotation.y;player.rotation.y+=Math.atan2(Math.sin(diff),Math.cos(diff))*Math.min(1,dt*17)}
 velocity-=18*dt;height=Math.max(0,height+velocity*dt);if(!height)velocity=0
 fieldStep(t)
 }
 let base=sea?-.63+Math.sin(t*3)*.08:.12
 raft.visible=sea;raft.position.set(pos.x,base-.17,pos.z);raft.rotation.y=player.rotation.y
 shadow.visible=!sea;shadow.position.set(pos.x,.125,pos.z)
 pos.y=base+height+(moving&&!sea?.055*Math.abs(Math.sin(step)):0)
 if(moving)step+=dt*12
 legs.forEach((l,i)=>{l.rotation.x=height>0?(i?.83:-.68):moving&&!sea?Math.sin(step+i*Math.PI)*.66:0;arms[i].rotation.x=-l.rotation.x;arms[i].rotation.z=height?(i?1:-1):0})
 bot.position.lerp(new T.Vector3(pos.x+1.09*Math.cos(yaw),pos.y+1.44+Math.sin(t*3)*.13,pos.z-1.09*Math.sin(yaw)),Math.min(1,dt*7));bot.rotation.y=yaw
 waves.forEach((w,i)=>{w.scale.x=1+.54*Math.sin(t*2+i);w.position.y=-.91+.035*Math.sin(t*2+i)})
 freighter.visible=!!state?.civic?.shipping
 if(freighter.visible){let leg=(t%80)/40,q=(1+4*(1-Math.abs(1-leg)))*Math.PI/5;freighter.position.set(46*Math.sin(q),-.65+.09*Math.sin(2*t),46*Math.cos(q));freighter.rotation.y=q+(leg<1?1.57:-1.57)}
 citizens.forEach((g,i)=>{let q=.19*t+i*.899;g.position.set(Math.sin(q)*5.16,.15+.05*Math.abs(Math.sin(t*6+i)),Math.cos(q)*5.16);g.rotation.y=q+1.57;for(let j=3;j<7;j++)g.children[j].rotation.x=(j===3||j===6?1:-1)*Math.sin(t*5+i)*.64})
 builds.forEach(g=>{if(g.visible)g.scale.y+=(g.userData.height-g.scale.y)*Math.min(1,dt*3)})
 player.visible=!firstPerson||wide||home;bot.visible=indoor<0&&!firstPerson
 cars.forEach((g,i)=>{let a=t*.48+i*1.57;g.position.set(Math.sin(a)*6,0,Math.cos(a)*6);g.rotation.y=a})
 clouds.forEach(g=>{g.position.x+=dt*.58;if(g.position.x>37)g.position.x=-37})
 if(home&&indoor>=0){
  roomStep(t);scene.fog=null
  cam.position.set(140+1.4*Math.sin(t*.35),3.9,Math.min(6.4,2.8+2/cam.aspect));cam.lookAt(140,1.6,-3.2)
 }else if(home||wide){scene.fog=null;focus.set(home&&innerWidth>760?-4:0,0,home?34:0);over.position.copy(focus).add(wide?new T.Vector3(0,70,1):new T.Vector3(13,23,28));over.lookAt(focus)}
 else{
 scene.fog=fog;focus.set(pos.x,base+1.38+height*.42,pos.z)
 let horizontal=dist*Math.cos(pitch)
 cam.position.set(pos.x+Math.sin(yaw)*horizontal,focus.y+dist*Math.sin(pitch),pos.z+Math.cos(yaw)*horizontal);cam.lookAt(focus)
 if(firstPerson){
  cam.position.set(pos.x,pos.y+1.64,pos.z)
  cam.lookAt(pos.x-Math.sin(yaw),cam.position.y-Math.tan(pitch),pos.z-Math.cos(yaw))
 }
 if(!firstPerson)for(let g of surfaces){if(!g.visible)continue;let v=g.getWorldPosition(new T.Vector3()),x=v.x-pos.x,z=v.z-pos.z,along=x*Math.sin(yaw)+z*Math.cos(yaw),side=Math.abs(x*Math.cos(yaw)-z*Math.sin(yaw)),big=towers.includes(g)
 if(along>.16&&along<horizontal+1&&side<(big?2.55:1.1)&&along*Math.tan(pitch)<(big?7:2.7)){g.visible=false;hidden.add(g)}}
 }
 let dark=night||(!home&&t%180>145);sky.intensity=dark?.68:1.85;sun.intensity=dark?.45:rain?1.24:2.24
 scene.background.set(dark?0x23325b:rain?0x8faabb:0x91ddff);fog.color.copy(scene.background)
 drops.forEach((d,i)=>{d.visible=rain&&indoor<0;if(rain)d.position.set(focus.x+Math.sin(i*37)*12,12-(t*10+i*.74)%13,focus.z+Math.cos(i*16)*12)})
 r.render(scene,(home&&indoor<0)||wide?over:cam)}
 requestAnimationFrame(draw)
 return {roomName:i=>stations[i][0],burst(){burstTime=last/1000;burstAt.copy(pos)},update(p,menu=false){state=p;home=menu;
 let heights=Object.values(p.civic?.builds||{})
 builds.forEach((g,i)=>{let h=heights[i]||0;if(!g.visible&&h)g.scale.y=.05;g.visible=!!h;g.userData.height=h})
 if(home){indoor=-1;workshop.visible=false;firstPerson=false;carrying=false}
 active=Math.min(9,Math.floor(p.level/20));wide=false;resize()
 ;[coat,head,cap,bot.children[0]].forEach((m,i)=>m.material=paint(p.look[i]))
 markers.forEach((ms,i)=>{ms.forEach((g,j)=>g.visible=i<=active&&!(p.samples[i]||[]).includes(j));radars[i].children[2].visible=p.power.includes(i)})
 rings.forEach((g,j)=>g.visible=Math.floor(j/3)<=active&&!p.hoops.includes(j))
 ore.forEach((g,i)=>g.visible=!p.ore.includes(i));chests.forEach((g,i)=>g.visible=!p.treasure.includes(i));parks.forEach((g,i)=>g.visible=p.level>=20*i+7||p.power.includes(i))
 towers.forEach((g,i)=>g.scale.y=(i>active?.4:1)+(p.up[i]||0)*.18);city.forEach((g,i)=>{g.visible=p.level>=i*12;g.scale.y=1+p.level/120})
 if(!home&&document.querySelector('#ui.playing')&&!height)fieldStep(last/1000);if(home){reset();pos.set(0,.12,39);sea=false;height=velocity=yaw=0;player.rotation.y=.45}
 },inside(i){
  reset();workshop.visible=true;indoor=i;sea=false;firstPerson=false;wide=false;carrying=false;near=null
  pos.set(140,.12,3.7);yaw=height=velocity=0;pitch=.45;dist=4.5
  configure(i);roomStep(last/1000)
 },go(i){indoor=-1;workshop.visible=false;firstPerson=false;near=null;reset();let v=i===10?new T.Vector3():places[i].position;pos.set(v.x,.12,v.z+(i===10?7.9:6.7));area=i;player.rotation.y=Math.PI;height=velocity=yaw=0;pitch=.39;dist=7;wide=false;resize()},
 map(){if(indoor>=0)outside(indoor);reset();wide=!wide;resize()},weather(){if(rain){rain=false;night=true}else if(night)night=false;else rain=true;return rain?'Rain':night?'Night':'Automatic'}}
}
