// =========================================================================
    // 1. COULEURS DES TYPES POKÉMON (pour badges & monogrammes SVG)
    // =========================================================================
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

    // =========================================================================
    // 2. LES 25 POKÉMON COMPÉTITIFS (Base Stats Vitesse Gen 9 exactes)
    // =========================================================================
    const POKEMON_DB = [
      { name: "Regieleki",   mono: "RE", baseSpeed: 200, types: ["Électrik"],            abilities: ["Transistor"] },
      { name: "Deoxys-S",    mono: "DS", baseSpeed: 180, types: ["Psy"],                 abilities: ["Pression"] },
      { name: "Dragapult",   mono: "DR", baseSpeed: 142, types: ["Dragon", "Spectre"],   abilities: ["Infiltration", "Corps Sain"] },
      { name: "Barraskewda", mono: "BA", baseSpeed: 136, types: ["Eau"],                 abilities: ["Glissade"] },
      { name: "Flutter Mane",mono: "FM", baseSpeed: 135, types: ["Spectre", "Fée"],      abilities: ["Paléosynthèse"] },
      { name: "Chien-Pao",   mono: "CP", baseSpeed: 135, types: ["Ténèbres", "Glace"],   abilities: ["Épée du Fléau"] },
      { name: "Koraidon",    mono: "KO", baseSpeed: 135, types: ["Combat", "Dragon"],    abilities: ["Pouls Orichalque"] },
      { name: "Miraidon",    mono: "MI", baseSpeed: 135, types: ["Électrik", "Dragon"],  abilities: ["Moteur à Hadrons"] },
      { name: "Greninja",    mono: "GR", baseSpeed: 122, types: ["Eau", "Ténèbres"],     abilities: ["Protéen", "Synergie"] },
      { name: "Roaring Moon",mono: "RM", baseSpeed: 119, types: ["Dragon", "Ténèbres"],  abilities: ["Paléosynthèse"] },
      { name: "Iron Valiant",mono: "IV", baseSpeed: 116, types: ["Fée", "Combat"],       abilities: ["Charge Quantique"] },
      { name: "Tornadus",    mono: "TO", baseSpeed: 111, types: ["Vol"],                 abilities: ["Farceur"] },
      { name: "Garchomp",    mono: "GC", baseSpeed: 102, types: ["Dragon", "Sol"],       abilities: ["Peau Dure"] },
      { name: "Urshifu",     mono: "UR", baseSpeed: 97,  types: ["Combat", "Eau"],       abilities: ["Poing Invisible"] },
      { name: "Landorus-T",  mono: "LT", baseSpeed: 91,  types: ["Sol", "Vol"],          abilities: ["Intimidation"] },
      { name: "Great Tusk",  mono: "GT", baseSpeed: 87,  types: ["Sol", "Combat"],       abilities: ["Paléosynthèse"] },
      { name: "Rillaboom",   mono: "RI", baseSpeed: 85,  types: ["Plante"],              abilities: ["Créa-Herbe"] },
      { name: "Gholdengo",   mono: "GH", baseSpeed: 84,  types: ["Acier", "Spectre"],    abilities: ["Corps en Or"] },
      { name: "Dragonite",   mono: "DN", baseSpeed: 80,  types: ["Dragon", "Vol"],       abilities: ["Multiécaille"] },
      { name: "Incineroar",  mono: "IN", baseSpeed: 60,  types: ["Feu", "Ténèbres"],     abilities: ["Intimidation"] },
      { name: "Kingambit",   mono: "KG", baseSpeed: 50,  types: ["Ténèbres", "Acier"],   abilities: ["Général Suprême"] },
      { name: "Ursaluna",    mono: "UL", baseSpeed: 50,  types: ["Sol", "Normal"],       abilities: ["Cran"] },
      { name: "Amoonguss",   mono: "AM", baseSpeed: 30,  types: ["Plante", "Poison"],    abilities: ["Régé-Force"] },
      { name: "Hatterene",   mono: "HA", baseSpeed: 29,  types: ["Psy", "Fée"],          abilities: ["Miroir Magik"] },
      { name: "Torkoal",     mono: "TK", baseSpeed: 20,  types: ["Feu"],                 abilities: ["Sécheresse"] }
    ];

    const NATURES = [
      { name: "Timide", mult: 1.1, label: "+Spe" },
      { name: "Jovial", mult: 1.1, label: "+Spe" },
      { name: "Modeste", mult: 1.0, label: "Neutre" },
      { name: "Rigide", mult: 1.0, label: "Neutre" },
      { name: "Malin", mult: 1.0, label: "Neutre" },
      { name: "Brave", mult: 0.9, label: "-Spe" },
      { name: "Relax", mult: 0.9, label: "-Spe" },
      { name: "Discret", mult: 0.9, label: "-Spe" }
    ];

    const ITEMS = [
      "Mouchoir Choix",
      "Balle Fer",
      "Restes",
      "Orbe Vie",
      "Lunettes Choix",
      "Ceinture Force",
      "Grosses Bottes",
      "Veste de Combat",
      "Casque Brut"
    ];

    const EV_OPTIONS = [0, 44, 108, 172, 252];
    const IV_OPTIONS = [31, 31, 31, 31, 0];

    // =========================================================================
    // 3. ÉTAT GLOBAL DU JEU
    // =========================================================================
    let state = {
      level: 100,
      score: 0,
      streak: 0,
      bestStreak: (()=>{try{return +localStorage.getItem("speedtier_best_v2")||0}catch(e){return 0}})(),
      roundActive: true,
      global: {
        weather: "none", // "none" | "rain" | "sun" | "sand"
        trickRoom: false
      },
      fighterA: null,
      fighterB: null
    };

    // =========================================================================
    // 4. UTILITAIRES & FORMULE OFFICIELLE GEN 9
    // =========================================================================
    function pickRandom(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }

    function getStageMultiplier(stage) {
      if (stage > 0) return (2 + stage) / 2;
      if (stage < 0) return 2 / (2 - stage);
      return 1;
    }

    function generateMonogramSVG(poke) {
      const c1 = TYPE_COLORS[poke.types[0]]?.bg || "#52525b";
      const c2 = TYPE_COLORS[poke.types[1]]?.bg || TYPE_COLORS[poke.types[0]]?.light || "#71717a";
      const gradId = `g_${poke.mono}_${poke.baseSpeed}`;

      return `
        <svg viewBox="0 0 64 64" class="w-14 h-14 sm:w-16 sm:h-16 shrink-0 select-none" aria-hidden="true">
          <defs>
            <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${c1}" />
              <stop offset="100%" stop-color="${c2}" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#${gradId})" fill-opacity="0.18" stroke="url(#${gradId})" stroke-width="2.5" />
          <text x="32" y="34" dominant-baseline="central" text-anchor="middle" fill="#fafafa" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="22" letter-spacing="-0.5">
            ${poke.mono}
          </text>
        </svg>
      `;
    }

    // Ces talents ne boostent la Vitesse que si c'est la meilleure stat du set
    function protoActive(f, weather) {
      const fastest = f.nature.name === "Timide" && f.ev === 252 && (f.name === "Flutter Mane" || f.name === "Iron Valiant");
      return fastest && (f.item === "Énergie Booster" || (f.ability === "Paléosynthèse" && weather === "sun"));
    }

    function calculateSpeed(fighter, level, global) {
      const { baseSpeed, iv, ev, nature, item, ability, paralyzed, stage, tailwind } = fighter;

      // 1. Stat brute
      const inner = Math.floor(((2 * baseSpeed + iv + Math.floor(ev / 4)) * level) / 100);
      const rawStat = Math.floor((inner + 5) * nature.mult);

      let current = rawStat;
      const steps = [];
      steps.push({
        label: `Stat brute (Base ${baseSpeed}, ${ev} EV, ${iv} IV, ${nature.name})`,
        value: `${rawStat}`
      });

      // 2. Boost de stat (-6 à +6)
      if (stage !== 0) {
        const mult = getStageMultiplier(stage);
        current = Math.floor(current * mult);
        const stageStr = stage > 0 ? `+${stage}` : `${stage}`;
        steps.push({
          label: `Boost Vitesse ${stageStr} (×${mult.toFixed(2).replace(/\.00$/, "")})`,
          value: `${current}`
        });
      }

      // 3. Synergie Talent + Météo
      const boostedStat = current;
      let mod = 1;
      const apply = m => { mod *= m; current = Math.ceil(boostedStat * mod - 0.5); };
      if (ability === "Glissade" && global.weather === "rain") {
        apply(2);
        steps.push({ label: `Glissade sous la Pluie (×2)`, value: `${current}` });
      } else if (ability === "Chlorophylle" && global.weather === "sun") {
        apply(2);
        steps.push({ label: `Chlorophylle sous le Soleil (×2)`, value: `${current}` });
      } else if (ability === "Baigne Sable" && global.weather === "sand") {
        apply(2);
        steps.push({ label: `Baigne Sable (×2)`, value: `${current}` });
      }

      // 4. Objet
      if (protoActive(fighter, global.weather)) {
        apply(1.5);
        steps.push({ label: `${ability} : Vitesse (×1.5)`, value: `${current}` });
      }

      if (item === "Mouchoir Choix") {
        apply(1.5);
        steps.push({ label: `Mouchoir Choix (×1.5)`, value: `${current}` });
      } else if (item === "Balle Fer") {
        apply(0.5);
        steps.push({ label: `Balle Fer (×0.5)`, value: `${current}` });
      }

      // 5. Vent Arrière (par côté)
      if (tailwind) {
        apply(2);
        steps.push({ label: `Vent Arrière allié (×2)`, value: `${current}` });
      }

      // 6. Paralysie
      if (paralyzed) {
        current = Math.floor(current * 0.5);
        steps.push({ label: `Paralysie (×0.5)`, value: `${current}` });
      }

      const finalSpeed = Math.max(1, current);
      return { rawStat, finalSpeed, steps };
    }

    // =========================================================================
    // 5. GÉNÉRATION D'UNE NOUVELLE MANCHE
    // =========================================================================
    const SETS={"Regieleki":[["Timide",252,"Orbe Vie",31],["Timide",252,"Ceinture Force",31],["Modeste",252,"Lunettes Choix",31]],"Deoxys-S":[["Timide",252,"Ceinture Force",31],["Jovial",252,"Ceinture Force",31],["Timide",252,"Orbe Vie",31]],"Dragapult":[["Timide",252,"Lunettes Choix",31],["Jovial",252,"Mouchoir Choix",31],["Jovial",252,"Orbe Vie",31]],"Barraskewda":[["Rigide",252,"Orbe Vie",31],["Jovial",252,"Mouchoir Choix",31]],"Flutter Mane":[["Timide",252,"Énergie Booster",31],["Timide",252,"Lunettes Choix",31],["Modeste",252,"Mouchoir Choix",31],["Modeste",252,"Ceinture Force",31]],"Chien-Pao":[["Jovial",252,"Ceinture Force",31],["Jovial",252,"Orbe Vie",31]],"Koraidon":[["Jovial",252,"Mouchoir Choix",31],["Jovial",252,"Orbe Vie",31],["Rigide",252,"Orbe Vie",31]],"Miraidon":[["Timide",252,"Mouchoir Choix",31],["Modeste",252,"Lunettes Choix",31]],"Greninja":[["Timide",252,"Orbe Vie",31],["Timide",252,"Mouchoir Choix",31],["Jovial",252,"Ceinture Force",31]],"Roaring Moon":[["Jovial",252,"Mouchoir Choix",31],["Rigide",252,"Orbe Vie",31],["Jovial",252,"Grosses Bottes",31]],"Iron Valiant":[["Timide",252,"Énergie Booster",31],["Jovial",252,"Orbe Vie",31],["Timide",252,"Mouchoir Choix",31]],"Tornadus":[["Timide",252,"Grosses Bottes",31],["Timide",252,"Restes",31],["Timide",252,"Ceinture Force",31]],"Garchomp":[["Jovial",252,"Mouchoir Choix",31],["Jovial",252,"Casque Brut",31],["Malin",0,"Casque Brut",31]],"Urshifu":[["Jovial",252,"Mouchoir Choix",31],["Rigide",252,"Orbe Vie",31]],"Landorus-T":[["Jovial",252,"Mouchoir Choix",31],["Malin",0,"Restes",31],["Jovial",252,"Grosses Bottes",31]],"Great Tusk":[["Jovial",252,"Grosses Bottes",31],["Jovial",252,"Mouchoir Choix",31],["Malin",0,"Restes",31]],"Rillaboom":[["Rigide",44,"Veste de Combat",31],["Jovial",252,"Mouchoir Choix",31],["Rigide",252,"Orbe Vie",31]],"Gholdengo":[["Timide",252,"Mouchoir Choix",31],["Modeste",252,"Lunettes Choix",31],["Modeste",44,"Veste de Combat",31]],"Dragonite":[["Rigide",252,"Grosses Bottes",31],["Jovial",252,"Ceinture Force",31]],"Incineroar":[["Malin",0,"Restes",31],["Rigide",44,"Veste de Combat",31],["Jovial",252,"Grosses Bottes",31]],"Kingambit":[["Rigide",252,"Restes",31],["Brave",0,"Veste de Combat",0],["Jovial",252,"Ceinture Force",31]],"Ursaluna":[["Rigide",44,"Restes",31],["Brave",0,"Casque Brut",0],["Relax",0,"Balle Fer",0]],"Amoonguss":[["Relax",0,"Restes",0],["Malin",0,"Casque Brut",31],["Discret",0,"Balle Fer",0]],"Hatterene":[["Discret",0,"Restes",0],["Modeste",0,"Ceinture Force",31],["Relax",0,"Balle Fer",0]],"Torkoal":[["Discret",0,"Grosses Bottes",0],["Modeste",0,"Lunettes Choix",31],["Relax",0,"Restes",0]]};
