export function experiment(mode,canvas,[a,b],element,tool){
 let c=canvas.getContext('2d'),angle=.4,tilt=.4,answer='',drag=false
 function line(x,y,u,v,color='#84cfdd',w=4){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
 function dot(x,y,r,color){let g=c.createRadialGradient(x-r*.35,y-r*.35,0,x,y,r);g.addColorStop(0,'white');g.addColorStop(.45,color);g.addColorStop(1,'#153457');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 function label(x,y,s){c.fillStyle='white';c.font='bold 25px system-ui';c.textAlign='center';c.fillText(s,x,y)}
 function project(x,y,z){let u=x*Math.cos(angle)+z*Math.sin(angle),v=z*Math.cos(angle)-x*Math.sin(angle);return [390+u,180+y*Math.cos(tilt)-v*Math.sin(tilt),v*Math.cos(tilt)+y*Math.sin(tilt)]}
 function draw(){
 c.clearRect(0,0,780,360)
 if(mode==='Atom'){
 let shells=element[6].split(',').map(Number),balls=[]
 shells.forEach((n,j)=>{let r=40+120*(j+1)/shells.length
 function pos(t){return project(r*Math.cos(t),r*Math.sin(t),r*.18*Math.sin(t+j))}
 for(let i=0;i<100;i++)line(...pos(i*.06283).slice(0,2),...pos((i+1)*.06283).slice(0,2),'#9edfff90',2)
 for(let i=0;i<n;i++)balls.push(pos(i*2*Math.PI/n+j))})
 balls.push([390,180,0]);balls.sort((x,y)=>x[2]-y[2]).forEach(([x,y,z])=>dot(x,y,x===390&&y===180?34:8+z/85,x===390&&y===180?'#ff7945':'#52ffff'))
 label(108,172,element[1]);label(655,172,a+' e⁻');answer=element[2]+' • '+a+' protons, '+a+' electrons. Shell counts '+element[6]+'. Drag to rotate the model.'
 }else if(mode==='Density'){
 let d=b*15,pts=Array.from({length:8},(_,i)=>project(i&1?d:-d,i&2?d:-d,i&4?d:-d))
 ;[[0,1,3,2],[4,5,7,6],[0,2,6,4],[1,3,7,5],[0,1,5,4],[2,3,7,6]].map(f=>f.map(i=>pts[i])).sort((x,y)=>x.reduce((s,p,i)=>s+p[2]-y[i][2],0)).forEach(f=>{c.beginPath();f.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.fillStyle='rgba(41,210,215,'+(.24+a*.006)+')';c.fill();c.strokeStyle='white';c.lineWidth=2;c.stroke()})
 label(130,180,a+' g');label(648,180,b+' cm')
 answer='Volume = '+b+'³ = '+b**3+' cm³. Density = '+a+' ÷ '+b**3+' = '+ +(a/b**3).toFixed(3)+' g/cm³. '+(a>b**3?'Sinks':a===b**3?'Neutrally buoyant':'Floats')+' in water. Drag to turn.'
 }else if(mode==='Bonds'){
 let pts=Array.from({length:a},(_,i)=>project((i-(a-1)/2)*99,(i%2-.5)*26,0)),atoms=[]
 pts.forEach((p,i)=>{if(i)line(...pts[i-1].slice(0,2),...p.slice(0,2),'white',11)
 let total=2+(i===0)+(i===a-1);for(let j=0;j<total;j++){
 let f=a===1?Math.PI/4+j*Math.PI/2:j===0?Math.PI/2:j===1?-Math.PI/2:i===0?Math.PI:0
 let h=project((i-(a-1)/2)*99+80*Math.cos(f),(i%2-.5)*26+80*Math.sin(f),j%2?25:-25)
 line(...p.slice(0,2),...h.slice(0,2));atoms.push([...h,18,'#beeaff'])}atoms.push([...p,33,'#606990'])})
 atoms.sort((a,b)=>a[2]-b[2]).forEach(([x,y,z,r,col])=>dot(x,y,r,col));answer='Alkane • C'+(a===1?'':a)+'H'+(2*a+2)+'. Each dark carbon has four bonds. Pale atoms are hydrogen. Schematic, drag to rotate.'
 }else if(mode==='Power'){
 let pts=[[150,90],[630,90],[630,280],[150,280],[150,90]];for(let i=1;i<5;i++)line(...pts[i-1],...pts[i],'#ffcb58',8)
 c.fillStyle='#0c2945';c.fillRect(290,50,200,80);label(390,99,b+' Ω');dot(390,280,24+Math.sqrt(a/b)*9,'#ffac28');label(390,194,+(a/b).toFixed(2)+' A');answer='Current = '+a+' V ÷ '+b+' Ω. Power = voltage × current = '+ +(a*a/b).toFixed(2)+' W.'
 }else{
 let h=mode==='Solution'?b*24:mode==='Gas'?b*20:225
 c.fillStyle=mode==='Gas'?'#417c99':'#35aade';c.fillRect(192,300-h,396,h)
 line(190,35,190,302);line(190,302,590,302);line(590,302,590,35)
 if(mode==='Gas'){line(180,300-h,600,300-h,'#ffcc56',14);label(95,170,a+' K');answer='One mole of ideal gas. Pressure = 0.08206 × '+a+' ÷ '+b+' ≈ '+(0.08206*a/b).toFixed(2)+' atm.'}
 if(mode==='Solution')answer='Concentration = '+a+' mol ÷ '+b+' L = '+ +(a/b).toFixed(3)+' mol/L. Same solute in more volume means a weaker solution.'
 if(mode==='Flow'){label(90,180,a+' →');label(687,180,'→ '+b);label(390,180,(a-b)+' kg/h');answer='Accumulation = '+a+' − '+b+' = '+(a-b)+' kg/h. '+(a===b?'Steady inventory.':a>b?'The tank fills.':'Inventory falls until empty.');return}
 if(mode==='Pond'){for(let i=0;i<a;i++)dot(216+(i*91)%351,tool==='Filter'?37:280-(i*47)%139,12,'#c1782c')
 if(tool==='Filter')line(180,55,600,55,'white',7)
 answer=(tool==='Filter'?'Sand stays above the filter. '+(b?'Salt still passes through. ':''):tool==='Magnet'?'The magnet cannot collect this sand. ':tool==='Spoon'?'Stirring moves the grains around. ':'Remove the brown sand from the park water. ')+'Blue dots represent dissolved salt. For the park only.'}
 for(let i=0;i<(mode==='Pond'?b:mode==='Gas'?27:a*3);i++)dot(211+(i*117)%350,289-(i*41)%(h-19),9,mode==='Gas'?'#ffb032':'#1a53c4')
 }}
 canvas.onpointerdown=e=>{drag=true;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(drag){angle+=e.movementX*.016;tilt+=e.movementY*.016;draw()}}
 canvas.onpointerup=canvas.onpointercancel=()=>drag=false
 draw();return answer
}
