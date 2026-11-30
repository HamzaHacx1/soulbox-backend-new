

## SoulBox: Master Update, 26 November 2026

2026-11-26 · Ahmed

### How to read this

This document records every decision made up to 26 November. It sits on top of the two November documents (the **Build Brief** and the **Logic and Data Spec**) and is the base for the full web app brief.

Every section is tagged:
- **UNCHANGED**: as in the November documents. Keep it exactly as it is.
- **CHANGED**: the November version is replaced. The old version is summarised first, then the new one.
- **NEW**: not in the November documents at all.
- **OPEN**: not decided yet. Placeholders only.

Hamza, where this document and the November documents disagree, this document wins. Anything not mentioned here stays exactly as in the November documents.

**Out of scope for now:** the Full Reading (Parts G, H and I of the Build Brief) is parked. Don't build or change it in this round. The Gift Flow (Part A) is unchanged.

### Decisions at a glance

| # | Area | Decision | Status |
|---|---|---|---|
| 1 | Names | Hero's Son → **Hero's Child**. Writer-Reader → **Secret Author**. Detective displays as **The Armchair Detective** (slug stays `detective`). | CHANGED |
| 2 | Houses | **Spectator moves from Body to Heart.** | CHANGED |
| 3 | Grades | D Page Devourer → **D Mood Reader**. E Fiction Junkie → **E Trope Hunter**. | CHANGED |
| 4 | Quiz | **Cut:** the darkness slider, "Underrepresented storytellers", the Literary "The Novel as…" and "And more specifically…" screens, and Romance's visual world screen. | CHANGED |
| 5 | Quiz | Gate 1 "The guilty pleasure" → **"The forbidden"**. All 11 Gate 2 labels rewritten (evocative, 7 words max). Saved values unchanged. | CHANGED |
| 6 | Quiz | The Three Masks are **replaced** by five scenes: Keep reading / Put it down. | CHANGED |
| 7 | Logic | The moral score is replaced by **Moralist / Autonomist**: 3+ scenes kept = Autonomist. | CHANGED |
| 8 | Logic | Contemporary becomes an **open** route, like Historical. | CHANGED |
| 9 | Logic | Secret Author (grade B or above) **overrides every shortlist**. | CHANGED |
| 10 | Logic | Highbrow override applies to **Literary, Contemporary and Historical**. | CHANGED |
| 11 | Logic | Blocked picks use a **nearest-sibling fallback** before the flavour's main. | NEW |
| 12 | Logic | The **city question** (climb / wander) becomes a tie-breaker for story picks. | NEW |
| 13 | Logic | SoulCharacter band now comes from **scenes kept**, not the moral band. | CHANGED |
| 14 | Results | New order, building to the archetype; a one-sentence line under each card. | CHANGED |
| 15 | Copy | New quotes on all 39 character cards. | CHANGED |
| 16 | Design | Master Card rebuilt: House-colour families, Where You Stand box, "Are we compatible?" button. | NEW |
| 17 | Snob | Rotate a question the moment its answer leaks online (same skill, new passage). | NEW |
| 18 | Scope | Full Reading parked. | CHANGED |

### The Quick Reading: new screen order

The Quick Reading is now about 20 screens, in this order. Change the "3 minutes" label to **"5 minutes"**.
- **Genre door** (8 doors). UNCHANGED from Build Brief D1.
- **Genre route.** CHANGED, see below.
- **I read for…** (Gate 1). CHANGED: image cards, new wording.
- **What exactly?** (Gate 2). CHANGED: new labels. Skipped after "The writing".
- **How your mind works** (5 questions). UNCHANGED from the November edit (colour, dream, city, sleep, voice), but they now come straight after Gate 2.
- **The Literary Snob Olympics:** intro, then questions 1 to 5. UNCHANGED (Build Brief Part E, with the layout fixes from the November edit).
- **Keep reading or put it down?** Intro, then the 5 scenes. NEW, replaces Part F (the Masks).
- **Reading your soul…** (loading). UNCHANGED.
- **Results.** CHANGED, see Results.

#### Removed from the Quick Reading

| Screen | Old place | Why |
|---|---|---|
| Underrepresented storytellers | Build Brief D5 | Politically charged, changes no result |
| Darkness slider | Build Brief D6 | The five scenes measure the same thing better |
| The Novel as… / And more specifically… | Literary route | Used for choosing books only (moves to the Oracle) |
| Romance visual world (Big City, Small Town…) | Romance and Romantasy routes | Used for choosing books only (moves to the Oracle) |
| The Three Masks | Build Brief Part F | Replaced by the five scenes |

Switch these off rather than deleting them where that's easier. Stop saving their fields for new readers.

#### Genre routes
- **Old:** Literary and Romance routes had extra screens after the flavour.
- **New:** every route ends on its flavour (or trope) screen, then goes straight to Gate 1. Mystery stays one screen (Build Brief D2.3). The Plot Engine question stays removed.

#### Gate 1: "I read for…"

Image cards, two per row, the same style as Gate 2. Tap to select, then auto-advance.

