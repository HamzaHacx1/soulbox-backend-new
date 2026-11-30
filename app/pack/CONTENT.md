# SoulBox: every word on screen (30 November 2026)

Use this text exactly. Where this file and a mock-up disagree, this file wins. Longer copy sets live in the other files in `/copy`:

| File | Contains |
|---|---|
| `SoulBox_Results_Copy.md` | signs, matches and the older card copy. Use only the "Signs and matches" section; the rest is superseded. |
| `../spec/2026-11-26_master_update.md` | the five scene passages, the line under each result card, the SoulCharacter quotes, and the Gate 2 labels |
| `SoulBox_Compatibility_Copy.md` | the 6 levels, 20 duos, 91 pairings, the 16 "who's more likely to" questions, scoring and layout |
| `SoulBox_Reading_Report_Copy.md` | the 13 Whys, the 13 DNF lines, the 13 five-star lines, and the 39 cities with their lines |

`{name}`, `{city}` and similar are fields filled from the reader's data.

---

## Landing page
- **Top bar:** SoulBox · SIGN IN
- **Label:** THE SOULBOX READING QUIZ
- **Headline:** There are 13 kinds of reader. *Which are you?* (the second sentence in gold italic)
- **Line:** Three minutes. Your reader type, your House, your snob score, and who you're really compatible with.
- **Primary button:** Find my reader type →
- **Under the button:** {live count} readers sorted · free · 3 minutes
- **Secondary button:** Buying for someone? Gift a SoulBox (goes to soulboxed.com/gift)
- **Section:** THE HOUSES RIGHT NOW: Body / Soul / Heart / Mind, each with a live %
- **Footer:** soulboxed.com · About · Privacy

Creator links and compare links skip this page and go straight to the quiz.

## Compare landing page (opened from a friend's link)
- **Label:** THE SOULBOX READING QUIZ
- **Headline:** {name} wants to know if you're compatible.
- **Line:** Take the quiz. Three minutes. Then see how your reading matches up.
- **Primary button:** Find out →
- **Under the button:** free · 3 minutes
- Show {name}'s mascot in a gold ring above the headline. Build it from the standard parts.

## The quiz

**Chapter labels** (top of the screen):
- I · YOUR SHELF
- II · WHY YOU READ
- III · HOW YOUR MIND WORKS
- IV · THE SNOB OLYMPICS
- V · KEEP READING?

**Screens, in order:**

1. **Genre doors.** Title: *Which world keeps calling you back?* Eight doors: Fantasy · Science Fiction · Romance · Historical · Horror · Mystery · The Literary · Contemporary. Under the doors: TAP A DOOR TO OPEN IT.
2. **Genre route screens:** unchanged (flavour, trope or era). Remove the screens listed as removed in the 26 Nov update.
3. **Gate 1.** Title: *I read for…* Cards: The love · The forbidden · The story · The writing. No subtitle.
4. **Gate 2.** Title: *What exactly?*
   - After The love, The forbidden or The story: the labels in the 26 Nov update.
   - **After The writing (new):**
     - *Sentences so good you reread them* (saved value: The craft)
     - *Ideas that stay with you for years* (saved value: The ideas)
5. **How your mind works:** five screens.
   - *Throughout your life, which colour has felt most like you?* Six colour cards, no labels.
   - *When you remember a dream, what stays with you?* What happened / Only how it felt
   - *You're lost in a new city. Do you climb somewhere high to see the whole layout, or just pick a street and see where it spits you out?* Climb high / Pick a street
   - *On nights you can't sleep, where does your mind wander?* Back, into memories / Forward, into what-ifs
   - *When you are sitting quietly, thinking, can you hear a voice talking in your head?* Yes / No
6. **Snob Olympics.**
   - **Intro:** headline *The Literary Snob Olympics*, line *How much of a snob are you?*, Continue button. No "Part Two" label.
   - **The five questions:** as in the November Build Brief, Part E. Shuffle the answer order on each question. Never shuffle the question order.
7. **Scenes intro.**
   - **Headline:** *Is fiction just fiction?*
   - **Line:** *Or does it say something about who we are? Five scenes that cross a line. Keep reading, or put it down.*
   - **Button:** Continue
   - No "Part Three" label.
8. **Five scenes.**
   - Label above the image: SCENE {n} OF 5
   - Passages: from the 26 Nov update, with every paragraph break kept.
   - Buttons: Keep reading / Put it down. Scene 5 uses Leave it up / Take it down.
9. **Loading screen:** *Reading your soul…*

## Results

**Email screen (before the results)**
- **Headline:** Save your reading
- **Line:** So it's always yours, on any phone.
- **Email field placeholder:** Your email
- **Primary button:** Save and show my results
- **Tertiary link:** Not now, just show me

If they give their email here, never ask for it again later in the flow.

**The results story** (six slides; SKIP sits top right on every slide)

1. **Intro.**
   - Label: YOUR SOUL RESULTS
   - Line: *Five layers. Swipe to discover how you read, where you stand, who you echo, where you belong, and who you are.*
   - Under it: TAP TO CONTINUE (slide 1 only)
2. **II · HOW YOU READ:** the grade card, then its line.
3. **III · WHERE YOU STAND:** the stance card, then the Moralist or Autonomist line.
4. **IV · WHO YOU ECHO:** the character card, then its quote.
5. **V · WHERE YOU BELONG:**
   - The House reveal: THE SOULBOX READING QUIZ, then *You belong to…*, then HOUSE OF {HOUSE}.
   - Under it, the House line:
     - Body: *Readers who feel a book in their pulse.*
     - Heart: *Readers who feel a book before they judge it.*
     - Soul: *Readers who read to go somewhere.*
     - Mind: *Readers who can't switch off the critic.*
   - Then the House card, with its line from the 26 Nov update.
