import * as T from './engine.js'
export function start(canvas,onHit){
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-12,12,10,-10,.1,180),r=new T.WebGLRenderer({canvas,antialias:true,alpha:false})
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
 for(let i=0;i<155;i++)waves.push(B(scene,i%2?0x58d7df:0x39bbd2,rand()*74-37,-.92,rand()*74-37,.4+rand(),.04,.11))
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
 let a=i*Math.PI/5,x=Math.sin(a)*20,z=Math.cos(a)*20,g=group(scene,x,0,z);places.push(g)
 C(g,0x59dad6,0,-.88,0,8.4,.22,.97,16);C(g,0xffcc85,0,-.57,0,7.8,.72,.93,16);C(g,i===1?0xbac0ce:0x83d653,0,-.16,0,7.22,.34,1,16)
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
 for(let j=0;j<10;j++){let b=j*2.4;tree(g,Math.cos(b)*5.74,Math.sin(b)*5.74,.5+rand()*.83)}
 let chest=group(g,-3.4,.15,2);chests.push(chest);chest.userData.hit=['chest',i];targets.push(chest)
 B(chest,brown,0,.43,0,1.36,.89,.91);for(let h of [.13,.73])B(chest,gold,0,h,0,1.41,.14,.95);B(chest,gold,0,.54,.49,.28,.31,.06)
 let bridge=group(scene,x/2,-.19,z/2);bridge.rotation.y=a;B(bridge,brown,0,0,0,2,.34,10);for(let j=-4;j<=4;j++)B(bridge,0xecaa5f,0,.18,j,2.15,.11,.93)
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
 let rock=group(g,3.41,.68,3.36);rock.userData.hit=['ore',i];targets.push(rock);ore.push(rock);O(rock,0x80faff,0,0,0,.43,.65,.43)
 }
 let player=group(scene,0,.1,24),coat=C(player,coral,0,.8,0,.47,.93,.72),head=S(player,0xeab07b,0,1.53,0,.5),cap=S(player,blue,0,1.78,0,.54,.34,.53),legs=[],bot=group(scene)
 B(player,blue,0,1.55,.43,.87,.25,.19);B(player,mint,0,1.56,.54,.67,.12,.04)
 for(let u of [-1,1]){legs.push(B(player,blue,u*.19,.28,0,.27,.58,.3));S(player,cream,u*.49,.83,0,.17,.34,.19)}
 S(bot,cream,0,0,0,.43,.39,.41);B(bot,blue,0,0,.33,.63,.27,.18);for(let u of [-1,1])S(bot,mint,u*.13,0,.45,.06)
 let pin=group(scene);O(pin,gold,0,0,0,.53,.82,.53);O(pin,cream,0,0,.37,.24,.37,.24)
 let aim=player.position.clone(),focus=aim.clone(),wide=false,home=true,night=false,rain=false,active=0
 let drops=[];for(let i=0;i<75;i++)drops.push(B(scene,0xb3faff,0,0,0,.025,.53,.025))
 function size(){let aspect=innerWidth/innerHeight,k=wide?32:home?10:9;k=Math.max(k,(wide?31:home?7:6)/aspect);Object.assign(cam,{left:-k*aspect,right:k*aspect,top:k,bottom:-k});cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight,false)}
 addEventListener('resize',size);size()
 let ray=new T.Raycaster(),ground=new T.Plane(new T.Vector3(0,1,0),-.1)
 canvas.onclick=e=>{if(home)return;ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam)
 for(let h of ray.intersectObjects(targets,true)){let o=h.object;while(o&&!o.userData.hit)o=o.parent;if(o&&o.visible){onHit(...o.userData.hit);return}}
 let pos=ray.ray.intersectPlane(ground,new T.Vector3());if(pos&&Math.hypot(pos.x,pos.z)<28)aim.copy(pos)}
 let last=0
 function draw(ms){requestAnimationFrame(draw);if(ms-last<32||document.hidden)return;let dt=Math.min(.1,(ms-last)/1000),t=ms/1000;last=ms
 if(document.querySelector('dialog[open]'))return
 mills.forEach(g=>g.rotation.z=t)
 steam.forEach((g,i)=>{let f=(t*.6+i*.23)%1;g.position.y=5+f*2.1;g.position.z=-.68-f;g.scale.setScalar(.1+.32*Math.sin(f*Math.PI))})
 ore.forEach((g,i)=>{g.rotation.y=t;g.position.y=.8+Math.sin(t*2+i)*.16})
 let delta=aim.clone().sub(player.position),moving=delta.length()>.07
 if(moving){let x=player.position.x,z=player.position.z,sea=Math.hypot(x,z)>9.8&&places.every(g=>Math.hypot(x-g.position.x,z-g.position.z)>7.1)
 player.position.y=sea?.42+Math.sin(t*5)*.12:.1
 player.rotation.y=Math.atan2(delta.x,delta.z);player.position.addScaledVector(delta,Math.min(1,dt*7/delta.length()))}else player.rotation.y=.42
 legs.forEach((l,i)=>l.rotation.x=moving?Math.sin(t*14+i*3.14)*.65:0)
 bot.position.copy(player.position).add(new T.Vector3(1.13,1.36+Math.sin(t*3)*.16,0));bot.rotation.y=.45
 pin.position.copy(places[active].position);pin.position.y=6.57+Math.sin(t*3)*.28;pin.rotation.y=t
 waves.forEach((w,i)=>w.scale.x=1+.54*Math.sin(t*2+i))
 cars.forEach((g,i)=>{let a=t*.48+i*1.57;g.position.set(Math.sin(a)*6,0,Math.cos(a)*6);g.rotation.y=a})
 clouds.forEach(g=>{g.position.x+=dt*.58;if(g.position.x>37)g.position.x=-37})
 focus.lerp(wide?new T.Vector3():home?new T.Vector3(innerWidth>760?-4:0,0,20):player.position,.13)
 cam.position.copy(focus).add(new T.Vector3(13,23,28));cam.lookAt(focus)
 let dark=night||(!home&&t%180>145);sky.intensity=dark?.68:1.85;sun.intensity=dark?.45:rain?1.24:2.24
 drops.forEach((d,i)=>{d.visible=rain;if(rain)d.position.set(focus.x+Math.sin(i*37)*12,12-(t*10+i*.74)%13,focus.z+Math.cos(i*16)*12)})
 r.render(scene,cam)}
 requestAnimationFrame(draw)
 return {update(p,menu=false){home=menu;active=Math.min(9,Math.floor(p.level/20));wide=false;size()
 ;[coat,head,cap,bot.children[0]].forEach((m,i)=>m.material=paint(p.look[i]))
 ore.forEach((g,i)=>g.visible=!p.ore.includes(i));chests.forEach((g,i)=>g.visible=!p.treasure.includes(i));parks.forEach((g,i)=>g.visible=p.level>=20*i+7)
 towers.forEach((g,i)=>g.scale.y=(i>active?.4:1)+(p.up[i]||0)*.18);city.forEach((g,i)=>{g.visible=p.level>=i*12;g.scale.y=1+p.level/120})
 },go(i){let v=i===10?new T.Vector3():places[i].position;aim.set(v.x,.1,v.z+3.91);player.position.copy(aim);wide=false;size()},map(){wide=!wide;size()},weather(){if(rain){rain=false;night=true}else if(night)night=false;else rain=true;return rain?'Rain':night?'Night':'Automatic'},move(x,z){aim.copy(player.position);aim.x+=x;aim.z+=z;if(aim.length()>32)aim.copy(player.position)}}
}
