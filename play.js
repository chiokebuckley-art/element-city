import {models} from './systems.js'
import {rig} from './rig.js'
import {init,services,projects,serviceFor,rates,tick,deliver,record,report} from './civic.js'
import {districts,sites,eras,lessons} from './course.js'
import {elements as E} from './elements.js'
import {experiment} from './lab.js'
const $=s=>document.querySelector(s),ui=$('#ui'),sheet=$('#sheet'),ls=localStorage,registry='element-city.profiles',key=id=>'rise.v1.'+id,read=(k,d)=>{try{return JSON.parse(ls[k])??d}catch{return d}},esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let reg=read(registry,{version:1,profiles:[],lastProfileId:null}),user,p,world,menu=true,loc=0,timer,failed=false
const field=[
 [['H','H','O'],'H₂O','Water has two hydrogen atoms for each oxygen atom.'],
 [['Si','O','O'],'SiO₂','Quartz has two oxygen atoms per silicon atom in a repeating network.'],
 [['O','O'],'O₂','A molecule of oxygen gas has two oxygen atoms.'],
 [['He'],'He','Helium gas consists of single atoms.'],
 [['C','O','O'],'CO₂','Carbon dioxide has two oxygen atoms bonded to carbon.'],
 [['Fe','Fe','O','O','O'],'Fe₂O₃','Iron(III) oxide has two iron atoms for every three oxygen atoms.'],
 [['Cu'],'Cu','Copper is an element. Its symbol comes from cuprum.'],
 [['N','H','H','H'],'NH₃','Ammonia has three hydrogen atoms bonded to nitrogen.'],
 [['Si'],'Si','Silicon is used in many computer chips.'],
 [['C','H','H','H','H'],'CH₄','Methane has four hydrogen atoms around one carbon.']
]
const fresh=()=>({samples:{},hoops:[],power:[],level:0,coins:0,xp:0,stars:{},treasure:[],ore:[],up:{},log:{},time:0,experiments:0,days:[],look:['#ff643d','#c7814c','#254573','#fff2cd']})
function load(u){user=u;loc=0;p={...fresh(),...read(key(u?.id),{})}
 init(p);if(u){let city=read('element-city.save.'+u.id,{});for(let s of city.discoveredElements||[])if(E.some(e=>e[1]===s))p.stars[s]??=0;save()}}
function save(){if(!user||failed)return;try{ls[key(user.id)]=JSON.stringify(p)}catch{failed=true;alert('Storage full. Progress cannot be saved.')}}
load(reg.profiles.find(u=>u.id===reg.lastProfileId))
let actions={},n=0
function btn(label,fn,cls=''){let id=++n;actions[id]=fn;return '<button class="'+cls+'" data-act="'+id+'">'+label+'</button>'}
function toast(t){clearTimeout(timer);$('#toast').textContent=t;timer=setTimeout(()=>$('#toast').textContent='',2800)}
function close(){for(const b of sheet.querySelectorAll('[data-act]'))delete actions[b.dataset.act];sheet.close();sheet.innerHTML='';window.speechSynthesis?.cancel()}
function panel(tag,title,body){
 for(let b of sheet.querySelectorAll('[data-act]'))delete actions[b.dataset.act]
 window.speechSynthesis?.cancel()
 sheet.innerHTML='<div class="row"><small>'+tag+'</small>'+btn('✕',close)+'</div><h2>'+title+'</h2>'+body
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0}
document.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(b)actions[b.dataset.act]?.()})
sheet.oncancel=()=>close()
function speak(){if(!window.speechSynthesis)return alert('Read aloud is unavailable here.');speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(sheet.innerText))}
const rows=body=>'<div class="stack">'+body+'</div>',pair=body=>'<div class="grid">'+body+'</div>',note=s=>'<div class="panel">'+s+'</div>',name=()=>esc(user?.name||'Choose player'),zone=()=>Math.min(9,Math.floor(p.level/20)),era=()=>eras[Math.min(7,Math.floor(p.level/25))],count=()=>Object.keys(p.stars).length
function home(){for(let b of ui.querySelectorAll('[data-act]'))delete actions[b.dataset.act];close();menu=true;world?.update(p,true);ui.className='home'
 ui.innerHTML='<header><div class="brand">⚛ &nbsp; BUCKLEY LABS</div>'+btn('◉ '+name(),()=>profiles(home))+'</header><section class="hero"><div class="tag">The rise of civilization</div><h1>Element <br><span>City</span></h1><p>'+(p.level?era()+' · '+p.level+' of 200 levels complete':'Run experiments. Repair ten islands. Take your city into orbit.')+'</p>'+rows(btn('▶ &nbsp; '+(p.level?'Continue adventure':'Play adventure'),()=>enter(adventure),'primary'))+pair(btn('🏙 City & Build',()=>enter(dashboard))+btn('⚗ Free Lab',()=>enter(lab)))+rows(btn('Explore 200 experiments',()=>gallery()))+'</section><footer>'+btn('▣ Parents',pin)+btn('⚓ Cargo trial',()=>quest(31,true))+'</footer>'}
function enter(fn){if(!user)return profiles(fn);fn()}
function builder(){location.href='./builder.html'}
function profiles(next){panel('On this device','Who’s playing?',rows(reg.profiles.map(u=>btn('◉ '+esc(u.name)+' <small>'+read(key(u.id),fresh()).level+'/200</small>',()=>choose(u,next),'left')).join(''))+'<input class="wide" id="nickname" maxlength="32" placeholder="New scientist’s nickname" aria-label="Nickname">'+rows(btn('Create player',()=>{let name=$('#nickname').value.trim();if(!name)return $('#nickname').focus();let u={id:'p-'+crypto.randomUUID().slice(0,8),name,createdAt:Date.now()};reg.profiles.push(u);choose(u,next)},'primary'))+'<small>Progress stays in this browser</small>')}
function choose(u,next){reg.lastProfileId=u.id;ls[registry]=JSON.stringify(reg);load(u);home();next()}
function adventure(i=zone()){close();menu=false;loc=i;world?.update(p);world?.go(i);hud();if(!p.taught&&p.level===0){p.taught=true;save();panel('Your companion • Pip','Welcome, '+name()+'!',note('Tap the gold mission to pack a sample, run an experiment and solve a city problem. Drag the left stick to walk. Swipe the scenery to look around. Follow the arrow and press Collect beside each floating atom.')+'<p>Find two H atoms and one O. Bring them to the glowing pad to switch on the fountain.</p>'+rows(btn('Start level 1',()=>quest(0),'primary')+btn('Start exploring',close)+btn('🔊 Read aloud',speak)))}}
function controls(){
 panel('Field guide','How to play',note('Walk with the stick or WASD. Drag the scenery to turn and tilt the camera. Tap View to cycle through overhead, first-person and chase cameras. Enter a tower from the field or the City menu. In the workshop, pick up the sample, turn it and take it to the bench. Tap the ground to walk there.')+note('The arrow points to your next atom. Tap the compass to turn toward it. Move close and press Collect. Take the complete set to the cyan pad and press Activate.')+note('Jump through gold hoops behind the tower for coins. Mine blue crystals, open chests and talk to keepers. Walk into the sea to pilot a skiff.')+'<p>Keyboard • E to interact, Space to jump, Shift to run, Q and R to turn.</p>'+rows(btn('Back to the island',close,'primary')+btn('Read aloud',speak)))}
