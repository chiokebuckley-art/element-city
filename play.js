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
function load(u){user=u;p={...fresh(),...read(key(u?.id),{})}
 if(u){let city=read('element-city.save.'+u.id,{});for(let s of city.discoveredElements||[])if(E.some(e=>e[1]===s))p.stars[s]??=0;save()}}
function save(){if(!user||failed)return;try{ls[key(user.id)]=JSON.stringify(p)}catch{failed=true;alert('Storage full. Progress cannot be saved.')}}
load(reg.profiles.find(u=>u.id===reg.lastProfileId))
let actions=[],n=0
function btn(label,fn,cls=''){let id=++n;actions[id]=fn;return '<button class="'+cls+'" data-act="'+id+'">'+label+'</button>'}
function toast(t){clearTimeout(timer);$('#toast').textContent=t;timer=setTimeout(()=>$('#toast').textContent='',2800)}
function close(){sheet.close();sheet.innerHTML='';window.speechSynthesis?.cancel()}
function panel(tag,title,body){
 for(let b of sheet.querySelectorAll('[data-act]'))delete actions[b.dataset.act]
 window.speechSynthesis?.cancel()
 sheet.innerHTML='<div class="row"><small>'+tag+'</small>'+btn('✕',close)+'</div><h2>'+title+'</h2>'+body
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0}
document.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(b)actions[b.dataset.act]?.()})
sheet.oncancel=()=>close()
function speak(){if(!window.speechSynthesis)return alert('Read aloud is unavailable here.');speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(sheet.innerText))}
const rows=body=>'<div class="stack">'+body+'</div>',pair=body=>'<div class="grid">'+body+'</div>',note=s=>'<div class="panel">'+s+'</div>',name=()=>esc(user?.name||'Choose player'),zone=()=>Math.min(9,Math.floor(p.level/20)),era=()=>eras[Math.min(7,Math.floor(p.level/25))],count=()=>Object.keys(p.stars).length
function home(){close();menu=true;world?.update(p,true);ui.className='home'
 ui.innerHTML='<header><div class="brand">⚛ &nbsp; BUCKLEY LABS</div>'+btn('◉ '+name(),()=>profiles(home))+'</header><section class="hero"><div class="tag">The rise of civilization</div><h1>Element <br><span>City</span></h1><p>'+(p.level?era()+' · '+p.level+' of 200 levels complete':'Discover elements. Solve mysteries. Build an island civilization.')+'</p>'+rows(btn('▶ &nbsp; '+(p.level?'Continue adventure':'Play adventure'),()=>enter(adventure),'primary'))+pair(btn('🏙 City Builder',()=>enter(builder))+btn('⚗ Free Lab',()=>enter(lab)))+'</section><footer>'+btn('▣ Parents',pin)+'<span>10 islands &nbsp; · &nbsp; 118 elements</span></footer>'}
function enter(fn){if(!user)return profiles(fn);fn()}
function builder(){location.href='./builder.html'}
function profiles(next){panel('On this device','Who’s playing?',rows(reg.profiles.map(u=>btn('◉ '+esc(u.name)+' <small>'+read(key(u.id),fresh()).level+'/200</small>',()=>choose(u,next),'left')).join(''))+'<input class="wide" id="nickname" maxlength="32" placeholder="New scientist’s nickname" aria-label="Nickname">'+rows(btn('Create player',()=>{let name=$('#nickname').value.trim();if(!name)return $('#nickname').focus();let u={id:'p-'+crypto.randomUUID().slice(0,8),name,createdAt:Date.now()};reg.profiles.push(u);choose(u,next)},'primary'))+'<small>Progress stays in this browser</small>')}
function choose(u,next){reg.lastProfileId=u.id;ls[registry]=JSON.stringify(reg);load(u);home();next()}
function adventure(i=zone()){close();menu=false;loc=i;world?.update(p);world?.go(i);hud();if(!p.taught&&p.level===0){p.taught=true;save();panel('Your companion • Pip','Welcome, '+name()+'!',note('Drag the left stick to walk. Swipe the scenery to look around. Follow the arrow and press Collect beside each floating atom.')+'<p>Find two H atoms and one O. Bring them to the glowing pad to switch on the fountain.</p>'+rows(btn('Start exploring',close,'primary')+btn('Start level 1',()=>quest(0))+btn('🔊 Read aloud',speak)))}}
function controls(){
 panel('Field guide','How to play',note('Walk with the stick or WASD. Drag the scenery to turn and tilt the camera. Tap View to pull back. Tap the ground to walk there.')+note('The arrow points to your next atom. Tap the compass to turn toward it. Move close and press Collect. Take the complete set to the cyan pad and press Activate.')+note('Jump through gold hoops behind the tower for coins. Mine blue crystals, open chests and talk to keepers. Walk into the sea to pilot a skiff.')+'<p>Keyboard • E to interact, Space to jump, Shift to run, Q and R to turn.</p>'+rows(btn('Back to the island',close,'primary')+btn('Read aloud',speak)))}
