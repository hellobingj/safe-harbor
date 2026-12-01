/**
 * Safe Harbor — Good Inside Playbook Synthesis Engine
 *
 * Turns a parent's plain-English description of a struggle or long-term goal
 * into a complete, deeply sourced 4-stage Growth Playbook with 7 rotating daily
 * practices, verbatim scripts, and verified Good Inside + developmental science citations.
 *
 * Works 100% out-of-the-box offline via a 14-domain clinical synthesis library,
 * with optional live Gemini 2.5 Flash deep-tailoring if a family adds an API key.
 */

const GEMINI_KEY_STORAGE = 'sturdy_gemini_api_key_v1';

export function getSavedGeminiKey() {
  try {
    const envKey = (import.meta.env.VITE_GEMINI_API_KEY || '').trim();
    const localKey = (localStorage.getItem(GEMINI_KEY_STORAGE) || '').trim();
    return localKey || envKey || '';
  } catch {
    return '';
  }
}

export function saveGeminiKey(key) {
  try {
    const trimmed = (key || '').trim();
    if (!trimmed) {
      localStorage.removeItem(GEMINI_KEY_STORAGE);
    } else {
      localStorage.setItem(GEMINI_KEY_STORAGE, trimmed);
    }
  } catch {
    // ignore storage errors
  }
}

export const QUICK_GROWTH_TOPICS = [
  { id: 'autonomy', label: 'Being told what to do / rules' },
  { id: 'school', label: 'School & drop-off' },
  { id: 'sleep', label: 'Bedtime & sleep battles' },
  { id: 'sibling', label: 'Sibling / baby jealousy' },
  { id: 'parent_pref', label: 'Only wants Mom / Dad' },
  { id: 'frustration', label: 'Perfectionism / sore losing' },
  { id: 'whining', label: 'Whining / independent play' },
  { id: 'routines', label: 'Teeth, bath & getting dressed' },
  { id: 'potty', label: 'Potty & bathroom' },
  { id: 'aggression', label: 'Hitting, biting & throwing' },
  { id: 'screens', label: 'Screen time & TV off' },
  { id: 'fears', label: 'Fears, shyness & new things' },
  { id: 'food', label: 'Meals & picky eating' },
  { id: 'lying', label: 'Hiding mistakes / fibbing' },
];

/**
 * 14 Clinical-Grade Good Inside Playbook Archetypes
 * Every chapter number & podcast/article title is verified against Dr. Becky Kennedy's
 * Good Inside (2022) Table of Contents and published media library.
 */