6. **VI · WHO YOU ARE:**
   - The archetype reveal: THE SOULBOX READING QUIZ, then *You are…*, then THE {ARCHETYPE}, then HOUSE OF {HOUSE} · {share}% OF READERS.
   - Then the archetype card, with its line.

**Share page**
- **Label:** YOUR CARD IS READY
- The Master Card
- **Tertiary link:** ⤓ Download cards. Saves the title cover, the five result cards and the Master Card.
- **Primary button:** Share your card. Opens the phone's share sheet. Fallback: "Press and hold the card to save it".
- **Secondary button:** Compare with a friend. Opens the share sheet with their link and the text *Are we compatible? Take the SoulBox reading quiz: {link}*
- **"Next" panel:** NEXT / Your free full report and book →

**Report page**
- The reader's mascot
- **Headline:** Your full report and your first book.
- **Label:** FREE · YOURS TO KEEP
- **Three ticks:**
  - Where you live on the SoulBox Map
  - What you really read for
  - A book picked for you
- **Email field placeholder:** Your email (hidden if they already gave their email)
- **Primary button:** Show me my report
- **Line:** *We'll save your reading to your profile, so it's always yours.*
- **Tertiary link:** Not now. Goes back to the share page. The reading stays saved on the device, and the profile shows "Unlock your free report".

## Personal reading report (see `13_reading_report`)
**Sections, in order:**
1. Cover
2. WHERE YOU LIVE (map). Caption: TAP ANY COUNTRY TO EXPLORE IT
3. WHAT YOU REALLY READ FOR
4. WHAT MAKES YOU DNF
5. WHAT A FIVE-STAR BOOK DOES TO YOU
6. YOUR PROFILE
7. YOUR READINGS
8. YOU'RE MOST LIKELY TO…

**Cover:** YOUR READING REPORT · {NAME} · The {Archetype} · HOUSE OF {HOUSE} · YOU LIVE IN {CITY} · *{city line}*

**Profile tiles:**
- SOULCHARACTER: {character}
- SNOB SCORE: {n} / 18 · Grade {letter} · {grade name}
- WHERE YOU STAND: {Moralist/Autonomist} · Kept reading {n} of 5

**Readings:** HEAD : GUT · WORLD : PEOPLE · PLOT : PROSE. Each has a YOU row and a FRIEND row; the FRIEND row is an empty dashed bar with a "?".

**You're most likely to…:** the three questions where the reader's archetype ranks highest across the 13 ranked questions, in question order, numbered I, II, III.

**Closing line:** *Are you more likely than your friend? Compare and find out. Or find the book you need with the Oracle, or let one of our Curators read you properly.*

**Buttons:**
- Compare with a friend (primary)
- Ask the Oracle (secondary). Before 10 January it opens the countdown page.
- A Human Reading · £12.99 (tertiary outline)

## Country profile (tap a country on the map)
- {COUNTRY}
- the mascot
- Part of the House of {House}
- {share}% of readers live here
- **Motto:** the archetype quote
- **Customs:** the three signs
- **Famous residents:** the three SoulCharacters
- **Allies / Rivals:** tappable
- **Footer:**
  - on their own country: You live here · {city}
  - on any other country: Know someone who lives here? Compare with them.

## Compatibility
**For the friend, after their own results** (replaces the report page):
- **Headline:** You and {name}: {overall}% reading compatibility.
- **Line:** Match your profiles to see the full report: your literary duo, where you'll clash, and who's more likely to…
- **Email field placeholder:** Your email
- **Primary button:** Match our profiles
- **Tertiary link:** Not now

The pair card is always free and shareable without an email.

**When the reader who sent the link opens their profile:** {friend} took the quiz. See your compatibility →

**Report and pair card text:** see `SoulBox_Compatibility_Copy.md`.

**Bottom of the report:** Share our card (primary), then the A HUMAN READING panel:
- Line: *Feeling trusting? One of our Curators reads you both and writes back, including the one story you two should read together.*
- Button: £16.99

## Profile, House, Shop, Oracle
As on the approved app canvas. Prices: Human Reading £12.99 personal / £16.99 friendship. House Box and SoulBox £23.99 (coming soon). Gift a SoulBox goes to soulboxed.com/gift.

**Oracle tab before it opens:**
- Label: THE ORACLE
- Headline: Opens on {oracle_open_date}
- Line: *One book, picked for exactly who you are.*
- {oracle_open_date} is an editable setting, currently 10 January.

## Emails (plain, short, brand style)
**Sign-in / save email**
- Subject: Your SoulBox reading
- Body: Here's your reading, {name}. Tap to open it on any phone: {magic link}. The link works for 7 days; you can always request a new one.

**Friend finished**
- Subject: {friend} took the SoulBox reading quiz
- Body: You're {overall}% compatible. See your full compatibility report: {link}

## Errors and empty states (built from the standard parts, no new design)
- **Lost connection mid-quiz:** keep going; answers are saved on the phone and sent when the connection is back. No message unless the final save fails.
- **Final save failed:** *We couldn't save your reading just yet. Your results are safe on this phone.* Button: Try again.
- **Expired or used sign-in link:** *This link has expired.* Button: Send me a new one.
- **Compare link not found:** *We couldn't find that reading.* Button: Take the quiz.
- **No friends yet (profile):** *No one yet. Send your link and see who you match with.* Button: Compare with a friend.
- **Human Readings sold out this week:** *This week's readings are full. New slots open on Monday.* Button: Tell me when.
- **404:** *This page has wandered off.* Button: Back to SoulBox.