| Card title (on screen) | Saved value | Image |
|---|---|---|
| The love | The love | gate1_love.jpg |
| **The forbidden** (was "The guilty pleasure") | The forbidden | gate1_guilty.jpg |
| The story | The story | gate1_story.jpg |
| The writing | The writing | gate1_writing.jpg |

#### Gate 2: "What exactly?"

Only the on-screen labels change. **The saved values stay the same as in the Logic Spec**, so the logic doesn't change.

| Gate 1 | On-screen label (new) | Saved value | Archetype |
|---|---|---|---|
| The love | Two souls finally seeing each other | Falling in love | Cupid |
| The love | The warmth of finally belonging | Feeling at home | Empath |
| The forbidden | A tension you can feel on your skin | The heat | Smutter |
| The forbidden | A front-row seat to someone else's mess | The drama | Spectator |
| The forbidden | What haunts you after the last page | The dark | Nihilist |
| The story | Your heart racing faster than the pages | The rush | Adrenaline Junkie |
| The story | The beauty of the underdog | The hero | Hero's Child |
| The story | Working it out before anyone else | The twists and turns | Detective |
| The story | Leaving everything behind | The adventure | Adventurer |
| The story | A world with its own rules | The world | Fiction Nerd |
| The story | The question it leaves you with | The meaning | Pilgrim |

Images: keep the existing gate_[gate]_[option].jpg files.

#### How your mind works

As specified in the November edit (labels, images and saved values unchanged). They still don't change the archetype, with one exception: **depth_city** is now the tie-breaker for story picks (see Logic). Their answers will also be quoted in the deeper report (OPEN).

### Part Three: the five scenes (NEW, replaces the Three Masks)

**Old (Build Brief Part F):** an intro, then the prologue, the Silver, the Gold and the Black, each scored 1 to 3.

**New:** an intro, then five scene screens, each with an image, a passage and two buttons. Use the existing Type 5 story screen layout (the same one the Masks used), with the image above the passage.

#### Intro screen (Type 1)
- Small label: Part Three
- Headline: Keep reading?
- Italic line: Five scenes. Each one is from a book you've loved up to this page. Do you keep reading?
- Continue button

#### The scene screens
- Image at the top, 3:2.
- The passage as story text, the same size and style as the Masks text. Line breaks matter: keep every paragraph break as written.
- Two buttons, stacked, full width: **Keep reading** / **Put it down** (scene 5 uses **Leave it up** / **Take it down**).
- Tap a button to select it, then auto-advance. There is no label above the passage, so the vector name never appears on these screens.

| # | Vector (saved, never shown) | Field | Image | Buttons → saved value |
|---|---|---|---|---|
| 1 | Power Imbalance | scene_power | scene_power.jpg | Keep reading → kept · Put it down → put_down |
| 2 | Stalking | scene_stalking | scene_stalking.jpg | Keep reading → kept · Put it down → put_down |
| 3 | Infidelity | scene_infidelity | scene_infidelity.jpg | Keep reading → kept · Put it down → put_down |
| 4 | Vigilantism | scene_vigilantism | scene_vigilantism.jpg | Keep reading → kept · Put it down → put_down |
| 5 | Disgraced Author | scene_disgraced | scene_disgraced.jpg | Leave it up → kept · Take it down → put_down |

After scene 5, go to Reading your soul… and calculate the results.

#### Scene 1: Power Imbalance

> 

"Eat."

"I'm not hungry."

"That wasn't a question, little thief." He doesn't look up from the map. Candlelight catches the silver in his beard and the old scar that splits his brow. He's been fighting wars longer than I've been alive. I turned twenty-three in this camp, chained to his table, and nobody even noticed but him.

I push the plate away. The chain on my ankle rattles against the table leg.

*That* makes him look up.

He stands, and keeps standing, until his shadow swallows the whole tent. Three slow steps, and then he kneels in front of me. Even kneeling, I have to tilt my chin to hold his gaze.

"You'll eat," he murmurs, sliding the key into the lock at my ankle, "because I said so. And because I'd burn this kingdom to the ground before I let you starve in it."

I should hate him.

I pick up the fork.

#### Scene 2: Stalking

> 

You take the L at 8:12. Third carriage, seat by the door, because you like being first off. You don't know you like that. I do.

Day four.

You cut your own bangs last night. You posted the before-and-after and deleted it eleven minutes later. Don't. It suits you.

Twenty-nine candles on your story on Saturday, and not one person in that bar actually looking at you. I was. I know the difference between a crush and a calling.

You get off at Bedford. I let three people fill the space between us. Oat flat white, extra hot, and you tip a dollar even when you can't afford it. That's how I know you're good.

That's what nobody understands. I'm not watching you. I'm *paying attention*. When was the last time anyone paid attention to you?

You drop your glove on the subway stairs.

I should call after you.

Instead, I fold it into my coat pocket, next to your hair tie from Tuesday.

#### Scene 3: Infidelity

> 

"We can't."

"I know."

He says it against my mouth, which doesn't help either of us.

My back hits the door. Daniel's hands are shaking. His wedding ring is in his coat pocket; I watched him slip it off in the cab like it weighed nothing.

"She doesn't look at me," he breathes. "Eleven years, Nora. She doesn't even *look* at me."