function hud(){if(menu)return;for(let b of ui.querySelectorAll('[data-act]'))delete actions[b.dataset.act];ui.className=world?'playing':'basic';let l=p.level
 ui.innerHTML='<header>'+btn('⌂ '+name(),home)+'<div class="pill" id="score">⭐ '+p.xp+' &nbsp; 🪙 '+p.coins+'</div>'+btn('☀',()=>toast(world?.weather()||'Map mode'))+btn('?',controls)+'</header><div class="mission">'+btn(l===200?'🏆 Civilization complete':'<small>'+(l%10===9?'EMERGENCY ':'LEVEL ')+(l+1)+'</small>'+lessons[l>>1][0]+' ›',()=>l===200?journal():quest(l),'primary')+'</div><div style="flex:1"></div><nav>'+[['🗺','Map',map],['⚗','Lab',lab],['⚛','Cards',cards],['📖','Journal',journal],['🏗','City',dashboard],['🎒','Gear',gear]].map(([a,b,f])=>btn('<i>'+a+'</i>'+b,f,'dark')).join('')+'</nav>'}
function interior(i){
 if(!world)return levels(i)
 adventure(i)
 close();world.inside(i);toast('Pick up the glowing sample on the left.')
}
function hit(type,i,j){
 if(type==='workbench'){
  if(!city().rooms)city().rooms={}
  let first=!city().rooms[i],sym=symbolAt(i*20)
  if(first){city().rooms[i]=1;city().stock[sym]=(city().stock[sym]||0)+1;p.stars[sym]??=0;save()}
  return panel(sites[i],'Sample delivered',note((first?'+1 '+sym+' credit. ':'')+'The bench is ready.')+rows(btn('Start mission',()=>quest(Math.min(p.level,i*20+19)),'primary')+btn('District experiments',()=>gallery(i))+btn('Exit workshop',()=>adventure(i))))
 }

 if(type==='arrive'){if(i>=0){if(i===10||i<=zone())loc=i;toast(districts[i]||era())}return}
 if(i>zone())return toast('Unlock at level '+(i*20+1));loc=i
 function grant(msg,xp,coins){p.coins+=coins;p.xp+=xp;save();world?.burst();world?.update(p);hud();toast(msg);navigator.vibrate?.(24)}
 let [list,formula,info]=field[i],bag=p.samples[i]??=[]
 if(type==='atom'){if(bag.includes(j))return;bag.push(j);let symbol=list[j];p.stars[symbol]??=0;city().stock[symbol]=(city().stock[symbol]||0)+1;return grant(symbol+' collected  •  +10 XP',10,5)}
 if(type==='dock'){if(p.power.includes(i))return lab();if(bag.length<list.length)return toast('Find '+list.filter((_,k)=>!bag.includes(k)).join(' + ')+' first')
 p.power.push(i);grant('Fountain online!  +150 coins',100,150);return panel('Station online • '+districts[i],formula+' model complete',note(info)+'<p>You earned 100 XP and 150 coins. Look behind the tower for three jump rings.</p>'+rows(btn('Keep exploring',close,'primary')+btn('Read aloud',speak)))}
 if(type==='ring'){if(!p.hoops.includes(j)){p.hoops.push(j);grant('Hoop '+(p.hoops.length)+' • +25 coins',10,25)}return}
 if(type==='keeper')return panel(districts[i],['Fern','Jade','Brook','Nova','Basil','Ash','Ray','Ivy','Chip','Luna'][i]+' • Island keeper',note(p.power.includes(i)?'Our fountain is running! Jump through the rings behind the tower. You’ve cleared '+p.hoops.filter(x=>Math.floor(x/3)===i).length+' of 3.':'Build a model of '+formula+'. Find '+list.join(' + ')+'. Bring them to the cyan pad beside me.')+rows(btn('Explore',close,'primary')+btn('Read aloud',speak)+btn('Island lessons',()=>levels(i))))
 hud()
 if(type==='ore'){if(p.ore.includes(i))return;p.ore.push(i);let e=E[[5,13,7,1,16,25,28,6,31,21][i]];p.stars[e[1]]??=0;city().stock[e[1]]=(city().stock[e[1]]||0)+1;p.coins+=30;save();world?.update(p);hud();return panel('Sample collected • +30 coins',e[2],note(['Carbon forms the framework of plant sugars.','Quartz contains silicon and oxygen.','Oxygen is part of every water molecule.','Helium has two protons.','Chloride ions contain chlorine nuclei.','Iron is a key ingredient in steel.','Copper carries current in wires.','Plants need nitrogen to build proteins.','Germanium is a semiconductor.','Titanium alloys are used in spacecraft.'][i])+rows(btn('Inspect sample',()=>card(e),'primary')))}
 if(type==='chest'){if(p.treasure.includes(i))return;p.treasure.push(i);p.coins+=50;let e=discover();save();world?.update(p);hud();return panel('Hidden treasure','+50 coins',note(e?'New discovery • '+e[2]:'Your collection is complete!')+rows(btn('Open collection',cards)))}
 panel(districts[i],sites[i],note('Keeper '+['Fern','Jade','Brook','Nova','Basil','Ash','Ray','Ivy','Chip','Luna'][i]+' • '+lessons[i*10][1])+rows(btn(world?'Enter '+world.roomName(i):'District missions',()=>interior(i),'primary')+btn('Explore levels',()=>levels(i))+btn('Visit laboratory',lab)+btn('Construction',build)))}
