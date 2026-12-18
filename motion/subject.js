import {lessons,districts} from '../course.js'
import {elements} from '../elements.js'
import {models} from '../systems.js'
import {rig} from './instrument.js'
import {anchors,extra} from './terms.js'
export const subject='Chemistry',profileKey='element-city.profiles',index=[]
function add(n,name,desc,primary=false){
 const [title,why,q,good,bad,apply,right,wrong]=lessons[n]
 const first=models[n*2],second=models[n*2+1]
 if(primary)desc=({
  6:'Condensation is a change from gas to liquid. Cool water vapor enough and droplets form.',
  16:'Buoyancy is the upward push from a fluid. If it matches the weight of an object, the object can float.',
  20:'A molecule is a group of atoms bonded together as a unit. O₂ has two oxygen atoms.',
  21:'A chemical symbol is a short label for an element. Uppercase and lowercase letters matter.',
  22:'A subscript is a small number written low after a symbol or group. In H₂O the 2 counts two hydrogen atoms.',
  23:'A coefficient is a number before a chemical formula. In 3H₂O the 3 counts three water molecules.',
  24:'A solution is a uniform mixture. Particles of the dissolved material spread through the solvent.',
  35:'An electron shell is a group of electron states sharing a main energy level in an atom.',
  38:'A metal is a material that usually conducts heat and electricity well and can often be shaped without breaking.',
  39:'Atomic radius measures the size of an atom. One estimate uses half the separation of two identical bonded atoms.',
  41:'An ionic bond is the electrical attraction between ions of opposite charge.',
  43:'A bond is polar when its shared electrons are drawn closer to one atom than the other.',
  44:'Molecular geometry describes how the atoms in a molecule are arranged in three dimensions.',
  48:'Reaction rate measures how quickly reactants disappear or products form.',
  67:'Dynamic equilibrium means forward and reverse reactions continue at equal rates, keeping concentrations steady.',
  68:'pH describes how acidic a solution is. Lowering pH by one means ten times the hydrogen ion activity.',
  85:'A crystal lattice is a repeating arrangement of points representing the pattern of a crystal.',
  96:'A heat exchanger transfers thermal energy between streams, often through a wall that keeps them separate.',
  97:'Diffusion is spreading by random particle motion. More particles generally move from crowded areas into less crowded areas than the reverse.'
 })[n]||desc
 let alias=primary?[title,first.name,second.name]:[]
 if(/(atom|proton|neutron|electron|molecule|ion|particle|element|compound|isotope|solute|reactant|catalyst|photon|polymer|metal|acid|base|bond|liquid|solid)$/i.test(name))alias.push(name+'s')
 if(name==='Gas')alias.push('gases')
 index.push({name,desc,n,id:'lab-'+index.length,group:districts[Math.floor(n/10)],chapter:title,
 alias,more:why+' '+first.formula,use:second.formula,steps:[desc,first.formula,second.formula],quiz:[apply,right,why,wrong]})
}
anchors.forEach((name,n)=>add(n,name,lessons[n][1],true))
extra.forEach(([n,name,desc])=>add(+n,name,desc))
for(const [z,s,name,g,period,family,shells,phase] of elements){
 const rings=shells.split(',').map(Number)
 index.push({name,id:'atom-'+s,alias:[s],group:'Periodic table',chapter:s+' · '+family,z:+z,s,rings,
 desc:name+' ('+s+') is element '+z+'. Every '+name.toLowerCase()+' atom has '+z+' protons. A neutral atom also has '+z+' electrons.',
 more:'Shell populations in this model • '+rings.join(' + ')+'. Period '+period+'. '+(phase==='unknown'?'The physical state is uncertain.':'Listed state • '+phase+'.'),
 use:'Use the proton count to identify '+name.toLowerCase()+', even if its charge changes.',
 steps:['Start at the nucleus. Count '+z+' positive charges.','Follow the shell counts from the inside outward.','The neutral total is '+z+' electrons. Rings show energy levels, not literal paths.'],
 quiz:['What identifies '+name+' even after it gains or loses an electron?',z+' protons', 'Changing the number of electrons changes charge. Changing protons changes the element.',(+z+1)+' protons']})
}
export async function detail(t){return t}
function atomic(t,stage,tools,touch){
 const rings=t.rings,N=rings.length
 tools.innerHTML='<label class="axis">Inspect shell<input type="range" min="1" max="'+Math.max(2,N)+'" value="1"><b>1</b></label><button class="toggle">Show shell totals</button><p>Shell diagram • schematic, not to scale.</p>'
 let inspect=1,show=false
 const input=tools.querySelector('input')
 if(N===1){input.parentElement.firstChild.textContent='Zoom';input.max=3}
 input.oninput=()=>{inspect=+input.value;input.nextSibling.textContent=inspect;touch()}
 tools.querySelector('button').onclick=()=>{show=!show;touch()}
 return {paint(p){
  let s='<circle cx="126" cy="111" r="21" fill="#f5b357"/><text x="126" y="117" text-anchor="middle" font-weight="800" fill="#16294a">'+t.s+'</text>'
  let total=0,shown=Math.ceil(p*t.z)
  rings.forEach((count,i)=>{
   let r=N===1?32+inspect*18:29+70*(i+1)/N,active=i===inspect-1||N===1
   s+='<circle cx="126" cy="111" r="'+r+'" fill="none" stroke="'+(active?'#ffcc78':'#41668a')+'" stroke-dasharray="3 2"/>'
   for(let j=0;j<count;j++){
    let angle=j*Math.PI*2/count+p*(i%2?-1:1)*3
    s+='<circle cx="'+(126+r*Math.cos(angle))+'" cy="'+(111+r*Math.sin(angle))+'" r="'+(active?4:3)+'" fill="'+(total++<shown?'#78ffdc':'#2e516a')+'"/>'
   }
   s+='<text x="246" y="'+(32+i*26)+'" fill="'+(active?'#ffce77':'#a5c6e6')+'" font-size="13">L'+(i+1)+' · '+(show||active?count:'?')+' e⁻</text>'
  })
  stage.innerHTML='<svg viewBox="0 0 326 222" aria-label="Electron shell model">'+s+'</svg><output>'+shown+' / '+t.z+' electrons highlighted</output>'
 }}
}
function particles(t,stage,tools,touch){
 let temp=0,water=15,manual=false
 tools.innerHTML='<label class="axis">Air °C <input type="range" value="0" min="0" max="35"><b>0</b></label><label class="axis">Starting dew point °C <input type="range" value="15" min="0" max="20"><b>15</b></label><p>Cool the air to the dew point. Below it, some water vapor turns into liquid. Drop counts are illustrative.</p>'
 tools.querySelectorAll('input').forEach((input,i)=>input.oninput=()=>{if(i)water=+input.value;else temp=+input.value;input.nextSibling.textContent=input.value;manual=true;touch()})
 return {paint(p){
  const air=manual?temp:temp+(35-temp)*(1-p),wet=Math.min(28,Math.ceil(Math.max(0,water-air)*2))
  let s='<path d="M25 14V154H335V14" stroke="#79aebe" fill="none" stroke-width="4"/>'
  for(let i=0;i<42;i++){
   let liquid=i<wet,x=liquid?38+10*i:180+136*Math.sin(i*16+6*p),y=liquid?145:76+55*Math.cos(3.6*i+7*p)
   s+='<circle cx="'+x+'" cy="'+y+'" r="'+(liquid?5:3.5)+'" fill="'+(liquid?'#35adff':'#92f9e2')+'"/>'
  }
  stage.innerHTML='<svg viewBox="0 0 360 168">'+s+'</svg><output>'+air.toFixed(1)+' °C · '+(air>water?'Vapor':wet?'Condensation':'Saturated')+'</output>'
 }}
}
export function scene(t,stage,tools,touch,esc){
 if(t.rings)return atomic(t,stage,tools,touch)
 let mode=0,paint,auto=true,previous=0
 const cloud=t.name==='Dew point'||t.name==='Condensation'
 function start(){
  tools.innerHTML='';stage.innerHTML=''
  if(mode===0&&cloud){
   paint=particles(t,stage,tools,touch).paint
  }else{
   const m=models[t.n*2+mode]
   stage.innerHTML='<small>'+esc(m.name)+'</small><canvas width="720" height="348" aria-label="Interactive experiment"></canvas><output></output><div class="axes"></div>'
   const axes=stage.querySelector('.axes')
   axes.innerHTML='<small>'+esc(m.control)+'</small><div class="axis"><button class="minus" aria-label="Decrease first variable">−</button><input type="range" aria-label="'+esc(m.control)+'"><b class="number"></b><button class="plus" aria-label="Increase first variable">+</button></div><small>'+esc(m.B.name)+'</small><div class="axis"><button class="down" aria-label="Decrease second variable">−</button><input id="second" type="range" aria-label="'+esc(m.B.name)+'"><b class="other"></b><button class="up" aria-label="Increase second variable">+</button></div><button class="pinTrial">Pin reading</button><div class="comparison"></div>'
   let syncing=true
   const render=rig(stage,m,m.min,()=>{if(!syncing){auto=false;touch()}})
   syncing=false
   paint=p=>{
    if(auto){
     syncing=true
     const range=stage.querySelector('input')
     range.value=Math.round(m.min+(m.max-m.min)*p);range.oninput()
     syncing=false
    }
    render(p*9000)
   }
   tools.innerHTML='<p>'+esc(m.formula)+'</p>'
  }
  let swap=document.createElement('button');swap.textContent=mode?'‹ First model':'Try second model ›'
  swap.onclick=()=>{mode=1-mode;auto=true;start();touch()};tools.append(swap)
 }
 start()
 return {paint(p){if(p!==previous)auto=true;previous=p;paint(p)},reset(){auto=true;if(cloud)start()}}
}
