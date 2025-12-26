// data.js — MVPS Director data (universes, presets, visual families, etc.)

window.MVPS_DATA = {
  // -------- Core clip generators --------
  generators: [
    { id: "meta", label: "Meta (Text → Video)" },
    { id: "grok", label: "Grok" },
    { id: "veo3", label: "Veo 3" }
  ],

  // -------- Universes (flat list for selects) --------
  universes: [
    { id: "arena-kinetics", label: "Arena Kinetics (1v1 Combat)" },
    { id: "mythic-brutality", label: "Mythic Brutality (Force vs Resistance)" },
    { id: "eikon-war", label: "Eikon War (Summoned Titans)" },
    { id: "wild-hunt-grit", label: "Wild Hunt Grit (Ranger & Monster)" },
    { id: "ashen-trials", label: "Ashen Trials (Boss Gauntlets)" },
    { id: "relic-pursuit", label: "Relic Pursuit (Treasure & Ruin)" },
    { id: "blood-tournament", label: "Blood Tournament (Brutal Arenas)" },
    { id: "noir-vigil", label: "Noir Vigil (Street Patrol)" },
    { id: "sky-palatine", label: "Sky Palatine (Aerial Knights)" },
    { id: "umbral-crusade", label: "Umbral Crusade (Holy vs Void)" }
  ],

  // -------- Scene presets (flat; linked by universeId) --------
  presets: [
    // --- Arena Kinetics ---
    {
      id: "ak-ranked-opener",
      universeId: "arena-kinetics",
      label: "Ranked Opener (Round 1)",
      description: "First round of a tense PvP bout."
    },
    {
      id: "ak-footsies-mid-ring",
      universeId: "arena-kinetics",
      label: "Footsies (Mid-Ring)",
      description: "Neutral movement and distance control in centre ring."
    },
    {
      id: "ak-corner-pressure",
      universeId: "arena-kinetics",
      label: "Corner Pressure",
      description: "One fighter pinning the other near the corner."
    },
    {
      id: "ak-clutch-trade",
      universeId: "arena-kinetics",
      label: "Clutch Exchange",
      description: "Heavy back-and-forth exchange in a late round."
    },
    {
      id: "ak-walkoff-ko",
      universeId: "arena-kinetics",
      label: "Walk-off KO",
      description: "Clean finishing shot and walk-away reaction."
    },
    {
      id: "ak-gym-spar",
      universeId: "arena-kinetics",
      label: "Gym Sparring Round",
      description: "Technical sparring in a bright gym ring."
    },
    {
      id: "ak-underground-pit",
      universeId: "arena-kinetics",
      label: "Underground Pit Fight",
      description: "Illicit, gritty underground match."
    },
    {
      id: "ak-rain-street-bout",
      universeId: "arena-kinetics",
      label: "Rain Street Bout",
      description: "Street ring fight under rain and neon."
    },
    {
      id: "ak-title-walkout",
      universeId: "arena-kinetics",
      label: "Title Walkout",
      description: "Champion entrance and walk to the ring."
    },
    {
      id: "ak-post-fight-pose",
      universeId: "arena-kinetics",
      label: "Post-Fight Pose",
      description: "Victor posing centre ring after match."
    },

    // --- Mythic Brutality ---
    {
      id: "mb-siege-courtyard",
      universeId: "mythic-brutality",
      label: "Siege Courtyard Entry",
      description: "Warrior entering a scarred ritual courtyard."
    },
    {
      id: "mb-bridge-stand",
      universeId: "mythic-brutality",
      label: "Bridge Stand",
      description: "Narrow bridge defence over deadly depth."
    },
    {
      id: "mb-arena-of-chains",
      universeId: "mythic-brutality",
      label: "Arena of Chains",
      description: "Sunken stone arena hung with chains."
    },
    {
      id: "mb-statue-hall",
      universeId: "mythic-brutality",
      label: "Hall of Statues",
      description: "Confrontation among towering statues."
    },
    {
      id: "mb-cliff-battle",
      universeId: "mythic-brutality",
      label: "Cliffside Clash",
      description: "Battle along a dangerous cliff edge."
    },
    {
      id: "mb-gate-of-iron",
      universeId: "mythic-brutality",
      label: "Gate of Iron",
      description: "Holding or breaching a massive iron gate."
    },
    {
      id: "mb-catacomb-crush",
      universeId: "mythic-brutality",
      label: "Catacomb Grind",
      description: "Slow brutal fight in cramped catacombs."
    },
    {
      id: "mb-ruin-rampart",
      universeId: "mythic-brutality",
      label: "Ruin Rampart Push",
      description: "Push along a crumbling castle wall."
    },
    {
      id: "mb-final-verdict",
      universeId: "mythic-brutality",
      label: "Final Verdict Blow",
      description: "Single decisive, judgement-level strike."
    },
    {
      id: "mb-aftermath-stand",
      universeId: "mythic-brutality",
      label: "Aftermath Stand",
      description: "Lone warrior in a ruined battlefield."
    },

    // --- Eikon War ---
    {
      id: "ew-rift-awakening",
      universeId: "eikon-war",
      label: "Rift Awakening",
      description: "Eikon emerging from a battlefield rift."
    },
    {
      id: "ew-titan-clash",
      universeId: "eikon-war",
      label: "Titan Clash",
      description: "Two titans colliding in open valley."
    },
    {
      id: "ew-city-fall",
      universeId: "eikon-war",
      label: "City Fall",
      description: "Titan rampage through a city."
    },
    {
      id: "ew-summoner-stance",
      universeId: "eikon-war",
      label: "Summoner’s Stance",
      description: "Human summoner framing the titan battle."
    },
    {
      id: "ew-elemental-volley",
      universeId: "eikon-war",
      label: "Elemental Volley",
      description: "Charged ranged elemental attack."
    },
    {
      id: "ew-faultline-collapse",
      universeId: "eikon-war",
      label: "Faultline Collapse",
      description: "Battlefield cracking into faultlines."
    },
    {
      id: "ew-sky-sunder",
      universeId: "eikon-war",
      label: "Sky Sunder",
      description: "Sky splitting with massive energy strike."
    },
    {
      id: "ew-ridge-stand",
      universeId: "eikon-war",
      label: "Ridge Stand",
      description: "Titan overlooking field from a high ridge."
    },
    {
      id: "ew-final-slam",
      universeId: "eikon-war",
      label: "Final Slam",
      description: "Crushing final titan strike."
    },
    {
      id: "ew-aftermath-crater",
      universeId: "eikon-war",
      label: "Aftermath Crater",
      description: "Crater and ruin after the battle."
    },

    // --- Wild Hunt Grit ---
    {
      id: "whg-trail-scout",
      universeId: "wild-hunt-grit",
      label: "Trail Scout",
      description: "Hunter moving along a quiet forest trail."
    },
    {
      id: "whg-first-sign",
      universeId: "wild-hunt-grit",
      label: "First Sign of the Beast",
      description: "Finding tracks or fresh damage from the creature."
    },
    {
      id: "whg-ambush-start",
      universeId: "wild-hunt-grit",
      label: "Ambush Start",
      description: "First tension beat before creature appears."
    },
    {
      id: "whg-melee-scrap",
      universeId: "wild-hunt-grit",
      label: "Melee Scrap",
      description: "Close-quarters struggle with the monster."
    },
    {
      id: "whg-cliff-finale",
      universeId: "wild-hunt-grit",
      label: "Cliff Finale",
      description: "Final move near a dangerous drop."
    },
    {
      id: "whg-campfire-exhale",
      universeId: "wild-hunt-grit",
      label: "Campfire Exhale",
      description: "Quiet recovery at a campfire."
    },
    {
      id: "whg-village-edge",
      universeId: "wild-hunt-grit",
      label: "Village Edge",
      description: "Watching or defending a village perimeter."
    },
    {
      id: "whg-ravine-lure",
      universeId: "wild-hunt-grit",
      label: "Ravine Lure",
      description: "Luring the beast into a ravine killzone."
    },
    {
      id: "whg-swamp-stalk",
      universeId: "wild-hunt-grit",
      label: "Swamp Stalk",
      description: "Slow approach in a wet, foggy swamp."
    },
    {
      id: "whg-snowy-pass",
      universeId: "wild-hunt-grit",
      label: "Snowy Pass Hunt",
      description: "Tracking a beast through a snowy pass."
    },

    // --- Ashen Trials ---
    {
      id: "at-gate-approach",
      universeId: "ashen-trials",
      label: "Gate Approach",
      description: "Approach to the trial gate."
    },
    {
      id: "at-trial-entry",
      universeId: "ashen-trials",
      label: "Trial Entry",
      description: "Stepping into the trial arena."
    },
    {
      id: "at-boss-reveal",
      universeId: "ashen-trials",
      label: "Boss Reveal",
      description: "Boss form emerging into the arena."
    },
    {
      id: "at-first-assault",
      universeId: "ashen-trials",
      label: "First Assault",
      description: "Opening clash with the boss."
    },
    {
      id: "at-mid-phase-shift",
      universeId: "ashen-trials",
      label: "Mid-Phase Shift",
      description: "Boss entering a second phase."
    },
    {
      id: "at-last-gamble",
      universeId: "ashen-trials",
      label: "Last Gamble",
      description: "Challenger preparing a final push."
    },
    {
      id: "at-killing-blow",
      universeId: "ashen-trials",
      label: "Killing Blow",
      description: "Decisive finishing strike on the boss."
    },
    {
      id: "at-arena-collapse",
      universeId: "ashen-trials",
      label: "Arena Collapse",
      description: "Environment breaking after the win."
    },
    {
      id: "at-reward-altar",
      universeId: "ashen-trials",
      label: "Reward Altar",
      description: "Claiming the reward at an altar."
    },
    {
      id: "at-trial-exit",
      universeId: "ashen-trials",
      label: "Trial Exit",
      description: "Leaving the arena changed by the trial."
    },

    // --- Relic Pursuit ---
    {
      id: "rp-island-gate",
      universeId: "relic-pursuit",
      label: "Island Gate Arrival",
      description: "Boat arrival and first landing on the ruin island."
    },
    {
      id: "rp-temple-steps",
      universeId: "relic-pursuit",
      label: "Temple Steps Approach",
      description: "Climb toward the main temple facade."
    },
    {
      id: "rp-outer-hall",
      universeId: "relic-pursuit",
      label: "Outer Hall Entry",
      description: "First interior corridor exploration."
    },
    {
      id: "rp-trap-gallery",
      universeId: "relic-pursuit",
      label: "Trap Gallery",
      description: "Careful progress through a trapped hall."
    },
    {
      id: "rp-inner-chamber",
      universeId: "relic-pursuit",
      label: "Inner Chamber",
      description: "Entering the final relic room."
    },
    {
      id: "rp-relic-lift",
      universeId: "relic-pursuit",
      label: "Relic Lift",
      description: "Careful removal of the core relic."
    },
    {
      id: "rp-collapse-start",
      universeId: "relic-pursuit",
      label: "Collapse Start",
      description: "Temple starting to fail structurally."
    },
    {
      id: "rp-run-for-it",
      universeId: "relic-pursuit",
      label: "Run for It",
      description: "Full escape sprint through the ruin."
    },
    {
      id: "rp-escape-threshold",
      universeId: "relic-pursuit",
      label: "Escape Threshold",
      description: "Bursting out as the ruin collapses."
    },
    {
      id: "rp-twilight-beach",
      universeId: "relic-pursuit",
      label: "Twilight Beach Epilogue",
      description: "Quiet epilogue walking along the beach with relic."
    },

    // --- Blood Tournament ---
    {
      id: "bt-parade-of-champions",
      universeId: "blood-tournament",
      label: "Parade of Champions",
      description: "Line-up of fighters showcased to the crowd."
    },
    {
      id: "bt-gate-walk",
      universeId: "blood-tournament",
      label: "Gate Walk-In",
      description: "Entrance walk from tunnel to arena."
    },
    {
      id: "bt-round-one-mayhem",
      universeId: "blood-tournament",
      label: "Round One Mayhem",
      description: "Chaotic multi-fighter first round."
    },
    {
      id: "bt-final-bracket",
      universeId: "blood-tournament",
      label: "Final Bracket",
      description: "Only two finalists left circling."
    },
    {
      id: "bt-last-man-standing",
      universeId: "blood-tournament",
      label: "Last Man Standing",
      description: "Single survivor amid fallen fighters."
    },
    {
      id: "bt-crown-ceremony",
      universeId: "blood-tournament",
      label: "Crown Ceremony",
      description: "Receiving prize or crown in arena."
    },
    {
      id: "bt-loser-drag",
      universeId: "blood-tournament",
      label: "Loser Drag",
      description: "Bodies dragged out after fight."
    },
    {
      id: "bt-lockup-intro",
      universeId: "blood-tournament",
      label: "Lockup Intro",
      description: "Cage door closing before round."
    },
    {
      id: "bt-blood-rain",
      universeId: "blood-tournament",
      label: "Blood Rain Moment",
      description: "Iconic slow-mo impact spray."
    },
    {
      id: "bt-exit-tunnel",
      universeId: "blood-tournament",
      label: "Exit Tunnel",
      description: "Victor leaving through tunnel afterwards."
    },

    // --- Noir Vigil ---
    {
      id: "nv-rain-alley",
      universeId: "noir-vigil",
      label: "Rain Alley Patrol",
      description: "Vigilante walking and scanning rainy alley."
    },
    {
      id: "nv-rooftop-watch",
      universeId: "noir-vigil",
      label: "Rooftop Watch",
      description: "Watching streets from a rooftop ledge."
    },
    {
      id: "nv-suspect-trail",
      universeId: "noir-vigil",
      label: "Suspect Trail",
      description: "Shadowing a suspect along busy streets."
    },
    {
      id: "nv-alley-confrontation",
      universeId: "noir-vigil",
      label: "Alley Confrontation",
      description: "Cornering a suspect in a side alley."
    },
    {
      id: "nv-interrogation-corner",
      universeId: "noir-vigil",
      label: "Interrogation Corner",
      description: "Pinning a suspect under a streetlamp."
    },
    {
      id: "nv-diner-reflection",
      universeId: "noir-vigil",
      label: "Diner Reflection",
      description: "Quiet reflection in a neon diner window."
    },
    {
      id: "nv-bridge-stakeout",
      universeId: "noir-vigil",
      label: "Bridge Stakeout",
      description: "Watching a deal from a bridge vantage."
    },
    {
      id: "nv-parking-garage-meet",
      universeId: "noir-vigil",
      label: "Parking Garage Meet",
      description: "Tense meet in a parking structure."
    },
    {
      id: "nv-docks-showdown",
      universeId: "noir-vigil",
      label: "Docks Showdown",
      description: "Confrontation among crates at the docks."
    },
    {
      id: "nv-night-reset",
      universeId: "noir-vigil",
      label: "Night Reset",
      description: "End-of-night reset on a familiar rooftop."
    },

    // --- Sky Palatine ---
    {
      id: "sp-citadel-flyby",
      universeId: "sky-palatine",
      label: "Citadel Flyby",
      description: "Knight or ship flying past a sky citadel."
    },
    {
      id: "sp-deck-muster",
      universeId: "sky-palatine",
      label: "Deck Muster",
      description: "Knights assembling on an airship deck."
    },
    {
      id: "sp-launch-run",
      universeId: "sky-palatine",
      label: "Launch Run",
      description: "Running launch off a platform into the sky."
    },
    {
      id: "sp-dogfight-start",
      universeId: "sky-palatine",
      label: "Dogfight Start",
      description: "Opposing wings starting an aerial clash."
    },
    {
      id: "sp-storm-run",
      universeId: "sky-palatine",
      label: "Storm Run",
      description: "Formation flying through a storm belt."
    },
    {
      id: "sp-boarding-action",
      universeId: "sky-palatine",
      label: "Boarding Action",
      description: "Leaping from ship to enemy deck."
    },
    {
      id: "sp-sky-gate",
      universeId: "sky-palatine",
      label: "Sky Gate Approach",
      description: "Approach and crossing of a sky gate."
    },
    {
      id: "sp-ruin-hover",
      universeId: "sky-palatine",
      label: "Ruin Hover",
      description: "Hovering around floating ruin fragments."
    },
    {
      id: "sp-sun-silhouette",
      universeId: "sky-palatine",
      label: "Sun Silhouette",
      description: "Silhouette pass across the sun."
    },
    {
      id: "sp-dock-return",
      universeId: "sky-palatine",
      label: "Dock Return",
      description: "Landing at a cliffside dock and dismount."
    },

    // --- Umbral Crusade ---
    {
      id: "uc-church-frontline",
      universeId: "umbral-crusade",
      label: "Church Frontline",
      description: "Holy warrior holding the line before the rift."
    },
    {
      id: "uc-balcony-watch",
      universeId: "umbral-crusade",
      label: "Balcony Watch",
      description: "Overlooking the battle from a high balcony."
    },
    {
      id: "uc-aisle-advance",
      universeId: "umbral-crusade",
      label: "Aisle Advance",
      description: "Slow advance down the cathedral aisle."
    },
    {
      id: "uc-altar-stand",
      universeId: "umbral-crusade",
      label: "Altar Stand",
      description: "Defensive stand in front of the altar."
    },
    {
      id: "uc-rift-push",
      universeId: "umbral-crusade",
      label: "Rift Push",
      description: "Driving light into the breach."
    },
    {
      id: "uc-choir-loft-view",
      universeId: "umbral-crusade",
      label: "Choir Loft View",
      description: "Observing the whole nave from the loft."
    },
    {
      id: "uc-light-nova",
      universeId: "umbral-crusade",
      label: "Light Nova",
      description: "Radial pulse of holy light."
    },
    {
      id: "uc-void-counter",
      universeId: "umbral-crusade",
      label: "Void Counter",
      description: "Void wave pushing back against the crusader."
    },
    {
      id: "uc-closing-tear",
      universeId: "umbral-crusade",
      label: "Closing the Tear",
      description: "Rift shrinking and sealing."
    },
    {
      id: "uc-aftermath-prayer",
      universeId: "umbral-crusade",
      label: "Aftermath Prayer",
      description: "Kneeling in a quiet, broken cathedral."
    }
  ],

  // -------- Visual families per universe --------
  visualFamiliesByUniverse: {
    "arena-kinetics": [
      "Neon Ring",
      "Tournament Lights",
      "Dojo Clean",
      "Rain Street",
      "Cage Fight",
      "Rooftop Night",
      "Gym Sparring",
      "Underground Pit",
      "Spotlight KO",
      "Crowd Surge"
    ],
    "mythic-brutality": [
      "Siege Firelight",
      "Storm Citadel",
      "Ash Courtyard",
      "Bridge Ruin",
      "Statue Hall",
      "Catacomb Gloom",
      "Arena of Chains",
      "Gate of Iron",
      "Cliff Storm",
      "Sky Ruin"
    ],
    "eikon-war": [
      "Volcanic Rift",
      "Storm Apex",
      "Crystal Plateau",
      "Night Battlefield",
      "Desert Faultline",
      "Frozen Ridge",
      "City Ruin",
      "Sky Tear",
      "Abyss Crater",
      "Eikon Arena"
    ],
    "wild-hunt-grit": [
      "Forest Dusk",
      "Foggy Trail",
      "Cliff Overlook",
      "Swamp Ember",
      "Snowy Pass",
      "Cave Mouth",
      "Village Edge",
      "Old Road",
      "Ravine Floor",
      "Campfire Watch"
    ],
    "ashen-trials": [
      "Ash Arena",
      "Lava Ring",
      "Obsidian Hall",
      "Ember Steps",
      "Smolder Pit",
      "Trial Circle",
      "Crumbling Dias",
      "Tower Apex",
      "Storm Spire",
      "Final Ashfield"
    ],
    "relic-pursuit": [
      "Jungle Dawn",
      "Foggy Shore",
      "Temple Steps",
      "Inner Chamber",
      "Collapsed Bridge",
      "Rooted Hall",
      "Golden Vault",
      "Trap Gallery",
      "Torch Caves",
      "Twilight Escape"
    ],
    "blood-tournament": [
      "Rust Pit",
      "Cage Dome",
      "Sand Colosseum",
      "Junkyard Yard",
      "Neon Cage",
      "Flooded Arena",
      "Oilfield Ring",
      "Metal Walkway",
      "Warehouse Circle",
      "Grindhouse Stage"
    ],
    "noir-vigil": [
      "Neon Alley",
      "Rooftop Edge",
      "Parking Garage",
      "Street Corner",
      "Subway Entrance",
      "Diner Window",
      "Bridge Overpass",
      "Industrial Docks",
      "Crowded Crosswalk",
      "Backlot Maze"
    ],
    "sky-palatine": [
      "Sky Citadel",
      "Cloud Sea",
      "Airship Deck",
      "Sunset Stratosphere",
      "Storm Belt",
      "Crystal Haze",
      "Horizon Gate",
      "Floating Ruin",
      "Cliff Airport",
      "Zephyr Channel"
    ],
    "umbral-crusade": [
      "Candle Gold",
      "Stained Ember",
      "Cathedral Blue",
      "Void Rift",
      "Shattered Nave",
      "Balcony Watch",
      "Altar Line",
      "Broken Aisle",
      "Choir Loft",
      "Gate of Light"
    ]
  },

  // -------- Graphics style locks per universe --------
  graphicsLocksByUniverse: {
    "arena-kinetics": [
      "Consistent fighter outfits, gloves and hair silhouettes",
      "Stable arena color grade",
      "Broadcast style lighting",
      "Sharp silhouettes, no motion smear",
      "Clean hit effects only",
      "Consistent crowd blur / detail",
      "Mat texture continuity",
      "Rope / barrier consistency",
      "No outfit drift between scenes",
      "No camera shake abuse"
    ],
    "mythic-brutality": [
      "Armor material + runes never drift",
      "Lighting logic locked (fire / moon)",
      "Stable color grade (warm vs cold)",
      "Consistent lens and DOF",
      "Controlled motion blur",
      "Texture density locked (no plastic)",
      "Environment architecture continuity",
      "Enemy silhouettes consistent",
      "Blood / debris discipline",
      "Hero silhouette always readable"
    ],
    "eikon-war": [
      "Eikon silhouettes stay consistent in size and shape",
      "Elemental auras remain in one style per Eikon",
      "Destruction scale stays coherent with character scale",
      "No sudden style shift between shots",
      "Camera never jumps outside established battlefield",
      "Particle density stays stable across segments",
      "Lighting direction remains consistent with main rift",
      "Human-scale figures stay readable next to titans",
      "No cartoon FX; keep grounded, cinematic",
      "No cloning of main Eikon forms"
    ],
    "wild-hunt-grit": [
      "Hunter silhouettes and gear stay consistent",
      "Creature design remains in a single visual family",
      "Weather and time-of-day do not jump between beats",
      "No cartoon FX; keep mud, rain and fog grounded",
      "Blood and wounds stay readable but controlled",
      "Bows, blades and armour never morph shape",
      "Forest / terrain layout remains coherent",
      "No teleporting; movement stays trackable",
      "Camera stays at human scale with occasional hero shots",
      "No colour-grade jumps mid-scene"
    ],
    "ashen-trials": [
      "Challenger silhouette and gear remain exact",
      "Boss forms do not morph between strikes",
      "Ash, embers and lava behave consistently",
      "Color grade stays in a disciplined warm/cold pairing",
      "Arena layout remains fixed within a trial",
      "Camera never teleports to new arenas mid-beat",
      "No HUD / UI elements; pure cinematic",
      "No stylised comic FX; keep grounded fantasy",
      "No random spectators spawning mid-fight",
      "Boss size stays coherent relative to challenger"
    ],
    "relic-pursuit": [
      "Consistent outfit, tools and relics",
      "Stone, foliage and water stay grounded",
      "Dust, fog and light shafts behave consistently",
      "No sudden style shifts between temple spaces"
    ],
    "blood-tournament": [
      "Fighters remain consistent, no clones",
      "Blood, bruises and damage ramp but never reset mid-fight",
      "Crowd silhouettes stay in the same style",
      "Arena structure and props remain fixed",
      "No comic-book impact FX; grounded, heavy hits only",
      "Camera stays inside or just outside the cage",
      "Spotlight and shadow logic remain coherent",
      "No weapon morphing; gear stays locked",
      "No sudden scene cuts to different arenas",
      "Sweat, dust and blood behave consistently"
    ],
    "noir-vigil": [
      "Consistent vigilante silhouette and outfit",
      "Stable neon color palette",
      "Rain and puddle reflections remain realistic",
      "No comic-book exaggeration or glitch FX"
    ],
    "sky-palatine": [
      "Knight armour silhouettes and capes stay consistent",
      "Airship designs remain fixed across shots",
      "Cloud and sky lighting follow one sun direction",
      "No cartoon exhaust or jet FX; keep high-fantasy air",
      "No teleporting between vastly different sky levels mid-beat",
      "No morphing of wings, jetpacks or mounts",
      "Sky palette stays coherent for a full scene",
      "Background elements (citadels, islands) stay in place",
      "No glitch or hologram effects unless explicitly described",
      "Depth of field remains cinematic, not exaggerated"
    ],
    "umbral-crusade": [
      "Crusader armour silhouettes and insignia stay exact",
      "Shadow creatures stay in one visual family",
      "Cathedral architecture is stable even when damaged",
      "Halos and void-light stay stylistically consistent"
    ]
  },

  // -------- Preset-level defaults (visual + motion + seed story) --------
  // These are used *by the upgraded app.js* to auto-fill Scene 1 and visuals
  // when the user picks a preset.
  presetDefaults: {
    // --- Arena Kinetics ---
    "ak-ranked-opener": {
      visualFamily: "Neon Ring",
      graphicsLock: "Consistent fighter outfits, gloves and hair silhouettes",
      motionProfile: "measured-deliberate",
      energy: "medium",
      duration: "10s",
      lens: "35mm cinematic",
      seedStory:
        "The fighter steps into the ring under bright tournament lights [slowly; 2s], touches gloves at centre ring [steady; 1.0s], then takes two measured steps back as both boxers start to circle at mid-ring [angle; 2.0s]."
    },
    "ak-footsies-mid-ring": {
      visualFamily: "Tournament Lights",
      graphicsLock: "Stable arena color grade",
      motionProfile: "measured-deliberate",
      energy: "medium",
      duration: "10s",
      lens: "35mm cinematic",
      seedStory:
        "Both fighters hold mid-ring position [hold; 1.0s], testing range with light jabs and small feints [probing; 2.0s] while they circle in tight arcs around the centre logo [angle; 2.0s]."
    },
    "ak-corner-pressure": {
      visualFamily: "Neon Ring",
      graphicsLock: "Mat texture continuity",
      motionProfile: "fast-aggressive",
      energy: "high",
      duration: "8s",
      lens: "24mm action",
      seedStory:
        "The pressure fighter cuts the ring and walks his rival toward the corner [slowly; 2.0s], then plants his feet and pins them with short hooks and body shots while keeping them on the ropes [burst; 1.6s]."
    },
    "ak-clutch-trade": {
      visualFamily: "Crowd Surge",
      graphicsLock: "Clean hit effects only",
      motionProfile: "fast-aggressive",
      energy: "high",
      duration: "8s",
      lens: "24mm action",
      seedStory:
        "Late in the round both fighters stand in close [hold; 0.8s], trading short combinations in the pocket [burst; 2.0s] and taking turns rocking each other as the crowd roars [angle; 1.6s]."
    },
    "ak-walkoff-ko": {
      visualFamily: "Spotlight KO",
      graphicsLock: "Sharp silhouettes, no motion smear",
      motionProfile: "explosive-burst",
      energy: "high",
      duration: "8s",
      lens: "35mm cinematic",
      seedStory:
        "The fighter baits his rival into overextending [probing; 1.4s], then lands a single, decisive counter that drops them flat [burst; 0.8s], turning away and walking toward the neutral corner as the ref steps in [hold; 1.4s]."
    },
    "ak-gym-spar": {
      visualFamily: "Gym Sparring",
      graphicsLock: "No outfit drift between scenes",
      motionProfile: "measured-deliberate",
      energy: "medium",
      duration: "10s",
      lens: "35mm cinematic",
      seedStory:
        "Two fighters move lightly around a bright gym ring [slowly; 2.0s], trading controlled jabs and body shots while coaches shout quietly from the ropes [probing; 2.0s]."
    },
    "ak-underground-pit": {
      visualFamily: "Underground Pit",
      graphicsLock: "Rope / barrier consistency",
      motionProfile: "fast-aggressive",
      energy: "high",
      duration: "8s",
      lens: "24mm action",
      seedStory:
        "In a cramped underground pit the two fighters close distance quickly [slowly; 1.6s], exchanging rough punches and dirty clinch work while the crowd leans over the rails [burst; 2.0s]."
    },
    "ak-rain-street-bout": {
      visualFamily: "Rain Street",
      graphicsLock: "Stable arena color grade",
      motionProfile: "grounded-real",
      energy: "medium",
      duration: "10s",
      lens: "35mm cinematic",
      seedStory:
        "Under rain and neon signs a makeshift ring is chalked on the street [reveal; 1.6s]; both fighters move carefully on the wet surface [slowly; 2.0s], letting water spray from every step and punch [burst; 1.2s]."
    },
    "ak-title-walkout": {
      visualFamily: "Tournament Lights",
      graphicsLock: "Consistent crowd blur / detail",
      motionProfile: "measured-deliberate",
      energy: "medium",
      duration: "8s",
      lens: "35mm cinematic",
      seedStory:
        "The champion walks from the tunnel toward the ring under sweeping spotlights [slowly; 3.0s], tapping gloves and nodding to the roaring crowd while the belt glints over his shoulder [reveal; 1.6s]."
    },
    "ak-post-fight-pose": {
      visualFamily: "Spotlight KO",
      graphicsLock: "Sharp silhouettes, no motion smear",
      motionProfile: "measured-deliberate",
      energy: "low",
      duration: "8s",
      lens: "50mm portrait",
      seedStory:
        "After the fight the victor stands alone at centre ring [hold; 2.0s], breathing hard with gloves at his sides while spotlights and camera flashes frame his silhouette [reveal; 2.0s]."
    },

    // --- Mythic Brutality ---
    "mb-siege-courtyard": {
      visualFamily: "Ash Courtyard",
      graphicsLock: "Environment architecture continuity",
      motionProfile: "heavy-slow",
      energy: "medium",
      duration: "10s",
      lens: "35mm cinematic",
      seedStory:
        "A heavy warrior pushes into a shattered courtyard littered with debris [slowly; 2.0s], planting his boots as storm wind and distant fire roll over the stones [hold; 1.4s] before he starts a deliberate advance toward the central threat [probing; 1.8s]."
    },
    "mb-bridge-stand": {
      visualFamily: "Bridge Ruin",
      graphicsLock: "Hero silhouette always readable",
      motionProfile: "heavy-slow",
      energy: "medium",
      duration: "10s",
      lens: "35mm cinematic",
      seedStory:
        "On a narrow stone bridge hanging over fog the warrior takes his place at mid-span [slowly; 2.0s], squaring shoulders and raising shield as broken chains sway around him [hold; 1.6s]."
    },
    "mb-arena-of-chains": {
      visualFamily: "Arena of Chains",
      graphicsLock: "Texture density locked (no plastic)",
      motionProfile: "heavy-slow",
      energy: "high",
      duration: "10s",
      lens: "24mm action",
      seedStory:
        "Chains rattle overhead as the warrior steps from a grated gate into a sunken stone arena [slowly; 2.0s], dragging his weapon to throw sparks before lifting it into a brutal ready guard [burst; 1.4s]."
    },
    "mb-statue-hall": {
      visualFamily: "Statue Hall",
      graphicsLock: "Enemy silhouettes consistent",
      motionProfile: "measured-deliberate",
      energy: "medium",
      duration: "10s",
      lens: "35mm cinematic",
      seedStory:
        "The warrior walks between towering stone figures lining a vaulted hall [slowly; 2.0s], tightening his grip on the weapon as dust falls and the closest statue begins to crack and shift [reveal; 1.6s]."
    },
    "mb-cliff-battle": {
      visualFamily: "Cliff Storm",
      graphicsLock: "Lighting logic locked (fire / moon)",
      motionProfile: "floaty-mythic",
      energy: "high",
      duration: "10s",
      lens: "24mm action",
      seedStory:
        "On a storm-lashed cliff edge the warrior braces against the wind [hold; 1.6s], then charges along the narrow path with each step sending loose stone tumbling into the void [burst; 1.6s]."
    },
    "mb-gate-of-iron": {
      visualFamily: "Gate of Iron",
      graphicsLock: "Armor material + runes never drift",
      motionProfile: "heavy-slow",
      energy: "high",
      duration: "10s",
      lens: "35mm cinematic",
      seedStory:
        "Before a towering iron gate the warrior drives his shoulder into the doors [slowly; 1.8s], forcing them open inch by inch as sparks and dust leak from the hinges [grind; 1.8s]."
    },
    "mb-catacomb-crush": {
      visualFamily: "Catacomb Gloom",
      graphicsLock: "Controlled motion blur",
      motionProfile: "heavy-slow",
      energy: "medium",
      duration: "10s",
      lens: "35mm cinematic",
      seedStory:
        "In cramped catacomb tunnels the warrior moves with low, deliberate steps [slowly; 2.0s], dragging his weapon along the stone and sending up showers of dust with each impact [grind; 1.6s]."
    },
    "mb-ruin-rampart": {
      visualFamily: "Storm Citadel",
      graphicsLock: "Stable color grade (warm vs cold)",
      motionProfile: "measured-deliberate",
      energy: "medium",
      duration: "10s",
      lens: "35mm cinematic",
      seedStory:
        "Along a cracked rampart above the siege the warrior pushes forward [slowly; 2.0s], using shield and shoulder to shove enemies along the wall while rubble falls away into the storm below [burst; 1.6s]."
    },
    "mb-final-verdict": {
      visualFamily: "Siege Firelight",
      graphicsLock: "Blood / debris discipline",
      motionProfile: "heavy-slow",
      energy: "high",
      duration: "8s",
      lens: "35mm cinematic",
      seedStory:
        "At the centre of the courtyard the warrior gathers all his weight into one committed swing [slowly; 1.6s], bringing the weapon down in a single verdict-level blow that cracks stone and armour together [burst; 1.2s]."
    },
    "mb-aftermath-stand": {
      visualFamily: "Sky Ruin",
      graphicsLock: "Hero silhouette always readable",
      motionProfile: "measured-deliberate",
      energy: "low",
      duration: "10s",
      lens: "50mm portrait",
      seedStory:
        "After the clash the warrior stands alone amid broken walls and drifting ash [hold; 2.4s], letting the storm clouds roll overhead while embers and dust fall slowly around his silhouette [reveal; 2.0s]."
    }

    // NOTE: for now, presetDefaults are focused on the two universes
    // you’re actively stress-testing (Arena Kinetics + Mythic Brutality).
    // The other universes will still work using the generic seeding logic
    // in app.js and can be given full defaults next pass.
  },

  // -------- Global motion / lens options --------
  motionProfiles: [
    "measured-deliberate",
    "fast-aggressive",
    "explosive-burst",
    "heavy-slow",
    "floaty-mythic",
    "grounded-real"
  ],

  energies: ["low", "medium", "high", "extreme"],

  durations: ["5s", "8s", "10s", "12s"],

  lenses: [
    "35mm cinematic",
    "50mm portrait",
    "16mm wide dynamic",
    "24mm action",
    "telephoto compression"
  ]
};
