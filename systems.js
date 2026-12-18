// Integer detents. Named detents use zero-based indices. Keep both variables live throughout a run.
export const models=[]
function axis(spec,n){
 const [title,...options]=spec.split('|'),[name,lo,hi]=title.split(':')
 return {name,min:options.length?0:+(lo??1),max:options.length?options.length-1:+(hi??n),labels:options.length?options:null}
}
function lab(style,name,a,b,tx,ty,unit,calc,formula){
 const A=axis(a,10),B=axis(b,5),fmt=z=>typeof z==='number'?Number(z.toFixed(3))+' '+unit:z
 const m={style,name,control:A.name,...{min:A.min,max:A.max,labels:A.labels},B,tx,ty,formula,calc,measure:(x,y=B.min)=>fmt(calc(x,y)),label:(x,y)=>(A.labels?.[x]??x)+' · '+B.name+' '+(B.labels?.[y]??y)}
 m.goal=m.measure(tx,ty)
 m.start=Array.from({length:m.max-m.min+1},(_,i)=>m.min+i).find(x=>m.measure(x)!==m.goal)??m.min
 models.push(m)
}
const min=Math.min,abs=Math.abs,f=Math.floor,el='– H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar'.split(' ')
// Discovery Forest
lab('balloon','Balloon shelter','Pump strokes','Vent strokes:0:5',8,2,'L trapped',(x,y)=>Math.max(0,x-y),'Pump in one liter per stroke. Venting lets air escape.')
lab('scale','Shadow detective','Pebbles','Lamps',4,3,'g on scale',(x,y)=>x*3+' g · '+y+' shadows per pebble','A pebble adds 3 g. Light can cast a shadow without adding an object to the scale.')
lab('stack','Ice lookout','Blocks','Layers melted:0:5',8,2,'cm high',(x,y)=>Math.max(0,x-y)*3,'Each solid layer adds 3 cm. Melted layers drain away.')
lab('cube','Bridge molds','Block width · cm','Gap · cm',7,5,'cm overlap',(x,y)=>x<y?'Falls through':x===y?'Flush fit':(x-y)+' cm total overhang','A rigid block keeps its width. Subtract the gap to find spare width.')
lab('tank','Nursery trough','Cups of 10 mL','Base · 10 cm²',9,3,'cm deep',(x,y)=>x/y,'Depth = volume ÷ base area. One mL fills one cm³.')
lab('tank','Waterfall reservoir','Inlet · L/min','Drain · L/min',9,4,'L after 2 min',(x,y)=>10+2*(x-y),'Begin with 10 L. Add twice the difference between inlet and drain.')
lab('filter','Pond screen','Grain · mm','Mesh hole · mm',3,4,'',(x,y)=>x<y?'Grain passes':x===y?'Grain jams':'Grain trapped','A grain must be smaller than the hole to slip through.')
lab('tank','Salt spring still','Water evaporated · L','Condensed fifths',8,4,'L fresh water',(x,y)=>x*y/5,'Salt stays behind. Multiply evaporated water by the fraction collected.')
lab('gas','Air cushion','Gas packs','Volume · L',9,4,'atm',(x,y)=>x/y,'Each pack contributes 1 L·atm at this temperature. Pressure = packs ÷ liters.')
lab('gas','Diving bell','Depth · 10 m:0:8','Surface liters',3,3,'L trapped',(x,y)=>y/(1+x),'Pressure rises about one atmosphere per 10 m. Divide starting volume by relative pressure.')
lab('heat','Ice crossing','Cooling · °C:0:20','Starting °C',12,4,'',(x,y)=>(y-x)+' °C · '+(x>y?'freezing favored':x===y?'phase boundary':'liquid'),'Subtract cooling from the starting temperature. Pure water freezes near 0 °C.')
lab('heat','Snowmelt cistern','Ice · kg','Heat · 334 kJ',6,4,'',(x,y)=>min(x,y)+' kg liquid · '+Math.max(0,x-y)+' kg ice','At 0 °C about 334 kJ melts a kilogram of ice. Ignore heat loss.')
lab('tank','Rain barrel','Sun hours','Loss · L/h',6,4,'L left',(x,y)=>50-x*y,'Begin with 50 L. Subtract evaporation rate × hours.')
lab('drops','Fog collector','Glass °C:0:20','Dew point · °C:5:15',6,12,'',(x,y)=>x<y?(y-x)+' °C below dew point · wet':x===y?'At dew point':'Dry glass','Cool the glass below the dew point so vapor can form drops.')
lab('scale','Mineral scratch test','Rock hardness','Tip hardness:1:10',4,7,'',(x,y)=>y>x?'Scratch · '+(y-x)+' ranks harder':'No clear scratch','A harder tip scratches a softer mineral. Ranks show order, not equal steps.')
lab('beam','Cave reflector','Light units','Reflector|Charcoal 10%|Stone 30%|Mirror 90%',7,2,'reflected units',(x,y)=>x*[.1,.3,.9][y],'Multiply light arriving by the reflected fraction.')
lab('magnet','Lost iron clips','Clips','Magnet capacity',8,3,'',(x,y)=>min(x,y)+' lifted · '+Math.max(0,x-y)+' left','A magnet lifts iron clips up to its load limit.')
lab('magnet','Trail cleanup','Iron bits','Wood chips',6,4,'',(x,y)=>x+' captured · '+y+' bypass','Iron sticks to the magnetic drum. Wood passes underneath.')
lab('heat','Rust patrol','Iron mass · g','Oxygen bound · g',8,3,'g oxide',(x,y)=>x+y,'The product includes both iron and the oxygen that joined it. Assume complete uptake in this mass ledger.')
lab('stack','Timber rescue','Planks','Cuts per plank',7,3,'pieces',(x,y)=>x*(y+1),'Each straight cut splits one piece in two. The material stays wood.')
// Crystal Caverns
lab('scale','Ore balance','Quartz · g','Jade · g',7,4,'g cargo',(x,y)=>x+y,'Total mass = quartz + jade.')
lab('scale','Tare station','Loaded bin · kg:6:20','Empty bin · kg',16,3,'kg ore',(x,y)=>x-y,'Subtract the container mass from the loaded mass.')
lab('ruler','Tunnel survey','Rod length · cm','Rods',7,3,'mm spanned',(x,y)=>10*x*y,'Multiply rod length by rod count and 10 mm/cm.')
lab('ruler','Cable splice','Cable · m','Overlap · cm:0:50',6,25,'cm usable',(x,y)=>100*x-y,'Convert meters to centimeters before removing the overlap.')
lab('tank','Spring reservoir','Cups','Cup size · 100 mL',7,3,'L',(x,y)=>x*y/10,'Divide total milliliters by 1,000.')
lab('tank','Flood pump','Water · L:5:15','Pump · L/min',13,4,'min to empty',(x,y)=>x/y,'Time = volume ÷ pumping rate.')
lab('cube','Crystal cutting','Square side · cm','Height · cm',4,3,'cm³',(x,y)=>x*x*y,'Volume = side × side × height.')
lab('cube','Geode expansion','Original edge · cm','Scale factor',3,2,'cm³ gained',(x,y)=>(x*y)**3-x**3,'Cube the new edge and subtract the original volume.')
lab('tank','Gem displacement','Initial mL:10:30','Stone · cm³:1:12',20,8,'mL reading',(x,y)=>x+y,'A fully submerged stone displaces its volume in water. 1 cm³ = 1 mL.')
lab('tank','Hidden cavity','Solid block · cm³:6:20','Open void · cm³',15,4,'mL displaced',(x,y)=>x-y,'Water fills the open cavity. Subtract the void from the outer volume.')
lab('scale','Ore grading','Mass · g:1:25','Volume · cm³',17,4,'g/cm³',(x,y)=>x/y,'Density = mass ÷ volume.')
lab('scale','Counterweight forge','Volume · cm³','Density · g/cm³:1:9',7,8,'g required',(x,y)=>x*y,'Mass = density × volume.')
lab('float','Harbor buoy','Mass · g:1:16','Volume · mL:5:12',7,10,'',(x,y)=>x>y?'Sinks':x===y?'Neutral buoyancy':Number((100*x/y).toFixed(1))+'% submerged','In fresh water each submerged mL supports 1 g. Divide mass by the volume for the submerged fraction.')
lab('float','Submarine ballast','Water ballast · t:0:10','Hull volume · m³:6:14',5,9,'',(x,y)=>4+x===y?'Hover':4+x>y?'Dive':'Rise','The empty submarine weighs 4 t. Match total tonnes to displaced cubic meters in fresh water.')
lab('heat','Cave climate','Final °C:0:25','Start °C:-8:-1',12,-4,'°C rise',(x,y)=>x-y,'Temperature change = final − initial.')
lab('heat','Frost alarm','Cooling hours','Loss · °C/h',7,4,'°C final',(x,y)=>20-x*y,'Start at 20 °C. Subtract cooling rate × hours.')
lab('dots','Gold purity','Gold atoms','Silver atoms:0:5',8,2,'% gold atoms',(x,y)=>100*x/(x+y),'Count gold atoms as a fraction of all atoms. Pure gold contains no silver.')
lab('bond','Crystal classifier','Sample|Au|H₂O|NaCl','Add|Nothing|Sand',2,0,'',(x,y)=>y?'Mixture':x?'Pure compound':'Pure element','One kind of atom makes an element. Different elements joined in a fixed ratio make a compound.')
lab('ruler','Grain trial','Grain size · mm','Water · L',6,2,'',(x,y)=>y!==2?'Water amount changed':x===3?'Same as control':'Fair size test','Keep 2 L of water. Compare a different grain size against 3 mm.')
lab('heat','Cavern audit','Temperature °C:10:30','Trials',24,4,'',(x,y)=>x===20?'No contrast':y+' repeats at ΔT '+(x-20)+' °C','Repeat a temperature comparison against a 20 °C control. Keep the rock size fixed.')
// Water Valley
lab('bond','Oxygen monitor','Samples','Species|O|O₂|O₃',3,2,'O atoms',(x,y)=>x*(y+1),'The subscript counts atoms in one particle.')
lab('dots','Water assembly','Hydrogens','Oxygens',7,3,'',(x,y)=>min(f(x/2),y)+' H₂O · '+(x-2*y)+' H relative to need','Each water molecule needs two H and one O.')
lab('bond','Cobalt label press','Code|Co|CO|CO₂','Labels',1,4,'',(x,y)=>y+' × '+['cobalt','carbon monoxide','carbon dioxide'][x],'Lowercase o belongs to Co. Capital O starts oxygen.')
lab('dots','Element census','Formula|NaCl|H₂O|CaCO₃','Formula units',2,3,'',(x,y)=>[2,2,3][x]+' elements · '+[2,3,5][x]*y+' atoms','Count distinct symbols once. Multiply total subscripts by units.')
lab('bond','Carbon scrubber','Molecules','Gas|CO|CO₂',7,1,'oxygen atoms',(x,y)=>x*(1+y),'Each CO carries one O. CO₂ carries two.')
lab('dots','Glucose tracer','Molecules','Track|C|H|All',4,2,'atoms tracked',(x,y)=>x*[6,12,24][y],'C₆H₁₂O₆ has six C, twelve H and six O.')
lab('stack','Water freight','Crates','H₂O per crate',6,3,'H atoms',(x,y)=>2*x*y,'Two hydrogen atoms travel in each water molecule.')
lab('bond','Gas manifest','CO₂ delivered','CO₂ returned:0:5',8,3,'atoms in store',(x,y)=>3*Math.max(x-y,0),'Subtract returned molecules before counting three atoms per CO₂. Returns stop at empty.')
lab('filter','Tea kitchen','Scoops','Add|Sugar|Sand|Oil',5,1,'',(x,y)=>x+[' dissolved',' settled',' floating'][y],'In this small batch sugar dissolves, sand sinks and oil floats.')
lab('tank','Sweetness sensor','Sugar · g','Tea · dL',9,4,'g per 100 mL',(x,y)=>x/y,'Dissolved sugar remains in the drink. One deciliter is 100 mL.')
lab('filter','Settling basin','Wait · min','Fall · cm/min',7,4,'cm above bed',(x,y)=>Math.max(0,30-x*y),'Particles start 30 cm above the bed. Settling stops at the bottom.')
lab('tank','Decanting arm','Pour · L','Sediment · L',7,3,'',(x,y)=>x+y>10?'Sediment disturbed':10-x-y+' L clear left','A 10 L tank has clear water above sediment. Pour only from the top.')
lab('heat','Salt pans','Brine · L','Evaporation · L',4,4,'',(x,y)=>y>=x?3*x+' g dry salt':(x-y)+' L brine','Each liter starts with 3 g salt. Evaporate all the water to recover dry crystals.')
lab('drops','Condenser coil','Vapor · kg','Cooling capacity · kg',9,4,'',(x,y)=>min(x,y)+' kg collected · '+Math.max(x-y,0)+' kg lost','The cold coil collects only as much vapor as it can cool.')
lab('tank','Mineral blend','Solute · g','Final L',7,4,'g/L',(x,y)=>x/y,'Concentration = dissolved mass ÷ solution volume.')
lab('scale','Aquarium dose','Requested g/L','Aquarium L',8,3,'g needed',(x,y)=>x*y,'Multiply concentration by volume to weigh the dose.')
lab('tank','Dilution line','Water added · L','Stock · L',7,3,'g/L',(x,y)=>12*y/(x+y),'Stock contains 12 g/L. Divide stock mass by combined volume.')
lab('tank','Tracer conservation','Starting grams','Volume multiplier',8,4,'',(x,y)=>x+' g total · '+Number((x/y).toFixed(2))+' g/L','Start with one liter. Water changes concentration while the tracer mass stays fixed.')
lab('filter','Crystal recovery','Salt · g:1:30','Water · cups',23,4,'g crystals',(x,y)=>Math.max(0,x-4*y),'At this setting each cup dissolves 4 g. Extra salt stays solid.')
lab('heat','Solubility bath','Solvent · L','Limit · g/L',6,5,'g dissolved at saturation',(x,y)=>x*y,'At a fixed temperature multiply solvent liters by the measured limit.')
// Atomic Academy
lab('atom','Element scanner','Protons:1:18','Neutrons:0:18',8,9,'',(x,y)=>el[x]+'–'+(x+y),'Protons name an element. Adding neutrons gives the mass number. These are counting models, not stability predictions.')
lab('atom','Transmutation map','Starting protons','Steps up',8,4,'',(x,y)=>el[x]+' → '+el[x+y],'Each step moves one atomic number to the right in the element list.')
lab('atom','Neutralizer','Electrons:1:18','Core|Li 3+|O 8+|Na 11+',11,2,'',(x,y)=>el[[3,8,11][y]]+' · charge '+([3,8,11][y]-x),'Match electrons to the positive charge of the nucleus.')
lab('dots','Neutral beam','Atoms','Element|He|C|F',5,2,'electrons',(x,y)=>x*[2,6,9][y],'Neutral atoms have as many electrons as protons. He, C and F have 2, 6 and 9 protons.')
lab('atom','Carbon isotope wheel','Carbon-12 atoms:0:10','Carbon-14 atoms',6,4,'u mean (approx.)',(x,y)=>(12*x+14*y)/(x+y),'Divide total mass numbers by the number of atoms.')
lab('atom','Neutron ledger','Mass number:12:20','Element|C|N|O',18,2,'neutrons',(x,y)=>x-6-y,'Subtract proton count from mass number. C, N and O have 6, 7 and 8 protons.')
lab('beam','Ion gate','Protons:5:12','Electrons:5:12',8,10,'charge units',(x,y)=>x-y,'Charge = protons minus electrons.')
lab('wire','Charge collector','Ions','Charge|−2|−1|+1|+2',7,0,'net charges',(x,y)=>x*[-2,-1,1,2][y],'Multiply the charge per ion by ion count.')
lab('dots','Periodic elevator','Column offset:0:7','Period:2:3',5,3,'',(x,y)=>el[x+(y===2?3:11)]+' · group '+(x<2?x+1:x+11),'Start at Li or Na. Slide across the eight main-group positions or move between rows.')
lab('ruler','Table trails','Start Z:1:13','Advance',13,5,'',(x,y)=>'Z '+(x+y)+' · '+el[x+y],'Each step adds one proton to the count. Z is atomic number.')
lab('atom','Shell workshop','Electrons:2:10','Inspect|Inner|Outer',8,1,'in selected shell',(x,y)=>y?x-2:2,'The first shell fills with two. These atoms place the rest in shell two.')
lab('atom','Octet repair','Outer electrons:1:7','Added:0:7',6,2,'',(x,y)=>x+y>8?'Exceeds shell':8-x-y+' vacancies','A second shell has eight places. Fill vacancies without exceeding eight.')
lab('bond','Family matcher','Reference|Li|Be|F','Partner|Na|Mg|Cl',2,2,'',(x,y)=>x===y?'Matched · '+[1,2,7][x]+' outer':'Different families','Match columns. Li and Na have one outer electron, Be and Mg two, F and Cl seven.')
lab('dots','Alkali inventory','Atoms','Family|Group 1|Group 2|Group 17',8,0,'outer electrons',(x,y)=>x*[1,2,7][y],'Multiply neutral atoms by 1, 2 or 7 outer electrons.')
lab('atom','Lamp gas','Gas|He|Ne|Ar','Remove electrons:0:2',1,0,'',(x,y)=>el[[2,10,18][x]]+' · '+([2,8,8][x]-y)+' left in outer shell','He starts full at 2. Ne and Ar start full at 8.')
lab('beam','Emission window','Lamp|He|Ne|H','Filter|588 nm|640 nm|656 nm',1,1,'',(x,y)=>x===y?[588,640,656][x]+' nm passes':'Selected line blocked','Track one line per lamp. The model uses He 588, Ne 640 and H 656 nm.')
lab('wire','Wire testing','Voltage · V','Rod|Copper 1 Ω|Graphite 5 Ω|Glass (open)',8,1,'A',(x,y)=>y===2?0:x/(y?5:1),'Use the sample resistances. Current = voltage ÷ resistance.')
lab('wire','Carrier race','Electrons per pulse','Pulses per second',7,5,'electrons/s',(x,y)=>x*y,'Count moving electrons per pulse times pulse rate.')
lab('atom','Radius comparator','Position|Li|Na|K','Shells shown:1:4',2,4,'',(x,y)=>x+2===y?'Matched '+y+' occupied shells':'Recount shells','Li, Na and K have two, three and four occupied shells. Radius generally grows down the column.')
lab('ruler','Nano calipers','Atom|Li 152 pm|C 77 pm|F 64 pm','Row count',2,4,'pm row length',(x,y)=>2*[152,77,64][x]*y,'Use the displayed model radii. A touching row spans count × diameter.')
// Reaction Lab
lab('bond','Bond assembly','Shared pairs:1:3','Bonds',2,4,'shared electrons',(x,y)=>2*x*y,'Each shared pair holds two electrons. Multiply by the number of bonds.')
lab('bond','Nitrogen weld','Available electrons:2:12','Bond|Single|Double|Triple',8,2,'spare electrons',(x,y)=>x-2*(1+y),'Subtract two electrons per line. A negative balance means a shortage.')
lab('magnet','Salt lattice','Na⁺ ions','Cl⁻ ions',4,4,'',(x,y)=>min(x,y)+' pairs · charge '+(x-y),'Each positive sodium ion attracts one negative chloride.')
lab('dots','Magnesium tiles','Cl⁻ ions','Mg²⁺ ions',8,4,'',(x,y)=>y+' Mg · net '+(2*y-x),'Add two positive charges per magnesium and subtract one per chloride.')
lab('beam','Cation conveyor','Ions','Metal|Na⁺|Mg²⁺|Al³⁺',6,2,'positive charges',(x,y)=>x*(1+y),'Multiply ion count by the positive charge on each.')
lab('dots','Ceramic kiln','Oxide ions','Al³⁺ ions',6,4,'',(x,y)=>y+' Al · balance '+(3*y-2*x),'Balance +3 per aluminum with −2 per oxide.')
lab('beam','Polarity scanner','Left|H|C|O','Right|H|Cl|F',2,0,'',(x,y)=>{let z=[22,26,34][x]-[22,32,40][y];return abs(z)/10+' gap · '+(z>0?'left':z<0?'right':'equal')},'Compare attraction scores H 2.2, C 2.6, O 3.4, Cl 3.2, F 4.0. The higher side pulls harder.')
lab('bond','Equal share bench','First|H|Cl|O','Second|F|O|Cl',1,2,'',(x,y)=>['H','Cl','O'][x]+'–'+['F','O','Cl'][y]+(x+y===3?' equal':' unequal'),'Identical atoms share equally.')
lab('bond','Dipole tester','Angle · degrees:90:180','Bond moment',120,3,'net units',(x,y)=>2*y*Math.cos(x*Math.PI/360),'Two equal pulls have net size 2 × pull × cos(half the angle). Opposite pulls cancel.')
lab('beam','Linear cancellation','Left pull','Right pull',5,5,'net right',(x,y)=>y-x,'Subtract opposite bond pulls in a straight molecule such as CO₂.')
lab('dots','Atom ledger','H₂ supplied','H₂O formed',4,3,'H atoms left',(x,y)=>2*x-2*y,'Count two H on each side. A deficit means you need more hydrogen.')
lab('stack','Oxygen balance','O₂ coefficient','CO₂ coefficient',5,5,'',(x,y)=>2*x+' O in · '+2*y+' O out','Keep subscripts fixed. Balance oxygen by adjusting coefficients in C + O₂ → CO₂.')
lab('drops','Fuel cell output','H₂ molecules','O₂ molecules',8,4,'water molecules',(x,y)=>2*min(f(x/2),y),'Each complete set of two H₂ and one O₂ makes two H₂O.')
lab('gas','Oxygen reserve','Water pairs ordered','O₂ available',3,5,'O₂ surplus',(x,y)=>y-x,'One O₂ makes two H₂O with enough hydrogen. Negative means short.')
lab('heat','Thermal jacket','Heat released · J','Surroundings · J/K',9,4,'K warming',(x,y)=>x/y,'For an exothermic process divide heat released by surroundings heat capacity.')
lab('heat','Cold pack','Energy absorbed · J','Leak · J',9,3,'J removed',(x,y)=>x-y,'Endothermic uptake removes heat. Subtract incoming heat leaks.')
lab('ruler','Catalyst ridge','Barrier · kJ/mol:20:60','Reduction · kJ/mol:0:20',45,12,'kJ/mol barrier',(x,y)=>x-y,'Subtract the lowering from the original activation barrier.')
lab('beam','Collision counter','Collisions/s','Successful tenths:1:10',9,7,'reactions/s expected',(x,y)=>x*y/10,'At the same temperature a lower barrier can increase the fraction of successful encounters.')
lab('scale','Closed flask','Solid · g','Liquid · g',9,4,'g total',(x,y)=>x+y,'In a closed flask all mass stays inside, including any gas.')
lab('gas','Vent recovery','Generated gas · g','Vented · g:0:5',7,3,'',(x,y)=>Math.max(x-y,0)+' g gas inside · '+min(x,y)+' g escaped','Track gas across the boundary. The vent cannot remove more gas than formed.')
// Industrial District
lab('stack','Counting line','Packs','Moles per pack',4,3,'×10²³ particles',(x,y)=>6.022*x*y,'Moles × 6.022 × 10²³ gives particle count.')
lab('dots','Sample divider','Moles','Equal bins',2,4,'×10²³ per bin',(x,y)=>6.022*x/y,'Divide all particles equally among the bins.')
lab('scale','Water mass desk','H count:1:4','O count:1:3',2,1,'g/mol',(x,y)=>x+16*y,'Add about 1 per H and 16 per O in the inventory.')
lab('scale','Carbon oxide ledger','C count:1:4','O count:1:4',1,2,'g/mol',(x,y)=>12*x+16*y,'Use 12 per C plus 16 per O for the formula mass.')
lab('scale','Mole hopper','Grams:10:90','Material|Water 18|CO₂ 44|O₂ 32',72,0,'mol',(x,y)=>x/[18,44,32][y],'Divide grams by molar mass in g/mol.')
lab('stack','Dry ice shipment','CO₂ mol per box','Boxes',3,5,'g shipment',(x,y)=>x*y*44,'Total CO₂ moles × 44 g/mol gives mass.')
lab('gas','Ammonia train','N₂ · mol','Parallel lines',4,3,'mol NH₃',(x,y)=>2*x*y,'N₂ + 3H₂ → 2NH₃. Each line has excess hydrogen.')
lab('gas','Hydrogen allocation','H₂ · mol','N₂ · mol',9,4,'mol NH₃ possible',(x,y)=>2*min(x/3,y),'Compare H₂ ÷ 3 with N₂. Double the smaller amount.')
lab('stack','Assembly bottleneck','A parts','B parts',8,3,'batches',(x,y)=>min(f(x/2),y),'Each batch needs 2 A and 1 B. Count whole batches only.')
lab('stack','Leftover sorter','A supply','B supply',5,5,'',(x,y)=>{let n=min(f(x/2),y);return x-2*n+' A · '+(y-n)+' B left'},'Subtract two A and one B for each complete batch.')
lab('ruler','Yield inspection','Actual · g','Maximum · g:10:20',9,12,'% yield',(x,y)=>100*x/y,'Percent yield = actual ÷ theoretical × 100.')
lab('scale','Batch forecast','Maximum · g:1:40','Yield %:0:100',20,75,'g actual',(x,y)=>x*y/100,'Multiply theoretical mass by yield as a fraction.')
lab('tank','Solution orders','Solute · mol','Final liters',7,4,'mol/L',(x,y)=>x/y,'Molarity = moles ÷ final liters.')
lab('drops','Precision dispenser','Portion · 100 mL','Stock · mol/L',3,4,'mol dispensed',(x,y)=>x*y/10,'Multiply liters by molarity. Each 100 mL is 0.1 L.')
lab('tank','Stock dilution','Final liters','Initial M',8,3,'M final',(x,y)=>y/x,'One liter of stock is diluted. C₂ = C₁V₁ ÷ V₂.')
lab('tank','Makeup valve','Stock · 100 mL','Dilution factor',3,4,'mL water added',(x,y)=>100*x*(y-1),'Assume additive volumes. Subtract stock from the desired final volume.')
lab('scale','Blend control','Solute · g','Solvent · g:1:30',5,15,'% by mass',(x,y)=>100*x/(x+y),'Divide solute mass by combined mass then multiply by 100.')
lab('stack','Recipe splitter','Batch · 10 g','Solute %:1:50',8,25,'g solute',(x,y)=>x*y/10,'Multiply total grams by mass percent ÷ 100.')
lab('bond','Ratio reducer','Carbon count','Hydrogen count:1:12',3,8,'',(x,y)=>{let a=x,b=y;while(b)[a,b]=[b,a%b];return 'C:H = '+x/a+' to '+y/a},'Divide both subscripts by their greatest common divisor.')
lab('dots','Glucose packaging','Glucose molecules','CH₂O groups per tray:1:6',5,6,'',(x,y)=>f(6*x/y)+' trays · '+6*x%y+' groups loose','Each C₆H₁₂O₆ contains six empirical CH₂O units. Divide into full trays and a remainder.')
// Energy City
lab('heat','Heating coil','Mass · g','Rise · K',7,4,'J heat',(x,y)=>4*x*y,'Q = mass × specific heat × rise. Use 4 J/(g·K).')
lab('heat','Thermal flywheel','Heat · J:1:60','Mass · g',48,4,'K rise',(x,y)=>x/(4*y),'Temperature rise = heat ÷ (mass × 4 J/(g·K)).')
lab('heat','Weather station','Air °C:-10:35','Sensor offset · °C:-3:3',24,3,'K corrected',(x,y)=>273.15+x-y,'Subtract sensor offset then add 273.15 to convert Celsius to kelvin.')
lab('ruler','Two thermometers','End K:290:320','Start K:280:300',310,295,'°C change',(x,y)=>x-y,'A kelvin interval equals a Celsius degree. Subtract starting temperature.')
lab('gas','Gas piston','Volume · L','Gas constant PV · L atm:4:16',4,12,'atm',(x,y)=>y/x,'With fixed gas amount and temperature, pressure = PV constant ÷ volume.')
lab('gas','Expansion lock','Starting atm','Expansion factor',7,4,'atm final',(x,y)=>x/y,'At constant temperature divide pressure by the volume multiplier.')
lab('heat','Rigid tank','Temperature · 100 K','Gas amount · mol',5,3,'atm approx.',(x,y)=>x*y/3,'For a 24.6 L tank use P = nRT/V with R ≈ 0.082 L·atm/(mol·K).')
lab('balloon','Flexible gas bag','Gas · mol','Pressure · atm',7,4,'L approx.',(x,y)=>24.6*x/y,'At 300 K use volume = moles × 24.6 ÷ pressure in atmospheres.')
lab('heat','Compressor','Heat in · J:0:50','Work on gas · J:0:20',35,18,'J gain',(x,y)=>x+y,'Add heat entering and work done on the system.')
lab('beam','Turbine','Heat absorbed · J:0:60','Work out · J:0:80',40,60,'J internal change',(x,y)=>x-y,'Change in internal energy = heat in − work out.')
lab('dots','Expansion chamber','Cells','Distinct particles',4,3,'arrangements',(x,y)=>x**y,'Each particle may choose any cell. Raise cell count to particle count.')
lab('gas','Phase space','Vapor cells:2:8','Particles',5,3,'× liquid arrangements',(x,y)=>(x/2)**y,'In this toy model each liquid particle has two positions. Compare vapor and liquid counts.')
lab('heat','Storage reaction','ΔH · kJ','TΔS · kJ:1:15',5,9,'kJ ΔG',(x,y)=>x-y,'Gibbs energy change = ΔH − TΔS.')
lab('ruler','Kinetic gate','ΔG · kJ:-6:6','Barrier · kJ:10:30',-4,25,'',(x,y)=>(x<0?'Forward favored':x===0?'Balanced':'Reverse favored')+' · barrier '+y+' kJ','Free energy sets direction at constant temperature and pressure. A separate barrier influences speed.')
lab('tank','Reversible flow','Forward/s','Reverse/s:1:10',6,6,'net/s',(x,y)=>x-y,'At equilibrium forward and reverse rates match.')
lab('dots','Equilibrium camera','Each direction/s','Exposure · s',7,3,'events · zero net',(x,y)=>2*x*y,'Count both directions during the exposure. They cancel in the net count.')
lab('tank','Acidity sensor','Sample pH:1:7','Reference pH:4:7',3,6,'× reference activity',(x,y)=>10**(y-x),'Activity ratio = 10 raised to reference pH minus sample pH.')
lab('drops','Acid dilution','Initial pH:1:3','Tenfold dilutions:0:3',2,3,'final pH approx.',(x,y)=>x+y,'For a dilute strong acid in this range each tenfold dilution raises pH about one.')
lab('wire','Electron relay','Donors','Electrons per donor',7,2,'electrons released',(x,y)=>x*y,'Oxidation releases electrons. Multiply donors by electrons lost per donor.')
lab('wire','Redox balance','Fe²⁺ donors','Cu²⁺ acceptors',8,4,'electron surplus',(x,y)=>x-2*y,'In this ledger each Fe²⁺ loses one electron and each Cu²⁺ needs two. Balance supply and demand.')
// Life Sciences Island
lab('bond','Carbon frame','Single bonds:0:3','Double bonds:0:2',1,1,'',(x,y)=>x+2*y>4?'Overfilled carbon':4-x-2*y+' H slots','Each single bond uses one slot and each double bond two of four.')
lab('bond','Carbon splice','Link|Single|Double|Triple','Extra single bonds:0:3',1,2,'',(x,y)=>x+y>3?'Too many bonds':(x+1)+' shared pairs · '+(3-x-y)+' slots open','Check one carbon. Count one pair per bond line plus each extra single bond.')
lab('chain','Alkane garden','Carbons','Chains',5,3,'H atoms',(x,y)=>(2*x+2)*y,'An open saturated chain has 2C + 2 hydrogens.')
lab('chain','Fuel library','Carbon count','Hydrogens:2:22',5,12,'',(x,y)=>'C'+x+'H'+y+(y===2*x+2?' fits':' mismatch'),'Adjust hydrogen count to 2C + 2 for an alkane.')
lab('chain','Ethene loom','Carbons:2:10','Double bonds:1:3',4,2,'',(x,y)=>y>=x?'Not enough links':'C'+x+'H'+(2*x+2-2*y),'Start at 2C + 2. Each double bond removes room for two H in an open chain.')
lab('chain','Hydrogenation line','Alkenes','H₂ molecules',7,4,'',(x,y)=>min(x,y)+' saturated · '+Math.max(0,x-y)+' alkenes left','Each open chain with one double bond consumes one H₂ to become saturated.')
lab('chain','Isomer studio','Backbone:3:6','Methyl branches:0:2',3,1,'',(x,y)=>'C'+(x+y)+'H'+(2*(x+y)+2)+' · '+y+' branches','Count backbone plus branches. Changing connectivity can preserve the molecular formula.')
lab('chain','Ring closure','Carbons:3:8','Shape|Open|Ring',4,1,'',(x,y)=>'C'+x+'H'+(2*x+2-2*y),'Closing a saturated chain to one ring replaces two C–H bonds with one C–C bond.')
lab('bond','Solvent cabinet','Skeleton|CH₃|CH₃CH₂','End|–H|–OH|–Cl',1,1,'',(x,y)=>['CH₃','CH₃CH₂'][x]+['H','OH','Cl'][y]+' · '+['alkane','alcohol','haloalkane'][y],'Look for an OH group attached to a saturated carbon.')
lab('bond','Ether bridge','Left|CH₃|C₂H₅','Right|H|CH₃|C₂H₅',1,1,'',(x,y)=>['CH₃','C₂H₅'][x]+'–O–'+['H','CH₃','C₂H₅'][y]+(y?' ether':' alcohol'),'An ether links two carbon groups through oxygen.')
lab('bond','Carbonyl clues','Tail|CH₃|C₂H₅','Cap|H|CH₃|OH',1,0,'',(x,y)=>['CH₃','C₂H₅'][x]+'CO'+['H','CH₃','OH'][y]+' · '+['aldehyde','ketone','acid'][y],'A hydrogen directly attached to a carbonyl carbon identifies an aldehyde.')
lab('chain','Ketone locator','Chain length:3:8','Carbonyl position:1:6',5,3,'',(x,y)=>y>x?'Outside chain':x+' C · '+(y===1||y===x?'aldehyde':'ketone '+min(y,x-y+1)),'An internal carbonyl between two carbon groups is a ketone. Number from the nearer end.')
lab('bond','Acid garden','Acid groups','Protons lost:0:5',6,4,'',(x,y)=>Math.max(0,x-y)+' COOH · '+min(x,y)+' COO⁻','Each carboxylic acid group can donate one proton.')
lab('beam','Conjugate trap','Neutral HA molecules','Protons removed:0:5',7,3,'',(x,y)=>-min(x,y)+' charge · '+Math.max(0,x-y)+' HA left','Each neutral HA becomes A⁻ upon losing H⁺.')
lab('bond','Aroma bench','Acid carbons','Alcohol carbons',3,2,'',(x,y)=>x+' acid C + '+y+' alcohol C → '+(x+y)+' C ester','Joining one acid and one alcohol retains their carbons and releases water.')
lab('drops','Ester separator','Ester mol','Collection fifths',8,4,'g water trapped',(x,y)=>18*x*y/5,'One mole of water per mole of ester. Collect the selected fraction of 18 g/mol.')
lab('bond','Mirror center','Third group|H|Cl|F','Fourth group|H|OH|Br',1,2,'',(x,y)=>'H, OH, '+['H','Cl','F'][x]+', '+['H','OH','Br'][y]+(x&&y===2?' · distinct':' · repeat'),'A tetrahedral carbon needs four different attachments for this type of chirality.')
lab('dots','Binding pocket','Mirror form|Left|Right','Pocket|Left|Right',1,1,'',(x,y)=>(y?'Right':'Left')+(x===y?' pocket binds':' pocket rejects'),'This selective model accepts a matching spatial arrangement. Real binding can be partial.')
lab('chain','Polymer loom','Ethene units','Chains',8,4,'backbone carbons',(x,y)=>2*x*y,'Each ethene repeat adds two carbons to a polyethylene backbone.')
lab('stack','Polymer cutter','Repeats:10:100','Equal segments',90,3,'carbons per segment (mean)',(x,y)=>2*x/y,'Divide twice the repeat count by the number of segments.')
// Technology District
lab('wire','Charge gate','Charge · C','Time · s',7,4,'A',(x,y)=>x/y,'Current = charge ÷ time.')
lab('wire','Pulse charger','Current · A','Pulse · s',6,3,'C delivered',(x,y)=>x*y,'Charge = current × time.')
lab('wire','Energy meter','Charge · C','Voltage · V',8,4,'J transferred',(x,y)=>x*y,'Energy = charge × voltage.')
lab('beam','Voltage probe','Energy · J:1:30','Charge · C',21,3,'V',(x,y)=>x/y,'Voltage = joules ÷ coulombs.')
lab('wire','Resistor rack','Supply · V:1:12','Resistance · Ω',11,4,'A',(x,y)=>x/y,'Ohm’s law gives current = voltage ÷ resistance.')
lab('wire','Series bridge','First Ω','Second Ω',7,4,'A at 12 V',(x,y)=>12/(x+y),'Series resistances add. Divide 12 V by their sum.')
lab('wire','Grid load','Voltage · V','Current · A',9,4,'W',(x,y)=>x*y,'Electrical power = voltage × current.')
lab('heat','Heater timer','Power · W','Duration · s:1:10',8,7,'J',(x,y)=>x*y,'Energy in joules = watts × seconds.')
lab('beam','Band gap scan','Energy · eV','Sample|Metal 0|Chip 2|Glass 8',5,1,'eV above gap',(x,y)=>x-[0,2,8][y],'Subtract the model gap in eV. A negative result is below threshold.')
lab('beam','Photon sorter','Photons at 3 eV','Gap · eV',8,2,'eligible photons',(x,y)=>y<=3?x:0,'Each photon must meet the gap on its own in this model.')
lab('bond','Silicon scaffold','Central Si sites','Neighbors per site:0:4',6,3,'open slots',(x,y)=>x*(4-y),'Each model site needs four neighbors. Count missing bonds at the marked centers.')
lab('dots','Crystal network','Silicon atoms','Links per atom:2:4',8,4,'bonds in periodic model',(x,y)=>x*y/2,'Each covalent link has two ends. Divide total ends by two. Fractional results flag unmatched ends.')
lab('atom','Donor tracker','Substitutions','Dopant|B 3|Si 4|P 5',7,2,'extra valence electrons',(x,y)=>x*(y-1),'Subtract four silicon valence electrons from each replacement count. Negative indicates holes.')
lab('wire','Carrier sweep','Donors','Acceptors:0:5',9,3,'',(x,y)=>abs(x-y)+(x>=y?' excess electrons':' holes'),'One acceptor offsets one donor in this fully ionized model.')
lab('beam','Light detector','Photon energy · eV','Gap · eV',6,4,'',(x,y)=>x<y?'No response':'Detected · '+(x-y)+' eV excess','Photon energy must reach the gap. Excess energy is the difference.')
lab('ruler','Color cutoff','Gap · eV:1:5','Wavelength · 100 nm:1:9',2,5,'',(x,y)=>f(1240/x)+' nm limit · '+(100*y<=1240/x?'passes':'too long'),'Maximum wavelength in nm ≈ 1240 ÷ gap in eV.')
lab('beam','Solar array','Input · 100 W','Efficiency %:1:50',3,25,'W useful',(x,y)=>x*y,'Multiply incoming watts by efficiency divided by 100.')
lab('heat','Panel cooler','Input · 10 W','Useful fifths',9,2,'W waste heat',(x,y)=>10*x*(1-y/5),'In this model the input not converted to electricity becomes heat.')
lab('wire','Battery bank','Hours','Load · 5 W',6,3,'Wh used',(x,y)=>5*x*y,'Energy in watt-hours = watts × hours.')
lab('ruler','Blackout reserve','Capacity · 10 Wh','Load · 5 W',8,3,'hours available',(x,y)=>10*x/(5*y),'Runtime = usable watt-hours ÷ watts. Ignore losses.')
// Space Colony
lab('tank','Life support','Inlet · kg/h','Outlet · kg/h',7,4,'kg/h stored',(x,y)=>x-y,'Accumulation = inlet − outlet.')
lab('tank','Airlock balance','Supply · kg/h:1:15','Leak · kg/h',12,4,'kg/h safe withdrawal',(x,y)=>x-y,'For steady inventory subtract leak from supply. Negative means a shortage.')
lab('tank','Nutrient mixer','Salt · kg/h','Water · 10 kg/h',6,3,'% salt',(x,y)=>100*x/(x+10*y),'Salt mass fraction = salt flow ÷ total flow.')
lab('drops','Hydroponic feed','Stock · L/h','Water · L/h',7,3,'g/L',(x,y)=>10*x/(x+y),'Stock is 10 g/L. Divide hourly salt mass by combined liters per hour.')
lab('tank','Splitter valve','Feed · 10 kg/h','Left · kg/h:0:10',8,7,'kg/h right',(x,y)=>10*x-y,'Right stream = total feed − left stream.')
lab('tank','Habitat branches','Inlet · 10 kg/h','Left %:0:100',8,25,'kg/h to right',(x,y)=>10*x*(1-y/100),'Multiply inlet by the fraction not diverted left.')
lab('tank','Return pipe','Fresh · 10 L/h','Recycle · L/h',6,5,'L/h to unit',(x,y)=>10*x+y,'Internal flow = fresh feed + recycle.')
lab('tank','Purge controller','Return · 10 L/h','Purge %:0:50',9,20,'L/h recycled',(x,y)=>10*x*(1-y/100),'Recycle the part of the return that was not purged.')
lab('dots','Converter','Feed · 10 mol','Unreacted · mol:0:10',5,8,'% converted',(x,y)=>100*(1-y/(10*x)),'Conversion = 100 × (feed − unreacted) ÷ feed.')
lab('stack','Unreacted cargo','Feed · 10 mol','Conversion %:0:100',5,60,'mol remaining',(x,y)=>10*x*(1-y/100),'Remaining = feed × (1 − conversion fraction).')
lab('tank','Holding tank','Tank · 10 L','Throughput · L/min',7,4,'min residence',(x,y)=>10*x/y,'Residence time = liquid volume ÷ flow.')
lab('tank','Contact chamber','Flow · L/min','Required minutes',9,4,'L required',(x,y)=>x*y,'Size a full chamber by multiplying flow by contact time.')
lab('heat','Heat exchanger','Rise · K','Flow · kg/s',7,3,'kW duty',(x,y)=>4*x*y,'Multiply flow by rise and heat capacity of 4 kJ/(kg·K).')
lab('heat','Radiator loop','Duty · 10 kW','Coolant · kg/s',8,4,'K rise',(x,y)=>10*x/(4*y),'Divide duty by flow × 4 kJ/(kg·K).')
lab('filter','Membrane','Concentration gap','Thickness factor',7,4,'relative flux',(x,y)=>x/y,'At fixed diffusivity, flux scales with concentration gap divided by thickness.')
lab('filter','Oxygen exchange','Area · m²','Flux · g/m²/h',8,3,'g/h transferred',(x,y)=>x*y,'Multiply flux per square meter by total area.')
lab('cube','Habitat shell','Edge · m','Detached cubes',6,3,'',(x,y)=>6*x*x*y+' m² · '+x**3*y+' m³','Each cube has six square faces and volume equal to edge cubed.')
lab('cube','Insulation audit','Edge · m','Exposed faces:1:6',8,5,'m² per m³ exposed',(x,y)=>y/x,'Divide exposed area by volume. Face count × edge² ÷ edge³ = face count ÷ edge.')
lab('drops','Water recovery','Demand · 10 L/day','Recovery %:60:100',8,95,'L/day returned',(x,y)=>10*x*y/100,'Recovered water = demand × recovery fraction.')
lab('tank','Orbital water loop','Crew','Recovery %:60:100',8,95,'kg/day makeup',(x,y)=>25*x*(1-y/100),'Each crew member needs 25 kg/day. Replace the unrecovered share of total demand.')