// Attaques apprises par chaque Pokémon, toutes de priorité 0 : [physiques, spéciales]
const MOVES={
"Regieleki":[["Tour Rapide"],["Tonnerre","Change Éclair","Voltageôle"]],
"Deoxys-S":[["Surpuissance"],["Psycho Boost","Psyko","Laser Glace"]],
"Dragapult":[["Draco-Flèches","Demi-Tour"],["Draco-Météore","Ball'Ombre","Lance-Flammes"]],
"Barraskewda":[["Aqua-Brèche","Close Combat","Psycho-Croc"],[]],
"Flutter Mane":[[],["Pouvoir Lunaire","Ball'Ombre","Éclat Magique"]],
"Chien-Pao":[["Chute Glace","Lame Sainte","Mâchouille"],[]],
"Koraidon":[["Close Combat","Boutefeu","Colère"],[]],
"Miraidon":[[],["Draco-Météore","Tonnerre","Change Éclair"]],
"Greninja":[["Demi-Tour","Triple Axel","Tranche-Nuit"],["Hydrocanon","Vibrobscur","Laser Glace"]],
"Roaring Moon":[["Colère","Sabotage","Acrobatie"],[]],
"Iron Valiant":[["Close Combat","Choc Émotionnel","Sabotage"],["Pouvoir Lunaire","Aurasphère"]],
"Tornadus":[[],["Vent Violent","Exploforce","Vibrobscur"]],
"Garchomp":[["Séisme","Draco-Griffe","Lame de Roc"],[]],
"Urshifu":[["Torrent de Coups","Close Combat","Demi-Tour"],[]],
"Landorus-T":[["Séisme","Demi-Tour","Lame de Roc"],[]],
"Great Tusk":[["Close Combat","Séisme","Sabotage"],[]],
"Rillaboom":[["Martobois","Sabotage","Demi-Tour"],[]],
"Gholdengo":[[],["Ruée d'Or","Ball'Ombre","Exploforce"]],
"Dragonite":[["Colère","Séisme","Poing de Feu"],[]],
"Incineroar":[["Boutefeu","Sabotage","Dark Lariat"],[]],
"Kingambit":[["Tête de Fer","Sabotage"],[]],
"Ursaluna":[["Façade","Séisme","Poing de Feu"],[]],
"Amoonguss":[[],["Giga-Sangsue","Bomb-Beurk"]],
"Hatterene":[[],["Psyko","Éclat Magique","Feu Ensorcelé"]],
"Torkoal":[[],["Lance-Flammes","Canicule","Éruption"]]
};
function pickMove(name,nature){
  const [phys,spec]=MOVES[name], wanted=["Timide","Modeste","Discret"].includes(nature)?spec:phys;
  return pickRandom(wanted.length?wanted:phys.concat(spec));
}
    function buildFighter(poke) {
      const [nat, ev, item, iv] = pickRandom(SETS[poke.name]);
      const nature = NATURES.find(n => n.name === nat);
      const ability = pickRandom(poke.abilities);
      const paralyzed = !poke.types.includes("Électrik") && Math.random() < 0.16;
      const tailwind = Math.random() < 0.16;

      let stage = 0;
      const r = Math.random();
      if (r < 0.14) stage = 1;
      else if (r < 0.19) stage = 2;
      else if (r < 0.27) stage = -1;

      return {
        name: poke.name,
        mono: poke.mono,
        baseSpeed: poke.baseSpeed,
        types: poke.types,
        ability,
        move: pickMove(poke.name, nat),
        item,
        nature,
        ev,
        iv,
        paralyzed,
        tailwind,
        stage
      };
    }

    function generateNewRound() {
      state.roundActive = true;

      // Météo globale
      const wRoll = Math.random();
      if (wRoll < 0.22) state.global.weather = "rain";
      else if (wRoll < 0.38) state.global.weather = "sun";
      else if (wRoll < 0.48) state.global.weather = "sand";
      else state.global.weather = "none";

      // Distorsion (22% de chance)
      state.global.trickRoom = Math.random() < 0.22;

      // Duels serrés : on essaie plusieurs adversaires et on garde le plus proche
      const base = state.global.weather;
      const weatherFor = (x, y) => [x, y].some(f => f.ability === "Sécheresse" || f.ability === "Pouls Orichalque") ? "sun" : base;
      const gap = (x, y) => {
        const g = { weather: weatherFor(x, y) };
        const a = calculateSpeed(x, 100, g).finalSpeed, b = calculateSpeed(y, 100, g).finalSpeed;
        return Math.max(a, b) / Math.min(a, b);
      };
      const first = pickRandom(POKEMON_DB);
      state.fighterA = buildFighter(first);
      if (Math.random() < 0.07) {
        state.fighterB = JSON.parse(JSON.stringify(state.fighterA));
      } else {
        let best = null;
        for (let i = 0; i < 80; i++) {
          const poke = pickRandom(POKEMON_DB);
          if (poke === first) continue;
          const f = buildFighter(poke), d = gap(state.fighterA, f);
          if (!best || d < best.d) best = { f, d };
          if (d <= 1.18) break;
        }
        state.fighterB = best.f;
      }
      state.global.weather = weatherFor(state.fighterA, state.fighterB);

      renderRound();
    }

    