function hud(){if(menu)return;ui.className=world?'playing':'basic';let l=p.level
 ui.innerHTML='<header>'+btn('⌂ '+name(),home)+'<div class="pill" id="score">⭐ '+p.xp+' &nbsp; 🪙 '+p.coins+'</div>'+btn('☀',()=>toast(world?.weather()||'Map mode'))+btn('?',controls)+'</header><div class="mission">'+btn(l===200?'🏆 Civilization complete':'<small>'+(l%10===9?'GUARDIAN ':'LEVEL ')+(l+1)+'</small>'+lessons[l>>1][0]+' ›',()=>l===200?journal():quest(l),'primary')+'</div><div style="flex:1"></div><nav>'+[['🗺','Map',map],['⚗','Lab',lab],['⚛','Cards',cards],['📖','Journal',journal],['🏗','Build',build],['🎒','Gear',gear]].map(([a,b,f])=>btn('<i>'+a+'</i>'+b,f,'dark')).join('')+'</nav>'}
function hit(type,i,j){
 if(type==='arrive'){if(i>=0){loc=i;toast(districts[i]||era())}return}
 if(i>zone())return toast('Unlock at level '+(i*20+1));loc=i
 function grant(msg,xp,coins){p.coins+=coins;p.xp+=xp;save();world.burst();world.update(p);hud();toast(msg);navigator.vibrate?.(24)}
 let [list,formula,info]=field[i],bag=p.samples[i]??=[]
 if(type==='atom'){if(bag.includes(j))return;bag.push(j);let symbol=list[j];p.stars[symbol]??=0;return grant(symbol+' collected  •  +10 XP',10,5)}
 if(type==='dock'){if(p.power.includes(i))return lab();if(bag.length<list.length)return toast('Find '+list.filter((_,k)=>!bag.includes(k)).join(' + ')+' first')
 p.power.push(i);grant('Fountain online!  +150 coins',100,150);return panel('Station online • '+districts[i],formula+' model complete',note(info)+'<p>You earned 100 XP and 150 coins. Look behind the tower for three jump rings.</p>'+rows(btn('Keep exploring',close,'primary')+btn('Read aloud',speak)))}
 if(type==='ring'){if(!p.hoops.includes(j)){p.hoops.push(j);grant('Hoop '+(p.hoops.length)+' • +25 coins',10,25)}return}
 if(type==='keeper')return panel(districts[i],['Fern','Jade','Brook','Nova','Basil','Ash','Ray','Ivy','Chip','Luna'][i]+' • Island keeper',note(p.power.includes(i)?'Our fountain is running! Jump through the rings behind the tower. You’ve cleared '+p.hoops.filter(x=>Math.floor(x/3)===i).length+' of 3.':'Build a model of '+formula+'. Find '+list.join(' + ')+'. Bring them to the cyan pad beside me.')+rows(btn('Explore',close,'primary')+btn('Read aloud',speak)+btn('Island lessons',()=>levels(i))))
 hud()
 if(type==='ore'){if(p.ore.includes(i))return;p.ore.push(i);let e=E[[5,13,7,1,16,25,28,6,31,21][i]];p.stars[e[1]]??=0;p.coins+=30;save();world?.update(p);hud();return panel('Sample collected • +30 coins',e[2],note(['Carbon forms the framework of plant sugars.','Quartz contains silicon and oxygen.','Oxygen is part of every water molecule.','Helium has two protons.','Chloride ions contain chlorine nuclei.','Iron is a key ingredient in steel.','Copper carries current in wires.','Plants need nitrogen to build proteins.','Germanium is a semiconductor.','Titanium alloys are used in spacecraft.'][i])+rows(btn('Inspect sample',()=>card(e),'primary')))}
 if(type==='chest'){if(p.treasure.includes(i))return;p.treasure.push(i);p.coins+=50;let e=discover();save();world?.update(p);hud();return panel('Hidden treasure','+50 coins',note(e?'New discovery • '+e[2]:'Your collection is complete!')+rows(btn('Open collection',cards)))}
 panel(districts[i],sites[i],note('Keeper '+['Fern','Jade','Brook','Nova','Basil','Ash','Ray','Ivy','Chip','Luna'][i]+' • '+lessons[i*10][1])+rows(btn('Explore levels',()=>levels(i),'primary')+btn('Visit laboratory',lab)+btn('Construction',build)))}