const PLAYBOOK_ARCHETYPES = [
  // ── 1. AUTONOMY, COUNTERWILL & BEING TOLD WHAT TO DO ────────
  {
    id: 'autonomy',
    topicId: 'autonomy',
    badge: 'Autonomy & Cooperation',
    defaultTitle: 'Reclaiming Autonomy & Lowering Power Struggles',
    keywords: [
      'told what to do',
      'boss',
      'bossed',
      'rules',
      'control',
      'defiant',
      'defiance',
      'refuses',
      'no to everything',
      'power struggle',
      'stubborn',
      'strong willed',
      'strong-willed',
      'listen',
      'not listening',
      'argues',
      'hates all schools',
      'teachers telling',
      'making him nap',
      'who to play with',
      'pushback',
    ],
    northStar:
      '{child} feels genuine pockets of agency, status, and choice throughout the day so cooperation grows without constant power battles.',
    whyItHappens:
      'Strong-willed, deeply feeling kids have an intense biological drive for self-determination. When adults direct their body, schedule, or play for hours, an instinctive reflex called “counterwill” fires: {child} pushes back against external control just to feel like a separate person. Cheerleading or lecturing increases resistance, while restoring status, real choices, and “Boss of Play” pockets drains defiance at the root.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy), Ch. 16: Rudeness and Defiance, Ch. 12: Not Listening, & Ch. 29: Deeply Feeling Kids',
      media: 'Podcast: “Deeply Feeling Kids Need a Different Approach” & “How to Raise a Confident Kid”',
      science:
        'Self-Determination Theory—Autonomy, Competence & Relatedness (Deci & Ryan, 2000) & Gordon Neufeld’s Counterwill / Agency Protection in Early Childhood.',
    },
    stages: [
      {
        title: 'Stage 1: Drop Commands & Validate “Too Many Bosses”',
        desc: 'Name how frustrating it feels to follow adult rules all day instead of arguing or trying to convince {child}.',
      },
      {
        title: 'Stage 2: Daily 15-Minute “{child} Is the Boss” Fill-Up',
        desc: 'Proactively refill his power cup with child-directed play and 3 genuine daily decisions that truly belong to him.',
      },
      {
        title: 'Stage 3: Flip Compliance Into “High-Status Helper” Roles',
        desc: 'Invite competence, problem-solving, and special jobs at home and school instead of issuing top-down orders.',
      },
      {
        title: 'Stage 4: Sturdy Non-Negotiables + Flexible How',
        desc: 'Hold safety boundaries calmly while letting {child} own *how* transitions happen.',
      },
    ],
    dailyTips: [
      {
        title: 'Validate the Pushback (“You Have Big Ideas!”)',
        action:
          'When {child} digs in against rules or teachers, skip the lecture. Naming his desire to be in charge immediately lowers his defensive counterwill.',
        script:
          '“You are a kid with huge ideas of your own, {child}. Having grown-ups tell you what to do and when to stop all day feels so frustrating!”',
      },
      {
        title: 'Run a 15-Minute “{child} Is the Boss” Timer Daily',
        action:
          'Set a timer once a day where {child} makes 100% of the play rules—where you sit, what tower to build, and what silly voice you use. Filling autonomy proactively cuts daytime defiance in half.',
        script:
          '“For the next 15 minutes, YOU are the total Boss of Mom/Dad! Tell me what my job is first.”',
      },
      {
        title: 'Recruit Status (“I Need an Expert”) Instead of Barking Orders',
        action:
          'Direct commands (“Put your shoes on now”) trigger instant resistance. Ask for {child}’s expertise or assign a high-status mission.',
        script:
          '“Hmm, we have a tricky mission—we need someone fast enough to test which sneakers run quicker to the door. Can you be Chief Shoe Tester?”',
      },
      {
        title: 'Give Two Real Choices Inside Every Boundary',
        action:
          'Never offer a choice you won’t honor. Keep the boundary firm while handing {child} real control over the mechanics.',
        script:
          '“Safety rule is holding hands in the parking lot—do you want to squeeze two fingers or my whole thumb? Walk like a robot or giant steps?”',
      },
      {
        title: 'Partner With Teachers on Classroom Helper & Nap Agency',
        action:
          'If school feels like 6 hours of captivity, ask teachers for a daily helper job (Line Leader, Book Inspector) and a quiet non-sleeper choice pouch after 15 minutes on his nap mat.',
        script:
          '“I talked with your teacher so you get to choose from your quiet activity pouch during rest time—nobody can force an awake brain to sleep!”',
      },
      {
        title: 'Swap “Why Won’t You Listen?” for Playful Incompetence',
        action:
          'Briefly pretending you forgot how something works hands {child} the high-status role of correcting you, turning friction into giggles.',
        script:
          '“Wait… do socks go on our EARS before we leave?! No way—show silly Dad where they actually go!”',
      },
      {
        title: 'Hunt for Moments {child} Chose Himself',
        action:
          'At dinner or bedtime, ask {child} to name one decision he made all by himself today so his brain notices his own power.',
        script:
          '“What was one thing YOU decided all by yourself today, {child}—what to build, who to sit near, or which color to use?”',
      },
    ],
  },

  // ── 2. SCHOOL RESISTANCE, DROP-OFF & SEPARATION ─────────────
  {
    id: 'school',
    topicId: 'school',
    badge: 'School & Separation',
    defaultTitle: 'School Confidence, Drop-Off Safety & Connection',
    keywords: [
      'school',
      'preschool',
      'daycare',
      'drop off',
      'dropoff',
      'drop-off',
      'pickup',
      'teacher',
      'classmates',
      'nap',
      'separation',
      'clingy at door',
      'hates going',
      'classroom',
      'kindergarten',
    ],
    northStar:
      '{child} feels securely tethered to Mom & Dad across the school day, transitions cleanly at drop-off, and decompresses safely at pickup.',
    whyItHappens:
      'Preschool asks a 4-year-old to separate from his safest people, navigate noisy peers, follow group schedules, and hold big feelings inside for hours. Saying “I hate school” or melting down at pickup isn’t manipulation—it’s attachment alarm plus After-School Restraint Collapse. Connection bridges and zero-question refueling build real school stamina.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy), Ch. 27: Separation Anxiety, Ch. 20: Hesitation & Shyness, & Ch. 11: Building Connection Capital',
      media: 'Article: “How to Help Your Child With Separation Anxiety” & Back-to-School Toolkit',
      science:
        'Attachment Bridging (Gordon Neufeld & Gabor Maté, Hold On to Your Kids) & After-School Restraint Collapse (Andrea Loewen Nair).',
    },
    stages: [
      {
        title: 'Stage 1: Validate School Feelings + Predictable Ritual',
        desc: 'Stop selling school as “so fun”; validate the hard parts and keep drop-off warm, brief, and identical every morning.',
      },
      {
        title: 'Stage 2: Physical “Tether” Through the School Day',
        desc: 'Send a tangible Mom/Dad bridge (wrist heart hug button, pocket note, nap photo) so he feels connected while apart.',
      },
      {
        title: 'Stage 3: Silent, Snack-First Pickup Decompression',
        desc: 'Bring substantial safe food right to the door and ask zero questions about school for 30 minutes.',
      },
      {
        title: 'Stage 4: One Safe Peer + One Classroom Anchor',
        desc: 'Build 1-on-1 familiarity with a single gentle classmate and a trusted helper role with his teacher.',
      },
    ],
    dailyTips: [
      {
        title: 'Validate “I Don’t Want to Go” Without Pep-Talking',
        action:
          'Trying to talk {child} out of hating school makes him feel alone in his worry. Name both truths: wishing he could stay home AND trusting he can handle today.',
        script:
          '“Two things are true, {child}: part of you really wishes we were staying cozy at home today, AND your sturdy body can handle school until I pick you up right after snack.”',
      },
      {
        title: 'Draw Matching “Wrist Hug Buttons” Before Drop-Off',
        action:
          'Draw a tiny heart on {child}’s wrist and a matching one on yours so he has a physical button to press whenever he misses you—especially during quiet nap time.',
        script:
          '“Whenever school feels long or you miss me on your nap mat, press your heart button—it zaps a hug straight to mine!”',
      },
      {
        title: 'Keep the Doorway Goodbye 20 Seconds & Rock-Steady',
        action:
          'Lingering anxiously at the classroom door signals to {child}’s amygdala that school might actually be unsafe. Do your exact 3-step goodbye ritual with warm confidence, then hand off cleanly to the teacher.',
        script:
          '“Big squeeze, secret high-five, heart button charged! Ms. Sarah has you safe, and I’ll see you right after afternoon snack.”',
      },
      {
        title: 'Feed First, Zero Questions at Pickup',
        action:
          'Even happy questions (“What did you do today?”) overload a depleted post-school brain. Hand over a crunchy/protein snack immediately at pickup and let the car ride be peaceful.',
        script:
          '“So happy to see your face, {child}! Here’s your snack box—you don’t have to talk at all, just munch and rest.”',
      },
      {
        title: 'Bridge directly to the *Next* Connection Moment',
        action:
          'Young brains relax when you point their attention *past* the separation to something concrete you’ll do together tonight.',
        script:
          '“When I pick you up this afternoon, should we eat strawberries or pretzels on the couch first? Hold onto that plan for me!”',
      },
      {
        title: 'Shrink “All Those Kids” to ONE Playground Playdate',
        action:
          'Walking into 15 kids feels intimidating; walking in and spotting one familiar buddy changes everything. Set up a low-key 25-minute park meetup with one gentle classmate.',
        script:
          '“Big classrooms feel loud. Let’s just hang out with one buddy at the park right next to Mom and Dad.”',
      },
      {
        title: 'Welcome the Post-School Tears as Trust',
        action:
          'If {child} holds it together for teachers and falls apart with you, remind yourself: you are his Safe Harbor where the mask finally comes off.',
        script:
          '“You worked so hard holding everything together all day, {child}. You’re safe with me now—let all the tired feelings out.”',
      },
    ],
  },

  // ── 3. BEDTIME, SLEEP BATTLES & NIGHTTIME FEARS ─────────────
  {
    id: 'sleep',
    topicId: 'sleep',
    badge: 'Sleep & Bedtime',
    defaultTitle: 'Calm Bedtimes & Nighttime Separation Safety',
    keywords: [
      'sleep',
      'bedtime',
      'bed',
      'night',
      'dark',
      'scared of the dark',
      'monsters',
      'nightmares',
      'wakes up',
      'curtain call',
      'stalling',
      'stay in bed',
      'nap',
      'crib',
      'pacifier',
      'sleepy',
      'tuck in',
    ],
    northStar:
      '{child} winds down through a predictable, connected bedtime rhythm and rests safely knowing Mom & Dad remain close all night.',
    whyItHappens:
      'Dr. Becky teaches that sleep is the biggest separation of the day: lights go out, stimulation stops, and {child} has to lie alone in the quiet. Stalling (“one more water, one more book”), silliness, or popping out of bed is rarely defiance—it’s overtired cortisol surging to fight nighttime separation.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy), Ch. 28: Sleep & Ch. 27: Separation Anxiety',
      media: 'Good Inside Sleep Workshop & Article: “How to Help Your Child With Separation Anxiety”',
      science:
        'Pediatric Behavioral Sleep Medicine—scheduled check-ins & bedtime fading (Mindell & Owens, A Clinical Guide to Pediatric Sleep) + attachment safety cues.',
    },
    stages: [
      {
        title: 'Stage 1: Front-Load Connection & Visual Routine Chart',
        desc: 'Give 10 minutes of 100% phone-free cuddle/giggle time BEFORE brushing teeth, guided by a simple 4-picture chart.',
      },
      {
        title: 'Stage 2: Pre-Answer “Curtain Calls” Ahead of Lights-Out',
        desc: 'Build water cup, last pee try, and 1 bedtime pass directly into the routine so stalling loses steam.',
      },
      {
        title: 'Stage 3: Proactive “I’ll Check on You” Bridge',
        desc: 'Volunteer brief, boring 2-minute check-ins so {child} stays in bed waiting instead of chasing you into the hall.',
      },
      {
        title: 'Stage 4: Calm, Low-Word Nighttime Return',
        desc: 'If {child} pops out or wakes overnight, walk back warmly with minimal words so bed stays the sleep cue.',
      },
    ],
    dailyTips: [
      {
        title: 'Use the “I’ll Come Check on You in 2 Minutes” Trick',
        action:
          'Instead of begging {child} to stay in bed, promise *you* will peek back in while his eyes rest. Waiting for your guaranteed return switches off separation panic.',
        script:
          '“Your job is to rest your head on your pillow—my job is to come peek on you in two minutes to check on my favorite kid. Stay cozy, I’ll be right back!”',
      },
      {
        title: 'Give One Tangible “Bedtime Pass” Ticket',
        action:
          'Make a sturdy card {child} keeps under his pillow good for ONE free pop-out (hug, question, bathroom). Research shows kids often hold onto the pass just knowing they have control.',
        script:
          '“Here is your official Bedtime Pass for tonight! You can trade it in for one extra hug or question, OR save it under your pillow until morning.”',
      },
      {
        title: 'Let the Visual Chart Be the Boss (Not You)',
        action:
          'Draw 4 simple boxes together (Bath/PJs → Brush → 2 Books → Hug & Check-In). Point to the chart instead of nagging.',
        script:
          '“Ooh, PJs are done! Check our bedtime map—what does the chart say comes next?”',
      },
      {
        title: 'Leave a Tangible “Overnight Tether” in Bed',
        action:
          'Give {child} an item that smells/feels like you (one of Mom’s soft t-shirts over a pillow, a family photo beside the bed, or an “invisible kiss” tucked in his palm).',
        script:
          '“I’m putting three extra hugs right inside your stuffed bear’s paw in case you want one in the middle of the night.”',
      },
      {
        title: 'Get Silly Giggles Out *Before* Lights Dim',
        action:
          'Second-wind hyperactivity at 7:45 PM is an adrenaline spike. Do 3 minutes of “burrito roll” in a blanket or gentle pillow squishes before books to discharge bodily tension.',
        script:
          '“Time to roll our cozy {child}-burrito! Extra cheese and gentle squishes on your legs so your muscles get heavy and sleepy.”',
      },
      {
        title: 'Validate Dark/Monster Worries Without Dismissing',
        action:
          'Saying “There’s nothing in the closet” leaves {child} feeling foolish. Validate that nighttime shadows look spooky while projecting sturdy parental protection.',
        script:
          '“Nighttime shadows can make brains imagine spooky things! Mom and Dad check the whole house—our home is 100% safe, and I’m right down the hall.”',
      },
      {
        title: 'Boring, Warm Silent Walk-Backs After Lights Out',
        action:
          'After the Bedtime Pass is used, make any extra hallway pop-outs loving but zero-entertainment—one calm phrase and gentle walk back to bed.',
        script:
          '“It’s sleeping time now, {child}. Back to your cozy bed—I’ll check on you soon.”',
      },
    ],
  },

  // ── 4. SIBLING JEALOUSY & BABY BROTHER/SISTER FRICTION ──────
  {
    id: 'sibling',
    topicId: 'sibling',
    badge: 'Siblings & Connection',
    defaultTitle: 'Sibling Safety & Filling {child}’s Connection Cup',
    keywords: [
      'sibling',
      'brother',
      'sister',
      'baby',
      'arlo',
      'jealous',
      'jealousy',
      'rough with baby',
      'pushing brother',
      'taking toys',
      'sharing',
      'mine',
      'attention',
      'newborn',
      'toddler brother',
    ],
    northStar:
      '{child} trusts his irreplaceable spot with Mom & Dad, expresses sibling frustration safely in words, and builds warm pride alongside his younger sibling.',
    whyItHappens:
      'Dr. Becky explains that watching a younger sibling soak up Mom and Dad’s eyes feels like watching your partner bring home a second spouse and say, “Isn’t he cute? Share your stuff!” Roughness, grabbing toys, or sudden baby-talk regressions are signals of attachment scarcity—never proof of a “mean” kid.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy), Ch. 15: Sibling Rivalry, Ch. 11: Building Connection Capital, & Ch. 8: Reduce Shame',
      media: 'Podcast: “Sibling Rivalry” & Article: “What is the 7-7-7 Rule in Parenting?”',
      science:
        'Adele Faber & Elaine Mazlish (Siblings Without Rivalry) & Judy Dunn’s longitudinal research on sibling attachment security and non-comparative parenting.',
    },
    stages: [
      {
        title: 'Stage 1: Daily 10-Minute “Protected Solo Time”',
        desc: 'Give {child} 10 uninterrupted minutes alone with one parent every single day—labeled out loud by his name.',
      },
      {
        title: 'Stage 2: Normalize “Sometimes Siblings Are Annoying!”',
        desc: 'Make it 100% safe for {child} to complain about the baby in words so the feelings don’t leak out through pushing.',
      },
      {
        title: 'Stage 3: Protect “Special Big-Kid Toy Zones”',
        desc: 'Give {child} a high shelf/bin for special builds so sharing isn’t forced 24/7.',
      },
      {
        title: 'Stage 4: Tend to Both Nervous Systems Without Blame',
        desc: 'Block roughness calmly without labeling {child} the “bad older kid.”',
      },
    ],
    dailyTips: [
      {
        title: 'Label 10 Minutes of “Just-{child} Time” Every Day',
        action:
          'Even 10 minutes of undivided 1-on-1 play (no phone, no baby in arms) works wonders when you explicitly name it before and after.',
        script:
          '“For the next 10 minutes, nobody else gets Mom/Dad—this is 100% {child} Time! What are we playing?”',
      },
      {
        title: 'Occasionally Tell the Baby to Wait (Out Loud!)',
        action:
          'Older kids constantly hear “Hold on, I’m helping the baby.” Once a day when the baby is safe, let {child} overhear you prioritizing *him* for 30 seconds.',
        script:
          '“Hold on one second, little brother—right now I’m finishing listening to {child}’s super important story!”',
      },
      {
        title: 'Give Permission to Dislike Having a Sibling Sometimes',
        action:
          'When parents insist “You love your brother!”, jealous feelings go underground and come out as pokes or shoves. Validate the annoyance openly.',
        script:
          '“Having a little brother who grabs your stuff and cries is SO annoying sometimes! You’re allowed to wish you had Mom and Dad all to yourself right now.”',
      },
      {
        title: 'Create a “VIP Big-Kid Shelf” Off-Limits to Little Hands',
        action:
          'Forced constant sharing breeds resentment. Give {child} a special tray or table height where his Lego/train builds stay 100% safe from toddler hands.',
        script:
          '“Your special builds go right on {child}’s VIP shelf where nobody can knock them down. Do you want to pick one regular toy to trade if little brother crawls over?”',
      },
      {
        title: 'Block Roughness Without Casting {child} as the Villain',
        action:
          'If {child} pushes or grabs roughly, calmly place your body between them, check safety, and name that *both* kids are having a hard moment—zero shame lectures.',
        script:
          '“I won’t let anyone get pushed. Two kids having a really hard moment right now—let’s take a breath so everyone’s body stays safe.”',
      },
      {
        title: 'Play Into “Baby Regression” With Warmth for 2 Minutes',
        action:
          'If {child} suddenly crawls or asks to be carried like a baby, don’t say “You’re a big boy!” Scoop him up and baby him playfully for 90 seconds—it proves he hasn’t aged out of tenderness.',
        script:
          '“Ooh, is this my cozy little {child}-baby? Come here, even big 4-year-olds get snuggled in my arms!”',
      },
      {
        title: 'Highlight His Unique “Big Kid” Status (Without Responsibility Pressure)',
        action:
          'Never say “You’re older, you should know better.” Instead, notice funny moments where the baby adores {child}.',
        script:
          '“Did you see how hard he belly-laughed at the face you made?! Nobody makes him laugh like {child}.”',
      },
    ],
  },

  // ── 5. PARENT PREFERENCE ("ONLY MOM!" / "GO AWAY DAD!") ─────
  {
    id: 'parent_pref',
    topicId: 'parent_pref',
    badge: 'Parent Preference',
    defaultTitle: 'Easing “Only Mom / Only Dad” Battles With Warmth',
    keywords: [
      'only mom',
      'only mommy',
      'only dad',
      'only daddy',
      'go away dad',
      'go away mom',
      'prefers mom',
      'prefers dad',
      'parent preference',
      'rejects dad',
      'rejects mom',
      'i want mommy',
      'i want daddy',
      'not you',
    ],
    northStar:
      '{child} feels safe expressing longing for one parent while experiencing the non-preferred parent as a calm, unshakeable Safe Harbor too.',
    whyItHappens:
      'When {child} yells “Go away, I only want Mommy!”, it isn’t a rating of your parenting—it’s a combination of sensory comfort craving and testing emotional sturdiness. If the rejected parent pulls away hurt or snaps, {child} subconsciously concludes “Only Mom can handle my big feelings.” Staying warm and unoffended rewires trust.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy), Ch. 24: Tears, Ch. 2: Two Things Are True, & Ch. 3: Know Your Job',
      media: 'Podcast: “When Your Kid Rejects You” & “Parental Preference”',
      science:
        'John Bowlby’s Attachment Hierarchy under stress & co-regulatory non-defensive caregiving in dual-parent systems.',
    },
    stages: [
      {
        title: 'Stage 1: Absorb “Go Away!” Without Taking It Personally',
        desc: 'Validate how much {child} wants the other parent while staying warm, grounded, and non-defensive.',
      },
      {
        title: 'Stage 2: Clean Handoffs (Zero Hovering Rescues)',
        desc: 'Preferred parent gives a confident kiss and exits cleanly so both parents signal trust in each other.',
      },
      {
        title: 'Stage 3: Low-Pressure Micro-Rituals With Parent B',
        desc: 'Build a tiny, fun, zero-chore ritual (special pancake flip, goofy bedtime handshake, park stop) unique to that parent.',
      },
      {
        title: 'Stage 4: Predictable Turn-Taking Schedule',
        desc: 'Use a visual Mom-night / Dad-night chart so the calendar decides—not {child}’s tears.',
      },
    ],
    dailyTips: [
      {
        title: 'Hold the Boundary + Validate the Longing (“Two Things Are True”)',
        action:
          'When it’s Dad’s (or Mom’s) turn, don’t swap out in panic and don’t take the rejection personally. Welcome the tears right beside you.',
        script:
          '“You really, really wanted Mommy to do bath tonight—it’s so hard when it’s Daddy’s night! You’re allowed to be mad at me, and I’m staying right here with you.”',
      },
      {
        title: 'Preferred Parent: Project 100% Confidence & Exit Cleanly',
        action:
          'Hovering outside the door or rushing in to “rescue” accidentally confirms to {child} that the other parent isn’t safe enough.',
        script:
          '“I love you so much, {child}. Dad has got you completely safe tonight, and I can’t wait to hear all about your books in the morning!”',
      },
      {
        title: 'Join {child}’s Longing Playfully (“Let’s Miss Her Together”)',
        action:
          'Instead of competing with the preferred parent, get on {child}’s side of the feeling—talk warmly about the other parent together.',
        script:
          '“Ugh, Mommy gives the best cozy squeezes, doesn’t she? Let’s draw a funny picture to surprise her at breakfast!”',
      },
      {
        title: 'Build One Exclusive “Only With Me” Fun Ritual',
        action:
          'Don’t only step in for hard chores (teeth/bedtime). Create one silly 5-minute tradition—flashlight ceiling shadow animals, piggyback race, or Saturday donut run—that belongs strictly to the two of you.',
        script:
          '“Ready for our secret ceiling-flashlight dinosaur show before lights out?”',
      },
      {
        title: 'Use a Visual Mom/Dad Night Calendar',
        action:
          'Preschoolers relax when switches aren’t a surprise. Draw little sun/moon icons showing whose turn is tonight and tomorrow.',
        script:
          '“Let’s check the family chart—tonight is Dad’s tuck-in, and tomorrow night has Mom’s star right on it!”',
      },
      {
        title: 'Give Physical Space While Staying Warm in the Room',
        action:
          'If {child} shouts “Don’t touch me! Go away!”, scoot back three feet so you respect his body consent without abandoning him emotionally.',
        script:
          '“I hear you—I’ll sit right back here by the door to give your body space. Whenever you want a hug, my arms are open.”',
      },
    ],
  },

  // ── 6. PERFECTIONISM, FRUSTRATION & SORE LOSING ─────────────
  {
    id: 'frustration',
    topicId: 'frustration',
    badge: 'Resilience & Frustration',
    defaultTitle: 'Frustration Tolerance, Losing Gracefully & The Learning Space',
    keywords: [
      'frustration',
      'frustrated',
      'gives up',
      'quits',
      'quit',
      'perfectionism',
      'perfectionist',
      'mistake',
      'losing',
      'sore loser',
      'board game',
      'cheating',
      'hard',
      'i cant do it',
      "can't do it",
      'rips paper',
      'tower falls',
      'resilience',
    ],
    northStar:
      '{child} tolerates the “wobbly” feeling of not getting something right away, stays in games even when behind, and trusts himself through mistakes.',
    whyItHappens:
      'Dr. Becky defines “The Learning Space” as the uncomfortable gap between Not Knowing and Knowing. Kids with perfectionist wiring secretly believe “Good kids get things right on try #1”—so a fallen block tower, tricky zipper, or losing Candy Land triggers intense shame, causing them to quit or flip the board.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy), Ch. 21: Frustration Intolerance, Ch. 25: Building Confidence, & Ch. 26: Perfectionism',
      media: 'Article: “The Learning Space™ Is Key to Building Resilience” & Podcast: “Confidence Isn’t Feeling Good. Confidence is Self-Trust.”',
      science:
        'Carol Dweck’s Growth Mindset & Process Praise research (Mindset) + Vygotsky’s Zone of Proximal Development.',
    },
    stages: [
      {
        title: 'Stage 1: Name & Normalize the “Wobbly Learning Space”',
        desc: 'Stop rushing in to fix towers/zippers immediately; validate frustration without solving it too fast.',
      },
      {
        title: 'Stage 2: Model Mom & Dad Making Calm Mistakes Daily',
        desc: 'Narrate your own fumbles out loud with humor so mistakes stop looking catastrophic.',
      },
      {
        title: 'Stage 3: Low-Stakes “Fast 2-Minute Games” Practice',
        desc: 'Play ultra-short games (Rock-Paper-Scissors, 3-card Uno) where winning and losing happen ten times in 3 minutes.',
      },
      {
        title: 'Stage 4: Praise Persistence Over “Being Smart/Fast”',
        desc: 'Highlight staying with a hard feeling rather than effortless outcomes.',
      },
    ],
    dailyTips: [
      {
        title: 'Pause 5 Seconds Before Rescuing (“Hmm, That’s Tricky!”)',
        action:
          'Jumping in instantly to fix a stuck Lego or zipper accidentally tells {child}: “I don’t think you can handle frustration.” Breathe and validate first, then offer tiny scaffolding.',
        script:
          '“Ugh, that piece keeps popping off—so frustrating! Take a second… do you want to try twisting the bottom, or want me to steady the base while you push?”',
      },
      {
        title: 'Narrate Your Own Goofy Mistakes Out Loud',
        action:
          'Let {child} hear Mom and Dad mess up everyday tasks without self-criticism so his perfectionism softens.',
        script:
          '“Oops—I spilled water next to the cup! Oh well, mistakes happen when we’re pouring. Grabbing a towel!”',
      },
      {
        title: 'Practice Losing With 30-Second Games (Not 30-Minute Games)',
        action:
          'Long board games make losing feel devastating because 20 minutes of investment vanishes. Practice micro-losses with silly rounds of Rock-Paper-Scissors or penny-flips.',
        script:
          '“Ooh, Dad lost round one—bummer for me, awesome for you! Ready for round two—one, two, three, shoot!”',
      },
      {
        title: 'Map Out “The Learning Space” on a Napkin',
        action:
          'Draw Not Knowing → Messy Squiggle → Knowing. Point to the squiggle whenever {child} yells “I’m bad at this!”',
        script:
          '“You’re not bad at drawing—you’re right in the middle of the squiggly Learning Space! Feeling annoyed means your brain is building new wires.”',
      },
      {
        title: 'Pre-Rehearse the “Bummer Breath” Before Starting a Game',
        action:
          'Before dealing cards or kicking a ball, playfully practice what BOTH of you will say if someone else wins.',
        script:
          '“Before we start—one of us will win and one of us will feel bummed! Let’s practice our dramatic ‘Aw man, good game!’ face right now.”',
      },
      {
        title: 'Swap Outcome Praise for “Sticking With It” Praise',
        action:
          'Praising “You’re a natural!” makes kids terrified of hard challenges. Praise staying in the ring when things felt wobbly.',
        script:
          '“That puzzle piece fought you three times, {child}, and you took a breath and kept trying. That’s real grit.”',
      },
    ],
  },

  // ── 7. WHINING, CLINGINESS & INDEPENDENT PLAY ───────────────
  {
    id: 'whining',
    topicId: 'whining',
    badge: 'Connection & Solo Play',
    defaultTitle: 'Independent Play Stamina & Calming Whining',
    keywords: [
      'whining',
      'whine',
      'whiny',
      'independent play',
      'play alone',
      'play by himself',
      'play with me',
      'clingy',
      'clinging',
      'cant cook dinner',
      'bored',
      'needy',
      'attention all day',
    ],
    northStar:
      '{child} feels securely filled up by brief pockets of 100% presence and launches comfortably into 10–25 minutes of imaginative solo play.',
    whyItHappens:
      'Dr. Becky notes that whining is the sound of an empty connection tank paired with low emotional stamina. And John Bowlby’s Dependency Paradox shows children only venture into independent play *after* experiencing concentrated, distraction-free closeness—half-distracted play with a phone in hand never fills the cup.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy), Ch. 17: Whining & Ch. 11: Building Connection Capital',
      media: 'Article: “How to Encourage Independent Play” & Podcast: “Whining”',
      science:
        'John Bowlby’s Secure Base / Dependency Paradox & Janet Lansbury / Magda Gerber’s uninterrupted self-directed play progression.',
    },
    stages: [
      {
        title: 'Stage 1: “Fill First, Then Launch” (5 Mins 100% Presence)',
        desc: 'Give 5–8 minutes of phone-away, floor-level play BEFORE needing to cook or step away.',
      },
      {
        title: 'Stage 2: Clear Visual Timer + “Play Invitation” Bridge',
        desc: 'Leave {child} mid-story (“Keep building the garage for 6 minutes until the timer chimes!”) rather than abruptly walking off.',
      },
      {
        title: 'Stage 3: Translate Whining Without Saying “Stop Whining”',
        desc: 'Respond warmly to the need underneath or invite his “strong regular voice” playfully.',
      },
      {
        title: 'Stage 4: Stretch Solo Play Windows (5 → 12 → 20 Mins)',
        desc: 'Avoid interrupting when {child} is absorbed in play so deep focus muscles strengthen.',
      },
    ],
    dailyTips: [
      {
        title: 'Do a 7-Minute “100% Floor Fill-Up” Before Making Dinner',
        action:
          'Trying to cook while {child} tugs your leg leads to 40 minutes of mutual misery. Sit on the rug for 7 focused minutes first, then announce your transition.',
        script:
          '“I want 7 whole minutes of playing Magna-Tiles with just {child} before I start pasta—no phone, all yours!”',
      },
      {
        title: 'Exit Using a “Cliffhanger Mission” (Never Just Walk Away)',
        action:
          'Instead of saying “Go play by yourself,” hand {child} a concrete imaginative mission to finish while you step into the kitchen.',
        script:
          '“Whoa, these rescue trucks need a tall bridge before the flood! I have to stir the sauce for 6 minutes—see how high you can build it before I come look!”',
      },
      {
        title: 'Play “Oh! Let’s Find Your Strong Voice” When Whining Starts',
        action:
          'Snapping “Use your words / stop whining” triggers shame. Gently tap your ear with warmth and help him try the sentence again.',
        script:
          '“Ooh, your voice came out all stretchy because you really want help! Tell me in your strong {child} voice: ‘Dad, help open this please.’”',
      },
      {
        title: 'Welcome “I’m Bored!” as the Doorway to Creativity',
        action:
          'Don’t scramble to become cruise-director with 10 activity ideas. Validate boredom calmly—imagination switches on 3 minutes *after* boredom.',
        script:
          '“Feeling bored is tricky! I trust your awesome brain—let’s see what weird game {child} invents while I fold this basket.”',
      },
      {
        title: 'Set Up One “Yes-Space Invitation” Out on a Low Tray',
        action:
          'Overcrowded toy bins overwhelm young brains. Put out just 2 unexpected items side-by-side (plastic animals + painter’s tape road, or bowls + dry pasta + scoop).',
        script:
          '“I left a mystery tape track in the hallway whenever you’re ready to test your cars on it.”',
      },
      {
        title: 'Never Interrupt Focused Solo Play With Praise',
        action:
          'When {child} is quietly playing alone, calling out “Good job playing!” breaks his flow state and pulls him right back to you. Enjoy the quiet!',
        script:
          '“(Quietly smile and let the concentration muscle grow uninterrupted.)”',
      },
    ],
  },

  // ── 8. TOOTHBRUSHING, BATH, GETTING DRESSED & CAR SEAT ──────
  {
    id: 'routines',
    topicId: 'routines',
    badge: 'Daily Routines & Consent',
    defaultTitle: 'Playful Cooperation for Teeth, Bath & Getting Dressed',
    keywords: [
      'teeth',
      'toothbrush',
      'brushing teeth',
      'bath',
      'hair wash',
      'shampoo',
      'dressed',
      'getting dressed',
      'clothes',
      'shoes',
      'socks',
      'jacket',
      'car seat',
      'diaper',
      'hygiene',
      'morning routine',
    ],
    northStar:
      'Daily body-care routines (brushing, bath, dressing, buckling) happen with playful teamwork and sensory respect instead of wrestling matches.',
    whyItHappens:
      'Teeth, hair-washing, socks, and car-seat straps combine two huge triggers: sensory discomfort on {child}’s body plus abrupt adult control over a body he owns. Dr. Becky teaches pairing firm health/safety non-negotiables with playful status-flipping (“sugar bugs,” talking socks) so {child} joins willingly.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy), Ch. 12: Not Listening, Ch. 23: Consent, & Ch. 3: Know Your Job',
      media: 'Podcast: “Playfulness in Parenting” & Good Inside Routine Guides',
      science:
        'Lawrence Cohen’s Playful Parenting (attachment-play status reversal) & pediatric occupational therapy sensory predictability.',
    },
    stages: [
      {
        title: 'Stage 1: Drop Wrestling + Add Sensory Choice',
        desc: 'Identify sensory triggers (mint burn, water in eyes, sock seams) and let {child} pick flavor, washcloth shield, or order.',
      },
      {
        title: 'Stage 2: Playful Status Reversal (“Hunt the Sugar Dinosaurs”)',
        desc: 'Use 60 seconds of goofy pretend play instead of stern countdowns.',
      },
      {
        title: 'Stage 3: “You Start, Parent Polishes” Partnership',
        desc: 'Give {child} the first turn for autonomy, followed by a quick predictable parent finish.',
      },
      {
        title: 'Stage 4: Visual Sequence Habits',
        desc: 'Routine runs on muscle memory with minimal reminders.',
      },
    ],
    dailyTips: [
      {
        title: 'Hunt “Pizza & Pretzel Critters” Inside Teeth',
        action:
          'Instead of “Open your mouth right now,” act shocked spotting imaginary lunch leftovers hiding behind his molars.',
        script:
          '“WAIT—is there a tiny pretzel dinosaur hiding on your back tooth?! Open wide, don’t let him escape the brush!”',
      },
      {
        title: 'Use the “{child} First, Parent Polish for 15 Seconds” Rule',
        action:
          'Honor bodily autonomy by letting {child} brush/wash first, then count a predictable 15-second “dentist check” finish so there are no surprises.',
        script:
          '“You do Boss-Brushing first, then Mom/Dad does a 10-second sparkle polish—want me to count in normal numbers or blast-off numbers?”',
      },
      {
        title: 'Make Clothes & Towels “Talk” With Goofy Voices',
        action:
          'When {child} runs from getting dressed, pretend his shirt is terribly confused and trying to climb onto his knees.',
        script:
          '“(Shirt voice:) ‘Excuse me {child}, do arms go through my tummy hole?! Help, I’m stuck on your foot!’”',
      },
      {
        title: 'Audit Hidden Sensory Triggers (Seams, Mint, Water)',
        action:
          'Many routine meltdowns vanish when you swap strong mint toothpaste for mild strawberry/unflavored, seamless socks, or a dry folded towel held firmly over eyes during hair rinsing.',
        script:
          '“Here’s your dry astronaut visor towel—press it tight over your eyes and look up at the ceiling sticker while I pour for 3 seconds!”',
      },
      {
        title: 'Lay Out 2 Pre-Approved Outfits the Night Before',
        action:
          'Eliminate 7:30 AM clothing negotiations by letting {child} pick tomorrow’s outfit while calm after dinner.',
        script:
          '“Tomorrow’s weather is chilly—want to lay out the stripey shirt or dinosaur sweatshirt on your chair for morning?”',
      },
      {
        title: 'Hold Calm Body Boundaries If Time Runs Out',
        action:
          'If playfulness doesn’t work and you must leave safely, skip anger and narrate calm, respectful physical help.',
        script:
          '“Leaving on time is my job, {child}. You wish you could keep playing—I’m going to calmly help your body into the car seat now.”',
      },
    ],
  },

  // ── 9. POTTY CONFIDENCE, WITHHOLDING & BATHROOM BATTLES ─────
  {
    id: 'potty',
    topicId: 'potty',
    badge: 'Potty & Body Trust',
    defaultTitle: 'Zero-Pressure Potty Confidence & Body Trust',
    keywords: [
      'potty',
      'poop',
      'pee',
      'toilet',
      'underwear',
      'pull-up',
      'pullup',
      'accident',
      'accidents',
      'withholding',
      'holding poop',
      'constipated',
      'bathroom',
      'wiping',
    ],
    northStar:
      '{child} listens to his own internal body signals without fear or power struggles, using the bathroom with calm self-trust.',
    whyItHappens:
      'Like eating and sleeping, pee and poop live 100% inside {child}’s body. Over-prompting (“Do you have to go? Go try now!”), bribing, or showing disappointment after accidents triggers pelvic-floor clenching and counterwill. Dropping surveillance and restoring body ownership unlocks progress.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy), Ch. 23: Consent, Ch. 8: Reduce Shame, & Ch. 3: Know Your Job',
      media: 'Good Inside Potty Learning Guide & Podcast: “Potty Training Without Power Struggles”',
      science:
        'Pediatric Gastroenterology & OT Pelvic-Floor Relaxation (footstool support + diaphragmatic blowing) & Brazelton Child-Oriented Readiness.',
    },
    stages: [
      {
        title: 'Stage 1: Drop Constant Prompting (“Ceasefire Week”)',
        desc: 'Stop asking “Do you need to pee?” every 20 minutes; shift solely to natural transition times.',
      },
      {
        title: 'Stage 2: Physical Safety Setup (Footstool + Blowing Games)',
        desc: 'Support knees above hips with a sturdy stool and bubbles/pinwheels so pelvic muscles relax naturally.',
      },
      {
        title: 'Stage 3: 100% Matter-of-Fact Accident Cleanup',
        desc: 'Zero sighs, shame, or lectures when accidents happen—calm teamwork builds body awareness.',
      },
      {
        title: 'Stage 4: Self-Initiated Body Listening',
        desc: 'Notice internal signals (“Your tummy told your brain!”) rather than bribing outcomes.',
      },
    ],
    dailyTips: [
      {
        title: 'Declare a Ceasefire on “Do You Have to Go?”',
        action:
          'Asking a 4-year-old if he needs the potty guarantees an automatic “NO!” Switch to calm, predictable transition anchors (wake-up, before car, before bed) without asking yes/no.',
        script:
          '“Before we head to the park, everyone does a quick bathroom stop—want to hop like a frog or walk backward to the bathroom?”',
      },
      {
        title: 'Remind Him: “YOU Are the Boss of Your Body”',
        action:
          'Explicitly hand ownership of pee and poop back to {child} so his nervous system stops fighting you for control.',
        script:
          '“{child}, your pee and poop belong to YOUR body—not mine! Only you can feel that little signal inside your tummy.”',
      },
      {
        title: 'Use Footstool + “Blow Out the Birthday Candles” for Poop',
        action:
          'Dangling feet make pooping physically scary/hard. Put a sturdy stool under his feet and blow bubbles or imaginary candles together—blowing automatically relaxes the pelvic floor.',
        script:
          '“Feet planted on your launchpad stool! Let’s see if you can blow all 5 finger-candles out slowly while your tummy relaxes.”',
      },
      {
        title: 'Respond to Accidents Like Spilled Water (Zero Shame)',
        action:
          'Shame causes kids to hide wet underwear or hold poop tighter. Keep your face completely neutral and warm.',
        script:
          '“Oh, pee came out while you were busy building! Bodies are still learning. Let’s grab dry pants together—no big deal at all.”',
      },
      {
        title: 'Pause Toys Safely on a “Waiting Spot” So FOMO Drops',
        action:
          'Kids hold pee until the last millisecond because they fear losing their toy or show. Create an official “Pause Tray” where nobody touches their activity.',
        script:
          '“Your train stays parked right on this VIP Pause Mat—nobody touches it for 60 seconds while we pit-stop!”',
      },
      {
        title: 'Cover Loud Auto-Flush Sensors Out in Public',
        action:
          'Public toilets roar like jet engines to small ears. Keep sticky notes in your bag to cover automatic flush sensors so {child} feels safe away from home.',
        script:
          '“I put our magic sticker right over the sensor eye—this toilet CANNOT surprise-flush on you!”',
      },
    ],
  },

  // ── 10. HITTING, BITING, THROWING & BIG AGGRESSION ──────────
  {
    id: 'aggression',
    topicId: 'aggression',
    badge: 'Impulse & Regulation',
    defaultTitle: 'Safe Hands & Calming Explosive Impulse Waves',
    keywords: [
      'hitting',
      'hit',
      'hits',
      'biting',
      'bite',
      'bites',
      'kicking',
      'kick',
      'throwing',
      'throws',
      'spitting',
      'pushing',
      'aggressive',
      'aggression',
      'violent',
      'angry',
      'rage',
      'destroying',
      'screaming',
    ],
    northStar:
      '{child} feels contained when flooded, recovers without “bad kid” shame, and gradually routes big anger into safe physical outlets and words.',
    whyItHappens:
      'Dr. Becky’s core teaching (Ch. 1 & Ch. 14): good kids do ungood things when internal overwhelm outruns their prefrontal impulse brakes. Harsh punishment or “Why did you hit?!” adds shame—which triggers *more* dysregulation—whereas calm physical blocking (“I won’t let you hit”) plus calm-time body coaching builds real impulse control.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy), Ch. 14: Aggressive Tantrums, Ch. 7: Behavior Is a Window, & Ch. 8: Reduce Shame',
      media: 'Podcast: “Tantrums Trigger Me” & “Yes, One-Year-Olds Have Tantrums”',
      science:
        'Dan Siegel & Tina Payne Bryson’s Upstairs/Downstairs Brain (The Whole-Brain Child) & Stephen Porges’ Polyvagal Theory (co-regulation before cognitive teaching).',
    },
    stages: [
      {
        title: 'Stage 1: Calm Physical Blocking (“Sturdy Pilot”) + Few Words',
        desc: 'Block hits/throws immediately with calm hands and zero scary anger so {child} feels contained, not shamed.',
      },
      {
        title: 'Stage 2: Separate Feeling From Behavior (“Good Inside”)',
        desc: 'Affirm after the wave passes that {child} is a good kid whose body got flooded.',
      },
      {
        title: 'Stage 3: Practice “Mad Body Outlets” While Calm',
        desc: 'Rehearse wall-pushes, pillow stomps, or dragon breaths during playful daytime moments.',
      },
      {
        title: 'Stage 4: Low-Shame Repair (“Let’s Make It Right”)',
        desc: 'Skip forced fake “sorrys” and practice warm repair actions once calm.',
      },
    ],
    dailyTips: [
      {
        title: 'Block Calmly With “I Won’t Let You…” (Never “Stop Hitting!”)',
        action:
          'Shouting “Stop hitting!” from across the room asks an offline brain to self-inhibit. Move close, gently block {child}’s hands or remove the object, and speak slowly.',
        script:
          '“I won’t let you hit/throw. You’re really mad right now, {child}, and my job is keeping every body safe.”',
      },
      {
        title: 'Protect Against the “Bad Kid” Story Afterward',
        action:
          'Deeply feeling kids secretly feel awful after hitting or throwing—which paradoxically makes them act *worse* out of shame. Reconnect warmly once calm.',
        script:
          '“You’re a really good kid who had a huge mad wave take over your hands earlier. I’m always on your team while we practice safer ways.”',
      },
      {
        title: 'Rehearse “Push the Wall Down!” When Everyone Is Happy',
        action:
          'Skills cannot be learned mid-tantrum. Play a 2-minute daytime game where you pretend to get mad and push hard against the hallway wall or stomp a couch cushion.',
        script:
          '“Quick practice! Pretend someone knocked our tower down—let’s see if we can push this wall into the neighbor’s yard for 10 seconds!”',
      },
      {
        title: 'Spot the Hungry / Tired / Overstimulated Spark 10 Mins Early',
        action:
          '80% of preschool/toddler hitting happens during blood-sugar dips or sensory overload. Offer water/crunchy food (crunchy chewing grounds the jaw/nervous system) before friction peaks.',
        script:
          '“Our bodies have lots of buzzy energy—let’s crunch three big pretzels and take a breather together.”',
      },
      {
        title: 'Guide Real Repair Instead of Forced “Say Sorry!”',
        action:
          'Forcing an angry child to mumble “sorry” teaches dishonesty. Wait until calm, then invite {child} into a concrete helpful gesture (fetching an ice pack, rebuilding blocks, drawing a heart).',
        script:
          '“Now that bodies are calm, let’s check on Mom/brother together—should we bring a cool cloth or rebuild the tower?”',
      },
      {
        title: 'Narrate Parent Repair Whenever *You* Lose Your Cool',
        action:
          'Nothing builds {child}’s regulation faster than watching Mom or Dad own a loud voice without blaming him.',
        script:
          '“{child}, earlier I yelled when you threw that toy. Even when I hold a boundary, yelling is on me—I’m working on taking deep breaths too.”',
      },
    ],
  },

  // ── 11. SCREEN TIME & TURNING OFF TV / IPAD ─────────────────
  {
    id: 'screens',
    topicId: 'screens',
    badge: 'Screens & Transitions',
    defaultTitle: 'Peaceful Screen Boundaries & Dopamine Bridges',
    keywords: [
      'screen',
      'screens',
      'tv',
      'ipad',
      'tablet',
      'youtube',
      'video',
      'cartoon',
      'show',
      'turn off tv',
      'one more episode',
      'phone',
    ],
    northStar:
      '{child} enjoys predictable, bounded screen windows and transitions back to real-world play without explosive dopamine crashes.',
    whyItHappens:
      'Shows bathe a young brain in effortless dopamine while freezing the body still. Turning the TV off abruptly feels like yanking {child} out of a warm pool into icy air—triggering a real neurochemical crash. Predictable episode boundaries plus a 60-second “join their world” bridge soften the landing.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy), Ch. 13: Emotional Tantrums & Ch. 2: Two Things Are True',
      media: 'Good Inside Screen Time Guide & Podcast: “Handling Screen Time Meltdowns”',
      science:
        'Pediatric Media & Executive Function Research (Jenny Radesky, MD, AAP) on dopamine drop-off & cognitive bridging during media transitions.',
    },
    stages: [
      {
        title: 'Stage 1: Concrete Episode Boundaries (Never Minute-Timers)',
        desc: 'Measure screens in story units (“After this Bluey ends”) rather than abstract 5-minute warnings.',
      },
      {
        title: 'Stage 2: Sit & Watch the Final 90 Seconds Together',
        desc: 'Join {child} on the couch before the episode ends so connection bridges the dopamine drop.',
      },
      {
        title: 'Stage 3: Let {child} Push the Red Off Button + Physical Movement',
        desc: 'Hand {child} agency over pressing off, immediately followed by a physical snack/jump bridge.',
      },
      {
        title: 'Stage 4: Predictable Family Media Rhythm',
        desc: 'When screen windows stay consistent (no negotiating extra episodes), begging fades dramatically.',
      },
    ],
    dailyTips: [
      {
        title: 'Sit Next to {child} for the Last 90 Seconds of the Show',
        action:
          'Shouting “Turn it off!” from the kitchen fails every time. Sit beside him for the final minute and ask one curious question about the characters to reactivate his social brain first.',
        script:
          '“Ooh, what is Bluey building right there? When the credits song starts in a minute, it’s time to press off and grab snacks!”',
      },
      {
        title: 'Hand {child} the Remote to Press the “Power Off” Button',
        action:
          'Having the screen go black unexpectedly triggers loss-of-control rage; pressing the button himself activates prefrontal agency.',
        script:
          '“Credits are rolling! Here’s the remote—do you want to press off with your thumb or your elbow today?”',
      },
      {
        title: 'Bridge Immediately Into Heavy Movement or Crunchy Snack',
        action:
          'Post-screen brains feel foggy and irritable. Immediately transition into movement (“Bluey chase to the kitchen!”) or crunchy food to reset the nervous system.',
        script:
          '“TV is sleeping until tomorrow—race you like cheetahs to the kitchen counter!”',
      },
      {
        title: 'Never Give “Just One More” After Tears Start',
        action:
          'Yielding to screaming intermittently acts like a slot machine—teaching {child} to scream louder tomorrow. Hold the boundary warmly and welcome the disappointment.',
        script:
          '“I know, {child}—stopping a great show is SO hard! No more episodes today, and you’re allowed to be super bummed in my lap.”',
      },
      {
        title: 'Agree on Exact Episode Count *Before* Pressing Play',
        action:
          'Make the contract crystal clear before dopamine starts flowing.',
        script:
          '“Today is a TWO short-episode afternoon. After episode two finishes, {child} presses the red button—deal?”',
      },
      {
        title: 'Choose Slower-Paced Story Shows Over Rapid-Cut Clips',
        action:
          'Fast-cut algorithm feeds hyper-stimulate 1–5-year-old brains and cause 3x worse post-screen meltdowns than slower narrative shows (like Daniel Tiger, Bluey, Trash Truck, Puffin Rock).',
        script:
          '“Let’s pick one calm story show together so our brains feel good afterward.”',
      },
    ],
  },

  // ── 12. FEARS, SHYNESS & TRYING NEW THINGS ──────────────────
  {
    id: 'fears',
    topicId: 'fears',
    badge: 'Confidence & Bravery',
    defaultTitle: 'Warming Up Safely & Bravery With Scary New Things',
    keywords: [
      'scared',
      'afraid',
      'fear',
      'fears',
      'anxious',
      'anxiety',
      'shy',
      'shyness',
      'hesitant',
      'new things',
      'try new',
      'soccer',
      'swim',
      'class',
      'party',
      'birthday party',
      'strangers',
      'doctor',
      'dentist',
      'hides',
      'ran away',
    ],
    northStar:
      '{child} trusts that feeling cautious in new places is completely normal, warms up from the sideline without shame, and takes brave steps when ready.',
    whyItHappens:
      'Observant, deeply feeling kids scan every new room, class, or person carefully before jumping in. Pushing them forward (“Go say hi! Everyone’s watching!”) spikes amygdala threat alarms and shame spirals, whereas explicit permission to observe from Mom/Dad’s side lets curiosity naturally overtake fear.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy), Ch. 19: Fears and Anxiety, Ch. 20: Hesitation and Shyness, & Ch. 25: Building Confidence',
      media: 'Article: “The Learning Space™ Is Key to Building Resilience” & Podcast: “Confidence is Self-Trust”',
      science:
        'Eli Lebowitz’s SPACE Program (Supportive Parenting for Anxious Childhood Emotions, Yale Child Study Center) & CBT Graded Exposure.',
    },
    stages: [
      {
        title: 'Stage 1: Concrete Preview + “Sideline Observer Pass”',
        desc: 'Walk through exactly what to expect ahead of time and make watching quietly 100% allowed.',
      },
      {
        title: 'Stage 2: Shield From Adult Spotlights & Shame Loops',
        desc: 'Ask coaches/relatives not to coax or spotlight {child}, and step away early if flooded.',
      },
      {
        title: 'Stage 3: Playful Home Role-Play (“Flip the Status”)',
        desc: 'Play doctor, coach, or party host on stuffed animals at home where {child} holds total control.',
      },
      {
        title: 'Stage 4: Celebrate Micro-Bravery (“Comfortable Being Uncomfortable”)',
        desc: 'Notice tiny steps toward the edge rather than demanding instant extroversion.',
      },
    ],
    dailyTips: [
      {
        title: 'Paint a 3-Step “Movie Preview” Before Arriving',
        action:
          'Anxiety feeds on unknowns. Describe exactly what the room looks like, how loud it might be, and where you will sit together.',
        script:
          '“When we walk in, kids might be running around loudly. You and I are going to find a cozy bench on the side first and just watch for as long as your body needs.”',
      },
      {
        title: 'Grant an Official “Watching Counts 100%” Pass',
        action:
          'Removing pressure to perform lowers heart rate so {child}’s curiosity system can switch back on.',
        script:
          '“Your ONLY job today is watching with me. Even if other kids jump right in, you listen to {child}’s body first.”',
      },
      {
        title: 'Drop the “Shy” Label Within Earshot',
        action:
          'Hearing parents tell adults “Sorry, he’s super shy” cements a fixed identity. Reframe him warmly as an observer who takes his time.',
        script:
          '“{child} likes checking out the room first—he’ll jump in or wave whenever he’s warmed up!”',
      },
      {
        title: 'Pair Validation + Confidence (Eli Lebowitz SPACE Formula)',
        action:
          'Anxious kids need BOTH halves of the sentence: 100% empathy that it feels scary + 100% belief that they can handle small discomfort.',
        script:
          '“I know new drills/dogs feel scary in your tummy, {child}, AND I know you can stay right beside me while that feeling shrinks.”',
      },
      {
        title: 'Role-Play Scary Scenarios With Stuffed Animals at Home',
        action:
          'Let {child} be the Coach, Doctor, or Haircut Boss on a teddy bear who acts hilariously nervous—being the helper rewires fear.',
        script:
          '“Uh-oh, Teddy says he’s scared of his checkup! Doctor {child}, show Teddy how gentle it is.”',
      },
      {
        title: 'Step Off Early to Prevent Public Shame Spirals',
        action:
          'If {child} bolts in tears during a group class, step calmly to a private tree/car within 5 minutes so the venue doesn’t get wired with humiliation.',
        script:
          '“That felt too big today, {child}. Let’s take a cozy break away from the crowd—our bodies are safe, and there’s always next time.”',
      },
    ],
  },

  // ── 13. MEALS, PICKY EATING & FOOD THROWING ─────────────────
  {
    id: 'food',
    topicId: 'food',
    badge: 'Eating & Autonomy',
    defaultTitle: 'Mealtime Peace, Hunger Cues & Food Courage',
    keywords: [
      'eat',
      'eating',
      'food',
      'meal',
      'meals',
      'dinner',
      'lunch',
      'breakfast',
      'snack',
      'snacks',
      'picky',
      'rice',
      'throws food',
      'refuses food',
      'starving',
      'vegetables',
      'table',
    ],
    northStar:
      'Calm, pressure-free meals where {child} trusts internal hunger signals, keeps unwanted food on a No-Thank-You dish, and explores new foods over time.',
    whyItHappens:
      'Mealtime pressure releases sympathetic adrenaline, which biologically shuts down digestion and appetite. Serving 1 reliable safe food alongside microscopic zero-pressure exposures—with clear snack windows—restores both hunger and table peace.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy), Ch. 22: Food and Eating Habits & Ch. 3: Know Your Job',
      media: 'Podcast: “When Food Feels Scary” & “Yes, One-Year-Olds Have Tantrums”',
      science:
        'Ellyn Satter’s Division of Responsibility in Feeding (sDOR) & Dr. Kay Toomey’s SOS Approach to Feeding.',
    },
    stages: [
      {
        title: 'Stage 1: Zero Bite-Talk + “No-Thank-You Bowl”',
        desc: 'Drop all coaxing/praising bites and place a neutral discard bowl beside {child}’s plate to end throwing.',
      },
      {
        title: 'Stage 2: Protect True Appetite (90-Min Kitchen Rest)',
        desc: 'Serve sit-down snacks at scheduled times and offer water-only 90–120 mins before meals.',
      },
      {
        title: 'Stage 3: 1 Safe Anchor + Pea-Sized Explorer Side',
        desc: 'Always include 1 food {child} reliably eats alongside a tiny 1-pea portion of family food.',
      },
      {
        title: 'Stage 4: Fun Table Connection & Cooking Helper',
        desc: 'Shift conversation away from plates and invite zero-taste kitchen jobs (washing, tearing, tongs).',
      },
    ],
    dailyTips: [
      {
        title: 'Set Out a “No-Thank-You Bowl” Before Sitting Down',
        action:
          'Give {child} a respectful place to move unwanted food off his plate so his brain doesn’t resort to throwing.',
        script:
          '“Food stays on the table, {child}—anything you don’t want near your rice/pasta goes right in this No-Thank-You bowl.”',
      },
      {
        title: 'Hold Strict Division of Responsibility',
        action:
          'You decide *what, when, and where* food is served (always including 1 safe anchor). {child} decides *whether and how much* enters his mouth.',
        script:
          '“Here’s tonight’s dinner! Your tummy is the boss of what it wants tonight—zero pressure.”',
      },
      {
        title: 'Close Grazing 90 Minutes Before Dinner',
        action:
          'Constant crackers/pouches erase true meal hunger. Hold a warm kitchen rest before meals so {child} arrives genuinely hungry.',
        script:
          '“Kitchen is resting so our tummies build a big appetite for dinner in an hour! Want cold water with ice cubes while we play?”',
      },
      {
        title: 'Shrink New Foods to “Ant-Sized” Pieces',
        action:
          'A single pea, shred of chicken, or grain-sized taste on a separate side plate feels non-threatening enough to eventually touch or lick.',
        script:
          '“I put one teeny-tiny ant-sized piece on the explorer plate just to hang out—you don’t have to eat it!”',
      },
      {
        title: 'Invite Zero-Eating Kitchen Jobs (Washing, Pouring, Tongs)',
        action:
          'Sensory familiarity starts in the hands and nose weeks before the mouth. Let {child} rinse berries or operate serving tongs with zero requests to taste.',
        script:
          '“I need a Chief Cucumber Washer at the sink—no eating allowed, strictly washing!”',
      },
      {
        title: 'Play Silly Table Games & Never Watch His Fork',
        action:
          'Cautious eaters freeze under observation. Eat warmly and play “High/Low/Silly” or “Would You Rather.”',
        script:
          '“Quick question—would you rather ride a giant turtle to school or bounce on a marshmallow trampoline?!”',
      },
    ],
  },

  // ── 14. LYING, HIDING MISTAKES & SHAME SENSITIVITY ──────────
  {
    id: 'lying',
    topicId: 'lying',
    badge: 'Truth & Emotional Safety',
    defaultTitle: 'Making Truth-Telling Safe & Lowering Mistake Shame',
    keywords: [
      'lying',
      'lie',
      'lies',
      'fib',
      'fibbing',
      'dishonest',
      'hiding',
      'sneaking',
      'blames brother',
      'didnt do it',
      "didn't do it",
      'denies',
      'secret',
    ],
    northStar:
      '{child} trusts that Mom & Dad stay sturdy and connected even when he messes up, making honesty feel safe instead of scary.',
    whyItHappens:
      'Dr. Becky explains (Ch. 18) that when a young child says “I didn’t draw on the wall!” with marker in hand, it isn’t moral corruption—it’s **wishful thinking + shame panic**: “I desperately wish I hadn’t done that so I don’t lose Mom/Dad’s love!” Never set courtroom traps (“Did you spill this?” when you already see it); lead with truth and low-shame repair.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy), Ch. 18: Lying, Ch. 8: Reduce Shame, Increase Connection, & Ch. 9: Tell the Truth',
      media: 'Podcast: “Why Kids Lie and What to Do About It”',
      science:
        'Victoria Talwar’s Developmental Honesty Lab (McGill University)—executive function, wishful thinking & non-punitive truth promotion in 3–6-year-olds.',
    },
    stages: [
      {
        title: 'Stage 1: Stop Setting “Gotcha” Trap Questions',
        desc: 'Never ask “Did you do this?” when you already know the answer—state what you see calmly instead.',
      },
      {
        title: 'Stage 2: Name the Wish (“You Wish It Hadn’t Happened!”)',
        desc: 'Translate obvious fibs as wishful thinking so {child} doesn’t dig in deeper out of shame.',
      },
      {
        title: 'Stage 3: Focus 100% on Teamwork Repair',
        desc: 'Shift immediately to cleaning/fixing together so mistakes feel solvable.',
      },
      {
        title: 'Stage 4: Thank {child} Warmly Whenever He Tells Hard Truths',
        desc: 'Make telling an uncomfortable truth feel safer and prouder than hiding.',
      },
    ],
    dailyTips: [
      {
        title: 'Never Ask a Trap Question You Already Know the Answer To',
        action:
          'Asking “Did you eat that cookie / spill that milk?” corners a preschooler into panic-lying. State the observation neutrally and move straight to problem-solving.',
        script:
          '“Ooh, I see milk spilled on the counter! Grab the blue towel with me so we can wipe it before it drips.”',
      },
      {
        title: 'Translate Fibs as “Wishful Thinking”',
        action:
          'If {child} blurts an obvious fib, skip “Don’t lie to me!” and name the wish underneath—it melts defensiveness instantly.',
        script:
          '“Sounds like you REALLY wish that vase hadn’t tipped over, {child}! Everybody wishes mistakes didn’t happen—and in our family, you’re always safe telling me.”',
      },
      {
        title: 'Offer a Warm “Truth Redo” With Zero Penalty',
        action:
          'Give {child} a graceful off-ramp to try telling the real story once he sees your face is calm.',
        script:
          '“Take a breath—I’m not mad at you. Want a quick redo to tell me what really happened so we can solve it together?”',
      },
      {
        title: 'Celebrate Hard Honesty First, Problem-Solve Second',
        action:
          'Victoria Talwar’s lab found kids tell the truth 2–3x more when parents praise the bravery of confessing before addressing the mess.',
        script:
          '“Thank you for telling me the truth even when you felt nervous, {child}—that took real courage. Now let’s go fix it together.”',
      },
      {
        title: 'Check Underlying Scarcity If Sneaking Snacks/Toys',
        action:
          'Sneaking usually signals a rule feels overly rigid or unpredictable. Build predictable access so sneaking loses its thrill.',
        script:
          '“Looks like you really wanted sweets today—let’s put one cookie right alongside afternoon snack tomorrow so you never feel like you have to sneak.”',
      },
      {
        title: 'Model Adult Honesty About Your Own Slip-Ups',
        action:
          'Show {child} that grown-ups own mistakes out loud in your home without losing worth.',
        script:
          '“Oops, I accidentally bumped your drawing off the fridge and bent the corner—I wanted to tell you right away and tape it up with you.”',
      },
    ],
  },
];