function map(){panel('Travel • '+era(),'Island atlas',pair(btn('Aerial view',()=>{close();world?.map()})+btn('Central city',()=>adventure(10)))+rows(districts.map((d,i)=>btn((i>zone()?'🔒 ':'')+d+'<small>'+(20*i+1)+'–'+(20*i+20)+'</small>',()=>levels(i),'left')).join('')))}
function levels(i){if(i>zone())return panel('Locked',districts[i],note('Complete level '+20*i+' to open this island.')+rows(btn('Back to atlas',map)))
 panel('Island '+(i+1),districts[i],pair(btn('Travel here',()=>adventure(i),'primary')+btn('Meet keeper',()=>hit('site',i)))+(!world?btn('Find chest',()=>hit('chest',i)):'')+rows(Array.from({length:20},(_,j)=>{let l=i*20+j;return btn((l<p.level?'✓ ':l>p.level?'🔒 ':'▶ ')+(l+1)+' · '+models[l].name+' '+(j%10===9?'👑':''),()=>{if(l<=p.level)quest(l)},'left')}).join('')))}
function discover(){let e=E.find(e=>!(e[1] in p.stars));if(e)p.stars[e[1]]=0;return e}
function answers(topic,q,a,b,why,next,again){
 let opts=[a,b];if(Math.random()<.5)opts.reverse()
 return '<h3>'+q+'</h3>'+rows(opts.map(x=>btn(x,()=>{if(E.some(e=>e[2]===topic))record(p,Math.max(0,Math.min(199,p.level)),0,x===a);let s=p.log[topic]??=[0,0];s[1]++;if(x===a)s[0]++;save();if(x===a)next();else panel('Pip’s hint','Try another way',note(why)+rows(btn('Try again',again,'primary')+btn('🔊 Read aloud',speak))) })).join('')+btn('🔊 Read aloud',speak,'dark'))}