function map(){panel('Travel • '+era(),'Island atlas',pair(btn('Aerial view',()=>{close();world?.map()})+btn('Central city',()=>adventure(10)))+rows(districts.map((d,i)=>btn((i>zone()?'🔒 ':'')+d+'<small>'+(20*i+1)+'–'+(20*i+20)+'</small>',()=>levels(i),'left')).join('')))}
function levels(i){if(i>zone())return panel('Locked',districts[i],note('Complete level '+20*i+' to open this island.')+rows(btn('Back to atlas',map)))
 panel('Island '+(i+1),districts[i],pair(btn('Travel here',()=>adventure(i),'primary')+btn('Meet keeper',()=>hit('site',i)))+(!world?btn('Find chest',()=>hit('chest',i)):'')+rows(Array.from({length:20},(_,j)=>{let l=i*20+j;return btn((l<p.level?'✓ ':l>p.level?'🔒 ':'▶ ')+(l+1)+' · '+lessons[l>>1][0]+' '+(j%10===9?'👑':j%2?'Ⅱ':'Ⅰ'),()=>{if(l<=p.level)quest(l)},'left')}).join('')))}
function discover(){let e=E.find(e=>!(e[1] in p.stars));if(e)p.stars[e[1]]=0;return e}
function answers(topic,q,a,b,why,next,again){
 let opts=[a,b];if(Math.random()<.5)opts.reverse()
 return '<h3>'+q+'</h3>'+rows(opts.map(x=>btn(x,()=>{let s=p.log[topic]??=[0,0];s[1]++;if(x===a)s[0]++;save();if(x===a)next();else panel('Pip’s hint','Try another way',note(why)+rows(btn('Try again',again,'primary')+btn('🔊 Read aloud',speak))) })).join('')+btn('🔊 Read aloud',speak,'dark'))}
function quest(l,stage=0){
 let [title,why,q,a,b,u,v,w]=lessons[l>>1],boss=l%10===9,i=l/20|0
 let bench={6:'Pond',30:'Density',54:'Solution',62:'Atom',122:'Gas',140:'Bonds',166:'Power',180:'Flow'}[l]
 if(stage===0)return panel(districts[i]+' • Level '+(l+1),title,note(why)+(boss?'<p>👑 Beat the guardian by solving three challenges.</p>':'')+rows(btn(bench?'Investigate • '+bench:l%2?'Apply it':'Make a prediction',()=>bench?lab(bench,()=>quest(l,1)):quest(l,1),'primary')+btn('🔊 Read aloud',speak)+btn('Explore a model first',()=>lab(['Pond','Density','Solution','Atom','Bonds','Solution','Gas','Bonds','Power','Flow'][i],()=>quest(l,1)))))
 let r=boss&&stage>1?lessons[(l>>1)-stage+1]:lessons[l>>1],k=stage===1&&l%2?5:2
 panel(boss?'Guardian • '+stage+' / 3':'Level '+(l+1)+' • '+(l%2?'Apply':'Predict'),r[0],answers(r[0],...r.slice(k,k+3),r[1],()=>boss&&stage<3?quest(l,stage+1):reward(l),()=>quest(l,stage)))}
function reward(l){let first=l===p.level,e,boss=l%10===9
 if(first){p.level++;if(p.level%20===0&&p.level<200){loc=zone();world?.go(loc)}p.xp+=boss?300:150;p.coins+=boss?200:100;e=discover();save();world?.update(p,menu);hud()}
 panel('✓ '+(first?'Level cleared':'Practice complete'),l===199?'Space civilization founded!':l===6?'The pond is restored!':boss?'Guardian defeated!':'Great work!',note(lessons[l>>1][1])+(first?'<p>+'+(boss?300:150)+' XP &nbsp; 🪙 +'+(boss?200:100)+(e?' &nbsp; ⚛ '+e[2]:'')+'</p>'+(p.level%25===0?note('Era • '+era()):'')+(p.level%20===0&&l<199?note('Unlocked • '+districts[zone()]):''):'')+rows((p.level<200?btn('Next level',()=>quest(p.level),'primary'):'')+btn('Return to island',()=>adventure())+(e?btn('Inspect '+e[2],()=>card(e)):'')))}
function build(){let i=Math.min(loc,9),lv=p.up[i]||0,cost=(lv+1)*100
 panel(era()+' • 🪙 '+p.coins,'City workshop',note(sites[i]+' • Tier '+(lv+1)+'<p>'+Math.min(16,1+Math.floor(p.level/12))+' central buildings • '+(p.level>=i*20+7?'Fountain running':'Fountain at level '+(i*20+7))+'</p>')+rows((lv<4?btn('Upgrade tower • 🪙 '+cost,()=>{if(p.coins<cost)return panel('Workshop','Earn more coins',note('Solve a mission or find treasure.'));p.coins-=cost;p.up[i]=lv+1;save();adventure(i)},'primary'):'')+btn('Visit central city',()=>adventure(10))+btn('Open original City Builder',builder))+'<p>Builder shares this player and contributes element discoveries. Its money and buildings stay separate.</p>')}