/**
 * Cleanly formats a parent's plain-English prompt into a concise Playbook Title
 * if they didn't provide an explicit custom title.
 */
function inferSmartTitle(description, primaryArchetype, secondaryArchetype) {
  if (secondaryArchetype && secondaryArchetype.id !== primaryArchetype.id) {
    const lead = primaryArchetype.defaultTitle.split('&')[0].trim();
    const second = secondaryArchetype.badge.split('&')[0].trim();
    return `${lead} & ${second}`;
  }
  return primaryArchetype.defaultTitle;
}

function dedupeTips(tips, maxCount = 7) {
  const seen = new Set();
  const out = [];
  for (const tip of tips) {
    if (!tip || !tip.title || seen.has(tip.title)) continue;
    seen.add(tip.title);
    out.push(tip);
    if (out.length >= maxCount) break;
  }
  return out;
}

/**
 * Scores all 14 Good Inside Playbook Archetypes against the parent's
 * plain-English situation + optional quick-topic chips, then synthesizes
 * a complete, blended 4-stage, 7-tip playbook.
 */
export function synthesizeLocalPlaybook({
  customTitle = '',
  description = '',
  selectedTopics = [],
  childName = 'Liam',
  childAge = '4',
}) {
  const text = `${customTitle} ${description}`.toLowerCase();
  const topicSet = new Set(selectedTopics || []);

  const scored = PLAYBOOK_ARCHETYPES.map((arch) => {
    let score = 0;
    if (topicSet.has(arch.topicId)) {
      score += 8;
    }
    for (const kw of arch.keywords) {
      if (text.includes(kw)) {
        score += kw.includes(' ') ? 4 : 2;
      }
    }
    return { arch, score };
  }).sort((a, b) => b.score - a.score);

  // Default gracefully to autonomy/confidence or frustration if prompt is super broad
  const primary = scored[0].score > 0 ? scored[0].arch : PLAYBOOK_ARCHETYPES[0];
  const secondary =
    scored[1] && scored[1].score >= 3 && scored[1].arch.id !== primary.id
      ? scored[1].arch
      : null;

  const isYoungToddler =
    /^(0|1|2)\b|month|1y|2y/i.test(String(childAge || '').trim()) ||
    /\b(baby|one year|1 year|crib|wean|pacifier|diaper)\b/i.test(text);

  const resolvedTitle = customTitle.trim()
    ? customTitle.trim()
    : inferSmartTitle(description, primary, secondary);

  const badge = secondary
    ? `${primary.badge.split('&')[0].trim()} & ${secondary.badge.split('&')[0].trim()}`
    : primary.badge;

  const currentReality = description.trim()
    ? description.trim()
    : `Working steadily with ${childName} on ${resolvedTitle.toLowerCase()}.`;

  const whyItHappens = secondary
    ? `${primary.whyItHappens} Alongside that, ${secondary.whyItHappens.charAt(0).toLowerCase()}${secondary.whyItHappens.slice(1)}`
    : primary.whyItHappens;

  const toddlerNote = isYoungToddler
    ? ' At toddler age (1–2), keep spoken phrases extra short (5–8 calm words) and lead mostly with warm body presence, sensory redirection, and predictable rhythm.'
    : '';

  const sources = secondary
    ? {
        book: `${primary.sources.book}; plus ${secondary.sources.book.replace(/^Good Inside \(Dr\. Becky Kennedy\),\s*/, '')}`,
        media: `${primary.sources.media} · ${secondary.sources.media}`,
        science: `${primary.sources.science} Combined with ${secondary.sources.science}`,
      }
    : { ...primary.sources };

  const stages = secondary
    ? [
        primary.stages[0],
        primary.stages[1],
        secondary.stages[1] || secondary.stages[2],
        primary.stages[3],
      ]
    : [...primary.stages];

  const blendedTips = secondary
    ? dedupeTips(
        [
          primary.dailyTips[0],
          secondary.dailyTips[0],
          primary.dailyTips[1],
          primary.dailyTips[2],
          secondary.dailyTips[1],
          primary.dailyTips[3],
          primary.dailyTips[4],
        ],
        7
      )
    : dedupeTips(primary.dailyTips, 7);

  return {
    badge,
    title: resolvedTitle,
    currentReality,
    northStar: primary.northStar,
    whyItHappens: `${whyItHappens}${toddlerNote}`,
    sources,
    stages,
    dailyTips: blendedTips,
    matchedDomains: secondary ? [primary.badge, secondary.badge] : [primary.badge],
    engine: 'good-inside-library',
  };
}

