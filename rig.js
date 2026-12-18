// 2D instrument views. The ship is a rectangular barge with a fixed draft limit.
export function rig(root,m,start,notify,ship=false){
 const canvas=root.querySelector('canvas'),g=canvas.getContext('2d'),range=root.querySelector('input'),read=root.querySelector('output')
 let x=start,w=ship?2:m.B.min,angle=.4,drag,display=x,raf,time=0
 const blue='#45dcf4',gold='#ffc153',white='#e8f8ff',green='#59f0b9',red='#ff806c',navy='#102a46'
 function input(v){
   x=Math.max(m.min,Math.min(m.max,Math.round(v)));range.value=x
   let label=m.labels?.[x]??x
   root.querySelector('.number').textContent=label
   const result=ship?((4+x)/(4*w)).toFixed(2)+' m draft · '+(4+x>4*w?'Over limit':x===8?'Cleared':'Load remaining'):m.measure(x,w)
   read.textContent=result
   root.querySelector('.minus').disabled=x===m.min;root.querySelector('.plus').disabled=x===m.max
   if(ship)root.querySelector('.width').textContent=w+' m'
   if(!ship){
     second.value=w;root.querySelector('.other').textContent=m.B.labels?.[w]??w
     root.querySelector('.down').disabled=w===m.B.min;root.querySelector('.up').disabled=w===m.B.max
   }
   notify(x,result,w)
 }
 range.min=m.min;range.max=m.max;range.oninput=()=>input(+range.value)
 root.querySelector('.minus').onclick=()=>input(x-1)
 root.querySelector('.plus').onclick=()=>input(x+1)
 if(ship){w=2;root.querySelector('.wider').onclick=()=>{w=w===4?2:w+1;input(x)}}
 let low=Infinity,high=-Infinity,second
 if(!ship){
   for(let i=m.min;i<=m.max;i++)for(let j=m.B.min;j<=m.B.max;j++){
     const z=m.calc(i,j);if(typeof z==='number'){low=Math.min(low,z);high=Math.max(high,z)}
   }
   second=root.querySelector('#second')
   second.min=m.B.min;second.max=m.B.max
   const update=v=>{w=Math.max(m.B.min,Math.min(m.B.max,Math.round(v)));input(x)}
   second.oninput=()=>update(+second.value)
   root.querySelector('.up').onclick=()=>update(w+1)
   root.querySelector('.down').onclick=()=>update(w-1)
   root.querySelector('.pinTrial').onclick=()=>{root.querySelector('.comparison').textContent='Pinned · '+m.control+' '+m.label(x,w)+' → '+m.measure(x,w)}
 }
 function point(e){return (e.clientX-canvas.getBoundingClientRect().left)/canvas.clientWidth}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[point(e),x,angle,e.clientY,w]}
 canvas.onpointermove=e=>{if(!drag)return;let delta=point(e)-drag[0];let dy=(drag[3]-e.clientY)/canvas.clientHeight
 if(!ship&&Math.abs(dy)>Math.abs(delta)){w=Math.max(m.B.min,Math.min(m.B.max,Math.round(drag[4]+dy*(m.B.max-m.B.min)*1.6)));input(x);return}
 angle=drag[2]+delta*4;input(drag[1]+delta*1.6*(m.max-m.min))}
 canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null
 function rect(a,b,c,d,color,r=5){g.fillStyle=color;g.beginPath();g.roundRect(a,b,c,d,r);g.fill()}
 function ball(a,b,r,color){let l=g.createRadialGradient(a-r*.35,b-r*.45,0,a,b,r);l.addColorStop(0,white);l.addColorStop(.42,color);l.addColorStop(1,navy);g.fillStyle=l;g.beginPath();g.arc(a,b,r,0,7);g.fill()}
 function line(a,b,c,d,color=white,f=3){g.strokeStyle=color;g.lineWidth=f;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()}
 function text(t,a,b,c=white,n=15,max=330){g.fillStyle=c;g.font='bold '+n+'px system-ui';g.textAlign='center';g.fillText(t,a,b,max)}
 const f=Math.floor,each=(count,fn)=>{for(let j=0;j<count;j++)fn(j)}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 g.scale(2,2)
 function draw(ms){
   if(!canvas.isConnected)return
   raf=requestAnimationFrame(draw)
   if(ms-time<31)return;time=ms
   let t=reduced?0:ms/1000
   display+=(x-display)*(reduced?1:.25)
   let u=(display-m.min)/(m.max-m.min),k=m.style,a=angle+t*.35
   g.clearRect(0,0,360,174)
   each(18,i=>line(10+i*20,0,10+i*20,174,'#98e6ff12',1))
   each(9,i=>line(0,10+i*20,360,10+i*20,'#98e6ff12',1))
   if(ship){
     let draft=(4+display)/(4*w),y=106+draft*32-48,wide=130+w*27
     rect(180-wide/2,y,wide,48,coralColor(),13)
     function coralColor(){return draft>1.001?red:green}
     rect(180-wide/2+12,y-31,34,32,white);rect(180-wide/2+15,y-25,27,10,blue)
     each(x,j=>{let bx=135+(j%4)*32,by=y-23-23*Math.floor(j/4);rect(bx,by,29,22,gold,2);text('Fe',bx+14,by+16,navy,12)})
     line(180-wide/2,y+16,180+wide/2,y+16,navy,3)
     rect(0,106,360,68,'#177acdbb',0);each(13,i=>line(i*30,106+Math.sin(t*2+i)*2,i*30+28,106+Math.sin(t*2+i+1)*2,blue))
     text('1 t per crate   /   black line = draft limit',180,162)
   }else{
     const b=m.B,v=(w-b.min)/(b.max-b.min),val=m.calc(x,w),numeric=typeof val==='number'
     const q=numeric?(val-low)/(high-low||1):u,live=m.measure(x,w)===m.goal
     const glow=live?green:blue,xx=m.labels?.[x]??x,yy=b.labels?.[w]??w
     const px=30+u*120,py=330-v*120
     // Live output trace across the first axis, with the second held constant.
     if(numeric){
      const Y=z=>148-90*(z-low)/(high-low||1)
      rect(224,37,132,126,'#163853')
      text('Sweep A',290,51,white,11)
      const gy=Y(m.calc(m.tx,m.ty))
      line(230,gy,350,gy,green,1)
      for(let j=m.min;j<m.max;j++){
       let step=120/(m.max-m.min),p=230+(j-m.min)*step
       line(p,Y(m.calc(j,w)),p+step,Y(m.calc(j+1,w)),gold,2)
      }
      ball(230+120*(x-m.min)/(m.max-m.min),Y(val),5,white)
      text('green = goal',290,160,green,10)
     }
     text('A   '+xx,85,19,gold,15,155);text('B   '+yy,270,19,green,15,156)
     g.save();g.translate(numeric?110:180,95)
     const dot=(X,Y,R,c)=>ball(X,Y,R,c),bar=(X,Y,W,H,c)=>rect(X,Y,W,H,c,3)
     const spin=(i,n)=>a+6.283*i/n
     const n=Math.min(16,Math.max(1,x)),h=12+87*q
     const tank=(X,width,H,c)=>{bar(X,55-H,width,H,c);line(X,-51,X,55);line(X,55,X+width,55);line(X+width,55,X+width,-51);each(5,j=>line(X,43-j*20,X+8,43-j*20))}
     if(k==='tank'||k==='drops'||k==='filter'){
       tank(-91,59,15+u*85,'#2082b7');tank(24,65,h,'#2082b7')
       line(-62,-42,-62,-59,gold,5);line(-62,-59,56,-59,gold,5)
       bar(-15,-66,30,14,green);line(0,-59,12*Math.cos(v*3),-59+12*Math.sin(v*3),navy,3)
       if(k==='filter')each(6,i=>bar(25+i*11,0,Math.max(2,10-6*v),5,white))
       each(9,j=>{
         let Y=((t*(.5+v)+j/9)%1)*109-52
         if(k==='filter'&&j%2&&u>=v)Y=Math.min(Y,-6)
         if(k==='drops'&&m.name==='Fog collector'&&x>=w)return
         dot(32+j*23%49,Y,k==='filter'&&j%2?3+u*3:3,k==='filter'&&j%2?gold:white)
       })
     }else if(k==='balloon'){
       let size=14+q*44
       line(0,0,0,66);dot(0,0,size,glow);bar(-85,49,38,10,gold);bar(-70,8+v*31,6,44-v*31,white)
     }else if(k==='float'){
       let y= m.name==='Harbor buoy'?x/w:(4+x)/w
       let depth=y>1?52:y===1?26:y*36-18
       bar(-155,0,310,72,'#196192');bar(-40-v*36,depth-18,80+v*72,36,gold)
       if(m.name==='Submarine ballast'){bar(-14,depth-30,28,12,white);bar(-3,depth-39,6,10,white)}
       each(Math.min(10,x),i=>dot((i-(Math.min(10,x)-1)/2)*8,depth,4,navy))
       line(-155,0,155,0,blue)
     }else if(k==='heat'){
       bar(-80,-55,22,102,white);bar(-75,45-h,12,h,red);dot(-69,46,17,red)
       each(10,i=>line(-56,42-i*10,-48,42-i*10))
       bar(-22,46,106,10,gold)
       each(5,i=>bar(-19+21*i,50-(12+v*28+5*Math.sin(t*4+i)),13,12+v*28+5*Math.sin(t*4+i),red))
       each(12,i=>dot(-13+i*41%90,-12+24*Math.sin(t*(.5+q*3)+i),5,glow))
     }else if(k==='gas'){
       let edge=8+82*v
       bar(-92,-45,edge+92,90,'#235272');bar(edge,-53,9,106,gold)
       each(5+Math.round(26*u),j=>dot(-82+(edge+73)*Math.abs((t*(.4+q)+j*.67)%2-1),-34+69*Math.abs((t*.6+j*.31)%2-1),4,glow))
     }else if(k==='scale'){
       let tilt=(v-u)*.32
       bar(-8,-5,16,62,white);bar(-48,55,96,7,blue)
       g.rotate(tilt);line(-76,0,76,0,white,5);dot(0,0,8,red)
       for(let s of [-1,1]){bar(s*65-28,-7,56,6,gold);bar(s*65-19,-17-(s<0?u:v)*25,38,10+(s<0?u:v)*25,s<0?gold:green)}
     }else if(k==='ruler'){
       each(21,i=>line(-90+i*9,-8,-90+i*9,i%5?3:13))
       bar(-90,-39,6+174*u,19,gold);bar(-90,22,6+174*v,19,green)
     }else if(k==='stack'){
       each(Math.min(x,30),j=>bar(-89+30*(j%6),40-22*f(j/6),26,19,j%Math.max(1,w)===0?green:gold))
       line(-96,62,95,62)
     }else if(k==='cube'){
       let side=14+u*36,ht=13+v*33
       const pts=Array.from({length:8},(_,i)=>{let z=i&2?side:-side,b=i&1?side:-side;return [b*Math.cos(a)-z*Math.sin(a),(i&4?ht:-ht)+.31*(z*Math.cos(a)+b*Math.sin(a))]})
       pts.forEach((p,i)=>{for(let j of [1,2,4])if(i&j)line(...p,...pts[i-j],j===4?green:gold)})
     }else if(k==='atom'){
       dot(0,0,18,red)
       let count=m.name==='Lamp gas'?[2,10,18][x]-w:m.name==='Transmutation map'?x+w:m.name==='Octet repair'?2+x+w:x
       if(m.name==='Carbon isotope wheel'||m.name==='Neutron ledger')count=m.name==='Carbon isotope wheel'?6:w+6
       if(m.name==='Radius comparator')count=[3,11,19][x]
       if(m.name==='Donor tracker')count=[5,14,15][w]
       for(let j=0;j<4&&count>0;j++){
         let num=minLocal(count,[2,8,8,2][j]);count-=num
         const rx=33+j*21,ry=25+j*12
         g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);g.strokeStyle='#88ddec';g.stroke()
         each(num,i=>dot(rx*Math.cos(spin(i,num)),ry*Math.sin(spin(i,num)),5,j%2?green:gold))
       }
       function minLocal(a,b){return Math.min(a,b)}
     }else if(k==='magnet'){
       bar(-42,-59,84,16,white);bar(-42,-52,18,36,red);bar(24,-52,18,36,blue)
       each(x,i=>dot(-72+16*i,i<w||m.name==='Trail cleanup'?-6+Math.sin(i+t)*4:51,6,white))
       if(m.name==='Trail cleanup')each(w,i=>bar(-44+20*i,40,16,11,gold))
     }else if(k==='beam'||k==='wire'){
       bar(-94,-38,16,76,gold);bar(73,-44,16,88,green)
       if(k==='wire'){line(-78,0,73,0,blue,5);line(-88,38,-88,55);line(-88,55,82,55);line(82,55,82,39)}
       each(10,j=>{let p=((j/10+t*(.15+q*.72))%1);if(numeric&&val===0)return;dot(-77+146*p,k==='wire'?0:(12+19*u)*Math.sin(6.28*(1+v*3)*p),4,gold)})
       dot(81,0,9+16*q,glow)
     }else if(k==='chain'){
       const count=Math.min(12,x),step=164/(count-1||1)
       const pt=i=>[-82+i*step,i%2?14:-14]
       each(count-1,i=>{line(...pt(i),...pt(i+1));if(m.name==='Ethene loom'&&i<w){let [a,b]=pt(i),[c,d]=pt(i+1);line(a,b-7,c,d-7,gold)}})
       if(m.name==='Ring closure'&&w){line(...pt(0),0,53);line(0,53,...pt(count-1))}
       if(m.name==='Isomer studio')each(w,i=>{let [a,b]=pt(1);line(a,b,a+22*i,48);dot(a+22*i,48,10,gold)})
       each(count,i=>dot(...pt(i),Math.min(14,step*.45),m.name==='Ketone locator'&&i+1===w?red:blue))
     }else if(k==='bond'){
       if(m.name==='Dipole tester'){
         for(let sign of [-1,1]){let X=sign*79*Math.sin(x*Math.PI/360),Y=-79*Math.cos(x*Math.PI/360);line(0,0,X,Y,green,w+1);dot(X,Y,13,white)}
         dot(0,0,18,red)
       }else{
         let bonds=m.name==='Bond assembly'?x:m.name==='Nitrogen weld'?w+1:m.name==='Carbon splice'?x+1:1
         each(bonds,i=>line(-61,10*i-5*(bonds-1),61,10*i-5*(bonds-1),glow,4))
         dot(-63,0,24,gold);dot(63,0,24,green)
         text(xx,-63,5,navy,14,45);text(yy,63,5,navy,14,45)
       }
     }else{
       for(let j of [0,1])each(Math.min(24,(j?w:x)+((j?b.labels:m.labels)?1:0)||0),i=>dot(-84+25*(i%8),-52+65*j+17*f(i/8)+2*Math.sin(t+i),7,j?green:gold))
     }
     g.restore()
   }
 }
 input(start);draw(40)
}