function gear(){panel('Scientist studio','Expedition gear',['Coat','Skin','Cap','Robot'].map((a,i)=>'<label class="row">'+a+'<input type="color" value="'+p.look[i]+'" id="c'+i+'"></label>').join('')+rows(btn('Wear outfit',()=>{p.look=p.look.map((_,i)=>$('#c'+i).value);save();world?.update(p);close()},'primary')+btn('Switch player',()=>profiles(adventure))))}
function today(){return new Date().toLocaleDateString('sv-SE')}
function daily(){let d=today();if(p.days.includes(d))return journal();let r=lessons[Number(d.replaceAll('-',''))%Math.min(100,1+(p.level>>1))]
 panel('Daily challenge',r[0],note(r[1])+answers(r[0],...r.slice(5),r[1],()=>{p.days.push(d);p.coins+=60;save();hud();journal()},daily))}
function journal(){let trophies=[p.level&&'First steps',p.level>=7&&'Pond hero',p.experiments&&'Researcher',count()>=118&&'Collector',p.treasure.length===10&&'Treasure hunter',p.level===200&&'Space pioneer'].filter(Boolean)
 panel('Field notes • '+era(),'Science journal',note(p.power.length+' / 10 stations online • '+p.hoops.length+' / 30 hoops')+note('🏆 '+(trophies.join(' · ')||'Finish a level to earn a badge')+'<p>'+Math.floor(p.level/10)+' guardians • '+p.treasure.length+' chests • '+p.ore.length+' samples • '+p.experiments+' lab runs</p>')+rows((p.days.includes(today())?'<strong>✓ Daily challenge complete</strong>':btn('Daily challenge • +60 coins',daily,'primary'))+btn('Review by island',map))+(p.last?note('Last experiment • '+esc(p.last)):'')+lessons.slice(0,Math.ceil(p.level/2)).reverse().map(r=>'<details>'+ '<summary>'+r[0]+'</summary>'+note(r[1])+'</details>').join(''))}
function cards(){panel('Element collection • '+count()+'/118','Periodic vault',note('⭐ '+Object.values(p.stars).reduce((a,b)=>a+b,0)+' / 590 · Earn cards through missions or identify an element here.')+'<input class="wide" id="search" placeholder="Find a name or symbol" aria-label="Search elements"><div class="cards" id="deck" style="margin-top:15px"></div>')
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
 let why=m>=3?q[m][0]+' '+q[m][1]:name+' ('+s+') has '+z+' protons and '+z+' electrons when neutral. Losing one electron leaves charge +1. Reactions preserve the number of protons. Family • '+family+'.'
 panel('Element '+z+' • '+family,name+' &nbsp; <span class="stars">'+('★'.repeat(m)+'☆'.repeat(5-m))+'</span>','<canvas class="demo" width="780" height="360" id="atom"></canvas><small>Drag to rotate • schematic shells</small>'+note(s+' • '+z+(z==='1'?' proton • 1 electron': ' protons • '+z+' electrons')+'<br>Shells '+shells+' · '+phase+' at room temperature<br>'+typ+' for this family. Individual behavior can vary.')+rows((m<5?btn('Earn star '+(m+1)+' • '+['Identify','Structure','Properties','Family chemistry','Application'][m],()=>panel(name,'Star '+(m+1),answers(name,...q[m],why,()=>{p.stars[s]++;p.xp+=10;save();hud();card(e)},()=>card(e))),'primary'):'')+btn('All cards',cards)))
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
 return note('<h3>'+esc(u.name)+'</h3><progress max="200" value="'+x.level+'"></progress>Level '+x.level+'/200 • '+(total?Math.round(100*hits/total)+'% accuracy':'No answers')+'<p>'+Object.keys(x.stars).length+' elements · '+x.experiments+' experiments · '+Math.floor(x.time/60)+' min</p><b>Review</b> '+(a.filter(([,v])=>v[0]<v[1]).sort(([,a],[,b])=>a[0]/a[1]-b[0]/b[1]).slice(0,5).map(([k,v])=>esc(k)+' ('+v.join('/')+')').join(', ')||'No misses recorded'))}).join('')||'Create a player to begin. Track each child in this browser.')
 },'primary')))}
setInterval(()=>{if(user&&(!menu||$('#model'))&&!document.hidden&&!failed){p.time+=5;save()}},5000)

home()
import('./world.js').then(({start})=>{world=start($('#world'),hit,field);world.update(p,menu);if(!menu){world.go(loc);hud()}}).catch(e=>{console.warn(e);toast('3D unavailable • use Map to explore')})
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