const events=[
 'Restore the forest intake','Rescue the flooded trail','Recover the lost ore shipment','Reopen the crystal mine',
 'Clear the treatment line','Stop a salt buildup','Repair the ion gate','Restore the observatory',
 'Correct a polarity sensor','Contain the leaking chamber','Restart the assembly line','Recover a lost production batch',
 'Restore turbine output','Bring the grid back online','Repair greenhouse feed lines','Rebuild the growing beds',
 'Restart the chip foundry','Restore emergency batteries','Repair the orbital feed loop','Make the colony self-sufficient'
]
const guides=['Fern','Jade','Brook','Nova','Basil','Ash','Ray','Ivy','Chip','Luna']
const formulas={
 11:['Compare an unknown mass with known masses.','4 g + 7 g'],12:['3 × 10','50 ÷ 10'],13:['0.5 × 1,000','2 × 750 ÷ 1,000'],14:['2 × 3 × 1','2 × 2 × 2'],15:['28 − 20','30 + 12'],16:['12 ÷ 4','3 × 5'],17:['Compare each density with 1 g/cm³.','12 ÷ 10, then compare with 1.'],18:['25 − 10','5 − (−5)'],
 21:['Read the subscript.','2 + 1'],23:['Read the number after O.','6 + 12 + 6'],24:['3 × 2','2 × (1 + 2)'],
 28:['10 ÷ 2','4 × 3'],29:['8 ÷ 2','Keep solute mass fixed.'],30:['40 − 30','30 × 2'],
 33:['6 + 8','12 − 6'],34:['11 − 10','8 − 10'],36:['Fill the first shell with two.','8 − 2'],41:['1 × 2','4 ÷ 2'],42:['Match opposite signs.','2 ÷ 1'],43:['2 × (+3)','Find equal multiples of 3 and 2.'],47:['Count the 4 H atoms in groups of two.','6 ÷ 2'],50:['5 + 7','Count what leaves the boundary.'],
 51:['2 × 6.02 × 10²³','0.5 × 6.02 × 10²³'],52:['2 × 1 + 16','12 + 2 × 16'],53:['36 ÷ 18','3 × 44'],54:['2 × (2 ÷ 1)','9 × (2 ÷ 3)'],55:['Compare 4 ÷ 2 and 5 ÷ 1.','5 − (4 ÷ 2)'],56:['8 ÷ 10 × 100','0.75 × 20'],57:['0.5 ÷ (250 ÷ 1,000)','3 × 0.2'],58:['1 × 4 ÷ 2','100 × 3 ÷ 1'],59:['5 ÷ 50 × 100','80 × 0.25'],60:['Divide both counts by 2.','Divide all counts by 6.'],
 61:['2 × 4 × 5','Temperature rise = heat ÷ (mass × specific heat).'],62:['27 + 273','310 − 300'],63:['Compare old volume to half that volume.','3 × 2 ÷ 6'],65:['50 + 20','40 − 60'],67:['5 − 8','Direction and speed are separate questions.'],69:['Lower pH means higher activity.','10 raised to (5 − 3)'],70:['Track the electron loss.','2 × 2'],71:['4 − 0','Count shared pairs in a double bond.'],72:['2 × 3 + 2','Test H = 2C + 2.'],73:['2 × 2','2 × 6'],80:['Look for the backbone.','100 × 2'],
 81:['12 ÷ 3','2 × 5'],82:['3 × 4','20 ÷ 5'],83:['6 ÷ 3','Voltage stays constant. Divide by twice the resistance.'],84:['5 × 2','10 × 6'],87:['5 − 4','Follow the extra negative charge.'],89:['20 ÷ 100 × 100','0.25 × 200'],90:['10 × 4','60 ÷ 15'],
 91:['9 − 6','Set accumulation to zero.'],92:['10 × 0.20','100 × (10 × 0.20) ÷ (10 + 10)'],93:['Splitting preserves the fraction.','80 × (1 − 0.25)'],94:['40 + 10','90 − 60'],95:['100 × (100 − 25) ÷ 100','50 × (1 − 0.60)'],96:['100 ÷ 5','Volume ÷ twice the original flow.'],97:['2 × 4 × 5','Duty scales with temperature rise.'],99:['2 × 2','Area factor ÷ volume factor = 2² ÷ 2³.'],100:['100 × (1 − 0.90)','200 × (1 − 0.95)']
}
const city=()=>init(p)
const symbolAt=l=>projects[[1,4,9,0,2,10,5,8,3,7][Math.floor(l/20)]][0]
function stock(e){
 const c=city(),sym=e[1],pr=projects.find(v=>v[0]===sym),tier=c.archive[sym]||0
 return note('<b>'+sym+' · '+(c.stock[sym]||0)+' sample credits</b><p>'+(pr?pr[3]:'A virtual reference specimen. Compare its shell pattern with other '+e[5].toLowerCase()+'.')+'</p>Research '+tier+'/3 · Survey → Compare → Archive')+rows(
 (tier<3?btn(tier>(p.stars[sym]||0)?'Earn another star first':'Study '+sym+' • +1 credit',()=>{
 if(tier>(p.stars[sym]||0)){return panel('Research path','Earn the next star',note('Open the card and choose Earn star below the model.')+rows(btn('Back to card',()=>card(e))))}
 c.stock[sym]=(c.stock[sym]||0)+1;c.archive[sym]=tier+1;c.reserve[5]=Math.min(100,c.reserve[5]+2);save();card(e)
 }):'')+((c.stock[sym]||0)>0?btn('Fund research • 1 credit',()=>{
 if(!(c.stock[sym]>0))return
 c.stock[sym]--;c.reserve[5]=Math.min(100,c.reserve[5]+5);p.coins+=15;save();hud();card(e)
 }):'')+btn('Research & construction',research))
}
function research(){
 const c=city()
 panel('City workshop • virtual supplies','Research & construction',note('Each project needs one sample credit per tier. Study cards or collect mission supplies. Tier 2 needs tier 1 and one card star. Tier 3 needs two stars. Every three city shifts, powered projects supply one credit.')+
 projects.map(([sym,title,type,why])=>{
 let n=c.builds[sym]||0,credits=c.stock[sym]||0,price=n+1
 return '<details><summary>'+sym+' · '+title+' · '+n+'/3</summary><p>'+why+' Boosts '+services[type]+'.</p>'+credits+' credits · '+(p.stars[sym]||0)+' stars'+rows(btn('Inspect '+sym,()=>card(E.find(e=>e[1]===sym)))+(n<3?btn('Build tier '+price+' • '+price+' credits',()=>{
 if(credits<price||(p.stars[sym]||0)<n)return panel('Blueprint','More research needed',note('Collect '+price+' '+sym+' credits and earn '+n+' card stars.')+rows(btn('Study '+sym,()=>card(E.find(e=>e[1]===sym)))+btn('Back',research)))
 c.stock[sym]-=price;c.builds[sym]=price;save();world?.update(p,menu)
 panel('Construction complete',title,note('Tier '+price+' raises '+services[type].toLowerCase()+' production. Watch your new tower rise in the central city.')+rows(btn('Visit construction site',()=>adventure(10),'primary')+btn('City status',dashboard)))
 },'primary'):''))+'</details>'
 }).join('')+rows(btn('City status',dashboard)+btn('All 118 research cards',cards)))
}
function dashboard(){
 const c=city(),policies=['Balanced','Conservation','Manufacturing','Research']
 panel('Shift <span id="shiftNum">'+c.ticks+'</span> · '+era(),'City operations','<div id="live"></div><h3>Choose a priority</h3>'+pair(policies.map((a,i)=>btn((i===c.policy?'✓ ':'')+a,()=>{c.policy=i;save();dashboard()},i===c.policy?'dark':'')).join(''))+note('One shift runs every minute of active play. Industry uses power and affects the environment. Below 25 power, factories slow. Low water hurts food production. Conservation restores supplies at the expense of output.')+rows(btn('Run one shift',()=>{advance();dashboard()})+btn('Research & construction',research,'primary')+btn('Walk inside '+sites[Math.min(zone(),loc)],()=>interior(Math.min(zone(),loc)))+btn('Island buildings',build)+btn('Original City Builder',builder)+btn('Skills & review',skillsPage)))
 updateLive()
}
function updateLive(){
 if(!$('#live'))return
 if($('#shiftNum'))$('#shiftNum').textContent=city().ticks
 const c=city(),change=rates(p)
 $('#live').innerHTML=note('Population '+c.pop+' · '+c.contracts.length+' emergencies resolved · '+p.coins+' coins'+(c.shipping?' · Iron freight online':''))+'<div class="metrics">'+services.map((a,i)=>'<div><b>'+a+' '+Math.round(c.reserve[i])+'%</b><progress max="100" value="'+c.reserve[i]+'"></progress><span>'+(change[i]>=0?'+':'')+change[i]+' / shift</span></div>').join('')+'</div><p>'+ (c.reserve[1]<25?'⚡ Blackout risk. Select conservation or upgrade wiring.':c.reserve[0]<25?'Water shortage. Restore waterworks.':'Next shift forecast shown above.')+'</p>'
}
function advance(){tick(p);save();updateLive();if($('#score'))$('#score').textContent='⭐ '+p.xp+' · 🪙 '+p.coins}
function skillsPage(){
 const c=city(),weak=Object.entries(c.records).filter(([,v])=>v[0]<v[1]).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).slice(0,4)
 const due=Object.keys(c.reviews).filter(l=>c.reviews[l].due<=Date.now())
 panel('Field journal · '+name(),'Scientific skills',report(p)+rows((due.length?btn('Memory review • '+due.length,()=>recall(+due[0]),'primary'):'<p>First memory check unlocks one day after a new level.</p>')+weak.map(([l])=>btn('Revisit '+(+l+1)+' · '+lessons[l>>1][0],()=>quest(+l))).join('')+btn('City operations',dashboard))+c.recent.map(r=>note(esc(r))).join(''))
}
function recall(l){
 const row=lessons[l>>1],k=l%2?5:2,rev=city().reviews[l]
 panel('Memory check',row[0],'<p>'+row[k]+'</p>'+rows([1,2].sort(()=>Math.random()-.5).map(i=>btn(row[k+i],()=>{
 record(p,l,5,i===1);rev.days=i===1?Math.min(30,rev.days*2):1;rev.due=Date.now()+86400000*rev.days;save()
 panel('Review',i===1?'You remembered!':'Try this again tomorrow',note(row[1])+rows(btn('Back',skillsPage)))
 })).join('')))
}