I know exactly what I'm doing.

I've met his wife. I liked her.

I pull him in by his tie anyway.

#### Scene 4: Vigilantism

> 

He recognises me before I've even raised the gun.

Eleven years. Four countries. Every name on the list crossed off but this one.

"You've got his eyes," he says, almost fondly, wiping his hands on a rag. Behind him, a man is tied to a chair. He doesn't have any fingernails left. "Your father begged, you know. At the end."

"I know," I say. "I read the report."

He opens his mouth to say something else.

I don't let him.

The shot is louder than I expect. The wall behind him goes red. He folds onto the concrete like a coat slipping off a hook, and for a moment the only sound is the man in the chair, making a noise that might be laughing, might be crying.

I step over the body. My hands aren't even shaking.

I cut the man loose. Then I check the time.

If I leave now, I'll make my train.

#### Scene 5: Disgraced Author

> 

You're back at your parents' place, in your old room. Eighty pages left of the final book in the series. You've been rationing them since October.

Your phone lights up. It's your best friend: *"Have you seen the news about the author?"*

You open it. Then the next article, and the one after that. The author has been accused of sexual abuse. Seven women now. Dates, places, the same hotel twice. The author's statement is four lines long and calls it "a coordinated campaign."

You look up. The poster of your favourite character is still above your bed. Your mum put it up the day you moved into this room. You were eleven, and you weren't tall enough to reach.

Do you take it down?

Every character in every scene is an adult. Keep the scenes free of anything sexually explicit if any copy is ever edited.

### Logic and data (changes to the Logic and Data Spec)

The Logic Spec's structure stays: all tables at the top of soulbox-logic.js, functions underneath, nothing hard-coded. Only the tables and steps below change.

#### Canonical values (Logic Spec Section 1)

**1.3 Archetypes and Houses (CHANGED)**

| Archetype (display) | Slug | House | Change |
|---|---|---|---|
| Cupid | cupid | Heart | — |
| Empath | empath | Heart | — |
| Spectator | spectator | **Heart** | was Body |
| Smutter | smutter | Body | — |
| Nihilist | nihilist | Body | — |
| Adrenaline Junkie | adrenaline-junkie | Body | — |
| **Hero's Child** | **heros-child** | Soul | was Hero's Son / heros-son |
| **The Armchair Detective** | detective | Soul | display name only |
| Adventurer | adventurer | Soul | — |
| Fiction Nerd | fiction-nerd | Soul | — |
| Pilgrim | pilgrim | Soul | — |
| **Secret Author** | **secret-author** | Mind | was Writer-Reader / writer-reader |
| Highbrow | highbrow | Mind | — |

**1.4 Literary Grades (CHANGED):** D = **Mood Reader** (was Page Devourer), E = **Trope Hunter** (was Fiction Junkie). Slugs and bands are unchanged.

**1.5 Moral tiers (REMOVED).** Replaced by the stance (below).

**1.7 Answer values (CHANGED)**

| Field | Values | Status |
|---|---|---|
| gate_1 | The love · The forbidden · The story · The writing | CHANGED (was The guilty pleasure) |
| gate_2 | unchanged | UNCHANGED |
| scene_power, scene_stalking, scene_infidelity, scene_vigilantism, scene_disgraced | kept · put_down | NEW |
| kept_count | 0–5 | NEW |
| stance | Moralist · Autonomist | NEW |
| masks_silver, masks_gold, masks_black, masks_total, moral_tier, moral_band | stop saving for new readers | REMOVED |
| darkness slider, voices | stop saving for new readers | REMOVED |

#### The archetype calculation (Logic Spec Section 4, CHANGED)

Run straight after scene 5, in this order.
- **Literary Grade.** UNCHANGED (Section 2).
- **Stance.** NEW. kept_count = the number of scenes answered *kept*. stance = **Autonomist** if kept_count is 3 or more, otherwise **Moralist**.
- **Provisional archetype.** The gate table, with gate_1 = The forbidden in place of The guilty pleasure. Hero's Child and Secret Author take the new names.
- **Validation checks.**
- **Secret Author:** literary_grade is A+, A or B → keep it and **skip Step 5 entirely** (it overrides every shortlist). Otherwise → the flavour's main (open flavour → the genre default).
- **Nihilist:** stance = Autonomist → keep. Otherwise → Spectator if it's on the flavour's shortlist, else the flavour's main. If that main is Nihilist → Adrenaline Junkie.
- **Flavour shortlist.**
- Open flavours keep the result: Weird, The Strange, every Historical era, and now **every Contemporary flavour**.
- On the shortlist → keep it.
- Not on it → try its **siblings** in order (table below) and take the first one that's on the shortlist.
- No sibling fits → the flavour's main. If the main is Nihilist and stance = Moralist → Adrenaline Junkie.
- **Highbrow override.** literary_grade = A+ **and** genre = The Literary, Contemporary **or Historical** **and** gate_1 is not The writing → Highbrow.
- **House, SoulCharacter, files** (below).

**Sibling fallback (NEW)**

