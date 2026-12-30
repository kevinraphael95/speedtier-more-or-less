// ===== 1. COULEURS DES TYPES POKÉMON =====
const TYPE_COLORS = {
  "Acier":    { bg: "#64748b", light: "#94a3b8" },
  "Combat":   { bg: "#dc2626", light: "#f87171" },
  "Dragon":   { bg: "#4f46e5", light: "#818cf8" },
  "Eau":      { bg: "#0284c7", light: "#38bdf8" },
  "Électrik": { bg: "#eab308", light: "#facc15" },
  "Fée":      { bg: "#ec4899", light: "#f472b6" },
  "Feu":      { bg: "#ea580c", light: "#fb923c" },
  "Glace":    { bg: "#06b6d4", light: "#22d3ee" },
  "Insecte":  { bg: "#65a30d", light: "#a3e635" },
  "Normal":   { bg: "#71717a", light: "#a1a1aa" },
  "Plante":   { bg: "#16a34a", light: "#4ade80" },
  "Poison":   { bg: "#9333ea", light: "#c084fc" },
  "Psy":      { bg: "#db2777", light: "#f472b6" },
  "Roche":    { bg: "#a16207", light: "#ca8a04" },
  "Sol":      { bg: "#b45309", light: "#f59e0b" },
  "Spectre":  { bg: "#6d28d9", light: "#a78bfa" },
  "Ténèbres": { bg: "#3f3f46", light: "#71717a" },
  "Vol":      { bg: "#0ea5e9", light: "#7dd3fc" }
};

