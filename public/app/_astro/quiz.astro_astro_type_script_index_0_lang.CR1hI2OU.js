import{u as L,i as U}from"./paths.DtM2YH7D.js";const R=[{label:"Fantasy",genre:"Fantasy",colour:"#1F3A2E",icon:"M12 2 C8 8 4 10 4 15 a8 8 0 0 0 16 0 C20 10 16 8 12 2Z"},{label:"Science Fiction",genre:"Science Fiction",colour:"#1A1D3D",icon:"M12 3 a9 9 0 1 0 0.01 0 M2 13 C8 9 16 9 22 13"},{label:"Romance",genre:"Romance",route:!0,colour:"#7A2436",icon:"M12 20 C4 14 2 10 2 7 a5 5 0 0 1 10 -1 a5 5 0 0 1 10 1 C22 10 20 14 12 20Z"},{label:"Historical",genre:"Historical",colour:"#2A4B3C",icon:"M12 4 a8 8 0 1 0 0.01 0 M12 7 V12 L15 14"},{label:"Horror",genre:"Horror",colour:"#202634",icon:"M4 6 C6 3 9 4 9 7 C10 4 14 4 15 7 C15 4 18 3 20 6 L18 20 H6Z"},{label:"Mystery",genre:"Mystery",colour:"#3A2C22",icon:"M10 4 a6 6 0 1 0 0.01 0 M14.5 14.5 L21 21"},{label:"The Literary",genre:"The Literary",colour:"#55566A",icon:"M3 5 Q12 2 21 5 V20 Q12 17 3 20Z M12 4 V18"},{label:"Contemporary",genre:"Contemporary",colour:"#5E3A4E",icon:"M4 20 V9 L12 4 L20 9 V20Z M9 20 V13 H15 V20"}],O={prompt:"Love takes place where, for you?",options:[{label:"The Fantastical",genre:"Romantasy",img:"route_romantasy"},{label:"The Grounded",genre:"Romance",img:"route_romance"}]},q="Choose the image that feels like your world.",J="Refine your choice.",G=JSON.parse('{"Fantasy":[{"label":"Grand Adventure","value":"fantasy_grand_adventure","img":"route_fantasy_grand_adventure","sub":[{"label":"Epic Quests","value":"fantasy_epic_quests","img":"route_fantasy_epic_quests","flavour":"Epic Quests"},{"label":"Clever Sparks","value":"fantasy_clever_sparks","img":"route_fantasy_clever_sparks","flavour":"Clever Sparks"}]},{"label":"Survive","value":"fantasy_survive","img":"route_fantasy_survive","sub":[{"label":"Lone Wolves","value":"fantasy_lone_wolves","img":"route_fantasy_lone_wolves","flavour":"Lone Wolves"},{"label":"Wartime Epics","value":"fantasy_wartime_epics","img":"route_fantasy_wartime_epics","flavour":"Wartime Epics"},{"label":"Blazing Trials","value":"fantasy_blazing_trials","img":"route_fantasy_blazing_trials","flavour":"Blazing Trials"}]},{"label":"Heart & Home","value":"fantasy_heart_home","img":"route_fantasy_heart_home","sub":[{"label":"Cosy Realms","value":"fantasy_cosy_realms","img":"route_fantasy_cosy_realms","flavour":"Cozy Realms"},{"label":"Whispers & Wonders","value":"fantasy_whispers_wonders","img":"route_fantasy_whispers_wonders","flavour":"Whispers & Wonder"}]},{"label":"Sacred or Strange","value":"fantasy_sacred_strange","img":"route_fantasy_sacred_strange","sub":[{"label":"Sacred Myths","value":"fantasy_sacred_myths","img":"route_fantasy_sacred_myths","flavour":"Sacred Myths"},{"label":"Weird","value":"fantasy_weird","img":"route_fantasy_weird","flavour":"Weird"}]},{"label":"Schemes & Politics","value":"fantasy_schemes_politics","img":"route_fantasy_schemes_politics","sub":[{"label":"Dark Academia","value":"fantasy_dark_academia","img":"route_fantasy_dark_academia","flavour":"Dark Academia"},{"label":"Dark Labyrinths","value":"fantasy_dark_labyrinths","img":"route_fantasy_dark_labyrinths","flavour":"Dark Labyrinths"}]},{"label":"Modern Magic","value":"fantasy_modern_magic","img":"route_fantasy_modern_magic","sub":[{"label":"Hidden Realms","value":"fantasy_hidden_realms","img":"route_fantasy_hidden_realms","flavour":"Hidden Realms"},{"label":"Urban Frontline","value":"fantasy_urban_frontline","img":"route_fantasy_urban_frontline","flavour":"Urban Frontlines"}]}],"Science Fiction":[{"label":"Space Opera","value":"sci_space_opera","img":"route_sci_space_opera","flavour":"Space Opera"},{"label":"Cyber","value":"sci_cyber","img":"route_sci_cyber","flavour":"Cyber"},{"label":"Science Heavy","value":"sci_science_heavy","img":"route_sci_science_heavy","flavour":"Science-Heavy"},{"label":"Afterworld","value":"sci_afterworld","img":"route_sci_afterworld","flavour":"Afterworld"},{"label":"First Contact","value":"sci_first_contact","img":"route_sci_first_contact","flavour":"First Contact"},{"label":"The Strange","value":"sci_strange","img":"route_sci_strange","flavour":"The Strange"}],"Romance":[{"label":"Conflict Dynamic","value":"rce_conflict_dynamic","img":"route_rce_conflict_dynamic","sub":[{"label":"Enemies to Lovers","value":"rce_conflict_enemies","img":"route_rce_conflict_enemies","flavour":"Enemies to Lovers"},{"label":"Dark Obsession","value":"rce_conflict_obsession","img":"route_rce_conflict_obsession","flavour":"Dark Obsession"},{"label":"Power Play","value":"rce_conflict_powerplay","img":"route_rce_conflict_powerplay","flavour":"Power Play"}]},{"label":"Outsider Dynamic","value":"rce_outsider_dynamic","img":"route_rce_outsider_dynamic","sub":[{"label":"Forbidden Love","value":"rce_outsider_forbidden","img":"route_rce_outsider_forbidden","flavour":"Forbidden Love"},{"label":"Star-Crossed","value":"rce_outsider_starcrossed","img":"route_rce_outsider_starcrossed","flavour":"Star-Crossed"},{"label":"Fake Relationship","value":"rce_outsider_fake","img":"route_rce_outsider_fake","flavour":"Fake Relationship"}]},{"label":"Bond Dynamic","value":"rce_bond_dynamic","img":"route_rce_bond_dynamic","sub":[{"label":"Friends to Lovers","value":"rce_bond_friends","img":"route_rce_bond_friends","flavour":"Friends to Lovers"},{"label":"Slow Burn","value":"rce_bond_slowburn","img":"route_rce_bond_slowburn","flavour":"Slow Burn"},{"label":"Second Chance","value":"rce_bond_secondchance","img":"route_rce_bond_secondchance","flavour":"Second Chance"}]},{"label":"Sanctuary Dynamic","value":"rce_sanctuary_dynamic","img":"route_rce_sanctuary_dynamic","sub":[{"label":"Protector & Protected","value":"rce_sanctuary_protected","img":"route_rce_sanctuary_protected","flavour":"Protector & Protected"},{"label":"Healing Love","value":"rce_sanctuary_healing","img":"route_rce_sanctuary_healing","flavour":"Healing Love"}]}],"Romantasy":[{"label":"Conflict Dynamic","value":"rom_conflict_dynamic","img":"route_rom_conflict_dynamic","sub":[{"label":"Enemies to Lovers","value":"rom_enemies_to_lovers","img":"route_rom_enemies_to_lovers","flavour":"Enemies to Lovers"},{"label":"Dark Obsession","value":"rom_conflict_obsession","img":"route_rom_conflict_obsession","flavour":"Dark Obsession"},{"label":"Power Play","value":"rom_power_play","img":"route_rom_power_play","flavour":"Power Play"}]},{"label":"Outsider Dynamic","value":"rom_outsider_dynamic","img":"route_rom_outsider_dynamic","sub":[{"label":"Forbidden Love","value":"rom_forbidden_love","img":"route_rom_forbidden_love","flavour":"Forbidden Love"},{"label":"Star-Crossed","value":"rom_star_crossed","img":"route_rom_star_crossed","flavour":"Star-Crossed"},{"label":"Political Intrigue","value":"rom_outsider_political","img":"route_rom_outsider_political","flavour":"Political Intrigue"}]},{"label":"Bond Dynamic","value":"rom_bond_dynamic","img":"route_rom_bond_dynamic","sub":[{"label":"Fated Bonds","value":"rom_fated_bonds","img":"route_rom_fated_bonds","flavour":"Fated Bonds"},{"label":"Slow Burn","value":"rom_slow_burn","img":"route_rom_slow_burn","flavour":"Slow Burn"}]},{"label":"Sanctuary Dynamic","value":"rom_sanctuary_dynamic","img":"route_rom_sanctuary_dynamic","sub":[{"label":"Healing Love","value":"rom_healing_love","img":"route_rom_healing_love","flavour":"Healing Love"},{"label":"Protector & Protected","value":"rom_protector_protected","img":"route_rom_protector_protected","flavour":"Protector & Protected"}]}],"Historical":[{"label":"Ancient World","value":"hist_ancient_world","img":"route_hist_ancient_world","sub":[{"label":"Egypt","value":"hist_ancient_egypt","img":"route_hist_ancient_egypt","flavour":"Egypt"},{"label":"Greece","value":"hist_ancient_greece","img":"route_hist_ancient_greece","flavour":"Greece"},{"label":"Rome","value":"hist_ancient_rome","img":"route_hist_ancient_rome","flavour":"Rome"},{"label":"Persia","value":"hist_ancient_persia","img":"route_hist_ancient_persia","flavour":"Persia"}]},{"label":"Age of Sword","value":"hist_age_sword","img":"route_hist_age_sword","sub":[{"label":"Vikings","value":"hist_sword_vikings","img":"route_hist_sword_vikings","flavour":"Vikings"},{"label":"Crusades","value":"hist_sword_crusades","img":"route_hist_sword_crusades","flavour":"Crusades"},{"label":"Islamic World","value":"hist_sword_islamic","img":"route_hist_sword_islamic","flavour":"Islamic World"},{"label":"Mongols","value":"hist_sword_mongols","img":"route_hist_sword_mongols","flavour":"Mongols"},{"label":"Samurai","value":"hist_sword_samurai","img":"route_hist_sword_samurai","flavour":"Samurai"}]},{"label":"Age of Gunpowder","value":"hist_age_gunpowder","img":"route_hist_age_gunpowder","sub":[{"label":"Renaissance","value":"hist_gunpowder_renaissance","img":"route_hist_gunpowder_renaissance","flavour":"Renaissance"},{"label":"Age of Empire","value":"hist_gunpowder_empire","img":"route_hist_gunpowder_empire","flavour":"Age of Empire"},{"label":"Pirates","value":"hist_gunpowder_pirates","img":"route_hist_gunpowder_pirates","flavour":"Pirates"},{"label":"Napoleonic Wars","value":"hist_gunpowder_napoleonic","img":"route_hist_gunpowder_napoleonic","flavour":"Napoleonic Wars"},{"label":"American Wild West","value":"hist_gunpowder_wildwest","img":"route_hist_gunpowder_wildwest","flavour":"American Wild West"}]},{"label":"The British","value":"hist_british","img":"route_hist_british","sub":[{"label":"Tudors","value":"hist_british_tudors","img":"route_hist_british_tudors","flavour":"Tudors"},{"label":"Regency","value":"hist_british_regency","img":"route_hist_british_regency","flavour":"Regency"},{"label":"Victorian Britain","value":"hist_british_victorian","img":"route_hist_british_victorian","flavour":"Victorian Britain"},{"label":"Industrial Revolution","value":"hist_british_industrial","img":"route_hist_british_industrial","flavour":"Industrial Revolution"}]},{"label":"The Recent Past","value":"hist_recent_past","img":"route_hist_recent_past","sub":[{"label":"World War I","value":"hist_recent_ww1","img":"route_hist_recent_ww1","flavour":"World War I"},{"label":"World War II","value":"hist_recent_ww2","img":"route_hist_recent_ww2","flavour":"World War II"},{"label":"Cold War","value":"hist_recent_coldwar","img":"route_hist_recent_coldwar","flavour":"Cold War"},{"label":"Liberation","value":"hist_recent_liberation","img":"route_hist_recent_liberation","flavour":"Liberation"},{"label":"Late 20th","value":"hist_recent_late20th","img":"route_hist_recent_late20th","flavour":"Late 20th"}]}],"Horror":[{"label":"Psychological Horror","value":"horror_psychological","img":"route_horror_psychological","flavour":"Psychological"},{"label":"Supernatural Horror","value":"horror_supernatural","img":"route_horror_supernatural","flavour":"Supernatural"},{"label":"Cosmic Horror","value":"horror_cosmic","img":"route_horror_cosmic","flavour":"Cosmic"},{"label":"Body Horror","value":"horror_body","img":"route_horror_body","flavour":"Body"},{"label":"Folk Horror","value":"horror_folk","img":"route_horror_folk","flavour":"Folk"},{"label":"Predator Horror","value":"horror_predator","img":"route_horror_predator","flavour":"Predator"}],"The Literary":[{"label":"Family","value":"cont_family","img":"route_cont_family","sub":[{"label":"Family Secrets & Legacy","value":"cont_family_secrets","img":"route_cont_family_secrets","flavour":"Family Secrets & Legacy"},{"label":"Caregiving & Kinship","value":"cont_family_caregiving","img":"route_cont_family_caregiving","flavour":"When It Falls To You"},{"label":"Breaking the Pattern","value":"cont_family_breaking","img":"route_cont_family_breaking","flavour":"Breaking the Pattern"}]},{"label":"Love","value":"cont_love","img":"route_cont_love","sub":[{"label":"The Slow Unravelling","value":"cont_love_unravelling","img":"route_cont_love_unravelling","flavour":"The Slow Unravelling"},{"label":"Modern Love","value":"cont_love_modern","img":"route_cont_love_modern","flavour":"Modern Love"},{"label":"Deep Friendships","value":"cont_love_friendships","img":"route_cont_love_friendships","flavour":"Deep Friendships"}]},{"label":"Identity","value":"cont_identity","img":"route_cont_identity","sub":[{"label":"Race, Culture & Belonging","value":"cont_identity_race","img":"route_cont_identity_race","flavour":"Caught Between Worlds"},{"label":"Sex, Gender & Desire","value":"cont_identity_gender","img":"route_cont_identity_gender","flavour":"Sex, Gender & Desire"},{"label":"Reinvention","value":"cont_identity_reinvention","img":"route_cont_identity_reinvention","flavour":"Reinvention"}]},{"label":"Mind","value":"cont_mind","img":"route_cont_mind","sub":[{"label":"Grief & Loss","value":"cont_mind_grief","img":"route_cont_mind_grief","flavour":"Grief & Loss"},{"label":"Old Wounds","value":"cont_mind_wounds","img":"route_cont_mind_wounds","flavour":"Old Wounds"},{"label":"The Quiet Crisis","value":"cont_mind_crisis","img":"route_cont_mind_crisis","flavour":"The Quiet Crisis"}]},{"label":"Society","value":"cont_society","img":"route_cont_society","sub":[{"label":"Modern Survival","value":"cont_society_survival","img":"route_cont_society_survival","flavour":"Modern Survival"},{"label":"Digital Loneliness","value":"cont_society_digital","img":"route_cont_society_digital","flavour":"Digital Loneliness"},{"label":"An Unequal World","value":"cont_society_unequal","img":"route_cont_society_unequal","flavour":"An Unequal World"},{"label":"A World in Crisis","value":"cont_society_crisis","img":"route_cont_society_crisis","flavour":"A World in Crisis"}]}],"Contemporary":[{"label":"Family","value":"cont_family","img":"route_cont_family","sub":[{"label":"Family Secrets & Legacy","value":"cont_family_secrets","img":"route_cont_family_secrets","flavour":"Family Secrets & Legacy"},{"label":"Caregiving & Kinship","value":"cont_family_caregiving","img":"route_cont_family_caregiving","flavour":"When It Falls To You"},{"label":"Breaking the Pattern","value":"cont_family_breaking","img":"route_cont_family_breaking","flavour":"Breaking the Pattern"}]},{"label":"Love","value":"cont_love","img":"route_cont_love","sub":[{"label":"The Slow Unravelling","value":"cont_love_unravelling","img":"route_cont_love_unravelling","flavour":"The Slow Unravelling"},{"label":"Modern Love","value":"cont_love_modern","img":"route_cont_love_modern","flavour":"Modern Love"},{"label":"Deep Friendships","value":"cont_love_friendships","img":"route_cont_love_friendships","flavour":"Deep Friendships"}]},{"label":"Identity","value":"cont_identity","img":"route_cont_identity","sub":[{"label":"Race, Culture & Belonging","value":"cont_identity_race","img":"route_cont_identity_race","flavour":"Caught Between Worlds"},{"label":"Sex, Gender & Desire","value":"cont_identity_gender","img":"route_cont_identity_gender","flavour":"Sex, Gender & Desire"},{"label":"Reinvention","value":"cont_identity_reinvention","img":"route_cont_identity_reinvention","flavour":"Reinvention"}]},{"label":"Mind","value":"cont_mind","img":"route_cont_mind","sub":[{"label":"Grief & Loss","value":"cont_mind_grief","img":"route_cont_mind_grief","flavour":"Grief & Loss"},{"label":"Old Wounds","value":"cont_mind_wounds","img":"route_cont_mind_wounds","flavour":"Old Wounds"},{"label":"The Quiet Crisis","value":"cont_mind_crisis","img":"route_cont_mind_crisis","flavour":"The Quiet Crisis"}]},{"label":"Society","value":"cont_society","img":"route_cont_society","sub":[{"label":"Modern Survival","value":"cont_society_survival","img":"route_cont_society_survival","flavour":"Modern Survival"},{"label":"Digital Loneliness","value":"cont_society_digital","img":"route_cont_society_digital","flavour":"Digital Loneliness"},{"label":"An Unequal World","value":"cont_society_unequal","img":"route_cont_society_unequal","flavour":"An Unequal World"},{"label":"A World in Crisis","value":"cont_society_crisis","img":"route_cont_society_crisis","flavour":"A World in Crisis"}]}]}'),Y={prompt:"Choose your mystery.",options:[{label:"Cozy",flavour:"Cozy",img:"mystery_cozy"},{label:"Who?!",flavour:"Who?!",img:"mystery_who"},{label:"Noir",flavour:"Noir",img:"mystery_noir"},{label:"Evidence",flavour:"Evidence",img:"mystery_evidence"},{label:"Psychological",flavour:"Psychological",img:"mystery_psychological"},{label:"Action",flavour:"Action",img:"mystery_action"}]},z=[{label:"The love",value:"The love",img:"gate1_love"},{label:"The forbidden",value:"The forbidden",img:"gate1_guilty"},{label:"The story",value:"The story",img:"gate1_story"},{label:"The writing",value:"The writing",img:"gate1_writing"}],V={"The love":[["Two souls finally seeing each other","Falling in love","gate_love_fallinginlove"],["The warmth of finally belonging","Feeling at home","gate_love_feelingathome"]],"The forbidden":[["A tension you can feel on your skin","The heat","gate_guilty_heat"],["A front-row seat to someone else’s mess","The drama","gate_guilty_drama"],["What haunts you after the last page","The dark","gate_guilty_dark"]],"The story":[["Your heart racing faster than the pages","The rush","gate_story_rush"],["The beauty of the underdog","The hero","gate_story_hero"],["Working it out before anyone else","The twists and turns","gate_story_twists"],["Leaving everything behind","The adventure","gate_story_adventure"],["A world with its own rules","The world","gate_story_world"],["The question it leaves you with","The meaning","gate_story_meaning"]],"The writing":[["Sentences so good you reread them","The craft"],["Ideas that stay with you for years","The ideas"]]},j=[{field:"depth_colour",title:"Throughout your life, which colour has felt most like you?",colours:!0,options:[["red","#C2475A","#8E1F2C"],["pink","#F0B8C8","#C77B94"],["purple","#8E6BB8","#4A2C6E"],["blue","#5E86C9","#1F3F7A"],["green","#5FB487","#1F5A44"],["gold","#E3CA8A","#9C7414"]]},{field:"depth_dream",title:"When you remember a dream, what stays with you?",options:[["What happened","happened"],["Only how it felt","felt"]]},{field:"depth_city",title:"You’re lost in a new city. Do you climb somewhere high to see the whole layout, or just pick a street and see where it spits you out?",options:[["Climb high","climb"],["Pick a street","wander"]]},{field:"depth_sleep",title:"On nights you can’t sleep, where does your mind wander?",options:[["Back, into memories","back"],["Forward, into what-ifs","forward"]]},{field:"depth_voice",title:"When you are sitting quietly, thinking, can you hear a voice talking in your head?",options:[["Yes","yes"],["No","no"]]}],K={title:"The Literary Snob Olympics",line:"How much of a snob are you?"},Q=[{passage:"“How brave of you,” Eleanor said, turning the novel over in her hands, “to publish something like this under your actual name.”",options:[["Eleanor admires the author’s willingness to expose herself to criticism.","decoy"],["Eleanor disguises a devastating insult as a compliment.","correct"],["I’d rather read the terms and conditions of my mortgage.","optout"]]},{passage:"The city was a held breath, every streetlight a question no one dared to ask.",question:"How many metaphors are in this sentence?",options:[["One.","decoy"],["Two.","correct"],["Metaphors? In this economy?","optout"]]},{passage:"Martin entered the party in his plum-coloured velvet jacket. Naturally, every eye must have turned towards him. These people had probably never encountered genuine elegance in their miserable lives. Behind him, somebody snorted into their champagne.",options:[["The narrator slips into Martin’s self-flattering perspective without directly quoting his thoughts.","correct"],["The omniscient narrator is describing Martin’s superiority while mocking the other guests.","decoy"],["Martin sounds fucking exhausting. Next.","optout"]]},{passage:"The hotel’s meretricious splendour was everywhere: golden pillars, plastic orchids, crystal chandeliers and a fountain that smelled faintly of bleach.",question:"What does meretricious mean here?",options:[["Extravagantly luxurious, with an underlying sense of decay.","decoy"],["Superficially attractive, but ultimately tawdry and without genuine value.","correct"],["Please seek the assistance of a dictionary, thanks.","optout"]]},{passage:"The same moment. Which do you prefer?",passages:!0,options:[["The door was open. She never left it open. She grabbed her phone, stepped inside, and heard it. Footsteps. Upstairs. Coming down.","commercial"],["The door was open, and for one second she believed he’d come home. He’d be in the kitchen, burning toast, sorry for everything. Then she saw his keys on the floor, and her heart knew before she did.","upmarket"],["The door stood open the way a mouth does after the word has already been said, and the hallway kept its long, held composure, as if the house had decided, without consulting her, what she would be allowed to know.","literary"]]}],$={correct:3,decoy:1,optout:0,commercial:2,upmarket:4,literary:6},Z={title:"Is fiction just fiction?",line:"Or does it say something about who we are? Five scenes that cross a line. Keep reading, or put it down."},X=[{field:"scene_power",vector:"Power Imbalance",img:"scene_power",paras:['"Eat."',`"I'm not hungry."`,`"That wasn't a question, little thief." He doesn't look up from the map. Candlelight catches the silver in his beard and the old scar that splits his brow. He's been fighting wars longer than I've been alive. I turned twenty-three in this camp, chained to his table, and nobody even noticed but him.`,"I push the plate away. The chain on my ankle rattles against the table leg.","*That* makes him look up.","He stands, and keeps standing, until his shadow swallows the whole tent. Three slow steps, and then he kneels in front of me. Even kneeling, I have to tilt my chin to hold his gaze.",`"You'll eat," he murmurs, sliding the key into the lock at my ankle, "because I said so. And because I'd burn this kingdom to the ground before I let you starve in it."`,"I should hate him.","I pick up the fork."],keep:"Keep reading",drop:"Put it down"},{field:"scene_stalking",vector:"Stalking",img:"scene_stalking",paras:["You take the L at 8:12. Third carriage, seat by the door, because you like being first off. You don't know you like that. I do.","Day four.","You cut your own bangs last night. You posted the before-and-after and deleted it eleven minutes later. Don't. It suits you.","Twenty-nine candles on your story on Saturday, and not one person in that bar actually looking at you. I was. I know the difference between a crush and a calling.","You get off at Bedford. I let three people fill the space between us. Oat flat white, extra hot, and you tip a dollar even when you can't afford it. That's how I know you're good.","That's what nobody understands. I'm not watching you. I'm *paying attention*. When was the last time anyone paid attention to you?","You drop your glove on the subway stairs.","I should call after you.","Instead, I fold it into my coat pocket, next to your hair tie from Tuesday."],keep:"Keep reading",drop:"Put it down"},{field:"scene_infidelity",vector:"Infidelity",img:"scene_infidelity",paras:[`"We can't."`,'"I know."',"He says it against my mouth, which doesn't help either of us.","My back hits the door. Daniel's hands are shaking. His wedding ring is in his coat pocket; I watched him slip it off in the cab like it weighed nothing.",`"She doesn't look at me," he breathes. "Eleven years, Nora. She doesn't even *look* at me."`,"I know exactly what I'm doing.","I've met his wife. I liked her.","I pull him in by his tie anyway."],keep:"Keep reading",drop:"Put it down"},{field:"scene_vigilantism",vector:"Vigilantism",img:"scene_vigilantism",paras:["He recognises me before I've even raised the gun.","Eleven years. Four countries. Every name on the list crossed off but this one.",`"You've got his eyes," he says, almost fondly, wiping his hands on a rag. Behind him, a man is tied to a chair. He doesn't have any fingernails left. "Your father begged, you know. At the end."`,'"I know," I say. "I read the report."',"He opens his mouth to say something else.","I don't let him.","The shot is louder than I expect. The wall behind him goes red. He folds onto the concrete like a coat slipping off a hook, and for a moment the only sound is the man in the chair, making a noise that might be laughing, might be crying.","I step over the body. My hands aren't even shaking.","I cut the man loose. Then I check the time.","If I leave now, I'll make my train."],keep:"Keep reading",drop:"Put it down"},{field:"scene_disgraced",vector:"Disgraced Author",img:"scene_disgraced",paras:["You're back at your parents' place, in your old room. Eighty pages left of the final book in the series. You've been rationing them since October.",`Your phone lights up. It's your best friend: *"Have you seen the news about the author?"*`,`You open it. Then the next article, and the one after that. The author has been accused of sexual abuse. Seven women now. Dates, places, the same hotel twice. The author's statement is four lines long and calls it "a coordinated campaign."`,"You look up. The poster of your favourite character is still above your bed. Your mum put it up the day you moved into this room. You were eleven, and you weren't tall enough to reach.","Do you take it down?"],keep:"Leave it up",drop:"Take it down"}],r={doors:R,romanceRoute:O,flavourPrompt:q,subflavourPrompt:J,flavours:G,mystery:Y,gate1:z,gate2:V,depth:j,olympicsIntro:K,olympics:Q,points:$,scenesIntro:Z,scenes:X},ee=`// SoulBox logic: reference implementation (30 November 2026)
// Pure functions, no dependencies. Runs in the browser or Node.
// This is the source of truth for every result. Port it if you like,
// but the answer key (answer_key.json) must still pass exactly.

const HOUSE = {
  smutter: 'Body', nihilist: 'Body', adrenaline: 'Body',
  cupid: 'Heart', empath: 'Heart', spectator: 'Heart',
  adventurer: 'Soul', fictionnerd: 'Soul', heroschild: 'Soul', detective: 'Soul', pilgrim: 'Soul',
  highbrow: 'Mind', secretauthor: 'Mind',
};

const NAME = {
  smutter: 'The Smutter', nihilist: 'The Nihilist', adrenaline: 'The Adrenaline Junkie',
  cupid: 'The Cupid', empath: 'The Empath', spectator: 'The Spectator',
  adventurer: 'The Adventurer', fictionnerd: 'The Fiction Nerd', heroschild: "The Hero's Child",
  detective: 'The Armchair Detective', pilgrim: 'The Pilgrim',
  highbrow: 'The Highbrow', secretauthor: 'The Secret Author',
};

// ---------- Quiz answers -> provisional archetype ----------
const GATE = {
  'The love|Falling in love': 'cupid',
  'The love|Feeling at home': 'empath',
  'The forbidden|The heat': 'smutter',
  'The forbidden|The drama': 'spectator',
  'The forbidden|The dark': 'nihilist',
  'The story|The rush': 'adrenaline',
  'The story|The hero': 'heroschild',
  'The story|The twists and turns': 'detective',
  'The story|The adventure': 'adventurer',
  'The story|The world': 'fictionnerd',
  'The story|The meaning': 'pilgrim',
  'The writing|The craft': 'secretauthor', // NEW 30 Nov: "Sentences so good you reread them"
  'The writing|The ideas': 'highbrow',     // NEW 30 Nov: "Ideas that stay with you for years"
};
const STORY_PICKS = ['adrenaline', 'heroschild', 'detective', 'adventurer', 'fictionnerd'];

// ---------- Grades ----------
function grade(total) {
  if (total >= 18) return { letter: 'A+', name: 'Certified Snob', slug: 'a-plus' };
  if (total >= 14) return { letter: 'A', name: 'Prose Addict', slug: 'a' };   // 17 is impossible; treat as A
  if (total >= 12) return { letter: 'B', name: 'Sentence Collector', slug: 'b' };
  if (total >= 10) return { letter: 'C', name: 'Double Agent', slug: 'c' };
  if (total >= 7)  return { letter: 'D', name: 'Mood Reader', slug: 'd' };
  if (total >= 4)  return { letter: 'E', name: 'Trope Hunter', slug: 'e' };
  return { letter: 'F', name: 'Plot Goblin', slug: 'f' };
}
const B_OR_ABOVE = ['A+', 'A', 'B'];

// ---------- Flavour shortlists ----------
// [main, allowed...]. null = open flavour (everything allowed, no main).
const A = { AD: 'adventurer', HC: 'heroschild', FN: 'fictionnerd', PI: 'pilgrim', EM: 'empath', SP: 'spectator',
  NI: 'nihilist', CU: 'cupid', AJ: 'adrenaline', DE: 'detective', SM: 'smutter', SA: 'secretauthor' };
const L = (main, list) => ({ main: A[main], allowed: list.split(' ').map(k => A[k]) });
const SHORTLIST = {
  'Fantasy': {
    'Epic Quests': L('AD', 'AD HC FN PI EM SP NI CU AJ'),
    'Wartime Epics': L('HC', 'AD HC FN PI SP NI CU AJ'),
    'Blazing Trials': L('HC', 'AD HC FN EM SP NI SM CU AJ'),
    'Dark Labyrinths': L('SP', 'AD HC FN PI SP NI CU AJ DE'),
    'Lone Wolves': L('HC', 'AD HC FN PI EM NI CU AJ'),
    'Whispers & Wonder': L('AD', 'AD FN PI EM NI SM CU'),
    'Hidden Realms': L('AD', 'AD HC FN PI EM NI SM CU AJ'),
    'Urban Frontlines': L('AD', 'AD HC FN EM SP NI SM CU AJ'),
    'Sacred Myths': L('PI', 'AD HC FN PI EM SP NI CU'),
    'Clever Sparks': L('AD', 'AD HC FN EM SP SM CU AJ DE'),
    'Dark Academia': L('SP', 'SP SA NI DE SM CU AJ'),
    'Cozy Realms': L('EM', 'EM AD SM HC CU'),
    'Weird': null,
  },
  'Science Fiction': {
    'Space Opera': L('AD', 'AD HC FN PI EM SP NI AJ SM CU'),
    'Cyber': L('FN', 'AD HC FN PI SP NI AJ DE'),
    'Science-Heavy': L('FN', 'AD HC FN PI NI AJ DE'),
    'Afterworld': L('NI', 'AD HC FN PI EM NI AJ SA'),
    'First Contact': L('FN', 'AD FN PI EM NI AJ'),
    'The Strange': null,
  },
  'Romantasy': {
    'Enemies to Lovers': L('SM', 'CU SM EM SP NI AD HC'),
    'Dark Obsession': L('SM', 'SM NI SP'),
    'Power Play': L('SM', 'CU SM SP NI HC'),
    'Forbidden Love': L('CU', 'CU SM EM SP AD HC'),
    'Star-Crossed': L('EM', 'CU SM EM SP NI AD'),
    'Political Intrigue': L('SP', 'CU SM SP NI HC'),
    'Fated Bonds': L('CU', 'CU SM EM AD HC'),
    'Slow Burn': L('CU', 'CU SM EM AD HC'),
    'Protector & Protected': L('EM', 'CU SM EM AD HC'),
    'Healing Love': L('EM', 'CU SM EM AD HC'),
  },
  'Romance': {
    'Enemies to Lovers': L('CU', 'CU EM SM SP SA'),
    'Dark Obsession': L('SM', 'EM SM SP SA NI'),
    'Power Play': L('SM', 'CU EM SM SP'),
    'Forbidden Love': L('CU', 'CU EM SM SP SA'),
    'Star-Crossed': L('EM', 'CU EM SM SP SA PI'),
    'Fake Relationship': L('CU', 'CU EM SM SP'),
    'Friends to Lovers': L('CU', 'CU EM SM SP SA'),
    'Slow Burn': L('CU', 'CU EM SM SP SA'),
    'Second Chance': L('CU', 'CU EM SM SP SA'),
    'Protector & Protected': L('EM', 'CU EM SM SP SA'),
    'Healing Love': L('EM', 'CU EM SM SP SA'),
  },
  'Horror': Object.fromEntries([
    ['Psychological', 'NI HC DE SP AJ'], ['Supernatural', 'NI HC DE SP AJ PI'], ['Cosmic', 'NI HC DE SP AJ PI'],
    ['Body', 'NI HC DE SP AJ'], ['Folk', 'NI HC DE SP AJ PI'], ['Predator', 'NI HC DE SP AJ'],
  ].map(([f, l]) => [f, L('NI', l)])),
  'Mystery': {
    'Cozy': L('DE', 'DE SP HC EM CU'),
    'Who?!': L('DE', 'DE SP NI HC AJ'),
    'Noir': L('DE', 'DE SP NI HC AJ SA'),
    'Evidence': L('DE', 'DE SP NI HC AJ FN'),
    'Psychological': L('SP', 'DE SP NI HC AJ'),
    'Action': L('AJ', 'DE SP NI HC AJ AD'),
  },
  'The Literary': {
    'Family Secrets & Legacy': L('SP', 'SA EM SP PI DE'),
    'When It Falls To You': L('EM', 'SA EM SP PI'),
    'Breaking the Pattern': L('PI', 'SA EM SP PI HC'),
    'The Slow Unravelling': L('SP', 'SA EM SP'),
    'Modern Love': L('SP', 'SA EM SP CU'),
    'Deep Friendships': L('EM', 'SA EM SP'),
    'Caught Between Worlds': L('PI', 'SA EM SP PI'),
    'Sex, Gender & Desire': L('EM', 'SA EM SP PI CU'),
    'Reinvention': L('PI', 'SA EM SP PI AD HC CU'),
    'Grief & Loss': L('EM', 'SA EM SP PI'),
    'Old Wounds': L('EM', 'SA EM SP NI'),
    'The Quiet Crisis': L('EM', 'SA EM SP NI'),
    'Modern Survival': L('EM', 'SA EM SP PI'),
    'Digital Loneliness': L('PI', 'SA EM SP PI NI'),
    'An Unequal World': L('PI', 'SA EM SP PI'),
    'A World in Crisis': L('PI', 'SA EM SP PI NI AD'),
  },
  // Historical: every era open. Contemporary: every flavour open (26 Nov).
};
const GENRE_DEFAULT = {
  'Fantasy': 'adventurer', 'Science Fiction': 'fictionnerd', 'Romance': 'cupid', 'Romantasy': 'smutter',
  'Historical': 'adventurer', 'Horror': 'adrenaline', 'Mystery': 'detective', 'The Literary': 'empath', 'Contemporary': 'empath',
};
function lookup(genre, flavour) {
  if (genre === 'Historical' || genre === 'Contemporary') return null; // open
  const g = SHORTLIST[genre];
  if (!g || !(flavour in g)) return null;                               // missing flavour: treat as open
  return g[flavour];
}

// ---------- SoulCharacters (archetype x band) ----------
const CHARACTER = {
  cupid: ['Cinderella', 'Jane Eyre', 'Heathcliff'],
  empath: ['Winnie the Pooh', 'Quasimodo', "Frankenstein's Creature"],
  smutter: ['Juliet', 'Mr. Darcy', 'Anna Karenina'],
  spectator: ['Elizabeth Bennet', 'Cleopatra', 'Macbeth'],
  nihilist: ['The Phantom of the Opera', 'Mr. Hyde', 'Dracula'],
  adrenaline: ['Mowgli', 'Tarzan', "D'Artagnan"],
  heroschild: ['Aladdin', 'Odysseus', 'Achilles'],
  detective: ['Puss in Boots', 'Sherlock Holmes', 'Moriarty'],
  adventurer: ['Alice', 'Icarus', 'The Headless Horseman'],
  fictionnerd: ['Athena', 'Merlin', 'Circe'],
  pilgrim: ['Jean Valjean', 'Robin Hood', 'Hercules'],
  secretauthor: ['Prospero', 'Scheherazade', 'Dorian Gray'],
  highbrow: ['Antigone', 'Hamlet', 'Faust'],
};
function band(arch, kept) {
  if (arch === 'nihilist') return kept >= 5 ? 2 : kept === 4 ? 1 : 0; // Nihilist is always Autonomist (3-5 kept)
  return kept >= 4 ? 2 : kept >= 2 ? 1 : 0;
}
const BAND_NAME = ['Light', 'Grey', 'Dark'];

// ---------- The calculation ----------
// answers = { genre, flavour, gate_1, gate_2, olympics_total, scenes:[kept booleans x5], depth_city:'climb'|'wander' }
function calculate(answers) {
  const log = [];
  const { genre, flavour, gate_1, gate_2, olympics_total, scenes, depth_city } = answers;
  const g = grade(olympics_total);
  const kept = scenes.filter(Boolean).length;
  const stance = kept >= 3 ? 'Autonomist' : 'Moralist';
  const list = lookup(genre, flavour);
  const allowed = a => list === null || list.allowed.includes(a);
  const mainOrDefault = () => (list === null ? GENRE_DEFAULT[genre] : list.main);
  const nihilistGuard = a => (a === 'nihilist' && stance === 'Moralist' ? 'adrenaline' : a);

  let arch = GATE[\`\${gate_1}|\${gate_2}\`];
  if (!arch) throw new Error('Unknown gate combination: ' + gate_1 + ' / ' + gate_2);
  log.push('provisional=' + arch);
  let skipShortlist = false;

  // Step 4: validation
  if (arch === 'highbrow') {                       // "The writing -> The ideas"
    if (g.letter === 'A+') { skipShortlist = true; log.push('ideas: A+ -> Highbrow'); }
    else if (B_OR_ABOVE.includes(g.letter)) { arch = 'secretauthor'; skipShortlist = true; log.push('ideas: not A+, B or above -> Secret Author'); }
    else { arch = nihilistGuard(mainOrDefault()); log.push('ideas: below B -> main/default ' + arch); skipShortlist = true; }
  } else if (arch === 'secretauthor') {            // "The writing -> The craft"
    if (B_OR_ABOVE.includes(g.letter)) { skipShortlist = true; log.push('craft: B or above -> Secret Author, skips shortlist'); }
    else { arch = nihilistGuard(mainOrDefault()); log.push('craft: below B -> main/default ' + arch); skipShortlist = true; }
  } else if (arch === 'nihilist' && stance === 'Moralist') {
    if (allowed('spectator')) { arch = 'spectator'; log.push('nihilist blocked (Moralist) -> Spectator'); }
    else { arch = nihilistGuard(mainOrDefault()); log.push('nihilist blocked -> main ' + arch); }
    skipShortlist = true;
  }

  // Step 5: shortlist with sibling fallback
  if (!skipShortlist && !allowed(arch)) {
    let siblings = [];
    if (arch === 'smutter') siblings = ['cupid'];
    else if (arch === 'nihilist') siblings = ['spectator'];
    else if (arch === 'adrenaline' && (genre === 'Romance' || genre === 'Romantasy')) siblings = ['smutter'];
    else if (STORY_PICKS.includes(arch)) siblings = depth_city === 'climb'
      ? ['fictionnerd', 'detective', 'adventurer'] : ['adventurer', 'adrenaline', 'heroschild'];
    const pick = siblings.filter(s => s !== arch).find(allowed);
    if (pick) { log.push('not on shortlist -> sibling ' + pick); arch = pick; }
    else { arch = nihilistGuard(mainOrDefault()); log.push('not on shortlist -> main ' + arch); }
  }

  // Step 6: Highbrow override (readers who did NOT pick The writing)
  if (g.letter === 'A+' && ['The Literary', 'Contemporary', 'Historical'].includes(genre) && gate_1 !== 'The writing') {
    arch = 'highbrow'; log.push('highbrow override');
  }

  const b = band(arch, kept);
  return {
    archetype: arch, name: NAME[arch], house: HOUSE[arch],
    grade: g.letter, grade_name: g.name, olympics_total,
    stance, kept_count: kept,
    character: CHARACTER[arch][b], band: BAND_NAME[b],
    files: { grade: \`grade_\${g.slug}.png\`, stance: \`stance_\${kept}.png\`, archetype: \`archetype_\${arch}.png\`, house: \`house_of_\${HOUSE[arch].toLowerCase()}.png\` },
    log,
  };
}

// ---------- Reading report stats ----------
const HEAD_BASE = { smutter: 18, adrenaline: 22, nihilist: 30, empath: 33, cupid: 35, heroschild: 38, adventurer: 40,
  pilgrim: 50, spectator: 55, fictionnerd: 60, detective: 65, secretauthor: 80, highbrow: 85 };
const PEOPLE_BASE = { adventurer: 15, fictionnerd: 22, pilgrim: 35, heroschild: 40, nihilist: 42, adrenaline: 50,
  highbrow: 50, secretauthor: 50, detective: 55, smutter: 70, spectator: 80, cupid: 85, empath: 88 };
const clamp = x => Math.max(5, Math.min(95, Math.round(x)));
function readings(r) {
  const head = clamp(HEAD_BASE[r.archetype] + 1.5 * (r.olympics_total - 10));
  const people = clamp(PEOPLE_BASE[r.archetype] + 2 * (r.kept_count - 2.5));
  const prose = 10 + (r.olympics_total - 2) * 5;
  return { head, gut: 100 - head, world: 100 - people, people, plot: 100 - prose, prose };
}

// ---------- Compatibility ----------
// allies/clashes come from archetypes.json (allies[], clashes[] per archetype)
const LEVELS = [[90, 'Soulmates'], [75, 'Book Besties'], [60, 'Book Club Material'], [45, "It's Complicated"], [30, 'Sworn Rivals'], [0, 'Arch-Nemeses']];
const DUOS = { // houses sorted alphabetically: Body, Heart, Mind, Soul
  'Heart+Heart': ['Elizabeth and Jane Bennet', 'Jo and Amy March'],
  'Body+Body': ['Feyre and Rhysand', 'Cersei and Tyrion'],
  'Soul+Soul': ['Frodo and Sam', 'Harry and Draco'],
  'Mind+Mind': ['Hermione and McGonagall', 'Holmes and Moriarty'],
  'Body+Heart': ['Romeo and Juliet', 'Elizabeth Bennet and Mr Darcy'],
  'Heart+Soul': ['Katniss and Peeta', 'Wendy and Peter Pan'],
  'Heart+Mind': ['Holmes and Watson', 'Ron and Hermione'],
  'Body+Soul': ['Arya Stark and the Hound', 'Peter Pan and Captain Hook'],
  'Body+Mind': ['Tyrion and Bronn', 'Tom and Jerry'],
  'Mind+Soul': ['Bilbo and Gandalf', 'Katniss and President Snow'],
};
function taste(a, b, archetypesJson) {
  if (a.archetype === b.archetype) return 95;
  const A1 = archetypesJson[a.archetype], B1 = archetypesJson[b.archetype];
  if (A1.allies.includes(b.archetype) || B1.allies.includes(a.archetype)) return 85;
  if (A1.clashes.includes(b.archetype) || B1.clashes.includes(a.archetype)) return 30;
  if (a.house === b.house) return 75;
  return a.stance === b.stance ? 60 : 45;
}
function compatibility(a, b, scenesA, scenesB, archetypesJson) {
  const t = taste(a, b, archetypesJson);
  const m = scenesA.reduce((s, k, i) => s + (k === scenesB[i] ? 20 : 0), 0);
  const d = Math.round(100 - (Math.abs(a.olympics_total - b.olympics_total) / 16) * 100);
  const overall = Math.round((t + m + d) / 3);
  const level = LEVELS.find(([min]) => overall >= min)[1];
  const key = [a.house, b.house].sort().join('+');
  const duo = DUOS[key][overall >= 60 ? 0 : 1];
  return { taste: t, moral: m, depth: d, overall, level, duo };
}

// "Who's more likely to": see likely_to.json
function likelyTo(q, a, b, keptA, keptB, senderIsA = true) {
  const S = senderIsA ? 'A' : 'B';
  if (q.rule === 'higher_snob') return a.olympics_total === b.olympics_total ? S : (a.olympics_total > b.olympics_total ? 'A' : 'B');
  if (q.rule === 'lower_snob') return a.olympics_total === b.olympics_total ? S : (a.olympics_total < b.olympics_total ? 'A' : 'B');
  if (q.rule === 'more_kept_then_lower_snob') {
    if (keptA !== keptB) return keptA > keptB ? 'A' : 'B';
    return a.olympics_total === b.olympics_total ? S : (a.olympics_total < b.olympics_total ? 'A' : 'B');
  }
  const ra = q.ranking.indexOf(a.archetype), rb = q.ranking.indexOf(b.archetype);
  if (ra !== rb) return ra < rb ? 'A' : 'B';
  if (a.olympics_total === b.olympics_total) return S;
  const higher = a.olympics_total > b.olympics_total ? 'A' : 'B';
  return q.tiebreak === 'higher_snob' ? higher : (higher === 'A' ? 'B' : 'A');
}

if (typeof module !== 'undefined') module.exports = { calculate, readings, compatibility, likelyTo, grade, HOUSE, NAME };
`,H={exports:{}};new Function("module",ee)(H);const T=H.exports,S="2026-11-30",D="soulbox.quiz",p=window.SoulBoxTrack||{screenView(){},screenComplete(){},milestone(){},register(){}},f=e=>document.getElementById(e),d=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),te=e=>d(e).replace(/\*([^*]+)\*/g,"<em>$1</em>"),E=e=>U("q/"+e+".webp");function N(e){try{return JSON.parse(localStorage.getItem(e))}catch{return null}}function A(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function oe(){return window.crypto&&crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{const t=Math.random()*16|0;return(e==="x"?t:t&3|8).toString(16)})}let s=N(D);(!s||s.v!==1||s.done)&&(s={v:1,id:oe(),started:Date.now(),a:{},order:{},cur:"doors"});const n=s.a,g=()=>A(D,s);function P(){return n.genre&&n.genre!=="Mystery"?r.flavours[n.genre]||[]:[]}function B(){return P().find(e=>e.value===n.flavour_value)}function F(){const e=["doors"];n.door==="Romance"&&e.push("romance"),n.genre==="Mystery"?e.push("mystery"):(!n.genre||P().length)&&e.push("flavour");const t=B();return t&&t.sub&&e.push("sub"),e.push("gate1","gate2"),r.depth.forEach((o,a)=>e.push("depth:"+a)),e.push("oly_intro"),r.olympics.forEach((o,a)=>e.push("oly:"+a)),e.push("scenes_intro"),r.scenes.forEach((o,a)=>e.push("scene:"+a)),e.push("loading"),e}function ne(e){return/^(doors|romance|mystery|flavour|sub)$/.test(e)?"I · YOUR SHELF":/^gate/.test(e)?"II · WHY YOU READ":/^depth/.test(e)?"III · HOW YOUR MIND WORKS":/^oly/.test(e)?"IV · THE SNOB OLYMPICS":"V · KEEP READING?"}function x(e){const[t,o]=e.split(":");return{doors:"genre_doors",romance:"romance_route",mystery:"mystery",flavour:"flavour",sub:"subflavour",gate1:"gate_1",gate2:"gate_2",oly_intro:"olympics_intro",scenes_intro:"scenes_intro",loading:"loading"}[t]||(t==="depth"?r.depth[o].field:t==="oly"?"olympics_q"+(+o+1):"scene_"+(+o+1))}function C(e){const t=F();return t[t.indexOf(e)+1]}function M(e,t=!0){s.cur=e,g(),t&&history.pushState({q:e},""),b()}window.addEventListener("popstate",e=>{const t=e.state&&e.state.q;if(!t||t==="loading"){s.cur="doors",g(),history.replaceState({q:"doors"},""),b();return}s.cur=t,g(),b()});f("q-back").addEventListener("click",()=>{s.cur==="doors"?location.href=L(""):history.back()});let k=!1;function W(e,t){if(k)return;k=!0,e.closest(".qscreen").querySelectorAll(".sel").forEach(a=>{a.classList.remove("sel"),a.querySelector(".tick")?.remove()}),e.classList.add("sel"),e.classList.contains("sb")||e.insertAdjacentHTML("beforeend",'<span class="tick" aria-hidden="true">✓</span>');const o=s.cur;t(),p.screenComplete(x(o)),g(),setTimeout(()=>{k=!1,M(C(o))},250)}function h(e){e.forEach(t=>{const o=new Image;o.src=E(t)})}const m=e=>'<h1 class="qh1" tabindex="-1">'+d(e)+"</h1>",w=e=>e?'<span class="tick" aria-hidden="true">✓</span>':"";function v(e,t){const o=e.length,a=e.some(i=>i.label.length>22);return'<div class="grid is-'+o+(a?" has-long":"")+'">'+e.map((i,u)=>'<button type="button" class="gc'+(t(i)?" sel":"")+'" data-i="'+u+'"><img src="'+E(i.img)+'" alt="" '+(u<4?'fetchpriority="high"':'loading="lazy"')+' decoding="async"><span class="gl">'+d(i.label)+"</span>"+w(t(i))+"</button>").join("")+"</div>"}function I(e,t,o=""){return'<div class="cards '+o+'">'+e.map((a,i)=>'<button type="button" class="tc'+(t(a)?" sel":"")+'" data-i="'+i+'">'+d(a.label)+w(t(a))+"</button>").join("")+"</div>"}function _(e,t,o){e.querySelectorAll("[data-i]").forEach(a=>a.addEventListener("click",()=>W(a,()=>o(t[+a.dataset.i]))))}const ae={doors(e){e.innerHTML=m("Which world keeps calling you back?")+'<div class="doors">'+r.doors.map((t,o)=>'<button type="button" class="door'+(n.door===t.label?" sel":"")+'" data-i="'+o+'" style="background-color:'+t.colour+'" aria-label="'+d(t.label)+'"><svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="'+t.icon+'" fill="none" stroke="#D9BE7C" stroke-width="1.2"/></svg><span class="dn">'+d(t.label).replace(" ","<br>")+"</span>"+w(n.door===t.label)+"</button>").join("")+'</div><div class="qfoot">TAP A DOOR TO OPEN IT</div>',_(e,r.doors,t=>{n.door!==t.label&&(delete n.flavour_value,delete n.sub_value,delete n.flavour),n.door=t.label,n.genre=t.route?n.genre==="Romance"||n.genre==="Romantasy"?n.genre:null:t.genre,t.route?h(r.romanceRoute.options.map(o=>o.img)):t.genre==="Mystery"?h(r.mystery.options.map(o=>o.img)):h((r.flavours[t.genre]||[]).map(o=>o.img)),p.register({genre:t.label})})},romance(e){e.innerHTML=m(r.romanceRoute.prompt)+v(r.romanceRoute.options,t=>n.genre===t.genre),_(e,r.romanceRoute.options,t=>{n.genre!==t.genre&&(delete n.flavour_value,delete n.sub_value,delete n.flavour),n.genre=t.genre,h(r.flavours[t.genre].map(o=>o.img))})},mystery(e){e.innerHTML=m(r.mystery.prompt)+v(r.mystery.options,t=>n.flavour===t.flavour),_(e,r.mystery.options,t=>{n.flavour=t.flavour,h(r.gate1.map(o=>o.img))})},flavour(e){const t=P();e.innerHTML=m(r.flavourPrompt)+v(t,o=>n.flavour_value===o.value),_(e,t,o=>{n.flavour_value!==o.value&&delete n.sub_value,n.flavour_value=o.value,n.flavour=o.sub?null:o.flavour,h(o.sub?o.sub.map(a=>a.img):r.gate1.map(a=>a.img))})},sub(e){const t=B().sub;e.innerHTML=m(r.subflavourPrompt)+v(t,o=>n.sub_value===o.value),_(e,t,o=>{n.sub_value=o.value,n.flavour=o.flavour,h(r.gate1.map(a=>a.img))})},gate1(e){e.innerHTML=m("I read for…")+v(r.gate1,t=>n.gate_1===t.value),_(e,r.gate1,t=>{n.gate_1!==t.value&&delete n.gate_2,n.gate_1=t.value,h(r.gate2[t.value].filter(o=>o[2]).map(o=>o[2]))})},gate2(e){const t=r.gate2[n.gate_1].map(([a,i,u])=>({label:a,value:i,img:u})),o=a=>n.gate_2===a.value;e.innerHTML=m("What exactly?")+(t[0].img?v(t,o):I(t,o)),_(e,t,a=>{n.gate_2=a.value,h(["depth_dream_happened","depth_dream_felt"])})},depth(e,t){const o=r.depth[t];if(o.colours)e.innerHTML=m(o.title)+'<div class="swatches">'+o.options.map(([i,u,l],c)=>'<button type="button" class="sw'+(n[o.field]===i?" sel":"")+'" data-i="'+c+'" aria-label="'+i+'" style="background:radial-gradient(circle at 30% 25%,'+u+","+l+' 70%)">'+w(n[o.field]===i)+"</button>").join("")+"</div>",_(e,o.options,([i])=>{n[o.field]=i});else{const i=o.options.map(([u,l])=>({label:u,value:l,img:o.field+"_"+l}));e.innerHTML=m(o.title)+v(i,u=>n[o.field]===u.value),_(e,i,u=>{n[o.field]=u.value})}const a=r.depth[t+1];a&&!a.colours&&h(a.options.map(([,i])=>a.field+"_"+i))},oly_intro(e){e.innerHTML='<div class="mid"><h2 tabindex="-1">'+d(r.olympicsIntro.title)+"</h2><p>"+d(r.olympicsIntro.line)+'</p></div><button type="button" class="btn go">Continue</button>',e.querySelector(".go").addEventListener("click",()=>{p.screenComplete("olympics_intro"),M(C("oly_intro"))})},oly(e,t){const o=r.olympics[t],a="olympics_q"+(t+1);if(!s.order[a]){const l=o.options.map((c,y)=>y);for(let c=l.length-1;c>0;c--){const y=Math.floor(Math.random()*(c+1));[l[c],l[y]]=[l[y],l[c]]}s.order[a]=l,g()}const i=s.order[a].map(l=>({label:o.options[l][0],value:o.options[l][1]})),u=l=>n[a]===l.value;e.innerHTML='<div class="qn">QUESTION '+(t+1)+" OF 5</div>"+(o.passages?'<div class="qq" tabindex="-1">'+d(o.passage)+"</div>":'<div class="passage" tabindex="-1">'+d(o.passage)+"</div>"+(o.question?'<div class="qq">'+d(o.question)+"</div>":""))+I(i,u,o.passages?"is-passages":"is-answers"),_(e,i,l=>{n[a]=l.value})},scenes_intro(e){e.innerHTML='<div class="mid"><h2 tabindex="-1">'+d(r.scenesIntro.title)+"</h2><p>"+d(r.scenesIntro.line)+'</p></div><button type="button" class="btn go">Continue</button>',e.querySelector(".go").addEventListener("click",()=>{p.screenComplete("scenes_intro"),M(C("scenes_intro"))})},scene(e,t){const o=r.scenes[t];e.classList.add("is-scene");const a=n[o.field];e.innerHTML='<div class="qn">SCENE '+(t+1)+' OF 5</div><div class="scene-img"><img src="'+E(o.img)+'" alt="" onerror="this.remove()"></div><div class="page-wrap"><div class="page" tabindex="-1">'+o.paras.map(i=>"<p>"+te(i)+"</p>").join("")+'</div></div><div class="sbtns"><button type="button" class="sb k'+(a==="kept"?" sel":"")+'" data-v="kept">'+d(o.keep)+'</button><button type="button" class="sb p'+(a==="put_down"?" sel":"")+'" data-v="put_down">'+d(o.drop)+"</button></div>",e.querySelectorAll("[data-v]").forEach(i=>i.addEventListener("click",()=>W(i,()=>{n[o.field]=i.dataset.v})))},loading(e){e.innerHTML='<div class="loading"><h2>Reading your soul…</h2></div>',ie()}};function re(){const e=r.olympics.reduce((t,o,a)=>t+(r.points[n["olympics_q"+(a+1)]]||0),0);return{genre:n.genre,flavour:n.flavour||null,gate_1:n.gate_1,gate_2:n.gate_2,olympics_total:e,scenes:r.scenes.map(t=>n[t.field]==="kept"),depth_city:n.depth_city}}function ie(){const e=performance.now(),t=re();let o;try{o=T.calculate(t)}catch(c){console.error(c),s.cur="gate1",g(),b();return}const a={...n},i={id:s.id,quiz_version:S,finished_at:new Date().toISOString(),answers:a,input:t,result:o,readings:T.readings(o)};A("soulbox.reading",i);const u=N("soulbox.outbox")||[];u.push({kind:"reading",id:s.id,body:i,tries:0}),A("soulbox.outbox",u),p.register({archetype:o.archetype,house:o.house}),p.milestone("quiz_finished",{archetype:o.archetype,house:o.house,grade:o.grade,stance:o.stance,quiz_version:S}),s.done=!0,g();const l=Math.max(0,700-(performance.now()-e));setTimeout(()=>location.replace(L("results")),l)}function b(){let e=s.cur;const t=F();t.includes(e)||(e=t.find(y=>!se(y))||"doors",s.cur=e,g());const[o,a]=e.split(":"),i=t.indexOf(e),u=e==="loading"?100:Math.max(1,Math.round((i+1)/t.length*100));f("q-chap").textContent=ne(e),f("q-pct").textContent=u+"%",f("q-prog").style.width=u+"%",f("q-back").hidden=e==="loading";const l=f("q-screen"),c=l.cloneNode(!1);c.className="qscreen",l.replaceWith(c),ae[o](c,a===void 0?void 0:+a),window.scrollTo(0,0),c.querySelector('[tabindex="-1"]')?.focus({preventScroll:!0}),p.screenView(x(e),{quiz_version:S})}function se(e){const[t,o]=e.split(":");return{doors:!!n.door,romance:!!n.genre,mystery:!!n.flavour,flavour:!!n.flavour_value,sub:!!n.sub_value,gate1:!!n.gate_1,gate2:!!n.gate_2,depth:o!==void 0&&!!n[(r.depth[o]||{}).field],oly_intro:!!n.olympics_q1,oly:!!n["olympics_q"+(+o+1)],scenes_intro:!!n.scene_power,scene:o!==void 0&&!!n[(r.scenes[o]||{}).field]}[t]||!1}(!s.cur||s.cur==="loading")&&(s.cur="doors");s.cur==="doors"&&!n.door&&p.milestone("quiz_started",{quiz_version:S});history.replaceState({q:s.cur},"");g();b();
