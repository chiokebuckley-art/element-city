export const services=['Water','Power','Food','Industry','Environment','Research']
export const projects=[
 ['H','Fuel cells',1,'Hydrogen can store energy for fuel cells.'],
 ['O','Waterworks',0,'Oxygen is part of water. Aeration supports water treatment.'],
 ['C','Greenhouses',2,'Plants use carbon from CO₂ to make sugars.'],
 ['Si','Chip fabrication',5,'Silicon is a semiconductor.'],
 ['Fe','Steel bridges',3,'Iron is the main ingredient in steel.'],
 ['Cu','Grid wiring',1,'Copper conducts electricity well.'],
 ['Li','Grid storage',1,'Lithium ions move between electrodes in rechargeable cells.'],
 ['Ti','Space frames',5,'Titanium alloys offer strength at low mass.'],
 ['N','Crop nutrients',2,'Plants use nitrogen compounds to build proteins.'],
 ['Ca','Water conditioning',0,'Calcium carbonate can help neutralize acidity.'],
 ['Al','Freight fleet',3,'Aluminum alloys reduce structural mass.'],
 ['Mg','Habitat gardens',4,'Chlorophyll contains magnesium.']
]
export const serviceFor=l=>[4,3,0,5,3,3,1,2,1,0][Math.floor(l/20)]
const cap=n=>Math.max(0,Math.min(100,n))
export function init(p){
 p.civic??={pop:120+p.level*3,reserve:[65,67,60,41,74,12],stage:{},policy:0,ticks:0,stock:{},builds:{},records:{},skills:{},recent:[],reviews:{},contracts:[],archive:{}}
 return p.civic
}
export function rates(p){
 const c=init(p),s=c.reserve,boost=Array(6).fill(0)
 projects.forEach(([symbol,,type])=>boost[type]+=c.builds[symbol]||0)
 for(let [i,n] of Object.entries(p.up))boost[serviceFor(+i*20)]+=n*.5
 for(let i=0;i<10;i++)boost[serviceFor(i*20)]+=Math.min(20,Math.max(0,p.level-i*20))*.05+(p.power.includes(i)?.5:0)
 const policy=[[0,0,0,0,0,0],[3,5,3,-2,4,-1],[-1,-2,0,3,-2,1],[-1,-1,-1,0,0,3]][c.policy]
 const demand=Math.min(2,c.pop/600),industry=(boost[3]+s[3]/50)*.45
 return [1-demand,1-demand-industry,1-demand,0,1-industry,.3].map((n,i)=>{
   let rate=n+policy[i]+boost[i]*.66
   if(i===3&&s[1]<25)rate-=4
   if(i===2&&s[0]<25)rate-=3
   if(i===0&&s[4]<25)rate-=2
   if(i===5&&s[1]<25)rate-=2
   if(c.policy===1&&[0,1,2,4].includes(i))rate=Math.max(1,rate)
   return Math.round(rate*10)/10
 })
}
export function tick(p){
 const c=init(p),change=rates(p)
 c.reserve=c.reserve.map((v,i)=>cap(+(v+change[i]).toFixed(1)))
 c.ticks++
 if(Math.min(...c.reserve.slice(0,3))>45)c.pop+=2
 else if(Math.min(...c.reserve.slice(0,3))<20)c.pop=Math.max(30,c.pop-1)
 if(c.reserve[3]>=50&&c.reserve[1]>=25)p.coins+=Math.floor(c.reserve[3]/20)
 if(c.shipping&&c.ticks%2===0){c.stock.Fe=(c.stock.Fe||0)+1;if(c.reserve[1]>=25)p.coins+=8}
 if(c.ticks%3===0&&c.reserve[1]>=25)for(let k in c.builds)c.stock[k]=(c.stock[k]||0)+1
 return c
}
export function deliver(p,l,symbol){
 const c=init(p),i=serviceFor(l)
 c.pop+=3;c.reserve[i]=cap(c.reserve[i]+(l%10===9?18:6))
 c.stock[symbol]=(c.stock[symbol]||0)+2
 if(l%10===9)c.contracts.push(l+1)
 c.reviews[l]={due:Date.now()+86400000,days:1}
}
export const skills=['Vocabulary','Concepts','Mathematics','Experiment','Application','Retention']
export function record(p,l,skill,pass){
 const c=init(p),v=c.skills[skill]??=[0,0]
 v[1]++;if(pass)v[0]++
 if(skill===0)return
 const r=c.records[l]??=[0,0];r[1]++;if(pass)r[0]++
}
export function report(p){
 const c=init(p)
 return '<div class="metrics">'+skills.map((name,i)=>{
  const [hits,n]=c.skills[i]||[0,0]
  return '<div><span>'+name+'</span><b>'+(n?Math.round(100*hits/n)+'%':'—')+'</b><progress max="'+(n||1)+'" value="'+hits+'"></progress><small>'+hits+' / '+n+' checks</small></div>'
 }).join('')+'</div><p>Practice accuracy includes retries. Retention counts delayed reviews only. A dash means no evidence yet.</p>'
}