// ===== 2. DONNÉES EN LIGNE : sets Smogon (via pkmn) + PokéAPI =====
const SETS_URL="https://pkmn.github.io/smogon/data/sets/", FORMATS=["gen9ou","gen9uu","gen9ubers"];
const API="https://pokeapi.co/api/v2/";
const TYPE_FR={normal:"Normal",fire:"Feu",water:"Eau",electric:"Électrik",grass:"Plante",ice:"Glace",fighting:"Combat",poison:"Poison",ground:"Sol",flying:"Vol",psychic:"Psy",bug:"Insecte",rock:"Roche",ghost:"Spectre",dragon:"Dragon",dark:"Ténèbres",steel:"Acier",fairy:"Fée"};
const FORM_FR={therian:"Totémique",alola:"d’Alola",galar:"de Galar",hisui:"de Hisui",paldea:"de Paldea",speed:"Vitesse",attack:"Attaque",defense:"Défense",wash:"Lavage",heat:"Chaleur",mow:"Tonte",frost:"Froid",fan:"Hélice",wellspring:"du Puits",hearthflame:"du Fourneau",cornerstone:"de la Pierre",crowned:"Couronné"};
const ALIAS={"ogerpon-wellspring":"ogerpon-wellspring-mask","ogerpon-hearthflame":"ogerpon-hearthflame-mask","ogerpon-cornerstone":"ogerpon-cornerstone-mask","indeedee-f":"indeedee-female"};
const slug=t=>t.toLowerCase().replace(/[’'.:%(),]/g,"").trim().replace(/\s+/g,"-");
const one=v=>Array.isArray(v)?pickRandom(v):v;
const fr=d=>d.names.find(n=>n.language.name==="fr")?.name;

// Cache : en mémoire, et dans le navigateur pour les visites suivantes
const memo={};
function get(path,trim){
  return memo[path]||(memo[path]=(async()=>{
    const key="st1:"+path, keep=!path.startsWith("http");
    try{const v=keep&&localStorage.getItem(key);if(v) return JSON.parse(v)}catch(e){}
    const r=await fetch(path.startsWith("http")?path:API+path);
    if(!r.ok) throw new Error(r.status+" "+path);
    const data=trim(await r.json());
    try{if(keep) localStorage.setItem(key,JSON.stringify(data))}catch(e){}
    return data;
  })().catch(e=>{delete memo[path];throw e}));
}
const getPokemon=id=>get("pokemon/"+id,d=>({id:d.id,species:d.species.name,abilities:d.abilities.map(a=>a.ability.name),types:d.types.map(t=>t.type.name),stats:Object.fromEntries(d.stats.map(x=>[x.stat.name,x.base_stat]))}));
const getSpecies=n=>get("pokemon-species/"+n,d=>{
  const def=d.varieties.find(v=>v.is_default)||d.varieties[0];
  return {name:fr(d)||d.name,main:def?def.pokemon.name:n};
});
const getMove=n=>get("move/"+n,d=>({name:fr(d)||d.name,priority:d.priority,cls:d.damage_class.name,type:d.type.name,heals:(d.meta?.drain>0)||(d.meta?.healing>0)}));
const getName=(kind,n)=>get(kind+"/"+n,d=>({name:fr(d)||d.name}));
const getNature=n=>get("nature/"+n,d=>({name:fr(d)||d.name,up:d.increased_stat?.name,down:d.decreased_stat?.name}));

let SETS=null; // { "Nom Showdown": [sets] }
async function loadSets(){
  const files=await Promise.all(FORMATS.map(f=>get(SETS_URL+f+".json",d=>d).catch(()=>({}))));
  const all={};
  for(const file of files) for(const [name,sets] of Object.entries(file)) (all[name]=all[name]||[]).push(...Object.values(sets));
  if(!Object.keys(all).length) throw new Error("sets introuvables");
  SETS=all;
}

async function findPokemon(name){
  const id=ALIAS[slug(name)]||slug(name);
  try{return await getPokemon(id)}
  catch(e){return getPokemon((await getSpecies(id)).main)}
}

const SEED_TERRAIN={"grassy-seed":"grassy","electric-seed":"electric","psychic-seed":"psychic","misty-seed":"misty"};

// Un Pokémon prêt à combattre, à partir d'un set Smogon au hasard
async function makeFighter(name){
  const sets=SETS[name];
  if(!sets||!sets.length) throw new Error("Aucun set pour "+name);
  const set=pickRandom(sets);
  if(!set.moves||!set.moves.length) throw new Error("Set sans attaque pour "+name);
  const itemId=set.item?slug(one(set.item)):"", moveId=slug(one(pickRandom(set.moves)));
  const evs=one(set.evs)||{}, ivs=one(set.ivs)||{};
  const poke=await findPokemon(name);
  const abilityId=slug(one(set.ability)||poke.abilities[0]);
  const [species,move,ability,item,nature]=await Promise.all([
    getSpecies(poke.species),getMove(moveId),getName("ability",abilityId),
    itemId?getName("item",itemId):{name:"Aucun"},getNature(slug(one(set.nature)||"serious"))
  ]);
  const suffix=slug(name).replace(slug(poke.species),"").replace(/^-/,"");
  const types=poke.types.map(t=>TYPE_FR[t]);
  const r=Math.random();
  // Un porteur d'orbe est supposé déjà brûlé ou empoisonné
  const orb=itemId==="flame-orb"&&!types.includes("Feu")?"BRÛ":itemId==="toxic-orb"&&!types.includes("Poison")&&!types.includes("Acier")?"PSN":"";
  // Les graines (*-seed) ne sont pas tirées "consommées" au hasard : elles dépendent du terrain actif
  const consumable=/-berry$|^(focus-sash|white-herb|power-herb|mental-herb|weakness-policy|booster-energy|red-card|eject-button|eject-pack)$/.test(itemId);
  return {
    orb,unburden:abilityId==="unburden"&&consumable&&Math.random()<0.5,
    id:poke.id,name:species.name+(suffix?" "+(FORM_FR[suffix]||"("+suffix+")"):""),types,
    base:poke.stats,baseSpeed:poke.stats.speed,
    ability:ability.name,abilityId,item:item.name,itemId,nature,move:{...move,id:moveId},
    evs,ivs,ev:evs.spe||0,iv:ivs.spe??31,
    paralyzed:!orb&&!types.includes("Électrik")&&!["limber","purifying-salt","comatose"].includes(abilityId)&&Math.random()<0.16,
    tailwind:Math.random()<0.16,
    stage:r<0.14?1:r<0.19?2:r<0.27?-1:0
  };
}

// ===== 3. ÉTAT ET RÈGLES =====
const state={score:0,streak:0,bestStreak:(()=>{try{return +localStorage.getItem("speedtier_best_v2")||0}catch(e){return 0}})(),
  roundActive:false,loading:false,global:{weather:"none",terrain:"none",trickRoom:false},fighterA:null,fighterB:null};

function pickRandom(arr){return arr[Math.floor(Math.random()*arr.length)]}

const SHORT={attack:"atk",defense:"def","special-attack":"spa","special-defense":"spd",speed:"spe"};
function stat(f,k){
  const s=SHORT[k], mult=f.nature.up===k&&f.nature.down!==k?1.1:f.nature.down===k&&f.nature.up!==k?0.9:1;
  return Math.floor((2*f.base[k]+(f.ivs[s]??31)+Math.floor((f.evs[s]||0)/4)+5)*mult);
}
const stageMult=n=>n>0?(2+n)/2:2/(2-n);
function hasUnburden(f,g=state.global){
  if(f.abilityId!=="unburden") return false;
  if(SEED_TERRAIN[f.itemId]) return g.terrain===SEED_TERRAIN[f.itemId];
  return !!f.unburden;
}
function protoActive(f,g){
  const proto=f.abilityId==="protosynthesis", quark=f.abilityId==="quark-drive";
  if(!proto&&!quark) return false;
  if(f.itemId!=="booster-energy"&&!(proto&&g.weather==="sun"&&!g.noWeather)&&!(quark&&g.terrain==="electric")) return false;
  // Comparer toutes les stats SANS crans (comme en jeu)
  const stats={attack:stat(f,"attack"),defense:stat(f,"defense"),"special-attack":stat(f,"special-attack"),"special-defense":stat(f,"special-defense"),speed:stat(f,"speed")};
  const max=Math.max(...Object.values(stats));
  return stats.speed===max;
}
const WEATHER_SPEED={"swift-swim":"rain",chlorophyll:"sun","sand-rush":"sand","slush-rush":"snow"};
const boosted=(f,g)=>(!g.noWeather&&WEATHER_SPEED[f.abilityId]===g.weather)||(f.abilityId==="surge-surfer"&&g.terrain==="electric");

function calculateSpeed(f,level,g){
  let current=stat(f,"speed"), base=current, chain=1;
  const rawStat=current, steps=[{label:`Stat brute (Base ${f.baseSpeed}, ${f.ev} EV, ${f.iv} IV, ${f.nature.name})`,value:current}];
  const step=(label,m)=>steps.push({label:`${label} (×${+m.toFixed(2)})`,value:current});
  // Comme en jeu : les crans d'abord, puis les bonus cumulés et arrondis une seule fois
  const apply=(m,label)=>{chain*=m;current=Math.ceil(base*chain-0.5);step(label,m)};
  if(f.stage){
    const m=stageMult(f.stage);
    base=current=Math.floor(current*m);
    step(`Boost Vitesse ${signed(f.stage)}`,m);
  }
  if(boosted(f,g)) apply(2,f.ability);
  if(protoActive(f,g)) apply(1.5,f.ability);
  if(hasUnburden(f,g)) apply(2,f.ability);
  if(f.itemId==="choice-scarf") apply(1.5,f.item);
  if(f.itemId==="iron-ball") apply(0.5,f.item);
  if(f.tailwind) apply(2,"Vent Arrière allié");
  if((f.paralyzed||f.orb)&&f.abilityId==="quick-feet") apply(1.5,f.ability);
  else if(f.paralyzed){current=Math.floor(current*0.5);step("Paralysie",0.5)}
  return {rawStat,finalSpeed:Math.max(1,current),steps};
}

function priority(f){
  let p=f.move.priority;
  if(f.abilityId==="prankster"&&f.move.cls==="status") p+=1;
  if(f.abilityId==="gale-wings"&&f.move.type==="flying") p+=1;
  if(f.abilityId==="triage"&&f.move.heals) p+=3;
  const grounded=!f.types.includes("Vol")&&f.abilityId!=="levitate"&&f.itemId!=="air-balloon";
  if(f.move.id==="grassy-glide"&&state.global.terrain==="grassy"&&grounded) p+=1;
  return p;
}
const signed=n=>n>0?"+"+n:""+n;
// À priorité égale : Vive Griffe activée passe devant, Frein passe derrière (même sous Distorsion)
const slow=f=>f.abilityId==="stall"||(f.abilityId==="mycelium-might"&&f.move.cls==="status");
const rank=f=>f.claw?1:slow(f)?-1:0;
function quick(f){
  if(f.abilityId==="mycelium-might"&&f.move.cls==="status") return false;
  if(f.abilityId==="quick-draw"&&f.move.cls!=="status"&&Math.random()<0.3) return f.ability;
  return f.itemId==="quick-claw"&&Math.random()<0.2?f.item:false;
}

// ===== 4. NOUVELLE MANCHE =====
const WEATHER_SET={drizzle:"rain",drought:"sun","orichalcum-pulse":"sun","sand-stream":"sand","snow-warning":"snow"};
const PRIMARY_WEATHER={"primordial-sea":"rain","desolate-land":"sun","delta-stream":"strong-winds"};
const TERRAIN_SET={"grassy-surge":"grassy","electric-surge":"electric","hadron-engine":"electric","psychic-surge":"psychic","misty-surge":"misty"};
function fieldFor(x,y,base){
  // Ordre d'activation : du plus rapide au plus lent (inversé sous Distorsion) ; le dernier écrase
  const neutral={weather:"none",terrain:"none"};
  const diff=calculateSpeed(x,100,neutral).finalSpeed-calculateSpeed(y,100,neutral).finalSpeed;
  const xLast=diff===0?Math.random()<0.5:(diff<0)!==base.trickRoom;
  const order=xLast?[y,x]:[x,y];
  let weather=base.weather||"none";
  let terrain=base.terrain||"none";
  let lockedWeather=false;
  for(const f of order){
    if(PRIMARY_WEATHER[f.abilityId]){
      weather=PRIMARY_WEATHER[f.abilityId];
      lockedWeather=true;
    }else if(!lockedWeather&&WEATHER_SET[f.abilityId]){
      weather=WEATHER_SET[f.abilityId];
    }
    if(TERRAIN_SET[f.abilityId]){
      terrain=TERRAIN_SET[f.abilityId];
    }
  }
  const noWeather=[x,y].some(f=>f.abilityId==="cloud-nine"||f.abilityId==="air-lock");
  return {...base,weather,terrain,noWeather};
}
const pool=[];
async function fill(n){
  if(!SETS) throw new Error("Sets Smogon non chargés");
  const names=Object.keys(SETS).filter(n=>!n.startsWith("Arceus-"));
  if(!names.length) throw new Error("Aucun Pokémon disponible dans les sets Smogon");
  const res=await Promise.allSettled(Array.from({length:n},()=>makeFighter(pickRandom(names))));
  for(const r of res) if(r.status==="fulfilled") pool.push(r.value);
}
async function generateNewRound(){
  if(state.loading) return;
  state.loading=true;state.roundActive=false;
  $("msg").textContent="Chargement des Pokémon…";$("sky").textContent="";$("act").disabled=true;
  try{
    if(!SETS) await loadSets();
    for(let i=0;i<3&&pool.length<8;i++) await fill(8-pool.length);
    if(pool.length<2) throw new Error("PokéAPI injoignable");
    const wRoll=Math.random(), tRoll=Math.random();
    const base={
      // Météo résiduelle (~12 % : 5 % pluie, 4 % soleil, 1.5 % sable, 1.5 % neige)
      weather:wRoll<0.05?"rain":wRoll<0.09?"sun":wRoll<0.105?"sand":wRoll<0.12?"snow":"none",
      // Terrain résiduel (~10 % : herbu, électrifié, psychique, brume)
      terrain:tRoll<0.03?"grassy":tRoll<0.06?"electric":tRoll<0.08?"psychic":tRoll<0.1?"misty":"none",
      // Distorsion résiduelle (~5 %)
      trickRoom:Math.random()<0.05
    };
    // Duel serré : parmi les Pokémon chargés, l'adversaire à la Vitesse la plus proche
    const first=pool.shift();
    const gap=f=>{const g=fieldFor(first,f,base),a=calculateSpeed(first,100,g).finalSpeed,b=calculateSpeed(f,100,g).finalSpeed;return Math.max(a,b)/Math.min(a,b)};
    const gaps=pool.map(gap);
    const best=gaps.indexOf(Math.min(...gaps));
    state.fighterA=first;state.fighterB=pool.splice(best,1)[0];
    state.global=fieldFor(state.fighterA,state.fighterB,base);
    state.roundActive=true;
    renderRound();
    fill(8-pool.length); // prépare la suite en arrière-plan
  }catch(e){
    console.error(e);
    $("msg").textContent="Impossible de charger les données.";
    $("sky").textContent=e.message||"Vérifie ta connexion puis réessaie.";
    $("act").textContent="Réessayer";
  }
  state.loading=false;$("act").disabled=false;
}

const $=id=>document.getElementById(id), SIDES=["a","b"];
let mute=false, ac;
function beep(notes){
  if(mute) return;
  try{ac=ac||new AudioContext();notes.forEach((n,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.09;o.type="square";o.frequency.value=n;g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.12)})}catch(e){}
}
const F=s=>state["fighter"+s.toUpperCase()];
// Part de l'image (0 à 1) qui est transparente sous le Pokémon
function emptyBottom(img){
  try{
    const c=document.createElement("canvas"),w=c.width=img.naturalWidth,h=c.height=img.naturalHeight,x=c.getContext("2d");
    x.drawImage(img,0,0);
    const p=x.getImageData(0,0,w,h).data;
    for(let i=p.length-1;i>=0;i-=4) if(p[i]>20) return (h-1-Math.floor(i/4/w))/h;
  }catch(e){}
  return 0;
}
function sprite(s){
  const f=F(s), img=$("img-"+s), P="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/", id=f.id, back=s==="a"?"back/":"";
  const urls=[P+"other/showdown/"+back+id+".gif",P+back+id+".png",P+id+".png"];
  img.hidden=true;img.className="sp";img.alt=f.name;img.crossOrigin="anonymous";img.style.marginBottom="";
  img.onload=()=>{const still=!img.src.endsWith(".gif");img.style.height=Math.min(s==="a"?16:12,img.naturalHeight*(s==="a"?.19:.14)*(still?1.3:1))+"em";
    // Les images fixes ont du vide sous les pieds : on redescend le Pokémon d'autant
    img.style.marginBottom=still?-parseFloat(img.style.height)*emptyBottom(img)+"em":"";
    img.hidden=false};
  img.onerror=()=>{if(urls.length) img.src=urls.shift()};
  img.src=urls.shift();
}
function hud(s,calc){
  const f=F(s), t=[];
  if(f.stage) t.push([`Vitesse ${signed(f.stage)}`,f.stage<0]);
  if(f.paralyzed) t.push(["PAR",true]);
  if(f.orb) t.push([f.orb,true]);
  if(hasUnburden(f,state.global)) t.push(["Objet consommé"]);
  if(f.tailwind) t.push(["Vent Arrière"]);
  if(boosted(f,state.global)||protoActive(f,state.global)) t.push([f.ability]);
  $("hud-"+s).innerHTML=`<div class="row"><b>${f.name}</b><span>N.100</span></div><div class="tags">${t.map(x=>`<span class="${x[1]?"bad":""}">${x[0]}</span>`).join("")}</div><div class="hp">VIT<div class="bar"><i></i></div><output>${calc?calc.finalSpeed:"???"}</output></div>`;
}
function option(s,calc){
  const f=F(s), el=$("opt-"+s);
  el.style.setProperty("--t",TYPE_COLORS[f.types[0]]?.bg||"#556");
  const cell=(k,v)=>`<div><small>${k}</small><b>${v}</b></div>`;
  el.innerHTML=`<header><span>${f.name}</span><span>${f.types.join(" / ")}</span></header>`+(calc?`<div class="calc"><div><span>Priorité (${f.move.name})</span><b>${signed(priority(f))}</b></div>${f.claw?`<div><span>${f.claw} s’active !</span><b>1er</b></div>`:""}${slow(f)?`<div><span>${f.ability}</span><b>dernier</b></div>`:""}${calc.steps.map(x=>`<div><span>${x.label}</span><b>${x.value}</b></div>`).join("")}</div>`:`<div class="cells">${cell("Nature, EV, IV",`${f.nature.name}, ${f.ev} EV, ${f.iv} IV`)}${cell("Attaque",f.move.name)}${cell("Objet",f.item)}${cell("Talent",f.ability)}</div>`);
}
// Réduit le texte jusqu'à ce que chaque ligne tienne dans le cadre
function fitText(){
  for(const [id,size] of [["msg",1.6],["sky",1.15]]){
    const el=$(id);
    el.style.whiteSpace="nowrap";el.style.fontSize=size+"em";
    for(let s=size;s>0.7&&el.scrollWidth>el.clientWidth;) el.style.fontSize=(s-=0.05)+"em";
    if(el.scrollWidth>el.clientWidth) el.style.whiteSpace="normal";
  }
}
addEventListener("resize",fitText);
function updateHeaderUI(){$("score").textContent=state.score;$("streak").textContent=state.streak;$("best").textContent=state.bestStreak}
function renderRound(){
  updateHeaderUI();
  const sc=$("screen");
  sc.dataset.weather=state.global.weather;sc.classList.toggle("room",state.global.trickRoom);
  sc.classList.remove("go");void sc.offsetWidth;sc.classList.add("go");
  for(const s of SIDES){sprite(s);hud(s);option(s);$("opt-"+s).className="opt"}
  $("msg").textContent="Qui agit en premier ?";
  $("sky").textContent={rain:"Il pleut.",sun:"Le soleil brille fort.",sand:"Une tempête de sable fait rage.",snow:"Il neige.","strong-winds":"Des vents violents soufflent."}[state.global.weather]||"Ciel dégagé.";
  $("sky").textContent+={grassy:" Champ herbu.",electric:" Champ électrifié.",psychic:" Champ psychique.",misty:" Champ brume."}[state.global.terrain]||"";
  if(state.global.noWeather&&state.global.weather!=="none") $("sky").textContent+=" Effets de la météo annulés.";
  if(state.global.trickRoom) $("sky").textContent+=" Distorsion : le plus lent passe en premier !";
  $("act").textContent="Égalité";
  fitText();
}
function handleGuess(choice){
  if(!state.roundActive) return;
  state.roundActive=false;
  const a=calculateSpeed(F("a"),100,state.global), b=calculateSpeed(F("b"),100,state.global);
  const prio=priority(F("a"))-priority(F("b"));
  // La priorité passe avant la Vitesse, même sous Distorsion
  // Vive Griffe (20 %) et Tir Vif (30 %), tirés au moment de la réponse
  for(const s of SIDES) F(s).claw=quick(F(s));
  const order=rank(F("a"))-rank(F("b"));
  const d=prio||order||(a.finalSpeed-b.finalSpeed)*(state.global.trickRoom?-1:1), win=d>0?"a":d<0?"b":"tie", ok=choice===win;
  const luck=!prio&&(F("a").claw||F("b").claw);
  state.score+=ok;
  if(ok) state.streak++; else if(!luck) state.streak=0;
  if(state.streak>state.bestStreak){state.bestStreak=state.streak;try{localStorage.setItem("speedtier_best_v2",state.bestStreak)}catch(e){}}
  updateHeaderUI();beep(ok?[523,659,784,1047]:[220,165]);
  const max=Math.max(a.finalSpeed,b.finalSpeed);
  for(const [s,c] of [["a",a],["b",b]]){
    hud(s,c);option(s,c);
    $("opt-"+s).className="opt done "+(win==="tie"?"":win===s?"win":"lose");
    if(win!=="tie") $("img-"+s).className="sp "+(win===s?"first":"second");
    const bar=$("hud-"+s).querySelector(".bar i");
    requestAnimationFrame(()=>requestAnimationFrame(()=>bar.style.width=c.finalSpeed/max*100+"%"));
  }
  $("msg").textContent=(ok?"Bien joué ! ":"Raté ! ")+(win==="tie"?"Égalité parfaite.":F(win).name+" agit en premier !");
  const why=win==="tie"?"":prio?"Priorité":F(win).claw?F(win).claw:order?F(win==="a"?"b":"a").ability:state.global.trickRoom?"Distorsion":"";
  $("sky").textContent=(why?why+" · ":"")+`${F("a").name} : ${a.finalSpeed}  /  ${F("b").name} : ${b.finalSpeed}`+(!ok&&luck?" · Série conservée":"");
  $("act").textContent="Manche suivante";
  fitText();
}
for(const s of SIDES){$("opt-"+s).onclick=$("img-"+s).onclick=()=>handleGuess(s)}
$("act").onclick=()=>state.roundActive?handleGuess("tie"):generateNewRound();
$("sound").onclick=()=>{mute=!mute;$("sound").textContent="Son : "+(mute?"non":"oui")};
$("guide-btn").onclick=()=>$("guide").showModal();
$("help").onclick=()=>$("rules").showModal();
document.addEventListener("keydown",e=>{
  if($("rules").open||$("guide").open||e.repeat) return;
  const k={ArrowLeft:"a",ArrowRight:"b",ArrowDown:"tie"}[e.key];
  if(k&&state.roundActive){e.preventDefault();handleGuess(k)}
  else if(e.key===" "&&!state.roundActive){e.preventDefault();generateNewRound()}
});
generateNewRound();