function tour(i){
 if(!world)return toast('3D still loading or unavailable on this device.')
 close()
 for(let b of ui.querySelectorAll('[data-act]'))delete actions[b.dataset.act]
 world.update(p,true);world.inside(i)
 ui.className='tour'
 ui.innerHTML='<header>'+btn('Home',home)+'<div class="pill">'+districts[i]+'</div></header><section><h2>'+world.roomName(i)+'</h2>'+pair(btn('← Previous',()=>tour((i+9)%10))+btn('Next lab →',()=>tour((i+1)%10)))+rows(btn('Try these 20 experiments',()=>gallery(i),'primary'))+'</section>'
}
function gallery(i){
 if(i===undefined)return panel('Free practice','200 experiments',note('Pick a district. Practice leaves campaign progress unchanged.')+rows(districts.map((name,j)=>btn(name,()=>gallery(j))).join('')))
 panel('Free practice',districts[i],pair(btn('All districts',()=>gallery())+(menu?btn('Preview 3D lab',()=>tour(i),'primary'):(i<=zone()?btn('Enter lab',()=>interior(i)):'')))+rows(models.slice(20*i,20*i+20).map((m,j)=>btn((20*i+j+1)+' · '+m.name,()=>quest(20*i+j,'practice'),'left')).join('')))
}
function quest(l,preview=false){
 if(!preview&&(!user||!Number.isInteger(l)||l>p.level||l<0||l>=200))return
 const c=city(),i=Math.floor(l/20),id=l>>1,mode=l%2,lesson=lessons[id],m=models[l],boss=l%10===9
 const sym=symbolAt(l),tag=districts[i]+' · '+(l+1)+'/200',event=events[Math.floor(l/10)]
 const current=preview?{step:preview===true?5:4,failures:0}:(c.stage[l]??={step:0,failures:0})
 const move=step=>{current.step=step;save();resume()}
 const hint=(model=m)=>model.formula||lessons[models.indexOf(model)>>1][1]
 const mission=boss?event:m.name
 function resume(){
   if(current.step===0)return briefing()
   if(current.step===1)return bench(m,'explore')
   if(current.step===2)return teach()
   if(current.step===3)return verify()
   if(current.step===4)return bench(m,'apply')
   if(current.step===5)return bench(null,'ship')
   if(current.step>=6)return bench(models[emergency()[current.step-6][0]*2+emergency()[current.step-6][1]],'repair')
 }
 function briefing(){
  const part=projects.find(a=>a[0]===sym)
  panel(tag,mission,'<div class="dispatch"><small>'+guides[i]+' • '+sites[i]+'</small><h3>'+lesson[0]+'</h3>'+(boss?'Emergency! Restore three linked controls before the district can reopen.':'Help the crew '+(mode?'commission':'test')+' the '+m.name.toLowerCase()+'. Your work supplies '+services[serviceFor(l)].toLowerCase()+' for the city.')+'</div>'+
   note('<b>Field kit · '+sym+'</b><p>'+part[3]+'</p>Bring a reference sample to the bench. The sample stays in your collection.')+
   rows(btn((p.stars[sym]===undefined?'Collect ':'Pack ')+sym+' & enter lab',()=>{
    p.stars[sym]??=0;move(1)
   },'primary')+btn('Read aloud',speak)+btn('Explore this island',()=>adventure(i))+btn(world?'Walk into '+world.roomName(i):'District missions',()=>interior(i))))
 }
 function emergency(){
   const k=Math.floor(l/10)
   // Cross-topic repairs. The third task is the current district's final commissioning test.
   const pairs=[[3,2],[8,5],[10,13],[15,16],[3,25],[27,28],[30,33],[35,38],[41,42],[46,49],[52,53],[55,57],[60,62],[64,67],[70,72],[75,77],[81,83],[86,88],[90,91],[95,96]][k]
   return [[pairs[0],0],[pairs[1],1]]
 }
 function bench(model,kind){
   let ship=kind==='ship',explore=kind==='explore',repair=kind==='repair'
   const test=ship?{min:0,max:10,name:'Iron freight',control:'Cargo · tonnes',formula:'Draft = total mass ÷ (water density × length × width). Fresh water is 1 tonne/m³. The hull weighs 4 tonnes and is 4 m long. Design draft limit is 1 m.'}:model
   let target=ship?8:test.tx,goal=ship?'Carry 8,000 kg at 1 m draft or less.':test.goal
   let start=ship?0:test.start
   let setting=start,w=2,result,seen=false
   const heading=ship?'Harbor crossing':repair?event:test.name
   const counter=preview?'Practice • no progress changes':explore?'1 · Experiment':repair?'Emergency '+(current.step-5)+' / 3':boss?'Emergency 3 / 3':'3 · Apply'
   panel(counter+' · Level '+(l+1),heading,
    '<div class="brief">'+(ship?'':esc(test.job)+'.<br>')+(explore?'Drag sideways to change the first setting, up or down for the second. Try changing one at a time.':(repair?test.name+' · ':'')+'<b>Target</b> '+esc(goal))+'</div>'+
    '<div class="instrument" id="rig"><canvas width="720" height="348" aria-label="'+esc(test.name)+' model. Swipe sideways to adjust."></canvas><output aria-live="polite"></output><div class="row"><label for="control">'+(ship?'':'A · ')+test.control+'</label><b class="number"></b></div><div class="dial"><button class="minus" aria-label="Decrease">−</button><input id="control" type="range"><button class="plus" aria-label="Increase">+</button></div>'+
    (ship?'<button class="wider">Change hull width · <span class="width"></span></button>':'<div class="row"><label for="second">B · '+esc(test.B.name)+'</label><b class="other"></b></div><div class="dial"><button class="down" aria-label="Decrease '+esc(test.B.name)+'">−</button><input type="range" id="second"><button class="up" aria-label="Increase '+esc(test.B.name)+'">+</button></div><button class="pinTrial">Pin reading</button><div class="comparison"></div>')+'</div>'+
    '<div role="status" id="labHint">Adjust one setting to begin.</div>'+
    '<div class="stack"><button class="primary" id="run" disabled>'+(explore?'Record trial & learn':ship?'Launch cargo ship':repair?'Test repair':'Run field test')+'</button></div>'+
    (explore?'':note('<small>Field guide</small><p>'+esc(ship?test.formula:hint(test))+'</p>'))+
    pair(btn('Pip • Help',()=>pip(test,ship))+btn('Read aloud',speak))+
    (explore||preview?'':rows(btn('Review the science',()=>move(2)))))
   const run=$('#run')
   rig($('#rig'),test,start,(x,out,width)=>{
    setting=x;result=out;w=width;seen=seen||x!==start||(!ship&&width!==test.B.min)
    run.disabled=!seen
    $('#labHint').textContent=seen?(explore?'Compare with the start · '+test.measure(start,test.B.min):'Check the result against your target.'):'Adjust one setting to begin.'
   },ship)
   run.onclick=()=>{
    if(!seen)return
    const log=test.name+' · '+test.control+' '+(ship?setting+' · width '+w+' m':test.label(setting,w))+' → '+result
    if(!preview){p.experiments++;p.last=log;c.recent.unshift(log);c.recent.length=Math.min(8,c.recent.length)}
    if(explore){current.trial=log;current.start=test.control+' '+test.label(start,test.B.min)+' → '+test.measure(start,test.B.min);return move(2)}
    let ok=ship?setting===8&&4+setting<=4*w:result===goal
    if(!preview)record(p,l,repair||ship||mode?4:3,ok)
    if(!ok){
     current.failures++;if(!preview)save()
     $('#labHint').textContent=ship?(setting!==8?'One tonne equals 1,000 kg. Match the shipment exactly.':'The draft is too deep. Widen the hull.'):(current.failures>1?'Try '+test.control+' '+test.label(test.tx,test.ty)+'.':w!==test.ty?'Try changing '+test.B.name+' and watch the reading.':'Hold '+test.B.name+' steady and adjust '+test.control+'.')
     return
    }
    if(preview==='practice')return panel('Practice complete',test.name,note(esc(log))+'<p>'+esc(test.formula)+'</p>'+rows(btn('Try again',()=>quest(l,'practice'))+btn('More experiments',()=>gallery(i),'primary')))
    if(preview)return panel('Harbor training','Cargo delivered!',note('Eight tonnes of iron plus the four-tonne hull displace 12 m³ of fresh water. With your '+w+' m width the draft is '+(12/(4*w)).toFixed(2)+' m. Play level 32 to put the route into service.')+rows(btn('Try again',()=>quest(31,true))+btn('Back to city',close,'primary')))
    if(repair)return move(current.step===6?7:4)
    if(!ship&&l===31)return move(5)
    if(l===31)c.shipping=true
    delete c.stage[l];reward(l)
   }
 }
 function pip(test=m,ship=false){
  let row=ship?lesson:lessons[models.indexOf(test)>>1],equation=ship?test.formula:hint(test)
  let example=ship?'Try a 2 t load on a 2 m wide hull. (4 + 2) ÷ (1 × 4 × 2) = 0.75 m.':!$('#rig')&&test===m&&formulas[id+1]?formulas[id+1][mode]:'Try '+test.control+' '+test.label(test.max,test.B.max)+' for a reading of '+test.measure(test.max,test.B.max)+'.'
  let content=$('#labHint')||$('#pipText')
  if(!content)return
  content.innerHTML='<div class="panel guide"><b>Pip · '+(current.failures?'Let’s slow down':'Your field guide')+'</b>'+
   [['Show me',ship?'Load crates. Change the width and watch the black line.':'Move '+test.control+' with '+test.B.name+' at '+(test.B.labels?.[test.B.min]??test.B.min)+'. Move from '+(test.labels?.[test.min]??test.min)+' to '+(test.labels?.[test.max]??test.max)+'. The reading changes from '+test.measure(test.min)+' to '+test.measure(test.max)+'.'],
    ['Teach me',ship?'A wider hull displaces more water for each meter it sinks.':row[1]],['Formula & meaning',equation],['Walk me through it',example]].map(([title,copy],j)=>'<details '+(j===(current.failures?3:0)?'open':'')+'><summary>'+title+'</summary><p>'+esc(copy)+'</p></details>').join('')+($('#rig')?'<button id="demonstrate">Run demo</button> ':'')+'<button id="dismiss">Let me try</button></div>'
   $('#dismiss').onclick=()=>content.innerHTML=''
   if($('#demonstrate'))$('#demonstrate').onclick=()=>{
    const slider=$('#control'),original=slider.value
    for(let j=0;j<=6;j++)setTimeout(()=>{
      if(!slider.isConnected)return
      slider.value=j===6?original:Math.round(test.min+(test.max-test.min)*j/5)
      slider.oninput()
    },j*380)
   }
 }
 function teach(){
   panel('2 · Learn from your trial',lesson[0],'<div class="dispatch"><small>At the start</small><p>'+esc(current.start)+'</p><small>Your trial</small><p>'+esc(current.trial)+'</p></div>'+note(lesson[1])+(m.formula?'<div class="equation">'+esc(m.formula)+'</div>':'')+
    '<div id="pipText"></div>'+rows(btn('Try the calculation or decision',()=>move(3),'primary')+btn('Repeat experiment',()=>move(1)))+pair(btn('Pip • Help',()=>pip())+btn('Read aloud',speak)))
 }
 function verify(){
  let k=mode?5:2,q=lesson[k],a=lesson[k+1],b=lesson[k+2]
  const number=a.match(/^([+−-]?\d+(?:\.\d+)?)(?: (g|cm³|°C|M|L|J|kW|W|A|Wh|h|kg\/h|kg\/day|kJ|atm|electrons)|(%))?$/)
  const substitution=formulas[id+1]?.[mode]
  function check(ok){
   let log=p.log[lesson[0]]??=[0,0];log[1]++;if(ok)log[0]++
   record(p,l,number||substitution?2:mode?4:1,ok)
   if(!ok){current.failures++;save();$('#feedback').textContent='Try again. '+lesson[1];pip();return}
   move(boss?6:4)
  }
  let controls=number?'<form id="solution"><label>Answer '+(number[2]||number[3]||'')+'</label><input class="wide" id="num" inputmode="'+(/[−-]/.test(number[1])?'text':'decimal')+'" required aria-label="Answer" placeholder="Number only"><button class="primary wide">Test answer</button></form>':rows([a,b].sort(()=>Math.random()-.5).map(x=>btn(esc(x),()=>check(x===a))).join(''))
  panel(tag,lesson[0],'<h3>'+esc(q)+'</h3>'+note(esc(lesson[1]))+(m.formula?'<div class="equation">'+esc('Lab rule · '+m.formula)+'</div>':'')+(substitution?'<p><small>Set it up</small><br>'+esc(substitution)+'</p>':'')+controls+'<div role="status" id="feedback"></div><div id="pipText"></div>'+pair(btn('Pip • Help',()=>pip())+btn('Read aloud',speak))+rows(btn('Back to my trial',()=>move(2))))
  if(number)$('#solution').onsubmit=e=>{e.preventDefault();let value=$('#num').value.trim().replace('−','-');if(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(value))return $('#feedback').textContent='Enter a number without the units.';check(+value===Number(number[1].replace('−','-')))}
 }
 resume()
}

