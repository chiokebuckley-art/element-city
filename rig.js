// 2D instrument views. The ship is a rectangular barge with a fixed draft limit.
export function rig(root,m,start,notify,ship=false){
 const canvas=root.querySelector('canvas'),g=canvas.getContext('2d'),range=root.querySelector('input'),read=root.querySelector('output')
 let x=start,w=3,angle=.4,drag,display=x,raf,time=0
 const blue='#45dcf4',gold='#ffc153',white='#e8f8ff',green='#59f0b9',red='#ff806c',navy='#102a46'
 function input(v){
   x=Math.max(m.min,Math.min(m.max,Math.round(v)));range.value=x
   let label=m.labels?.[x]??x
   root.querySelector('.number').textContent=label
   const result=ship?((4+x)/(4*w)).toFixed(2)+' m draft · '+(4+x>4*w?'Over limit':x===8?'Cleared':'Load remaining'):m.measure(x)
   read.textContent=result
   root.querySelector('.minus').disabled=x===m.min;root.querySelector('.plus').disabled=x===m.max
   if(ship)root.querySelector('.width').textContent=w+' m'
   notify(x,result,w)
 }
 range.min=m.min;range.max=m.max;range.oninput=()=>input(+range.value)
 root.querySelector('.minus').onclick=()=>input(x-1)
 root.querySelector('.plus').onclick=()=>input(x+1)
 if(ship){w=2;root.querySelector('.wider').onclick=()=>{w=w===4?2:w+1;input(x)}}
 function point(e){return (e.clientX-canvas.getBoundingClientRect().left)/canvas.clientWidth}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[point(e),x,angle]}
 canvas.onpointermove=e=>{if(!drag)return;let delta=point(e)-drag[0];angle=drag[2]+delta*4;input(drag[1]+delta*1.6*(m.max-m.min))}
 canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null
 function rect(a,b,c,d,color,r=5){g.fillStyle=color;g.beginPath();g.roundRect(a,b,c,d,r);g.fill()}
 function ball(a,b,r,color){let l=g.createRadialGradient(a-r*.35,b-r*.45,0,a,b,r);l.addColorStop(0,white);l.addColorStop(.42,color);l.addColorStop(1,navy);g.fillStyle=l;g.beginPath();g.arc(a,b,r,0,7);g.fill()}
 function line(a,b,c,d,color=white,f=3){g.strokeStyle=color;g.lineWidth=f;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()}
 function text(t,a,b,c=white,n=15,max=330){g.fillStyle=c;g.font='bold '+n+'px system-ui';g.textAlign='center';g.fillText(t,a,b,max)}
 const each=(count,fn)=>{for(let j=0;j<count;j++)fn(j)}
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
   }else if(k==='balloon'){
     line(180,77,180,153);g.save();g.translate(180,73);g.scale(.82,1);ball(0,0,14+u*47,x===2?blue:gold);g.restore()
   }else if(k==='float'){
     let y=display>10?125:display===10?103:56+display*5
     rect(154,y-25,52,50,gold);text(x+' g',180,y+4,navy);rect(24,81,312,71,'#258bd89e');line(23,81,337,81,blue)
   }else if(k==='gas'){
     let width=m.name==='Rigid tank'||m.name==='Sealed vessel'?252:100+u*195
     rect(24,25,width,124,'#246b8f');rect(24+width,18,10,138,gold)
     let speed=m.name==='Rigid tank'?Math.sqrt(x/3):1
     each(m.name==='Sealed vessel'?24-2*x:24,j=>ball(34+(width-20)*Math.abs((t*speed*.53+j*.73)%2-1),36+99*Math.abs((t*speed*.93+j*.47)%2-1),6,blue))
   }else if(k==='tank'||k==='water'||k==='filter'){
     let width=m.name==='Nursery trough'?90+u*198:200,h=m.name==='Nursery trough'?1100/(display+8):28+u*97
     if(k==='filter'||k==='water')h=87
     if(m.name==='Dilution line'||m.name==='Stock dilution')h=120*display/m.max;
     if(m.name==='Holding tank'||m.name==='Splitter valve'||m.name==='Life support'||m.name==='Return pipe')h=72;
     if(m.name==='Ice crossing'&&x===1){each(4,j=>rect(83+j*49,103,47,46,white));h=0}
     rect(180-width/2,149-h,width,h,'#228ac9');line(180-width/2,149-h,180+width/2,149-h,blue)
     for(let sign of [-1,1])line(180+sign*width/2,16,180+sign*width/2,151)
     line(180-width/2,151,180+width/2,151)
     if(m.name==='Dilution line'||m.name==='Stock dilution'){each(12,j=>ball(93+j*61%176,146-(h-6)*((j*17%31)/31),3,gold))}
     if(k==='filter'){
       let pond=m.name==='Pond intake'
       if(pond&&x===1)line(86,88,274,88,white,5)
       each(16,j=>{let y=78+j*39%64+3*Math.sin(t+j)
        if(pond&&x===2)return
        if(pond&&x===1&&j%2)y=79
        if(m.name==='Settling tank'&&x>0)y=142
        if(m.name==='Tea kitchen')y=x===1?142:x===2?68:y
        ball(93+j*59%174,y,j%2?6:3,j%2?gold:white)
       })
     }else if(k==='water')text(m.labels[x],180,114,navy,17)
   }else if(k==='cube'){
     let size=12+u*38
     const pts=Array.from({length:8},(_,i)=>{let z=i&2?size:-size,b=i&1?size:-size;return [180+b*Math.cos(a)-z*Math.sin(a),87+(i&4?size:-size)+.42*(z*Math.cos(a)+b*Math.sin(a))]})
     pts.forEach((pt,i)=>{for(let j of [1,2,4])if(i&j)line(...pt,...pts[i-j],blue)})
     pts.forEach(pt=>ball(...pt,5,gold))
   }else if(k==='atom'&&!m.labels){
     let count=x
     ball(180,86,22,red)
     for(let j=0;j<3&&count>0;j++){
       let n=Math.min(count,[2,8,8][j]);count-=n
       g.beginPath();g.ellipse(180,86,53+j*35,38+j*19,0,0,7);g.strokeStyle='#aadeff77';g.lineWidth=2;g.stroke()
       each(n,i=>{let q=i*6.283/n+a;ball(180+(53+j*35)*Math.cos(q),86+(38+j*19)*Math.sin(q),7,blue)})
     }
   }else if(k==='wire'){
     let power=m.labels?([.2,1,.5][x]):m.name==='Resistor rack'?1/display:u
     line(48,85,307,85,blue,8);each(9,j=>ball(50+255*((j/9+t*(.08+power*.55))%1),85,6,gold));ball(306,85,17+power*18,gold)
     text(m.labels?.[x]||m.control+'  '+x,180,145)
   }else if(k==='chain'||k==='dots'||k==='bond'&&!m.labels){
     let n=m.labels?4:k==='chain'?x:k==='bond'?2:x
     function pt(j){
       if(m.labels&&x===1)return [[100,115],[180,88],[260,115],[180,32]][j]
       if(m.labels&&x===2)return [[135,40],[225,40],[225,132],[135,132]][j]
       return [180+(j-(n-1)/2)*Math.min(86,298/Math.max(n,1)),87+(j%2?1:-1)*(k==='bond'?0:17)]
     }
     if(k==='bond')each(x,j=>line(137,87+(j-(x-1)/2)*10,223,87+(j-(x-1)/2)*10,white,4))
     if(k==='chain'){
       each(n-1,j=>line(...pt(j),...pt(j+1)))
       if(m.labels&&x===1){g.clearRect(0,0,360,174);for(let j of [0,2,3])line(...pt(1),...pt(j))}
       if(m.labels&&x===2)line(...pt(3),...pt(0))
     }
     each(n,j=>ball(...pt(j),Math.min(24,135/n),j%2?gold:blue))
   }else if(k==='ruler'){
     rect(22,64,26*x,27,gold);each(13,j=>{line(22+j*26,96,22+j*26,113);text(j,22+j*26,132)})
   }else if(k==='scale'){
     let y=55+display*2
     rect(95,y,170,9,gold);ball(180,y-21,21,blue);rect(168,y+9,24,135-y,white);rect(80,138,200,15,blue)
   }else if(m.labels){
     const chars=m.labels[x].match(/Cl|Co|Na|Si|Li|Mg|Ne|He|[A-Z]/g)||[]
     if(k==='bond'&&chars.length>1)each(chars.length,j=>ball(180+(j-(chars.length-1)/2)*Math.min(46,285/chars.length),61,19,chars[j]==='O'?red:blue))
     else ball(180,59,29+u*12,[blue,green,gold][x])
     text(m.labels[x],180,139,white,23)
   }else{
     const q=Math.PI*(1+u)
     each(41,j=>{let b=Math.PI*(1+j/40);line(180+95*Math.cos(b),132+95*Math.sin(b),180+110*Math.cos(b),132+110*Math.sin(b),j/40<=u?blue:'#486680',5)})
     line(180,132,180+88*Math.cos(q),132+88*Math.sin(q),gold,5);ball(180,132,12,white)
     text(m.control+'  '+x,180,162)
   }
 }
 input(start);draw(40)
}