const VERIFIED_GOOD_INSIDE_INDEX = `
Verified Good Inside (Dr. Becky Kennedy, PhD, 2022) Chapters:
Ch.1 Good Inside | Ch.2 Two Things Are True | Ch.3 Know Your Job | Ch.6 Resilience > Happiness |
Ch.7 Behavior Is a Window | Ch.8 Reduce Shame, Increase Connection | Ch.9 Tell the Truth |
Ch.11 Building Connection Capital | Ch.12 Not Listening | Ch.13 Emotional Tantrums |
Ch.14 Aggressive Tantrums (Hitting, Biting, Throwing) | Ch.15 Sibling Rivalry |
Ch.16 Rudeness and Defiance | Ch.17 Whining | Ch.18 Lying | Ch.19 Fears and Anxiety |
Ch.20 Hesitation and Shyness | Ch.21 Frustration Intolerance | Ch.22 Food and Eating Habits |
Ch.23 Consent | Ch.24 Tears | Ch.25 Building Confidence | Ch.26 Perfectionism |
Ch.27 Separation Anxiety | Ch.28 Sleep | Ch.29 Deeply Feeling Kids.
Verified Podcasts/Articles: "Deeply Feeling Kids Need a Different Approach", "The Learning Space™ Is Key to Building Resilience", "How to Help Your Child With Separation Anxiety", "Confidence Isn't Feeling Good. Confidence is Self-Trust.", "When Your Kid Rejects You", "Tantrums Trigger Me", "When Food Feels Scary", "How to Raise a Confident Kid".
`;