const DEX={"Regieleki":894,"Deoxys-S":10003,"Dragapult":887,"Barraskewda":847,"Flutter Mane":987,"Chien-Pao":1002,"Koraidon":1007,"Miraidon":1008,"Greninja":658,"Roaring Moon":1005,"Iron Valiant":1006,"Tornadus":641,"Garchomp":445,"Urshifu":892,"Landorus-T":10021,"Great Tusk":984,"Rillaboom":812,"Gholdengo":1000,"Dragonite":149,"Incineroar":727,"Kingambit":983,"Ursaluna":901,"Amoonguss":591,"Hatterene":858,"Torkoal":324};
const FR={"Deoxys-S":"Deoxys Vitesse","Dragapult":"Lanssorien","Barraskewda":"Hastacuda","Flutter Mane":"Flotte-Mèche","Chien-Pao":"Baojian","Greninja":"Amphinobi","Roaring Moon":"Rugit-Lune","Iron Valiant":"Garde-de-Fer","Tornadus":"Boréas","Garchomp":"Carchacrok","Urshifu":"Shifours","Landorus-T":"Démétéros Totémique","Great Tusk":"Fort-Ivoire","Rillaboom":"Gorythmic","Gholdengo":"Gromago","Dragonite":"Dracolosse","Incineroar":"Félinferno","Kingambit":"Scalpereur","Ursaluna":"Ursaking","Amoonguss":"Gaulet","Hatterene":"Sorcilence","Torkoal":"Chartor"};
const nom=f=>FR[f.name]||f.name;