// Field assignments follow the campaign order. The numerical specification comes from the model.
const jobs=`Inflate a weather balloon without wasting the remaining air|Prove which trail markers have mass using lamps and pebbles
Build a frozen lookout above the flood line|Bridge a crack with room for the ends to rest on stone
Keep seedling roots covered in a shallow trough|Store the waterfall surge before the next rain
Let fine grit through to a settling pond|Recover fresh water from a salty spring
Tune a landing cushion for the ranger drone|Keep an air pocket inside a submerged bell
Chill the trail until water starts turning solid|Melt drinking water while leaving an ice reserve
Budget the water left after a sunny day|Cool a fog collector until it catches moisture
Choose a tool to score a trail stone|Reflect a rescue signal back through the trees
Fish lost clips from the stream bed|Clear iron scraps without removing mulch
Account for oxygen in a corroded gate|Cut enough repair pieces from the fallen trees
Load two kinds of ore onto the lift|Weigh a delivery without counting the bin
Span a tunnel with survey rods|Allow for the cable hidden in a splice
Bottle water for a mine rescue|Predict when the flooded shaft will empty
Cut a pillar to fit the stone order|Calculate how much extra space a growing crystal needs
Read a cylinder after lowering a gem|Measure only the solid part of a hollow carving
Identify a dense ore sample|Cast a counterweight for the cable car
Keep a marker buoy visible above water|Trim a research submarine to stay level
Measure warming in a frozen cavern|Check the overnight temperature of stored samples
Grade a shipment of mixed gold and silver|Separate pure compounds from mixtures
Test grain size without changing the water supply|Repeat a temperature test before reopening the mine
Count oxygen atoms in a diver’s air sample|Match loose atoms to water molecules
Correct a gas label before shipping|Inventory the atoms in a treatment additive
Count oxygen bound in a gas shipment|Trace atoms in sugar entering the river
Pack hydrogen into water crates|Reconcile the atoms still on the dock
Find which kitchen sample settles out|Set the sweetness of a drink dispenser
Track grit approaching the bottom of a basin|Pour off clean liquid without disturbing sediment
Recover dry salt from a seaside pan|Capture steam before it escapes the still
Match a mineral standard|Weigh the salt for an aquarium
Reduce a solution’s strength with fresh water|Show where the tracer goes after dilution
Recover surplus crystals from a cooling tray|Fill a solution to its measured capacity
Identify a nucleus in a space sample|Navigate the element map by changing proton count
Cancel the charge on an incoming atom|Inventory electrons in a neutral beam
Blend isotope markers for a detector|Infer the unseen neutrons in a core
Tune the gate to accept a negative ion|Route a packet of charged particles
Find a position by row and family|Advance the scanner to the next requested element
Inspect the outer shell of an atom|Complete the second shell without overfilling it
Pair two elements with similar behavior|Audit the electrons available for bonding
Check a lamp for a full outer shell|Isolate one colored line from a lamp
Select a rod for the test circuit|Count moving carriers crossing the sensor
Match an atom to its occupied layers|Fit a line of atoms into a nanoscale gap
Allocate electrons to shared bonds|Leave enough electrons after forming a triple bond
Pair positive and negative ions into salt|Balance a magnesium chloride panel
Load the positive side of a ceramic mix|Make a neutral aluminum oxide batch
Locate the electron-rich end of a bond|Build a bond with no preferred end
Bend a model until its two pulls combine correctly|Cancel opposing pulls in a linear molecule
Track unused hydrogen through a reaction|Balance oxygen without editing a molecule
Produce water for the crew|Reserve oxygen after a water order
Collect heat released into a jacket|Compensate for heat leaking into a cold pack
Lower the energy hill for a reaction|Tune the number of productive encounters
Verify the mass before sealing a flask|Account for gas escaping through a vent
Package a particle order in mole lots|Divide a sample evenly between bins
Reconstruct the molar mass of water|Calibrate a carbon oxide balance
Fill a hopper using mass instead of particle count|Ship a requested mass of solid carbon dioxide
Schedule parallel ammonia lines|Find the limiting gas in a feed mixture
Set the assembly line speed from its bottleneck|Recover spare parts after a production run
Audit the actual yield against the maximum|Forecast how much material to ship
Prepare a solution for a customer|Dispense a measured portion of stock
Dilute a one-liter concentrate|Set the water valve for a batch
Match a product label by mass|Calculate the required solute for a recipe
Print the simplest carbon to hydrogen ratio|Group glucose inventories into empirical units
Size a heater for a sample|Limit the rise of a thermal store
Correct a weather sensor and report in kelvin|Compare a temperature change on two scales
Compress trapped gas to a pressure specification|Expand a cylinder before opening the lock
Set a rigid tank’s pressure|Inflate a flexible reservoir at constant temperature
Track energy entering a compressor|Account for work leaving a turbine
Open enough cells for the particle arrangements|Compare two phase models
Test whether energy storage is favored|Separate reaction direction from its barrier
Balance two opposing streams|Photograph events hidden by zero net change
Compare a sample with a reference pH|Dilute a strong acid in the simulator
Track electrons leaving donors|Match electron loss to electron demand
Complete the open slots around carbon|Check one end of a carbon link
Count hydrogens across a fuel shipment|Match a sample to an open saturated chain
Add extra bonds while keeping carbon connected|Reduce a stock of unsaturated molecules
Branch a chain while preserving its formula|Close a ring and account for lost hydrogen
Identify an alcohol by its end group|Build an oxygen bridge between carbon groups
Attach the end group of an aldehyde|Locate a ketone inside a chain
Track which acid groups still hold protons|Measure charge after proton loss
Trace both carbon sources into an ester|Recover the water byproduct from ester formation
Build a center with four different groups|Test a mirror form against a selective pocket
Grow multiple polyethylene chains|Divide a polymer into shorter sections
Measure the current crossing a gate|Deliver a charge pulse
Budget the energy used by a circuit|Infer voltage from a meter reading
Limit current using a single resistor|Wire two resistors into a series path
Size the load on a power supply|Run a heater for a measured interval
Test a material’s threshold for excitation|Sort light pulses that can cross a gap
Count unfinished links on silicon sites|Count each shared crystal bond once
Replace silicon sites with donor atoms|Balance electron donors against acceptors
Trigger a light sensor with energy to spare|Choose a wavelength for a semiconductor
Meet the output of a solar array|Route unused power to a cooling system
Size storage for a night shift|Estimate runtime during a blackout
Rebuild reserves in the air system|Find a steady withdrawal despite a leak
Blend salt into a water supply|Feed a crop bed at the correct strength
Route the right branch of a pipe|Split supplies between living modules
Restore internal flow with returned water|Purge part of a recycle stream
Measure conversion in a processing unit|Count remaining material for the next pass
Hold a liquid long enough for treatment|Size a chamber for the required contact time
Recover heat from a warm waste stream|Limit temperature rise in the coolant
Adjust a membrane to control transfer|Size the area of an oxygen exchanger
Compare the shell and living space of modules|Measure heat exposure per unit of living space
Recover water from the habitat drain|Keep the colony supplied with minimum fresh makeup`.split(/[|\n]/)
models.forEach((m,i)=>m.job=jobs[i])