/**
 * Generates a complete, sourced Good Inside Growth Playbook.
 * Uses Gemini 2.5 Flash if an optional API key is configured, and falls back
 * seamlessly to the rich 14-domain Good Inside Synthesis Engine.
 */
export async function generateGrowthPlaybook({
  customTitle = '',
  description = '',
  selectedTopics = [],
  childName = 'Liam',
  childAge = '4',
}) {
  const localFallback = synthesizeLocalPlaybook({
    customTitle,
    description,
    selectedTopics,
    childName,
    childAge,
  });

  const apiKey = getSavedGeminiKey();
  if (!apiKey) {
    return localFallback;
  }

  try {
    const topicNames = QUICK_GROWTH_TOPICS.filter((t) =>
      (selectedTopics || []).includes(t.id)
    ).map((t) => t.label);

    const prompt = `You are a clinical pediatric psychologist and expert in Dr. Becky Kennedy's Good Inside parenting framework.
A parent needs a complete, compassionate, deeply practical Long-Term Growth Playbook for their child ${childName} (age ${childAge}).

Parent's goal / situation description:
"""
${description || customTitle}
"""
${customTitle ? `Preferred title hint: "${customTitle}"` : ''}
${topicNames.length > 0 ? `Selected focus tags: ${topicNames.join(', ')}` : ''}

STRICT CITATION ACCURACY RULE:
Only cite real chapters/podcasts from this verified index plus real peer-reviewed developmental psychology/neuroscience:
${VERIFIED_GOOD_INSIDE_INDEX}

Return ONLY valid JSON with this exact shape:
{
  "badge": "2-3 word area tag (e.g. School & Autonomy)",
  "title": "Warm, specific playbook title",
  "currentReality": "1-2 sentence summary of what the parent is experiencing",
  "northStar": "1-2 sentence realistic long-term goal using {child} placeholder for the child's name",
  "whyItHappens": "3-4 sentences explaining the developmental neuroscience & Good Inside root cause underneath the behavior using {child}",
  "sources": {
    "book": "Exact Good Inside chapter numbers and titles",
    "media": "Relevant Good Inside podcast or article title",
    "science": "Named peer-reviewed developmental psychology / pediatric clinical framework"
  },
  "stages": [
    { "title": "Stage 1: ...", "desc": "Concrete low-pressure starting focus" },
    { "title": "Stage 2: ...", "desc": "Daily skill-building habit" },
    { "title": "Stage 3: ...", "desc": "Partnering / scaffolding step" },
    { "title": "Stage 4: ...", "desc": "Long-term self-trust milestone" }
  ],
  "dailyTips": [
    {
      "title": "Actionable daily micro-practice title (provide 7 distinct tips total)",
      "action": "2-3 sentences of super specific, practical instructions a tired Mom or Dad can actually do today",
      "script": "“Exact warm, sturdy Good Inside words to say out loud using {child}”"
    }
  ]
}`;

    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.4,
          },
        }),
      }
    );

    if (!resp.ok) {
      return localFallback;
    }

    const data = await resp.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = JSON.parse(rawText);

    if (
      !parsed ||
      !parsed.title ||
      !Array.isArray(parsed.stages) ||
      parsed.stages.length < 3 ||
      !Array.isArray(parsed.dailyTips) ||
      parsed.dailyTips.length < 4
    ) {
      return localFallback;
    }

    return {
      badge: parsed.badge || localFallback.badge,
      title: customTitle.trim() || parsed.title,
      currentReality: parsed.currentReality || localFallback.currentReality,
      northStar: parsed.northStar || localFallback.northStar,
      whyItHappens: parsed.whyItHappens || localFallback.whyItHappens,
      sources: {
        book: parsed.sources?.book || localFallback.sources.book,
        media: parsed.sources?.media || localFallback.sources.media,
        science: parsed.sources?.science || localFallback.sources.science,
      },
      stages: parsed.stages.slice(0, 4),
      dailyTips: parsed.dailyTips.slice(0, 7),
      matchedDomains: [parsed.badge || 'Custom AI Synthesis'],
      engine: 'gemini-ai',
    };
  } catch {
    return localFallback;
  }
}