const $=id=>document.getElementById(id), SIDES=["a","b"];
let mute=false, ac;
function beep(notes){
  if(mute) return;
  try{ac=ac||new AudioContext();notes.forEach((n,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.09;o.type="square";o.frequency.value=n;g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.12)})}catch(e){}
}
const F=s=>state["fighter"+s.toUpperCase()];
function sprite(s){
  const f=F(s), img=$("img-"+s), P="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/", id=DEX[f.name], back=s==="a"?"back/":"";
  const urls=[P+"other/showdown/"+back+id+".gif",P+back+id+".png",P+id+".png"];
  img.hidden=true;img.className="sp";img.alt=nom(f);
  img.onload=()=>{const still=!img.src.endsWith(".gif");img.style.height=Math.min(s==="a"?16:12,img.naturalHeight*(s==="a"?.19:.14)*(still?1.3:1))+"em";img.hidden=false};
  img.onerror=()=>{if(urls.length) img.src=urls.shift()};
  img.src=urls.shift();
}
function hud(s,calc){
  const f=F(s), w=state.global.weather, t=[];
  if(f.stage) t.push([`Vitesse ${f.stage>0?"+":""}${f.stage}`,f.stage<0]);
  if(f.paralyzed) t.push(["PAR",true]);
  if(f.tailwind) t.push(["Vent Arrière"]);
  if({rain:"Glissade",sun:"Chlorophylle",sand:"Baigne Sable"}[w]===f.ability||protoActive(f,w)) t.push([f.ability]);
  $("hud-"+s).innerHTML=`<div class="row"><b>${nom(f)}</b><span>N.100</span></div><div class="tags">${t.map(x=>`<span class="${x[1]?"bad":""}">${x[0]}</span>`).join("")}</div><div class="hp">VIT<div class="bar"><i></i></div><output>${calc?calc.finalSpeed:"???"}</output></div>`;
}
function option(s,calc){
  const f=F(s), el=$("opt-"+s);
  el.style.setProperty("--t",TYPE_COLORS[f.types[0]]?.bg||"#556");
  const cell=(k,v)=>`<div><small>${k}</small><b>${v}</b></div>`;
  el.innerHTML=`<header><span>${nom(f)}</span><span>${f.types.join(" / ")}</span></header>`+(calc?`<div class="calc">${calc.steps.map(x=>`<div><span>${x.label}</span><b>${x.value}</b></div>`).join("")}</div>`:`<div class="cells">${cell("Nature, EV, IV",[f.nature.name,f.ev,f.iv].join(", "))}${cell("Attaque",f.move)}${cell("Objet",f.item)}${cell("Talent",f.ability)}</div>`);
}
function updateHeaderUI(){$("score").textContent=state.score;$("streak").textContent=state.streak;$("best").textContent=state.bestStreak}
function renderRound(){
  updateHeaderUI();
  const sc=$("screen");
  sc.dataset.weather=state.global.weather;sc.classList.toggle("room",state.global.trickRoom);
  sc.classList.remove("go");void sc.offsetWidth;sc.classList.add("go");
  for(const s of SIDES){sprite(s);hud(s);option(s);$("opt-"+s).className="opt"}
  $("msg").textContent="Qui attaque en premier ?";
  $("sky").textContent={rain:"Il pleut.",sun:"Le soleil brille fort.",sand:"Une tempête de sable fait rage."}[state.global.weather]||"Ciel dégagé.";
  if(state.global.trickRoom) $("sky").textContent+=" Distorsion : le plus lent passe en premier !";
  $("act").textContent="Égalité de vitesse";
}
function handleGuess(choice){
  if(!state.roundActive) return;
  state.roundActive=false;
  const a=calculateSpeed(F("a"),100,state.global), b=calculateSpeed(F("b"),100,state.global);
  const d=(a.finalSpeed-b.finalSpeed)*(state.global.trickRoom?-1:1), win=d>0?"a":d<0?"b":"tie", ok=choice===win;
  state.score+=ok;state.streak=ok?state.streak+1:0;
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
  $("msg").textContent=(ok?"Bien joué ! ":"Raté ! ")+(win==="tie"?"Égalité de vitesse.":nom(F(win))+" attaque en premier !");
  $("sky").textContent=`${nom(F("a"))} : ${a.finalSpeed}  /  ${nom(F("b"))} : ${b.finalSpeed}`;
  $("act").textContent="Manche suivante";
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