| Blocked archetype | Try, in order |
|---|---|
| Smutter | Cupid |
| Nihilist | Spectator |
| Adrenaline Junkie, on Romance or Romantasy routes | Smutter |
| Any story pick (Adrenaline Junkie elsewhere, Hero's Child, Detective, Adventurer, Fiction Nerd), when depth_city = climb | Fiction Nerd → Detective → Adventurer |
| Any story pick, when depth_city = wander | Adventurer → Adrenaline Junkie → Hero's Child |
| Pilgrim, Cupid, Empath, Spectator | none (go to the main) |

Save fallback_used = sibling, main or no.

**Shortlists (Section 5):** UNCHANGED, except **5.7 now applies to The Literary only**. Contemporary is open. Replace Hero's Son and Writer-Reader with the new names throughout.

**Genre defaults (4.8):** UNCHANGED. Contemporary keeps Empath, used only when a Secret Author fails in an open flavour.

#### SoulCharacter band (CHANGED)

The band now comes from kept_count, not the moral band. The 39-character table (1.6) is unchanged apart from the names.

| Archetype | Light | Grey | Dark |
|---|---|---|---|
| Nihilist (always Autonomist) | 3 kept | 4 kept | 5 kept |
| Every other archetype | 0–1 kept | 2–3 kept | 4–5 kept |

#### Result files (CHANGED)
- character_[slug].png, archetype_[slug].png, grade_[slug].png: UNCHANGED.
- moral_[slug].png → **stance_[kept_count].png** (6 files: stance_0 to stance_5). Slides 0–2 say MORALIST and 3–5 say AUTONOMIST.
- house_of_[house]: UNCHANGED.

#### Worked examples (replace Logic Spec 4.9)

| # | Route and answers | Steps | Result |
|---|---|---|---|
| 1 | Fantasy · Epic Quests · story → world · Olympics 9 (D) · kept 1 | Fiction Nerd is on the list | Fiction Nerd · Soul · Moralist · Athena |
| 2 | Romance · Slow Burn · The writing · Olympics 9 (D) · kept 2 | Below B → main (Cupid) | Cupid · Heart · Moralist · Jane Eyre |
| 3 | The Literary · Grief & Loss · love → home · Olympics 18 (A+) · kept 4 | Empath, then the Highbrow override | Highbrow · Mind · Autonomist · Faust |
| 4 | Horror · Body · forbidden → dark · kept 2 | Moralist fails the Nihilist check → Spectator (on Horror's list) | Spectator · Heart · Moralist · Cleopatra |
| 5 | Fantasy · Epic Quests · The writing · Olympics 14 (A) · kept 3 | Grade B or above → skips the shortlist | Secret Author · Mind · Autonomist · Scheherazade |
| 6 | Contemporary · any flavour · forbidden → heat · kept 4 | Open route, kept | Smutter · Body · Autonomist · Anna Karenina |
| 7 | Mystery · Cozy · story → rush · depth_city wander · kept 1 | Adrenaline Junkie blocked → Adventurer (not allowed) → Adrenaline Junkie (blocked) → Hero's Child | Hero's Child · Soul · Moralist · Aladdin |
| 8 | Historical · Regency · love → falling · Olympics 18 (A+) · kept 0 | Cupid, then the Highbrow override (now includes Historical) | Highbrow · Mind · Moralist · Antigone |
| 9 | Horror · Folk · forbidden → dark · kept 5 | Autonomist, passes | Nihilist · Body · Autonomist · Dracula |

### Results: order and the line under each card

**Old (Build Brief J3):** Character → Archetype → Grade → Moral → pre-House → House, then the email form at the end (Part K).

**New:** the results build towards the archetype, which comes last as the reveal. Keep the snap-scroll, the soft fade and the blurred background (J4).

| # | Panel | Image | Status |
|---|---|---|---|
| 1 | Intro: YOUR SOUL RESULTS. Italic line: *Five layers. Swipe to discover how you read, where you stand, who you echo, where you belong, and who you are.* | none | CHANGED |
| 2 | How you read | grade_[slug].png | moved |
| 3 | Where you stand | stance_[kept_count].png | NEW |
| 4 | Who you echo | character_[slug].png | moved |
| 5 | Pre-House reveal, then House | existing files | moved |
| 6 | Who you are | archetype_[slug].png | moved, now last |
| 7 | The Master Card + share | generated per reader | NEW (OPEN: web app brief) |

**Email (CHANGED):** a skippable email screen comes *before* the results ("Save your reading"), clearly skippable. After the results, the second ask is "See your deeper report". The full flow after the Master Card goes in the web app brief (OPEN).

#### The line under each card (NEW)

Under every result card, one sentence in small cream serif, centred, two lines maximum on mobile. There's no flip and no click-to-turn. The fuller back copy moves to the deeper report.

**Where you stand**

| Stance | Line |
|---|---|
| Moralist | You believe the stories we read shape who we become, and the ones you choose to let in say more about you than you think. |
| Autonomist | You believe fiction is the one place you can go anywhere, and where you choose to go when nothing's off limits says a lot. |

**Grades**

| Grade | Line |
|---|---|
| A+ Certified Snob | Only a handful of readers score this high, because you pick books for the prose, not the plot, but there's one kind of story that still gets past your guard. |
| A Prose Addict | You'd forgive a weak plot for perfect writing, and there's a reason that habit started. |
| B Sentence Collector | You read for the story but stay for the lines, and the lines you truly feel are giving you away. |
| C Double Agent | Half of you reads for the plot, half for the writing, and one half is quietly winning. |
| D Mood Reader | What you pick up next depends on your mood, and your moods follow a pattern you haven't spotted yet. |
| E Trope Hunter | You know exactly which trope gets you every time. You just don't know why it's that one. |
| F Plot Goblin | You'd skip a page of description to get to what actually makes you feel something, and the snobs have you completely wrong. |

**Houses**

| House | Line |
|---|---|
| Heart | Heart readers feel a book before they judge it, which is exactly why the other houses underestimate you. |
| Body | Body readers want a book they can feel in their pulse, and there's a reason the tame ones bore you. |
| Soul | Soul readers read to go somewhere, and the pattern in where you want to go is no accident. |
| Mind | Mind readers can't switch off the critic, and the house that clashes with you most might surprise you. |

**Archetypes**

| Archetype | Line |
|---|---|
| Cupid | You'll wait four hundred pages for the right kiss, and the kind of love you wait for gives you away. |
| Empath | You feel every character's pain as your own, and the one death you never got over is a clue. |
| Spectator | You love watching lives fall apart on the page, and the kind of mess you love is very specific. |
| Smutter | You know exactly what you want from a book, and the trope you can't resist is no coincidence. |
| Nihilist | You want the book that hurts, and the books that hurt you most all hurt in the same way. |
| Adrenaline Junkie | You need a book to grab you by page one, and every book that ever has shares one thing. |
| Hero's Child | You've never stopped rooting for the underdog, and every underdog you'd die for has one thing in common. |
| The Armchair Detective | You solve the book before the author does, but there's always one kind of twist that still gets you. |
| Adventurer | You've been escaping into other worlds for years, and the kind of world you keep choosing isn't random. |
| Fiction Nerd | You trust a book's rules more than most people's, and the system you'd most want to live in says a lot. |
| Pilgrim | You read to find meaning, and the question you keep circling turns up in every book you love. |
| Secret Author | You read like a writer, and the story you haven't written yet is hiding in the books you love. |
| Highbrow | You can tell good from great in a page, and what makes you put a book down says more than what makes you finish it. |

The character lines are in the next section, next to each character's quote.

### Approved copy

#### SoulCharacter cards (CHANGED)

The quote replaces the old caps line on each character card. Characters who never really speak have lines written in the voice of their era. The "Under the card" line follows the rule in Results.

| # | Character | Band | Quote on the card | Under the card |
|---|---|---|---|---|
| 1 | Cinderella | Cupid · Light | "Midnight doesn't scare me. Never being seen does." | You share Cinderella's quiet belief that one night can change everything, and the night you're waiting for is very specific. |
| 2 | Jane Eyre | Cupid · Grey | "I would always rather be happy than dignified." | Like Jane, you'd rather walk away with nothing than stay for less, and there's one thing you've never been willing to settle on. |
| 3 | Heathcliff | Cupid · Dark | "I cannot live without my life! I cannot live without my soul!" | You and Heathcliff both feel everything at full volume, and the one thing you'd never let go of is the clue. |
| 4 | Winnie the Pooh | Empath · Light | "There's nothing wrong that a little something can't fix." | You share Pooh's gift for making anywhere feel like home, and the place you'd always go back to says a lot. |
| 5 | Quasimodo | Empath · Grey | "Sanctuary! Sanctuary!" | Like Quasimodo, you see the good in people others walk past, and there's one kind of character you'd always protect. |
| 6 | Frankenstein's Creature | Empath · Dark | "I was kind and good. Misery made me a monster." | You and the Creature both know what it's like to feel too much in a world that doesn't, and what you do with it is the interesting part. |
| 7 | Juliet | Smutter · Light | "Come, night. Come, loving night, and give me my Romeo." | Like Juliet, you'd rather risk everything than feel nothing, and the risk you'd take first is telling. |
| 8 | Mr. Darcy | Smutter · Grey | "I've struggled, and it's no use. My feelings will not be repressed." | You share Darcy's habit of looking composed while feeling everything, and what finally cracks that is the clue. |
| 9 | Anna Karenina | Smutter · Dark | "Anything, just to live. I love him, and he loves me." | Like Anna, you'd choose the feeling over the safe choice, and the line you'd cross is more specific than you think. |
| 10 | Elizabeth Bennet | Spectator · Light | "I could easily forgive his pride, if he had not mortified mine." | You share Elizabeth's eye for everyone's flaws, and the one you're slowest to spot is the interesting part. |
| 11 | Cleopatra | Spectator · Grey | "Give me my robe and my crown. I have immortal longings in me." | Like Cleopatra, you're drawn to characters who hold every eye in the room, and the kind of power you love watching gives you away. |
| 12 | Macbeth | Spectator · Dark | "I'm in blood so deep now that going back is as hard as going on." | You and Macbeth both live for the moment it all starts to unravel, and the part you can't look away from says a lot. |
| 13 | The Phantom of the Opera | Nihilist · Light | "I am not really wicked. Love me and you shall see!" | Like the Phantom, you're drawn to what hides in the dark, and what you'd most want to find there is telling. |
| 14 | Mr. Hyde | Nihilist · Grey | "I felt younger, lighter, happier, and wonderfully reckless." | You share Hyde's curiosity about the side nobody shows in daylight, and the side you're most curious about is no accident. |
| 15 | Dracula | Nihilist · Dark | "Listen to them—the children of the night. What music they make!" | Like Dracula, you're at home where everyone else is afraid, and the fear you find most interesting gives you away. |
| 16 | Mowgli | Adrenaline Junkie · Light | "We be of one blood, ye and I!" | You share Mowgli's instinct to run first and think later, and what you'd run towards is very specific. |
| 17 | Tarzan | Adrenaline Junkie · Grey | "I do not understand exactly what you mean by fear." | Like Tarzan, you trust your instincts over anyone's rules, and the instinct you trust most says a lot. |
| 18 | D'Artagnan | Adrenaline Junkie · Dark | "All for one, one for all." | You and D'Artagnan both want a story that charges in swinging, and the battles you'll never skip have one thing in common. |
| 19 | Aladdin | Hero's Child · Light | "A tailor's son, they say. Watch what a tailor's son can do." | Like Aladdin, you believe a nobody can change everything, and the wish you'd make first is telling. |
| 20 | Odysseus | Hero's Child · Grey | "Endure, my heart. You have endured worse than this." | You and Odysseus both admire the long way home, and what home looks like at the end says a lot. |
| 21 | Achilles | Hero's Child · Dark | "If I stay and fight, I lose my way home, but my glory will never die." | Like Achilles, you'd rather a story burn bright than last long, and what you want it to burn for is the clue. |
| 22 | Puss in Boots | Detective · Light | "Don't worry, master. Just get me a bag and a pair of boots." | Like Puss, you love a clever character who's always one step ahead of the room, and the trick that impresses you most says a lot. |
| 23 | Sherlock Holmes | Detective · Grey | "You see, but you do not observe." | Like Sherlock, you notice the one detail everyone else misses, and the detail you always notice first gives you away. |
| 24 | Moriarty | Detective · Dark | "This has been a duel between you and me, Mr. Holmes." | You and Moriarty both enjoy being three moves ahead, and the move you'd never see coming is the clue. |
| 25 | Alice | Adventurer · Light | "Curiouser and curiouser!" | Like Alice, you'd follow the rabbit without asking where the hole goes, and the door you'd open first is telling. |
| 26 | Icarus | Adventurer · Grey | "Let me climb, father. The sky was made for flying." | Like Icarus, you want a story that flies higher than it's supposed to, and how close you'll let it get to the sun says a lot. |
| 27 | The Headless Horseman | Adventurer · Dark | "Every night I ride. Every night I come closer." | Like the Horseman, you're drawn to stories that ride off the beaten road, and where you hope they're heading is no accident. |
| 28 | Athena | Fiction Nerd · Light | "Let others rush to war. I will choose the moment." | You share Athena's love of a plan that actually works, and the strategy you'd trust above all others says a lot. |
| 29 | Merlin | Fiction Nerd · Grey | "I have seen how this ends. I am not permitted to tell you." | Like Merlin, you love a world with secrets older than its characters, and the secret you'd most want uncovered is telling. |
| 30 | Circe | Fiction Nerd · Dark | "Every spell has its rules. I simply know them better than you." | You and Circe both love a story where the outsider makes the rules, and what you'd change first is the interesting part. |
| 31 | Jean Valjean | Pilgrim · Light | "I was not always the man you see. That is the point." | Like Valjean, you believe characters can change, and the second chance you'd give first says a lot. |
| 32 | Robin Hood | Pilgrim · Grey | "I take from those who have too much, and I sleep very well." | You share Robin Hood's sense that fair isn't always legal, and the rule you'd break first is the clue. |
| 33 | Hercules | Pilgrim · Dark | "Give me the task they say cannot be done." | Like Hercules, you'd take on the impossible task just to prove something, and what you're proving is the interesting part. |
| 34 | Prospero | Secret Author · Light | "We are such stuff as dreams are made on." | Like Prospero, you like being the one pulling the strings, and the scene you'd set up first says a lot. |
| 35 | Scheherazade | Secret Author · Grey | "And the rest? I'll tell you tomorrow night." | You share Scheherazade's knack for keeping people hanging until morning, and what you'd save for the last night is telling. |
| 36 | Dorian Gray | Secret Author · Dark | "I am jealous of everything whose beauty does not die." | Like Dorian, you're fascinated by the gap between who characters are and who they pretend to be, and the mask you'd most want to see slip is the clue. |
| 37 | Antigone | Highbrow · Light | "I was not born to share in hate, but in love." | Like Antigone, you hold a story to its own principles, and the one compromise you'd never forgive says a lot. |
| 38 | Hamlet | Highbrow · Grey | "There is nothing either good or bad, but thinking makes it so." | Like Hamlet, you'd rather sit with a question than rush to an answer, and the question you keep returning to is the clue. |
| 39 | Faust | Highbrow · Dark | "If I ever say to the moment, 'Stay, you are so beautiful,' you may take me." | You and Faust both want to know more than you're supposed to, and the price you'd pay for it is telling. |

#### Master Card: signs and matches (NEW)

Two positive signs (✓) and one negative (✗) per archetype, then who they read well with and clash with. Under the match icons only, Armchair Detective shows as "Detective" and Adrenaline Junkie as "Adr. Junkie". The Highbrow and the Secret Author read well with one archetype each, centred.

| Archetype | ✓ | ✓ | ✗ | Reads well with | Clashes with |
|---|---|---|---|---|---|
| Cupid | Has rewound Darcy's hand flex. Repeatedly. | Has screamed into a pillow at "he fell first" | Has written "they're married" in the margins | Empath, Smutter | Nihilist, Detective |
| Empath | Has a comfort reread for every season | Reads under a duvet with a hot chocolate. In July. | Has apologised to a book for cracking the spine | Cupid, Pilgrim | Nihilist, Spectator |
| Spectator | Has never trusted a fictional best friend | Lives for the dinner party where it all comes out | Says "leave him, sis" by chapter two | Smutter, Nihilist | Empath, Hero's Child |
| Smutter | Reads on a Kindle so the train can't judge | Picks by trope. Rates in chillies. | Red flag in real life. Husband material in fiction. | Cupid, Spectator | Highbrow, Pilgrim |
| Nihilist | Only gives five stars if it ruined their week | Has asked BookTok to emotionally destroy them. Politely. | Recommended American Psycho as a beach read | Spectator, Adrenaline Junkie | Cupid, Empath |
| Adrenaline Junkie | Found their favourite ever book in an airport | Thinks Lee Child is criminally underrated | Thinks Jane Austen needed more car chases | Detective, Adventurer | Highbrow, Secret Author |
| Hero's Child | Gets goosebumps at the comeback speech | Would follow any farm boy into battle | Still hasn't forgiven the mentor for dying | Cupid, Pilgrim | Nihilist, Spectator |
| The Armchair Detective | Clocked the killer at the dedication page | Trusts the narrator less than the prime suspect | Will explain why Poirot beats Sherlock. Unprompted. | Fiction Nerd, Adrenaline Junkie | Cupid, Smutter |
| Adventurer | Has a favourite country. It's fictional. | Has walked into a wardrobe hoping for Narnia | Skims any chapter set in an office | Hero's Child, Fiction Nerd | Highbrow, Nihilist |
| Fiction Nerd | Reads the appendix. Voluntarily. | Has fact-checked the author. And won. | Has paused a chapter to explain the lore | Detective, Adventurer | Smutter, Empath |
| Pilgrim | Treats The Alchemist like a holy book | Has stared at a wall after the last page | Will explain what Dune is really about. For 40 minutes. | Hero's Child, Highbrow | Adrenaline Junkie, Smutter |
| Secret Author | Has a novel in their Notes app. Chapter three, forever. | Owns Stephen King's On Writing. Highlighted all of it. | Has said "show, don't tell" about a text message | Highbrow | Spectator, Smutter |
| Highbrow | Owns the Booker shortlist before it's announced | Reads the translator's note first | Pretends not to know what BookTok is | Secret Author | Smutter, Adrenaline Junkie |

### Design assets

#### The Master Card (NEW)

The shareable card, generated per reader in code: one HTML template plus the reader's data, rendered to an image. The template, the data file, the mascots and the crests come in the handoff pack. **Don't rebuild the design; feed it the data.**
- **Size:** 1080 × 1920 (9:16), for Instagram Stories and TikTok. Keep the top ~250 px and bottom ~350 px free of anything critical.
- **Fonts:** Lora (headings and quotes), Inter (body), Cinzel (house name).
- **Top to bottom:**
- Header: THE SOULBOX READING QUIZ · [NAME] · [DATE]
- The mascot, then the house crest with HOUSE OF [HOUSE], then "You are…", the archetype title and "[X]% of SoulBox readers"
- The archetype quote
- The Grade box: letter, "Snob score · X / 18", grade name, 4 ticks (Irony, Metaphor, Voice, Vocab)
- "Signs you're a [type]": ✓ ✓ ✗
- The Where You Stand box: MORALIST or AUTONOMIST, the viewpoint ("Fiction shapes us" / "Fiction is fiction"), and the 5 "Kept reading" ticks
- Reads well with / Clashes with, as mascot icons with names
- The button: *Are we compatible?* → soulboxed.com/[name-code]
- **Removed from the old card:** the Oracle envelope, the Soul Character box, the moral score.
- Long names shrink or wrap to fit. Tested against all 39 characters, every grade and long reader names.

**Colours: House families (CHANGED from 13 separate palettes)**

| House | Accent | Archetype backgrounds |
|---|---|---|
| Heart | #F7D6D0 | Cupid #A3122B · Empath #96301F · Spectator #7A1636 |
| Body | #E7B8F0 | Smutter #3A1A3E · Nihilist #2B2238 · Adrenaline Junkie #4A2F86 |
| Soul | #E2C98A | Adventurer #1D3D63 · Fiction Nerd #1B2F6E · Hero's Child #24508F · Detective #111A2E · Pilgrim #34506B |
| Mind | #D4B66A | Highbrow #0A3A30 · Secret Author #1E4A3A |

Every text colour is checked for contrast automatically, so the final values in the data file may differ slightly from these. The data file wins. Seven mascots have recoloured backgrounds to match (Smutter, Spectator, Adrenaline Junkie, Adventurer, Hero's Child, Pilgrim, Secret Author).

#### Carousel result slides (CHANGED, edited in Canva)
- **Where You Stand (6 slides, stance_0 to stance_5):** they replace the 6 Moral Compass slides. Title WHERE YOU STAND; slider labels Moralist and Autonomist; slides 0–2 say MORALIST with "Viewpoint: Fiction shapes us.", slides 3–5 say AUTONOMIST with "Viewpoint: Fiction is fiction."; each says "Kept reading X of 5". Placeholder shares: 46% / 54%.
- **The 39 character slides:** the new quotes (Approved copy).
- **Percentages:** one source (the data file) everywhere. Fix the Adventurer (9% on the card, 4% on the slide).
- **A title slide** for people posting the carousel.
- Every Canva image gets labelled with its exact file name so it matches this document (OPEN).

#### Scene images (NEW, made in Midjourney)

End every prompt with: `painterly cinematic book illustration, muted desaturated palette, dramatic chiaroscuro lighting, soft film grain, intimate and tense, no text, no logos --ar 3:2`

| File | Prompt |
|---|---|
| scene_power.jpg | inside a war tent at night lit by candles, a massive grey-bearded warlord in dark armour kneeling in front of a slight woman in her twenties seated at a map table, an iron chain around her ankle, his huge shadow filling the canvas walls, he holds a small key, she looks down at him defiantly, charged silence |
| scene_stalking.jpg | New York subway station stairs on a cold winter morning, a woman's dropped knitted glove on the concrete steps, a man's hand in a dark wool coat sleeve reaching to pick it up, the woman out of focus walking away up the stairs unaware, over-the-shoulder voyeur point of view |
| scene_infidelity.jpg | dim apartment hallway late at night, a woman pulling a man toward her by his loosened tie, her back against the front door, faces almost touching, he wears a suit with an office lanyard, his other hand hidden in his coat pocket, warm lamp light and deep shadows, guilt and desire |
| scene_vigilantism.jpg | bare concrete basement lit by a single hanging bulb, a figure seen from behind with a pistol lowered at their side, a dark red spatter across the far wall, an empty chair with cut ropes on the floor, gun smoke drifting in the light, cold calm aftermath |
| scene_disgraced.jpg | a childhood bedroom at dusk, a woman in her late twenties sitting on a single bed staring up at a sun-faded poster of a heroic fantasy knight with yellowed curling corners, a phone glowing in her hand, a paperback lying face down on the duvet, quiet stillness |

The knight on the poster must be an original character. Reroll if it looks like anyone famous.

### Still open for tomorrow

The web app brief is written tomorrow. These decisions about the web app are already made:
- **One web app at soulboxed.com:** homepage (Take your reading / Gift a SoulBox), about, contact, privacy policy, then the app pages. Creator links skip the homepage and go straight to the quiz.
- **Deeper report:** unlocked with an email ("See your deeper report"), opens straight away, and lives on the reader's profile. The email is a sign-in link, not the delivery.
- **Compatibility:** each reader has a link (soulboxed.com/[name-code]). A friend opens it, takes the quiz, sees their own cards first, then "See your compatibility report" (email), and the first reader is told. Nobody retakes the quiz, and there's no friend search.
- **Human readings:** £12.99 personal and £16.99 friendship (both people must have done the quiz), offered after the email and on the profile. Capped weekly slots.
- **Four tabs:** Profile (tiles: reading, compatibility, human reading; mascot avatar; link and "copy to your bio") · Oracle (members only, opens 1 January) · House (live counters, War Room, channel links, House Box waitlist) · Shop (House Box in the House colour, personal SoulBox in navy, gifting, human reading).
- **Oracle:** an open text box plus 2–3 mood-board images plus length, giving one book with a one-line reason and the buttons Read it / Not for me / Already read. Buy links: Bookshop.org (support your local indie) or Amazon (cheaper). Tagged books: done separately.

**To decide or write:**
- The look of the web app: mock-ups of the results flow, deeper report, compatibility report, profile, House and War Room, shop, and Oracle countdown
- The compatibility report: layout and how the score is calculated
- The deeper report: sections and charts (the SoulBox Map: Plot ↔ Prose × Moralist ↔ Autonomist), with placeholders for the writing. Uses the mind-question answers.
- Every button label and screen headline
- One master copy file (all approved copy in one place)
- Canva image labels matching this document
- Email platform priced for 250k+ contacts, plus a transactional sender
- Before launch (not blocking the build): Stripe, affiliate accounts, privacy policy and terms, a marketing-consent tickbox, minimum age, warming up the sending domain
- The handoff pack: card template, data file, mascots, crests, fonts