function reward(l){let first=l===p.level,e,boss=l%10===9
 if(first){deliver(p,l,symbolAt(l));p.level++;if(p.level%20===0&&p.level<200){loc=zone();world?.go(loc)}p.xp+=boss?300:150;p.coins+=boss?200:100;e=discover();save();world?.update(p,menu);hud()}
 panel('✓ '+(first?'Level cleared':'Practice complete'),l===199?'Space civilization founded!':l===6?'The pond is restored!':boss?'Emergency resolved!':'Great work!',note(lessons[l>>1][1])+(first?note('City delivery · +2 '+symbolAt(l)+' credits · '+services[serviceFor(l)]+' +'+(boss?18:6)+' up to capacity. '+(l===31?'Iron freight now runs between islands.':'')):'')+(first?'<p>+'+(boss?300:150)+' XP &nbsp; 🪙 +'+(boss?200:100)+(e?' &nbsp; ⚛ '+e[2]:'')+'</p>'+(p.level%25===0?note('Era • '+era()):'')+(p.level%20===0&&l<199?note('Unlocked • '+districts[zone()]):''):'')+rows((p.level<200?btn('Next level',()=>quest(p.level),'primary'):'')+btn('City operations',dashboard)+btn('Return to island',()=>adventure())+(e?btn('Inspect '+e[2],()=>card(e)):'')))}
