export type Rarity='common'|'uncommon'|'rare'|'epic'|'legendary'|'mystical'|'exotic';
export type SkillDef={id:string;icon:string;name:string;element:string;cooldown:number;damage:number;aoe:number;description:string;traits:string[]};
export const skills:SkillDef[]=[
{id:'lightning-spear',icon:'⚡',name:'Lightning Spear',element:'Lightning',cooldown:1400,damage:24,aoe:28,description:'Pierces the nearest line of enemies.',traits:['Forking Spear','Static Chain','Ionized Edge','Storm Lance']},
{id:'lightning-orb',icon:'🔮',name:'Lightning Orb',element:'Lightning',cooldown:2600,damage:15,aoe:70,description:'Orbiting storm orb shocks nearby foes.',traits:['Twin Orbs','Tesla Field','Long Orbit','Overcharge']},
{id:'meteor-shower',icon:'☄️',name:'Meteor Shower',element:'Fire',cooldown:5200,damage:42,aoe:86,description:'Calls realistic meteors with explosions.',traits:['Burning Sky','More Meteors','Crater Heat','Doomfall']},
{id:'asteroid',icon:'🪨',name:'Asteroid',element:'Earth',cooldown:6500,damage:85,aoe:120,description:'A massive rock crushes elites and bosses.',traits:['Gravity Well','Splinters','Dense Core','Extinction']},
{id:'firework',icon:'🎆',name:'Firework',element:'Arcane',cooldown:1800,damage:18,aoe:44,description:'Color bursts seek random targets.',traits:['Grand Finale','Spark Rain','Bigger Burst','Festival']},
{id:'zeus',icon:'🔱',name:'Zeus Transformation',element:'Lightning',cooldown:11000,damage:70,aoe:150,description:'Mjolnir Slam, Throw, then Final Wipe.',traits:['God Mode','Returning Hammer','Final Wipe+','Thunder King']},
{id:'earthquake',icon:'🌋',name:'Earthquake',element:'Earth',cooldown:7000,damage:38,aoe:190,description:'Shockwaves knock back everything nearby.',traits:['Fault Line','Aftershock','Rupture','World Breaker']},
{id:'arcane-rift',icon:'🌀',name:'Arcane Rift',element:'Arcane',cooldown:3600,damage:28,aoe:92,description:'A void zone ticks damage and slows.',traits:['Bigger Rift','Mana Leak','Portal Pull','Singularity']},
{id:'water-prison',icon:'💧',name:'Water Prison',element:'Water',cooldown:4200,damage:25,aoe:105,description:'Bubbles enemies, applying slow and splash.',traits:['Tidal Lock','Cold Water','Bubble Pop','Abyssal Cell']},
{id:'dark-pact',icon:'🌑',name:'Dark Pact',element:'Dark',cooldown:4800,damage:50,aoe:80,description:'High damage cone with a tiny self-debuff.',traits:['Lifesteal','Umbral Cone','Fear','Eclipse']}
];
export const fruitSkills={
'Magma Fruit':['Magma Shower','Volcanic Charge','Great Magma Hound','Volcanic Storm','Volcanic Lightning','Volcanic Thunderstorm'],
'Lightning Fruit':['Electrical Dragon','Thunderstorm I','Thunderstorm II','Lightning Judgement Burst','Thunder Bomb','Lightning Assault']
};
export const artifacts=[
['common','Copper Cog','+8% attack'],['common','Field Rations','+1 regen'],['common','Kinetic Boots','+6% speed'],['common','Glass Charm','+10% damage, +6% damage taken'],['common','XP Magnet','XP Retrieve effect: X% * XP Gain %'],['common','Rusty Scope','+8% projectile speed'],['common','Battery Cell','+5% cooldown reduction'],['common','First Aid Drone','+20 max health'],['common','Lucky Bolt','+5% crit'],['common','Heavy Plate','-8% damage taken, -5% speed'],
['uncommon','Plasma Lens','+18% AoE'],['uncommon','Frost Capacitor','hits slow enemies'],['uncommon','Vampire Circuit','kills heal 1'],['uncommon','Greedy Contract','+30% gold, -10% attack'],['uncommon','Meteor Alloy','fire skills +20%'],['uncommon','Storm Relay','lightning chains once'],
['rare','Chrono Regulator','-18% cooldown'],['rare','Boss Brand','+35% boss damage'],['rare','Dark Reactor','+45% damage, drains regen'],['rare','Gem Compass','chests grant gems'],
['epic','Singularity Core','+60% AoE, -8% speed'],['epic','Phoenix Ash','revive once'],['epic','Mjolnir Fragment','Zeus skills +75%'],['epic','Toxic Crown','enemies poisoned, -20 max health'],
['legendary','Arcane Crown','all skills +80% damage'],['legendary','Time Knife','manual skills reset on elite kill'],
['mystical','Ocean Heart','water skills freeze bosses briefly'],['mystical','Void Halo','dark skills execute low health enemies'],['mystical','Comet Engine','meteor/asteroid double cast'],
['exotic','Magma Beast','2% chance: x10 all skill damage, +250% AoE, -100% cooldown. Lightning AoE deals +100% damage and +150% AoE.']
] as [Rarity,string,string][];
export const rarityWeights:Record<Rarity,number>={common:50,uncommon:20,rare:10,epic:8,legendary:5.5,mystical:4.5,exotic:2};
export const comboText='Max any two level-7 skills to unlock combined casts such as Storm Meteor, Void Tide, and Hammerquake.';
