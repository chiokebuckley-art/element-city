// One anchor term per lesson, in course order. Extra vocabulary points back to the same experiments.
export const anchors=`Matter
Solid
Liquid
Mixture
Gas
Melting
Condensation
Physical property
Magnetism
Chemical change
Mass
Length
Volume
Cubic centimeter
Displacement
Density
Buoyancy
Temperature
Element
Fair test
Molecule
Chemical symbol
Subscript
Coefficient
Solution
Sedimentation
Distillation
Concentration
Dilution
Saturation
Atomic number
Neutral atom
Isotope
Ion
Periodic table
Electron shell
Element family
Noble gas
Metal
Atomic radius
Covalent bond
Ionic bond
Charge balance
Bond polarity
Molecular geometry
Conservation of atoms
Balanced equation
Exothermic reaction
Reaction rate
Conservation of mass
Mole
Molar mass
Amount of substance
Mole ratio
Limiting reactant
Percent yield
Molarity
Stock solution
Mass percent
Empirical formula
Specific heat capacity
Kelvin
Boyle’s law
Ideal gas law
First law of thermodynamics
Entropy
Gibbs free energy
Dynamic equilibrium
pH
Redox reaction
Carbon skeleton
Alkane
Alkene
Isomer
Functional group
Carbonyl group
Carboxylic acid
Ester
Chirality
Polymer
Electric charge
Voltage
Resistance
Electric power
Band gap
Crystal lattice
Doping
Photon
Solar cell
Battery capacity
Control volume
Mixing
Flow splitter
Recycle stream
Conversion
Residence time
Heat exchanger
Diffusion
Surface area to volume ratio
Water recovery`.split('\n')
export const extra=`0|Particle|A tiny piece of matter. A dot in the model can stand for an atom or a molecule.
0|Mass of air|Air contains particles with mass. A rigid tank gains mass when more air is pumped in.
1|Freezing|A liquid becomes a solid. Its particles can still vibrate around fixed positions.
2|Fluid|A substance that flows and takes the shape of its surroundings. Liquids and gases are fluids.
3|Filter|A barrier with openings that let some material through while trapping larger particles.
3|Filtration|Separating material by passing a mixture through a filter.
4|Pressure|Force spread over an area. Gas particles hit the walls of a container and push on them.
5|Melting point|The temperature where solid and liquid can coexist at a given pressure.
6|Vapor|The gas form of a substance such as water.
6|Dew point|The temperature at which cooling air first becomes saturated with water vapor, at fixed pressure and water content. Further cooling can form drops.
6|Evaporation|Particles leave a liquid surface and become gas. This can happen below the boiling point.
7|Hardness|How difficult it is to scratch or indent a material.
8|Magnet|An object that produces a magnetic field and can attract materials such as iron.
9|Oxidation of iron|Iron reacts with oxygen in the presence of moisture to form rust.
9|Physical change|A change in shape or state that leaves the chemical identity the same.
10|Gram|A mass unit. One thousand grams make a kilogram.
10|Tare|Resetting a scale with the empty container on it so the display measures the contents.
12|Liter|A volume of 1,000 cubic centimeters.
12|Milliliter|One thousandth of a liter, equal to one cubic centimeter.
14|Water displacement|The volume pushed aside when part or all of an object goes under the surface.
16|Buoyant force|The upward force a fluid exerts on an object, equal in size to the weight of fluid displaced.
17|Celsius|A temperature scale where pure water freezes near 0 degrees at ordinary atmospheric pressure.
18|Compound|A substance made of atoms of at least two elements chemically joined in a definite proportion.
18|Pure substance|Material with one chemical identity and consistent composition.
19|Variable|Something that can change or be measured in a test.
20|Atom|The smallest unit of an element that keeps its chemical identity. It has a nucleus surrounded by electrons.
21|Chemical formula|A shorthand showing the types and numbers or ratios of atoms in a substance.
24|Solute|The substance spread throughout a solution. Salt is the solute when it dissolves in water.
24|Solvent|The substance that does the dissolving. In salt water the water is the solvent.
24|Dissolving|Particles of one substance separate and spread through another on the molecular or ionic scale.
25|Suspension|A mixture with particles large enough to settle or be trapped by a suitable filter.
25|Decanting|Carefully pouring off the upper liquid while leaving settled material behind.
26|Boiling|Vapor bubbles form throughout a liquid when vapor pressure reaches the surrounding pressure.
29|Solubility|The maximum amount that dissolves under specified conditions at equilibrium.
30|Proton|A particle with one positive elementary charge. The number in the nucleus determines the element.
30|Nucleus|The small dense center of an atom containing protons and usually neutrons.
31|Electron|A particle with one negative elementary charge. In an atom electrons occupy regions around the nucleus.
32|Neutron|A particle with no net electric charge found in most nuclei.
32|Mass number|The total count of protons and neutrons in one nucleus.
33|Cation|An ion with positive charge. It has fewer electrons than protons.
33|Anion|An ion with negative charge. It has more electrons than protons.
34|Period|A horizontal row of the periodic table.
34|Group|A vertical column of the periodic table. Members often behave in similar ways.
35|Valence electron|An electron that can participate in bonding, usually in an outer shell.
36|Alkali metal|A member of the first column of the periodic table, excluding hydrogen.
36|Halogen|An element in group 17. Many halogen atoms readily gain an electron.
38|Conductor|A material in which charge can move readily.
40|Chemical bond|An attraction that holds atoms or ions together.
40|Double bond|A covalent bond involving two shared electron pairs.
40|Triple bond|A covalent bond involving three shared electron pairs.
41|Ionic lattice|A repeating arrangement of positive and negative ions held together by electric attraction.
43|Electronegativity|How strongly an atom in a bond attracts the shared electrons.
44|Dipole|A separation of positive and negative charge. Bond directions determine if their effects cancel.
45|Reactant|A starting substance consumed in a reaction.
45|Product|A substance formed by a reaction.
45|Chemical reaction|Atoms rearrange into new substances as bonds change.
46|Stoichiometry|Using a balanced reaction to connect amounts consumed and formed.
47|Endothermic reaction|A reaction that takes in heat from its surroundings at constant pressure.
48|Catalyst|A substance that speeds up a reaction by providing another route and is regenerated overall.
48|Activation energy|The energy barrier associated with a reaction pathway.
49|Closed system|A system that exchanges no matter with its surroundings. Energy can still cross the boundary.
50|Avogadro constant|The particle count per mole, exactly 6.02214076 × 10²³ per mole.
54|Excess reactant|A starting material left over when the limiting reactant is used up.
55|Theoretical yield|The maximum amount of product predicted from the starting quantities and balanced equation.
55|Actual yield|The amount of product actually obtained.
59|Molecular formula|The actual number of atoms of each element in one molecule.
60|Heat|Energy transferred because of a difference in temperature.
61|Absolute zero|The zero of the Kelvin scale, equal to −273.15 °C.
63|Ideal gas|A model whose particles occupy negligible space and have no long range attractions.
64|Internal energy|Energy associated with the motion and interactions of particles in a system.
66|Enthalpy|A system’s internal energy plus pressure times volume. Its change gives the heat at constant pressure when only expansion work occurs.
67|Equilibrium|A state where opposing processes balance and there is no overall change.
68|Acid|A substance that can donate a proton to a base.
68|Base|A substance that can accept a proton from an acid.
69|Oxidation|Loss of electrons or an increase in oxidation number.
69|Reduction|Gain of electrons or a decrease in oxidation number.
70|Hydrocarbon|A compound made only of carbon and hydrogen.
74|Alcohol|An organic compound with a hydroxyl group attached to a saturated carbon.
74|Ether|An oxygen atom linking two carbon groups through single bonds.
75|Aldehyde|A carbonyl group with at least one hydrogen attached to its carbon.
75|Ketone|A carbonyl group with its carbon attached to two carbon groups.
78|Enantiomer|One of two molecules that are mirror images and cannot be aligned exactly by rotation.
79|Monomer|A small molecule that can chemically join others to form a polymer.
80|Electric current|The amount of electric charge crossing a point per unit time.
82|Ohm’s law|For an ohmic component at constant temperature, voltage equals current times resistance.
84|Semiconductor|A material whose conductivity can be strongly controlled by impurities, light or temperature.
86|Dopant|A small amount of added material that changes the available charge carriers.
90|Mass balance|Mass accumulating inside a boundary equals mass entering minus mass leaving.
93|Purge|Part of a circulating stream removed to prevent unwanted material building up.
95|Flow rate|Amount crossing a boundary per unit time.
97|Concentration gradient|How quickly concentration changes with position. Ordinary diffusion tends to reduce the difference.`.split('\n').map(s=>s.split('|'))