function build(){let i=Math.min(loc,zone()),lv=p.up[i]||0,cost=(lv+1)*100
 panel(era()+' • 🪙 '+p.coins,'City workshop',note(sites[i]+' • Tier '+(lv+1)+'<p>'+Math.min(16,1+Math.floor(p.level/12))+' central buildings • '+(p.level>=i*20+7?'Fountain running':'Fountain at level '+(i*20+7))+'</p>')+rows((lv<4?btn('Upgrade tower • 🪙 '+cost,()=>{if(p.coins<cost)return panel('Workshop','Earn more coins',note('Solve a mission or find treasure.'));p.coins-=cost;p.up[i]=lv+1;save();adventure(i)},'primary'):'')+btn('Enter '+sites[i],()=>interior(i))+btn('Visit central city',()=>adventure(10))+btn('Open original City Builder',builder))+'<p>Builder shares this player and contributes element discoveries. Its money and buildings stay separate.</p>')}
function gear(){panel('Scientist studio','Expedition gear',['Coat','Skin','Cap','Robot'].map((a,i)=>'<label class="row">'+a+'<input type="color" value="'+p.look[i]+'" id="c'+i+'"></label>').join('')+rows(btn('Wear outfit',()=>{p.look=p.look.map((_,i)=>$('#c'+i).value);save();world?.update(p);close()},'primary')+btn('Switch player',()=>profiles(adventure))))}
function today(){return new Date().toLocaleDateString('sv-SE')}
function daily(){let d=today();if(p.days.includes(d))return journal();let r=lessons[Number(d.replaceAll('-',''))%Math.min(100,1+(p.level>>1))]
 panel('Daily challenge',r[0],note(r[1])+answers(r[0],...r.slice(5),r[1],()=>{p.days.push(d);p.coins+=60;save();hud();journal()},daily))}
function journal(){let trophies=[p.level&&'First steps',p.level>=7&&'Pond hero',p.experiments&&'Researcher',count()>=118&&'Collector',p.treasure.length===10&&'Treasure hunter',p.level===200&&'Space pioneer'].filter(Boolean)
 panel('Field notes • '+era(),'Science journal',rows(btn('Skills & memory review',skillsPage,'primary'))+note(p.power.length+' / 10 stations online • '+p.hoops.length+' / 30 hoops')+note('🏆 '+(trophies.join(' · ')||'Finish a level to earn a badge')+'<p>'+Math.floor(p.level/10)+' emergencies • '+p.treasure.length+' chests • '+p.ore.length+' samples • '+p.experiments+' lab runs</p>')+rows((p.days.includes(today())?'<strong>✓ Daily challenge complete</strong>':btn('Daily challenge • +60 coins',daily,'primary'))+btn('Review by island',map))+(p.last?note('Last experiment • '+esc(p.last)):'')+lessons.slice(0,Math.ceil(p.level/2)).reverse().map(r=>'<details>'+ '<summary>'+r[0]+'</summary>'+note(r[1])+'</details>').join(''))}
function cards(){panel('Element collection • '+count()+'/118','Periodic vault',rows(btn('Research projects',research))+note('⭐ '+Object.values(p.stars).reduce((a,b)=>a+b,0)+' / 590 · Earn cards through missions or identify an element here.')+'<input class="wide" id="search" placeholder="Find a name or symbol" aria-label="Search elements"><div class="cards" id="deck" style="margin-top:15px"></div>')
 function filter(){let q=$('#search').value.toLowerCase();$('#deck').innerHTML=E.filter(e=>e.slice(0,3).join(' ').toLowerCase().includes(q)).map(e=>btn('<small>'+e[0]+'</small>'+e[1]+'<small>'+(e[1] in p.stars?'★ '+p.stars[e[1]]:'—')+'</small>',()=>card(e),e[1] in p.stars?'found':'')).join('')}
 $('#search').oninput=filter;filter()}
function card(e){
 let [z,s,name,g,period,family,shells,phase]=e,m=p.stars[s]||0,other=E[+z%118],metal=!['Nonmetals','Noble gases','Halogens','Metalloids'].includes(family),typ=family==='Noble gases'?'Low reactivity is common':family==='Halogens'?'Often gains one electron in simple salts':metal?'Metallic bonding is a useful starting model':family==='Metalloids'?'Intermediate metallic character':'Covalent bonding is common'
 let challenges={
 'Nonmetals':['Many nonmetal atoms bond by doing what?','Sharing electrons','Destroying protons','Model a molecule of two nonmetals. What represents a covalent bond?','A shared electron pair','A missing nucleus'],
 'Noble gases':['Which pattern is common for lighter noble gases?','Low reactivity','Readily forming salts with water','A lamp needs a relatively unreactive gas. Which family is worth investigating?','Noble gases','Alkali metals'],
 'Alkali metals':['What ion is typical of group 1 metals?','+1','−2','In a model salt with chloride ions (−1), what ratio balances +1 ions?','One to one','Two to one'],
 'Alkaline earth metals':['What charge do group 2 metals commonly form?','+2','−1','How many chloride ions (−1) balance one +2 ion?','2','1'],
 'Halogens':['Typical charge for a simple halide ion?','−1','+2','How many simple halide ions balance one +2 ion?','2','3'],
 'Metalloids':['Which description fits metalloids?','A mix of metallic and nonmetallic properties','Always inert gases','Which property should a chip designer test in a candidate semiconductor?','Electrical conductivity','Number of vowels in its name'],
 'Transition metals':['Which behavior is common among transition metals?','Multiple oxidation states','No chemical bonds','A metal in a model compound balances three −1 ions. Which charge fits?','+3','−3'],
 'Poor metals':['In a metal solid which particles can carry current?','Mobile electrons','Escaping neutrons','To compare metal samples for wiring, which should you measure?','Resistance at the same dimensions','Color alone'],
 'Lanthanides':['Which ion charge is common among lanthanides?','+3','−3','How many −1 ions balance a +3 ion?','3','2'],
 'Actinides':['What property do all actinides share?','Radioactive nuclei','Stable nuclei','To model how a sample changes over time, what would you look up?','Isotope half-life','Color alone']
 }[family]
 let q=[['Find the symbol for '+name,s,other[1]],['Protons in one '+name+' nucleus?',z,String(+z+1)],['Which collection family?',family,E.find(x=>x[5]!==family)[5]],challenges.slice(0,3),challenges.slice(3)]
 if(!(s in p.stars))return panel('Discovery challenge','Identify '+name,answers(name,...q[0],'Look for '+s+' at number '+z+'.',()=>{p.stars[s]=1;save();card(e)},()=>card(e)))
 let why=m>=3&&m<5?q[m][0]+' '+q[m][1]:name+' ('+s+') has '+z+' protons and '+z+' electrons when neutral. Losing one electron leaves charge +1. Reactions preserve the number of protons. Family • '+family+'.'
 panel('Element '+z+' • '+family,name+' &nbsp; <span class="stars">'+('★'.repeat(m)+'☆'.repeat(5-m))+'</span>','<canvas class="demo" width="780" height="360" id="atom"></canvas><small>Drag to rotate • schematic shells</small>'+note(s+' • '+z+(z==='1'?' proton • 1 electron': ' protons • '+z+' electrons')+'<br>Shells '+shells+' · '+phase+' at room temperature<br>'+typ+' for this family. Individual behavior can vary.')+stock(e)+rows((m<5?btn('Earn star '+(m+1)+' • '+['Identify','Structure','Properties','Family chemistry','Application'][m],()=>panel(name,'Star '+(m+1),answers(name,...q[m],why,()=>{p.stars[s]++;p.xp+=10;save();hud();card(e)},()=>card(e))),'primary'):'')+btn('All cards',cards)))
 experiment('Atom',$('#atom'),[+z,0],e)}
function lab(mode='Density',done){
 if(typeof mode!=='string')mode='Density'
 let specs={Density:[['Mass • g',1,100,24],['Side • cm',1,6,3]],Pond:[['Sand grains',1,20,12],['Dissolved salt units',0,20,8]],Solution:[['Solute • mol',1,10,2],['Volume • L',1,10,4]],Atom:[['Atomic number',1,118,8]],Bonds:[['Carbon atoms',1,6,2]],Gas:[['Temperature • K',100,600,300],['Volume • L',1,12,6]],Power:[['Volts',1,24,6],['Resistance • Ω',1,20,3]],Flow:[['In • kg/h',0,20,8],['Out • kg/h',0,20,5]]},spec=specs[mode]
 let tool='',values=spec.map(x=>x[3])
 panel('Free laboratory','Experiment bench','<select class="wide" aria-label="Experiment">'+Object.keys(specs).map(x=>'<option '+(x===mode?'selected':'')+'>'+x+'</option>').join('')+'</select><canvas style="margin-top:10px" id="model" class="demo" width="780" height="360"></canvas><div class="panel" id="result"></div>'+spec.map(([label,min,max,v],i)=>'<label>'+label+' · <b id="v'+i+'">'+v+'</b><input type="range" aria-label="'+label+'" min="'+min+'" max="'+max+'" value="'+v+'"></label>').join('')+(mode==='Pond'?pair(['Magnet','Spoon','Filter','Reset'].map(t=>btn(t,()=>{tool=t;draw()})).join('')):'')+rows(btn(done?'Record & continue':'Record experiment',()=>{if(mode==='Pond'&&tool!=='Filter'){ $('#result').textContent='Try the filter to separate sand first.';return}
 p.experiments++;p.last=mode+' • '+$('#result').textContent;if(mode==='Atom')p.stars[E[values[0]-1][1]]??=0;save();if(done)done();else{close();toast('Experiment recorded in your journal')}},'primary')+btn('🔊 Read aloud',speak)))
 function draw(){$('#result').textContent=experiment(mode,$('#model'),values,E[values[0]-1],tool)}
 sheet.querySelectorAll('input').forEach((el,i)=>el.oninput=()=>{$('#v'+i).textContent=values[i]=+el.value;draw()})
 sheet.querySelector('select').onchange=e=>lab(e.target.value,e.target.value===mode?done:undefined);draw()}
async function pin(){let hash=ls['rise.pin']
 panel('Parent area',hash?'Enter parent PIN':'Set a parent PIN','<p>Local privacy lock for this browser. Anyone with access to browser storage can reset it.</p><input type="password" inputmode="numeric" maxlength="8" id="pin" placeholder="4–8 digits" aria-label="PIN">'+(!hash?'<input type="password" inputmode="numeric" id="confirm" placeholder="Repeat PIN">':'')+'<p id="error"></p>'+rows(btn(hash?'Unlock':'Set PIN',async()=>{let v=$('#pin').value;if(!/^\d{4,8}$/.test(v)||(!hash&&v!==$('#confirm').value))return $('#error').textContent='Enter matching 4–8 digit PINs.'
 let salt=ls['rise.salt']||crypto.randomUUID(),k=await crypto.subtle.importKey('raw',new TextEncoder().encode(v),'PBKDF2',false,['deriveBits']),digest=Array.from(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:120000,hash:'SHA-256'},k,256))).join('.')
 if(hash&&hash!==digest)return $('#error').textContent='Incorrect PIN'
 ls['rise.salt']=salt;ls['rise.pin']=digest
 panel('Parent dashboard • local','Learning progress',reg.profiles.map(u=>{let x=read(key(u.id),fresh()),a=Object.entries(x.log),total=a.reduce((n,[,v])=>n+v[1],0),hits=a.reduce((n,[,v])=>n+v[0],0)
 return note('<h3>'+esc(u.name)+'</h3><progress max="200" value="'+x.level+'"></progress>Level '+x.level+'/200 • '+(total?Math.round(100*hits/total)+'% accuracy':'No answers')+'<p>'+Object.keys(x.stars).length+' elements · '+x.experiments+' experiments · '+Math.floor(x.time/60)+' min</p><b>Review</b> '+(a.filter(([,v])=>v[0]<v[1]).sort(([,a],[,b])=>a[0]/a[1]-b[0]/b[1]).slice(0,5).map(([k,v])=>esc(k)+' ('+v.join('/')+')').join(', ')||'No misses recorded')+report(x))}).join('')||'Create a player to begin. Track each child in this browser.')
 },'primary')))}
setInterval(()=>{if(user&&(!menu||$('#model')||$('#live'))&&!document.hidden&&!failed){p.time+=5;if((!menu||$('#live'))&&p.time%60<5)advance();save()}},5000)

home()
if(location.hash==='#experiments')gallery()
if(location.hash==='#harbor')quest(31,true)
import('./world.js?v=city5').then(({start})=>{world=start($('#world'),hit,field);world.update(p,menu);if(!menu){world.go(loc);hud()}}).catch(e=>{console.warn(e);toast('3D unavailable • use Map to explore')})
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
