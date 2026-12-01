/**
 * Safe Harbor — Good Inside 3-Part Playbook Synthesis Engine
 *
 * Synthesizes any plain-English parenting struggle or goal into Dr. Becky Kennedy's
 * authentic 3-Part Framework:
 *   1) Mindset & The Reframe (Kid's-eye analogy + brain/body root cause + reflex to drop)
 *   2) Calm Time & Connection (Outside-the-moment mini-steps + 6–7 rotating daily reps)
 *   3) In the Moment (Exact script, sturdy boundary + 1-2-3 heat-of-the-moment mini-steps)
 *
 * Grounded in Dr. Becky's Good Inside (book & podcast) + leading child psychologists
 * of the past 5 years (Delahooke 2022, Lebowitz 2021, Pressman 2024, Gobbel 2023,
 * Doucleff 2021, Siegel & Bryson 2020, Greene 2021, Radesky, Toomey, Talwar).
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
    reframe:
      'Imagine having giant managers follow you from breakfast to bedtime telling you where to sit, when to stop your project, who to talk to, and how to put your shoes on—by 3 PM, you’d shout “NO!” before even hearing the next request just to feel like an independent human.',
    whyItHappens:
      'Strong-willed, deeply feeling kids have a fierce biological drive for self-determination. When adults direct their body or schedule for hours, an instinctive reflex called “counterwill” fires: {child} resists external control to protect his personhood. As Dr. Becky and Dr. Michaeleen Doucleff (Hunt, Gather, Parent, 2021) show, young kids fight micromanagement—yet light up when invited into high-status “helper” partnership and real choices.',
    whatToDrop:
      'Drop top-down barking orders, countdown threats (“1… 2… 3!”), and trying to argue {child} into agreeing that rules are fun.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 16: Rudeness and Defiance, Ch. 12: Not Listening, & Ch. 29: Deeply Feeling Kids',
      media: 'Good Inside Podcast: “Deeply Feeling Kids Need a Different Approach” & “How to Raise a Confident Kid”',
      science:
        'Dr. Michaeleen Doucleff, Hunt, Gather, Parent (2021 — TEAM autonomy & helper status); Dr. Ross Greene, The Explosive Child (2021 — proactive calm-time problem solving); Deci & Ryan Self-Determination Theory.',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: Daily 15-Min “{child} Is the Boss” Play',
        desc: 'Run a 15-minute child-directed play timer daily where {child} makes 100% of the rules.',
      },
      {
        title: 'Mini-Step 2: 3 Real Morning Power Choices',
        desc: 'Proactively hand {child} 3 decisions that truly matter to him before rules start.',
      },
      {
        title: 'Mini-Step 3: Recruit High-Status “Expert Helper” Roles',
        desc: 'Replace commands at home and school with specialist jobs and quiet choice pouches.',
      },
      {
        title: 'Mini-Step 4: Spot “Where Were YOU the Boss Today?”',
        desc: 'Highlight moments {child} steered his own choices at dinner or bedtime.',
      },
    ],
    inTheMoment: {
      trigger:
        'When {child} digs in, shouts “NO! Stop telling me what to do!”, or refuses a transition',
      script:
        '“You are a kid with huge ideas of your own, {child}—having grown-ups tell you what to do feels so frustrating! Safety/leaving is my job, AND you’re the Boss of how we do it: giant robot steps or backward?”',
      boundary:
        'Hold the non-negotiable calmly with zero anger while handing {child} real control over *how* his body gets there.',
      miniSteps: [
        'Drop your voice low and validate his desire for control instead of pulling rank.',
        'Swap a command for playful incompetence (“Wait, do shoes go on our EARS?!”) or a genuine two-option mechanic.',
        'If time is up, act as a calm, non-punitive “Sturdy Pilot”: “I’m going to warmly help your body to the car now.”',
      ],
    },
    dailyTips: [
      {
        title: 'Run a 15-Minute “{child} Is the Boss” Timer Daily',
        action:
          'Set a timer once a day where {child} directs 100% of play—where you sit, what tower to build, and what silly voice you use. Filling autonomy proactively cuts daytime defiance dramatically.',
        script:
          '“For the next 15 minutes, YOU are the total Boss of Mom/Dad! Tell me my first job.”',
      },
      {
        title: 'Recruit Status (“I Need an Expert”) Instead of Commands',
        action:
          'Dr. Doucleff’s cross-cultural research (Hunt, Gather, Parent, 2021) shows preschoolers cooperate eagerly when treated as capable contributors rather than subordinates.',
        script:
          '“Hmm, we have a tricky mission—we need someone strong enough to test which sneakers run faster to the gate. Can you be Chief Shoe Tester?”',
      },
      {
        title: 'Validate “Too Many Bosses” Without Arguing',
        action:
          'When {child} complains about teachers or house rules, agreeing out loud that rules feel tiring melts counterwill immediately.',
        script:
          '“You’re right—following grown-up rules for hours is hard work for a kid with big plans! You don’t have to love every rule.”',
      },
      {
        title: 'Give Two Real Choices Inside Every Firm Boundary',
        action:
          'Never offer a fake choice (“Ready to leave?”). Keep the boundary rock-steady while giving real choice over mechanics.',
        script:
          '“Parking lot rule is holding hands—do you want to squeeze two fingers or my thumb? Hop like a kangaroo or tiptoe?”',
      },
      {
        title: 'Partner With Teachers on Classroom Job & Nap Pouch',
        action:
          'If school feels overly controlled, ask teachers for a daily helper job (Line Leader, Book Inspector) and a quiet non-sleeper choice pouch after 15 minutes on his nap mat.',
        script:
          '“Your teacher and I set up a special quiet choice pouch for your nap mat so YOU decide which calm activity to hold.”',
      },
      {
        title: 'Use Playful Incompetence to Flip Status',
        action:
          'Pretending you forgot a routine hands {child} the high-status joy of correcting you.',
        script:
          '“Wait a second… does pajama shirt go on our LEGS?! No way—show silly Dad!”',
      },
      {
        title: 'Ask “What Did YOU Decide Today?” at Dinner',
        action:
          'Train {child}’s brain to notice pockets of agency rather than only remembering adult rules.',
        script:
          '“Tell me one thing YOU chose all by yourself today, {child}—what to build or which color to grab!”',
      },
    ],
  },

  // ── 2. SCHOOL RESISTANCE, DROP-OFF & SEPARATION ─────────────
  {
    id: 'school',
    topicId: 'school',
    badge: 'School & Separation',
    defaultTitle: 'School Confidence, Drop-Off Safety & Pickup Refueling',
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
    reframe:
      'Imagine being dropped off for 6 hours at a loud convention of strangers where you aren’t allowed to text your partner, you barely eat lunch, and you hold back tears all afternoon—then the moment your partner picks you up, your whole body finally collapses because you’re safe.',
    whyItHappens:
      'Preschool asks a young child to separate from his attachment anchors, navigate noisy peers, and mask big emotions for hours. Clinging at drop-off is attachment alarm (Dr. Becky Ch. 27), and exploding right after saying “good day” at pickup is After-School Restraint Collapse (Robyn Gobbel, 2023)—proof that you are his Safe Harbor (Siegel & Bryson, 2020).',
    whatToDrop:
      'Drop lingering nervously at the classroom doorway AND drop asking 20 questions (“How was school? What did you eat?”) during the first 30 minutes after pickup.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 27: Separation Anxiety, Ch. 20: Hesitation & Shyness, & Ch. 11: Connection Capital',
      media: 'Good Inside Podcast: “Back to School Anxiety”, “Let’s Talk Back-to-School”, & “Monica and Adam Mosseri on Managing Separation Anxiety”',
      science:
        'Robyn Gobbel, Raising Kids with Big, Baffling Behaviors (2023 — post-school collapse); Siegel & Bryson, The Power of Showing Up (2020 — Safe, Seen, Soothed, Secure); Gordon Neufeld Attachment Bridging.',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: Tangible “Wrist Heart Hug Button” Tether',
        desc: 'Draw matching hearts on both wrists each morning so {child} can press a hug to you anytime.',
      },
      {
        title: 'Mini-Step 2: 20-Second Predictable Doorway Ritual',
        desc: 'Use the exact same confident 3-step goodbye + bridge to tonight’s reunion plan.',
      },
      {
        title: 'Mini-Step 3: Silent, Snack-First Pickup Protocol',
        desc: 'Hand over safe food before buckling into the car and keep 30 minutes question-free.',
      },
      {
        title: 'Mini-Step 4: One Safe Peer Playdate Outside School',
        desc: 'Turn a room of 15 strangers into 1 familiar playground buddy right beside Mom/Dad.',
      },
    ],
    inTheMoment: {
      trigger:
        'At morning drop-off tears/clinging OR during the 4 PM post-school restraint collapse',
      script:
        '“Two things are true, {child}: part of you really wants to stay cozy with me, AND your sturdy body is safe with your teacher until I’m right back after snack—press your wrist heart whenever you miss me!”',
      boundary:
        'Project calm 100% certainty at the door (hesitating signals danger to his amygdala), and greet post-school meltdowns with food + quiet warmth instead of lectures.',
      miniSteps: [
        'At drop-off: Validate the wish to stay home + point past separation to your exact afternoon reunion ritual.',
        'Do your 20-second physical goodbye (squeeze + secret high-five + warm handoff to teacher) and walk out steadily.',
        'At pickup: Greet with a smile, hand safe food immediately, and ask ZERO school questions for 30 minutes.',
      ],
    },
    dailyTips: [
      {
        title: 'Draw Matching “Wrist Hug Buttons” Before Leaving Home',
        action:
          'Draw a small heart on {child}’s wrist and a matching heart on yours so he has a physical tether during quiet nap time.',
        script:
          '“Whenever school feels long or you miss me on your nap mat, press your heart button—it zaps a hug straight to mine!”',
      },
      {
        title: 'Bridge Directly to Your *Next* Concrete Reunion Moment',
        action:
          'On the Good Inside podcast, Dr. Becky teaches bridging *past* separation by naming the exact first thing you’ll do together at pickup.',
        script:
          '“Right when I pick you up today, are we eating pretzels or strawberries on the couch first? Hold onto that plan for me!”',
      },
      {
        title: 'Keep the Classroom Doorway Goodbye Brief & Sturdy',
        action:
          'Lingering for “one more hug” five times accidentally tells {child}’s nervous system that you aren’t sure he’s safe.',
        script:
          '“Big bear squeeze, dinosaur high-five, heart button charged! Ms. Sarah has you safe—see you right after snack.”',
      },
      {
        title: 'Feed First, Zero Questions at Pickup',
        action:
          'Low blood sugar + 6 hours of masking equals instant overwhelm. Hand over safe food before buckling and let him rest.',
        script:
          '“So happy to see your face, {child}! Here’s your snack box—zero talking needed, just munch and relax.”',
      },
      {
        title: 'Validate “I Don’t Want to Go” Without Pep-Talking',
        action:
          'Skip selling school; let both feelings coexist safely.',
        script:
          '“Part of you really wishes today were Saturday at home with Mom and Dad—makes total sense! And I’m right with you while we get ready.”',
      },
      {
        title: 'Shrink “Scary Classmates” to ONE Park Meetup',
        action:
          'Ask his teacher which classmate has a gentle vibe and meet at a playground for 25 minutes with parents right there.',
        script:
          '“Walking into 15 kids feels loud. Let’s just hang out with one buddy at our park beside Mom and Dad.”',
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
      'crib',
      'pacifier',
      'sleepy',
      'tuck in',
    ],
    northStar:
      '{child} winds down through a predictable, connected bedtime rhythm and rests safely knowing Mom & Dad remain close all night.',
    reframe:
      'Imagine everyone you love having a cozy party in the living room while locking you alone inside a pitch-black room with zero distractions and telling you, “Just lie completely still for 11 hours—don’t call out!” Nighttime isn’t defiance; to a young child, sleep is the longest separation of the day.',
    whyItHappens:
      'In Dr. Becky’s podcast “Sleep Struggles Are Separation Struggles” and Ch. 28, she explains that bedtime pits opposite needs against each other: exhausted parents crave solo space right when tired kids crave peak attachment safety. Stalling (“one more water!”) or popping out of bed is an overtired cortisol + separation spike.',
    whatToDrop:
      'Drop threatening to close the door or begging {child} to “just stay in bed!”—flip the script so HE waits cozily for YOUR scheduled check-ins.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 28: Sleep & Ch. 27: Separation Anxiety',
      media: 'Good Inside Podcast: “Sleep Struggles Are Separation Struggles”',
      science:
        'Dr. Jodi Mindell & Judith Owens, Pediatric Behavioral Sleep Medicine (Bedtime Pass & scheduled check-in fading); Dr. Mona Delahooke, Brain-Body Parenting (2022 — sensory down-regulation before sleep).',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: 4-Picture Visual Bedtime Chart + Silly Squishes',
        desc: 'Discharge second-wind physical energy with blanket burrito squishes, guided by a visual chart.',
      },
      {
        title: 'Mini-Step 2: Official Under-Pillow “Bedtime Pass”',
        desc: 'Give 1 tangible pass good for one free pop-out or extra hug so {child} feels in control.',
      },
      {
        title: 'Mini-Step 3: Proactive “2-Minute Check-In” Bridge',
        desc: 'Promise you will peek back in after 2 minutes—waiting for you turns off hallway chasing.',
      },
      {
        title: 'Mini-Step 4: Overnight Tangible Tether + Calm Walk-Backs',
        desc: 'Leave Mom/Dad’s t-shirt or family photo beside the pillow and keep late walk-backs loving but boring.',
      },
    ],
    inTheMoment: {
      trigger:
        'When lights go out and {child} stalls, cries, or keeps popping out of his bedroom into the hallway',
      script:
        '“Your job is resting your head on your cozy pillow—MY job is coming back to peek on you in two minutes! Stay tucked in so you’re ready when I peek.”',
      boundary:
        '1 free request with the Bedtime Pass; any extra pop-outs get a warm, boring, 8-word walk straight back to bed with zero negotiations.',
      miniSteps: [
        'At lights-out, volunteer the first check-in *before* {child} has to chase you (“I’ll peek in 2 minutes!”).',
        'Actually peek in 90–120 seconds later with a soft whisper (“Just checking on my favorite kid—back in 4 minutes!”).',
        'If he pops out after using his pass, keep lights dim and say one warm, boring line while walking him back.',
      ],
    },
    dailyTips: [
      {
        title: 'Use the Proactive “I’ll Come Check on You” Bridge',
        action:
          'Chasing Mom/Dad into the hall happens when goodbyes feel final. Promising brief proactive peeks (2 mins → 5 mins → 10 mins) lets {child} fall asleep safely waiting.',
        script:
          '“Stay super cozy under your blanket—I’m going to load 3 dishes and come right back to peek on you in two minutes!”',
      },
      {
        title: 'Make a Tangible “Bedtime Pass” Card Together',
        action:
          'Pediatric sleep trials show giving a 3–5-year-old ONE physical pass under their pillow cuts curtain calls by 70% because they stop panicking about feeling trapped.',
        script:
          '“Here’s your official Bedtime Pass! Trade it for one extra hug or sip of water, OR keep it under your pillow till morning.”',
      },
      {
        title: 'Roll a Cozy “{child}-Burrito” Before Books (Sensory Reset)',
        action:
          'Dr. Mona Delahooke (2022) highlights deep-pressure proprioception to calm 7:30 PM hyperactivity. Roll {child} snugly in a blanket and press “toppings” gently onto arms and legs.',
        script:
          '“Time to squish our cozy {child}-burrito so your muscles feel heavy and ready for books!”',
      },
      {
        title: 'Let the 4-Box Visual Chart Be the Boss',
        action:
          'Draw Bath/PJs → Brush → 2 Books → Hug & Check-In so the chart calls the next step instead of Mom/Dad nagging.',
        script:
          '“Teeth are sparkly! Check our bedtime map—what does box #3 say?”',
      },
      {
        title: 'Leave a Scent/Photo “Overnight Tether” in Bed',
        action:
          'Slip a worn Mom/Dad t-shirt over a small pillow or tuck “three extra hugs” into his stuffed animal’s paw.',
        script:
          '“I’m pressing three backup hugs right into Bear’s paw in case you wake up at night.”',
      },
      {
        title: 'Validate Nighttime Shadow Worries With Sturdy Protection',
        action:
          'Never dismiss fears (“Monsters aren’t real, go to sleep”). Pair empathy with adult protection.',
        script:
          '“Dark shadows can make imaginations feel spooky! Mom and Dad check every lock—our house is 100% safe, and I’m right down the hall.”',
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
      '{child} trusts his irreplaceable spot with Mom & Dad, expresses sibling frustration in words, and feels proud alongside his younger sibling.',
    reframe:
      'Dr. Becky’s classic reframe: Imagine your spouse walking through the front door with a brand-new second spouse in their arms saying, “Look how adorable he is! You’re going to love sharing your favorite stuff and watching me hold him all evening!”—and then getting mad at you whenever you look jealous.',
    whyItHappens:
      'Pushing, grabbing toys from a baby/toddler, or suddenly acting like a baby isn’t a “mean” streak—it’s attachment scarcity alarm. When {child} gets scolded as “the big kid who should know better,” shame convinces him the baby replaced him, fueling *more* roughness.',
    whatToDrop:
      'Drop saying “You’re the big brother, you know better!” or forcing 24/7 toy sharing—never cast {child} as the villain and the baby as the victim.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 15: Sibling Rivalry, Ch. 11: Building Connection Capital, & Ch. 8: Reduce Shame',
      media: 'Good Inside Podcast: “Sibling Rivalry” & Article: “What is the 7-7-7 Rule in Parenting?”',
      science:
        'Dr. Aliza Pressman, The 5 Principles of Parenting (2024 — non-comparative relationship deposits); Siegel & Bryson, The Power of Showing Up (2020); Faber & Mazlish, Siblings Without Rivalry.',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: Daily 10-Min Named “Just-{child} Time”',
        desc: 'Give 10 phone-free, baby-free minutes every single day and label it out loud by his name.',
      },
      {
        title: 'Mini-Step 2: Create a “VIP Big-Kid Toy Shelf”',
        desc: 'Give {child} a safe tray/shelf out of toddler reach for special builds so sharing isn’t forced nonstop.',
      },
      {
        title: 'Mini-Step 3: Normalize “Little Brothers Are Annoying!”',
        desc: 'Make complaining in words 100% welcome so jealousy doesn’t leak out through hands.',
      },
      {
        title: 'Mini-Step 4: Let {child} Overhear Baby Waiting for Him',
        desc: 'Once a day when safe, tell the baby out loud to wait 30 seconds while you finish helping {child}.',
      },
    ],
    inTheMoment: {
      trigger:
        'When {child} shoves, grabs a toy away from his younger sibling, or gets too rough',
      script:
        '“I won’t let anyone get pushed. Looks like two kids having a really hard moment right now—{child}, it’s so frustrating when little hands grab your tower! Let’s move your special build up safe.”',
      boundary:
        'Calmly place your body between them to keep the baby 100% physically safe—with zero villainizing lectures.',
      miniSteps: [
        'Block gently with your body first and keep your voice steady (big parental gasps wire sibling moments with panic).',
        'Tend briefly to both kids (“Keeping every body safe—two kids needing help”) instead of only rescuing the baby while glaring at {child}.',
        'Later when calm, give {child} permission to vent: “Sometimes having a baby brother around your toys is SO annoying!”',
      ],
    },
    dailyTips: [
      {
        title: 'Label 10 Minutes of “100% Just-{child} Time” Daily',
        action:
          'Dr. Becky teaches that naming special time before and after (“Nobody else gets Dad for 10 minutes!”) multiplies its attachment impact.',
        script:
          '“Phone is away, little brother is with Mom—for the next 10 minutes this is 100% {child} Time! You pick the game.”',
      },
      {
        title: 'Tell the Baby to Wait Out Loud Once a Day',
        action:
          'Older siblings hear “Hold on, I’m changing/feeding the baby” 30 times a day. Flip it once daily when the baby is safe so {child} hears he still comes first too.',
        script:
          '“Hold on one minute, baby brother—right now I’m finishing listening to {child}’s super important story!”',
      },
      {
        title: 'Give Permission to Dislike Having a Sibling Sometimes',
        action:
          'Insisting “You love your brother!” drives jealousy underground. Validating annoyance drains the urge to poke.',
        script:
          '“Little brothers who drool on Magna-Tiles are SO annoying sometimes! You’re allowed to wish you had us all to yourself right now.”',
      },
      {
        title: 'Set Up a “VIP Big-Kid Zone” Off-Limits to Toddler Hands',
        action:
          'Protect {child}’s intricate Lego/train builds on a higher table or gated mat so he doesn’t live on constant defense.',
        script:
          '“Your special builds stay safe on {child}’s VIP table! Want to pick one decoy block to hand brother if he toddles over?”',
      },
      {
        title: 'Lean Into “Baby Regression” Playfully for 90 Seconds',
        action:
          'If {child} crawls or asks to be carried like a baby, skip “You’re 4 now!” Scoop him up and baby him warmly—it proves tenderness isn’t just for babies.',
        script:
          '“Ooh, where did my cozy little {child}-baby come from?! Come get rocked in my arms!”',
      },
      {
        title: 'Spotlight How Much the Baby Adores {child}',
        action:
          'Build genuine warmth by narrating moments the younger sibling watches or laughs at {child}.',
        script:
          '“Look at his eyes following you—nobody in this whole house makes him belly-laugh like {child}!”',
      },
    ],
  },

  // ── 5. PARENT PREFERENCE ("ONLY MOM!" / "GO AWAY DAD!") ─────
  {
    id: 'parent_pref',
    topicId: 'parent_pref',
    badge: 'Parent Preference',
    defaultTitle: 'Easing “Only Mom / Only Dad” Battles With Sturdy Warmth',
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
      '{child} feels safe expressing longing for one parent while experiencing the non-preferred parent as an unshakeable, warm Safe Harbor.',
    reframe:
      'When a 4-year-old screams “Go away Dad, ONLY MOMMY!”, he isn’t writing a performance review of your love—he’s testing an anxious question: “Are you sturdy enough to stay on my side even when I’m mad and missing Mom?”',
    whyItHappens:
      'Under stress or tiredness, young brains default to a primary sensory comfort anchor (Bowlby’s attachment hierarchy). If the rejected parent retreats hurt or snaps back, {child} subconsciously concludes “Whoa, my big feelings broke Dad—good thing I clung to Mom!” Staying warm and unoffended builds deep bilateral security.',
    whatToDrop:
      'Drop taking “Go away!” personally, guilt-tripping (“That hurts Daddy’s feelings”), or having the preferred parent rush back in to rescue.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 24: Tears, Ch. 2: Two Things Are True, & Ch. 3: Know Your Job',
      media: 'Good Inside Podcast: “When Your Kid Rejects You”',
      science:
        'Siegel & Bryson, The Power of Showing Up (2020 — co-regulation & Safe Harbor across caregivers); Dr. Aliza Pressman, The 5 Principles of Parenting (2024); Bowlby Attachment Hierarchy.',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: Visual Mom-Night / Dad-Night Calendar',
        desc: 'Draw sun/moon turns on paper so the schedule—not {child}’s tears—decides whose turn it is.',
      },
      {
        title: 'Mini-Step 2: Clean, Confident Handoffs (Zero Hovering)',
        desc: 'Preferred parent gives a warm kiss, expresses 100% trust in the other parent, and steps out cleanly.',
      },
      {
        title: 'Mini-Step 3: One Exclusive “Only With Me” Fun Ritual',
        desc: 'Create a 5-minute zero-chore tradition (flashlight ceiling dinosaurs, donut run, secret handshake) unique to Parent B.',
      },
      {
        title: 'Mini-Step 4: Join the Longing Warmly (“Miss Her Together”)',
        desc: 'Talk fondly or draw a surprise note for the other parent instead of competing.',
      },
    ],
    inTheMoment: {
      trigger:
        'When {child} yells “No, go away! I ONLY want Mommy/Daddy!” during bedtime, bath, or comfort',
      script:
        '“You really, really wanted Mommy to do bedtime tonight—it feels so hard when it’s Daddy’s night! You’re allowed to be mad at me, and I’m staying right here to keep you cozy.”',
      boundary:
        'Hold the parent turn steadily (swapping out teaches screaming works) while respecting physical space if he doesn’t want a hug yet.',
      miniSteps: [
        'Remind yourself silently: “This is longing + testing sturdiness, not rejection of me.”',
        'If he yells “Don’t touch me!”, scoot back 3 feet warmly: “I’ll sit right here by the door to give your body space—my arms are open whenever you’re ready.”',
        'Bridge playfully: “Let’s draw a silly surprise picture to put by Mommy’s coffee mug for morning!”',
      ],
    },
    dailyTips: [
      {
        title: 'Absorb “Go Away!” With Unoffended Warmth',
        action:
          'Staying calm when pushed away proves to {child}’s nervous system that you are just as safe a harbor for hard feelings.',
        script:
          '“Wishing for Mommy makes total sense! Tonight is Daddy’s tuck-in, and I can handle all your mad feelings right beside you.”',
      },
      {
        title: 'Preferred Parent: Exit Cleanly With 100% Trust',
        action:
          'Hovering outside the door signals anxiety. Smile warmly, state confidence in your partner, and leave the room.',
        script:
          '“Love you tons, {child}! Dad has got you 100% safe tonight—can’t wait to see you at breakfast!”',
      },
      {
        title: 'Build One Silly Zero-Chore Ritual Unique to Parent B',
        action:
          'Don’t only interact around rules (teeth, car seat). Own one irresistible 5-minute game nobody else does.',
        script:
          '“Ready for our secret ceiling-flashlight monster chase before books?”',
      },
      {
        title: 'Join {child}’s Team (“Let’s Surprise Mom!”)',
        action:
          'Instead of saying “Mom is busy,” celebrate how great Mom is and conspire together on a funny note.',
        script:
          '“Mommy gives the best squeezes, doesn’t she? Let’s hide a paper heart in her shoe for morning!”',
      },
      {
        title: 'Let a Visual Turn Chart Call the Shots',
        action:
          'Predictability removes nightly negotiation.',
        script:
          '“Check our kitchen calendar—tonight has Dad’s dinosaur sticker, and tomorrow night has Mom’s star!”',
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
      'i cant do it',
      "can't do it",
      'rips paper',
      'tower falls',
      'resilience',
    ],
    northStar:
      '{child} tolerates the “wobbly” feeling of not getting something right away, stays in games even when behind, and trusts himself through mistakes.',
    reframe:
      'Imagine believing deep down that smart, lovable people do everything effortlessly on Try #1—so every time your block tower tips over or you fall behind in Candy Land, a loud alarm in your chest screams, “Everyone can see I’m a failure—abort immediately!”',
    whyItHappens:
      'Dr. Becky defines “The Learning Space” as the uncomfortable squiggle between Not Knowing and Knowing. Kids with perfectionist wiring experience normal learning friction as acute shame. As Dr. Becky’s podcast “Confidence is Self-Trust” and Carol Dweck’s mindset research show, rushing to fix their tower or letting them win every game accidentally confirms mistakes are emergencies.',
    whatToDrop:
      'Drop rushing in within 2 seconds to fix stuck zippers/Legos AND drop lecturing “It’s just a game, be a good sport!” during a sore-losing meltdown.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 21: Frustration Intolerance, Ch. 25: Building Confidence, & Ch. 26: Perfectionism',
      media: 'Good Inside Podcast: “Confidence Isn’t Feeling Good. Confidence is Self-Trust.” & Article: “The Learning Space™”',
      science:
        'Carol Dweck, Growth Mindset & Process Praise research; Dr. Aliza Pressman, The 5 Principles of Parenting (2024 — productive struggle & reflection).',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: Draw the “Squiggly Learning Space” Map',
        desc: 'Draw Not Knowing → Messy Squiggle → Knowing so {child} has a name for that tight frustrated feeling.',
      },
      {
        title: 'Mini-Step 2: Model Adult Goofy Mistakes Out Loud Daily',
        desc: 'Let {child} watch Mom & Dad mess up small things and shrug warmly without shame.',
      },
      {
        title: 'Mini-Step 3: Practice Micro-Losses With 30-Second Games',
        desc: 'Play Rock-Paper-Scissors or coin-flips (not 25-minute board games) so losing feels brief and survivable.',
      },
      {
        title: 'Mini-Step 4: Praise Staying in the Squiggle (Never “So Smart!”)',
        desc: 'Celebrate taking a breath when stuck rather than effortless outcomes.',
      },
    ],
    inTheMoment: {
      trigger:
        'When {child} yells “I’m bad at this!”, rips his drawing, or flips the game board when losing',
      script:
        '“Ugh, losing / watching your tower fall feels SO frustrating, {child}! You’re not bad at this—you’re right in the middle of the wobbly Learning Space. Let’s take a bummer breath together.”',
      boundary:
        'Block throwing pieces calmly (“Pieces stay on the rug”), pause 5 seconds before rescuing a tricky task, and validate the sting of losing without changing the rules.',
      miniSteps: [
        'Pause 5 full seconds before fixing his stuck block/zipper—say “Ooh, that piece is tricky!” first.',
        'Offer tiny scaffolding (“Want me to steady the bottom while YOU push the top?”) instead of taking over.',
        'If a game melts down, validate how hard losing stings without lecturing about sportsmanship.',
      ],
    },
    dailyTips: [
      {
        title: 'Pause 5 Seconds Before Rescuing (“Hmm, Tricky Piece!”)',
        action:
          'Fixing things instantly tells {child} you don’t think he can survive frustration. Validate first, then offer 10% help.',
        script:
          '“Ugh, that Lego keeps popping off—so annoying! Want me to hold the base steady while you press the top?”',
      },
      {
        title: 'Narrate Mom & Dad Making Calm Mistakes Daily',
        action:
          'Kids soften perfectionism by watching their heroes fumble without self-attack.',
        script:
          '“Oops, I burned that pancake edge a little! Oh well, I’m in my pancake Learning Space—grabbing the spatula!”',
      },
      {
        title: 'Build Losing Stamina With 30-Second Games',
        action:
          'Long board games raise the stakes too high. Play 5 fast rounds of Rock-Paper-Scissors where wins and losses pass in seconds.',
        script:
          '“Aw man, Dad lost round one—bummer for me, awesome for you! Ready for round two?”',
      },
      {
        title: 'Rehearse the “Dramatic Bummer Breath” *Before* Playing',
        action:
          'Before starting any game, playfully practice what both of you will do when someone loses.',
        script:
          '“Before we deal—one of us will win and one of us will feel super bummed! Show me our dramatic ‘Aw man!’ breath first.”',
      },
      {
        title: 'Point to the “Learning Space” Whenever He Says “I Can’t”',
        action:
          'Reframe frustration sensations as brain-growing signals rather than stop signs.',
        script:
          '“Feeling frustrated doesn’t mean you can’t do it—it means your brain is right in the Learning Space building new wires!”',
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
    reframe:
      'Think of {child}’s attachment system like a phone battery at 4%: when you try to give half-attention while checking emails or stirring pasta, the charger keeps unplugging at 5% so the low-battery alarm (whining) beeps nonstop. Plugging in at 100% for 7 focused minutes charges him enough to actually play solo.',
    whyItHappens:
      'Dr. Becky (Ch. 17 & Ch. 11) pairs whining with Bowlby’s Dependency Paradox: young kids only launch into independent exploration *after* experiencing concentrated, distraction-free closeness—never after being shooed away.',
    whatToDrop:
      'Drop snapping “Stop whining / use your big-kid voice!” AND drop interrupting {child} with praise whenever he finally plays quietly.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 17: Whining & Ch. 11: Building Connection Capital',
      media: 'Good Inside Podcast: “Whining” & Article: “How to Encourage Independent Play”',
      science:
        'John Bowlby’s Dependency Paradox (Secure Base exploration); Dr. Aliza Pressman, The 5 Principles of Parenting (2024 — productive boredom & presence).',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: “Fill First, Then Launch” (7 Mins 100% Floor Play)',
        desc: 'Give 7 phone-free minutes on the rug BEFORE starting dinner or chores.',
      },
      {
        title: 'Mini-Step 2: Exit With a “Cliffhanger Play Mission”',
        desc: 'Leave {child} mid-story (“Build the bridge tall before I check in 6 minutes!”) instead of abruptly walking off.',
      },
      {
        title: 'Mini-Step 3: Low-Clutter “2-Item Play Invitation” Tray',
        desc: 'Set out 2 unexpected items (painter’s tape road + cars) rather than overwhelming giant toy bins.',
      },
      {
        title: 'Mini-Step 4: Stretch Solo Windows (6 → 12 → 20 Mins)',
        desc: 'Protect quiet play flow—never break concentration from across the room.',
      },
    ],
    inTheMoment: {
      trigger:
        'When {child} tugs your leg whining “Pllleeease play with meeee, I’m boooored!” while you’re cooking',
      script:
        '“Ooh, your voice came out all stretchy because you really want Mom/Dad right now! Tell me in your strong {child} voice, and in 4 minutes when this timer chimes I’m coming to inspect your giant garage!”',
      boundary:
        'Finish your 5-minute kitchen task calmly while giving {child} a concrete countdown + playful mission bridge.',
      miniSteps: [
        'Touch {child}’s shoulder warmly for 3 seconds (physical contact lowers whining volume faster than words across a room).',
        'Playfully invite a voice redo (“Let’s find your strong regular voice!”) without scolding.',
        'Hand a mini cliffhanger (“See if you can line up 5 blue cars before my pasta timer beeps!”).',
      ],
    },
    dailyTips: [
      {
        title: 'Do a 7-Minute “100% Floor Fill-Up” Before Cooking Dinner',
        action:
          '7 minutes of undivided floor play upfront saves 40 minutes of leg-clinging battles.',
        script:
          '“Before I start dinner, I want 7 whole minutes of playing Magna-Tiles with JUST {child}—phone away!”',
      },
      {
        title: 'Exit Using a “Cliffhanger Mission” + Visual Timer',
        action:
          'Young kids freeze at “Go play by yourself,” but launch easily into finishing a story mission.',
        script:
          '“Whoa, these dinosaurs need a tall wall before the volcano! I have to chop veggies for 6 minutes—see how high you can build before I come look!”',
      },
      {
        title: 'Welcome “I’m Bored!” Warmly Without Becoming Cruise Director',
        action:
          'Dr. Aliza Pressman (2024) notes imagination turns on 3 minutes *after* boredom—don’t rush to list 10 toy ideas.',
        script:
          '“Feeling bored is tricky! I trust your awesome brain—let’s see what game {child} invents.”',
      },
      {
        title: 'Play “Let’s Find Your Strong Voice” Instead of Scolding',
        action:
          'Tap your ear playfully and help {child} practice asking without shame.',
        script:
          '“Ooh, my ears love your strong {child} voice! Try saying: ‘Mom, help open this cup please.’”',
      },
      {
        title: 'Never Interrupt Focused Solo Play With Praise',
        action:
          'Calling out “Good job playing alone!” snaps {child} out of deep concentration.',
        script:
          '“(Smile quietly and let the independent play muscle stretch uninterrupted.)”',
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
    reframe:
      'Imagine someone twice your size grabbing your face while you’re tired to scrub stinging mint foam across your gums—or shoving stiff socks over sensitive toes while barking “Hurry up, we’re late!” Your body would twist away instinctively.',
    whyItHappens:
      'Teeth, hair-rinsing, and getting dressed collide sensory sensitivity (Dr. Mona Delahooke, 2022) with bodily autonomy (Dr. Becky Ch. 23). Stern countdowns trigger fight-or-flight, while sensory swaps + 60 seconds of goofy status-reversal play unlock instant giggles and open mouths.',
    whatToDrop:
      'Drop pinning/wrestling {child} in anger or repeating “Put your shoes on” 12 times from across the room.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 12: Not Listening, Ch. 23: Consent, & Ch. 3: Know Your Job',
      media: 'Good Inside Podcast: “Tantrums Trigger Me” & Good Inside Routine Guides',
      science:
        'Dr. Mona Delahooke, Brain-Body Parenting (2022 — sensory/tactile triggers in routines); Lawrence Cohen, PhD, Playful Parenting (status-reversal attachment play).',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: Audit Hidden Sensory Triggers Together',
        desc: 'Swap burning mint toothpaste for mild strawberry/unflavored, seamless socks, or a dry “astronaut visor” washcloth for hair rinsing.',
      },
      {
        title: 'Mini-Step 2: Lay Out 2 Pre-Approved Outfits at Night',
        desc: 'Let {child} pick tomorrow’s clothes when calm after dinner so mornings have zero debate.',
      },
      {
        title: 'Mini-Step 3: “{child} Starts, Parent Polishes” Rule',
        desc: 'Honor consent by letting {child} brush/wash first, followed by a predictable 15-second parent finish.',
      },
      {
        title: 'Mini-Step 4: Goofy “Talking Clothes / Critter Hunt” Play',
        desc: 'Use silly voices instead of stern lectures during tired transitions.',
      },
    ],
    inTheMoment: {
      trigger:
        'When {child} clamps his mouth shut at toothbrushing, runs from clothes, or arches at the car seat',
      script:
        '“WAIT A SECOND—is that a tiny pretzel T-Rex hiding behind your back molar?! Open wide quick, don’t let him build a camp back there!”',
      boundary:
        'Health and safety (teeth, car seat) are firm parent jobs—lead with 60 seconds of playfulness first, and if time runs out, assist calmly with zero anger.',
      miniSteps: [
        'Flip instantly into goofy pretend play (talking socks, hunting lunch critters in teeth) before repeating a command.',
        'Offer partnership: “You brush first for 10 seconds, then I do my 10-second dentist sparkle check!”',
        'If you must leave immediately, narrate respectful physical help: “Car safety is my job—I’m calmly helping your body buckle now.”',
      ],
    },
    dailyTips: [
      {
        title: 'Hunt “Lunch Animals” Hiding Behind Back Teeth',
        action:
          'Act shocked spotting whatever {child} actually ate today hiding behind a tooth—curiosity and giggles open jaws effortlessly.',
        script:
          '“Hold on—I think I see a tiny rice ninja hiding on the top left! Quick, open wide so we can sweep him out!”',
      },
      {
        title: 'Use “{child} First, 15-Second Parent Polish”',
        action:
          'Giving {child} the first turn satisfies autonomy; counting a predictable 15-second finish honors consent.',
        script:
          '“You do Boss-Brushing first, then Mom/Dad counts a 10-second polish—normal numbers or rocket countdown?”',
      },
      {
        title: 'Make Shirts & Socks “Confused” With Goofy Voices',
        action:
          'Pretending a shirt forgot how human bodies work turns morning resistance into laughter.',
        script:
          '“(Shirt voice:) ‘Excuse me {child}, do feet go inside my sleeves?! Help, I’m lost!’”',
      },
      {
        title: 'Use the “Dry Astronaut Visor” for Hair Washing',
        action:
          'Water near eyes triggers panic in sensitive kids. Let {child} press a thick dry folded washcloth over his own eyes while looking at a ceiling sticker for a 3-second pour.',
        script:
          '“Press your dry astronaut visor tight! Look up at the star on the ceiling for 3… 2… 1—all done!”',
      },
      {
        title: 'Pick Tomorrow’s Outfit the Night Before',
        action:
          'Move clothing decisions out of rushed mornings.',
        script:
          '“Let’s set up tomorrow’s launchpad chair—stripes or dinosaur hoodie for morning?”',
      },
    ],
  },

  // ── 9. POTTY CONFIDENCE, WITHHOLDING & BATHROOM BATTLES ─────
  {
    id: 'potty',
    topicId: 'potty',
    badge: 'Potty & Body Trust',
    defaultTitle: 'Zero-Pressure Potty Confidence & Body Ownership',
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
    reframe:
      'Imagine someone interrupting your favorite movie every 25 minutes asking, “Do you need to pee? Are you sure? Go sit and try right now!”—you’d cross your arms and say “NO!” even while crossing your legs.',
    whyItHappens:
      'Pee and poop belong 100% inside {child}’s body. Over-prompting, bribing, or sighing at accidents triggers counterwill plus physical pelvic-floor clenching (Dr. Becky Ch. 23 & pediatric GI science). Handing body ownership back to {child} relaxes both mind and muscles.',
    whatToDrop:
      'Drop asking “Do you have to go potty?” 15 times a day AND drop every trace of disappointment or lecturing when accidents happen.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 23: Consent, Ch. 8: Reduce Shame, & Ch. 3: Know Your Job',
      media: 'Good Inside Potty Learning Guide & Podcast',
      science:
        'Dr. Mona Delahooke, Brain-Body Parenting (2022 — interoceptive body signals); Pediatric GI & OT Pelvic-Floor Mechanics (footstool + diaphragmatic blowing).',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: Declare a Prompting Ceasefire (Anchor Transitions Only)',
        desc: 'Stop random reminders; build bathroom stops strictly into natural transitions (wake-up, leaving house, bedtime).',
      },
      {
        title: 'Mini-Step 2: Sturdy Footstool + Bubble/Pinwheel Basket',
        desc: 'Keep knees above hips and use blowing games to automatically relax pelvic-floor muscles.',
      },
      {
        title: 'Mini-Step 3: VIP “Toy Pause Mat” Outside the Bathroom',
        desc: 'Eliminate FOMO by parking {child}’s toy on an untouchable VIP spot while he pit-stops.',
      },
      {
        title: 'Mini-Step 4: 100% Neutral Accident Teamwork',
        desc: 'Treat wet pants as matter-of-factly as spilled water on a counter.',
      },
    ],
    inTheMoment: {
      trigger:
        'When {child} is clearly doing the “potty dance” while yelling “I DON’T HAVE TO GO!” or right after an accident',
      script:
        '“{child}, your pee and poop belong to YOUR body—only you can feel that tummy signal! Your train stays 100% safe right here on the Pause Mat whenever your body wants a quick pit-stop.”',
      boundary:
        'At non-negotiable departure times (“Everyone pit-stops before the highway”), keep it brief and playful; during free play, drop power struggles.',
      miniSteps: [
        'Park his toy on the official Pause Mat so he knows zero play will be lost.',
        'Never argue about whether he has to pee—validate body ownership.',
        'If an accident happens, keep a warm neutral face: “Oh, pee came out while you were busy building! Let’s grab dry pants together.”',
      ],
    },
    dailyTips: [
      {
        title: 'Hand Ownership Back Out Loud (“Your Body Is the Boss”)',
        action:
          'Explicitly stepping out of the power struggle lowers withholding almost overnight.',
        script:
          '“Mom and Dad aren’t the boss of your pee or poop—YOUR tummy and brain are the boss!”',
      },
      {
        title: 'Use Footstool + “Blow Out 5 Finger Candles” for Poop',
        action:
          'Dangling feet tighten the pelvic floor. Plant feet on a stool and blow bubbles or imaginary birthday candles together.',
        script:
          '“Feet on your launchpad stool! Let’s blow these 5 finger candles out super slow while your tummy relaxes.”',
      },
      {
        title: 'Create an Official “VIP Toy Pause Mat”',
        action:
          'Kids hold pee because they fear losing their toy or spot.',
        script:
          '“Park your rescue truck right on the VIP Pause Mat—nobody is allowed to touch it for 60 seconds!”',
      },
      {
        title: 'Keep Sticky Notes in Your Bag for Loud Public Sensors',
        action:
          'Automatic public toilets terrify sensitive ears. Cover the sensor eye together.',
        script:
          '“Magic sticker is over the robot eye—this toilet CANNOT surprise-flush!”',
      },
      {
        title: 'Treat Accidents Like Spilled Water (Zero Shame)',
        action:
          'Shame causes hiding and constipation; calm teamwork builds interoceptive trust.',
        script:
          '“Bodies are still practicing noticing signals while playing hard—let’s grab fresh shorts, no big deal!”',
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
      '{child} feels safely contained when flooded, recovers without “bad kid” shame, and gradually routes big anger into safe body outlets and words.',
    reframe:
      'Picture a toddler or 4-year-old brain like a sports car with a Ferrari emotional engine and bicycle brakes: when frustration, hunger, or sensory overload slams the gas pedal, his hands move 0.5 seconds faster than his unfinished prefrontal cortex can stop them—and seeing panic or rage on your face convinces him “I really AM a bad kid.”',
    whyItHappens:
      'Dr. Becky’s foundational principle (Ch. 1 & Ch. 14) + Robyn Gobbel (Raising Kids with Big, Baffling Behaviors, 2023): aggressive behavior happens when a good kid’s nervous system flips into fight-or-flight (“Watchdog brain”). Scary lectures or forced “sorrys” add shame—which fuels *more* hitting—whereas calm physical blocking (“Sturdy Pilot”) plus daytime body rehearsals build real neural brakes.',
    whatToDrop:
      'Drop yelling “NO HITTING! Why did you do that?!” from across the room AND drop forcing fake mid-meltdown “Say sorry right now!”',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 14: Aggressive Tantrums, Ch. 1: Good Inside, & Ch. 8: Reduce Shame',
      media: 'Good Inside Podcast: “Tantrums Trigger Me” & “Yes, One-Year-Olds Have Tantrums”',
      science:
        'Robyn Gobbel, Raising Kids with Big, Baffling Behaviors (2023 — Watchdog brain & co-regulation); Dr. Mona Delahooke, Brain-Body Parenting (2022); Siegel & Bryson Upstairs/Downstairs Brain.',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: Playful Daytime “Push the Wall Down” Reps',
        desc: 'Practice safe mad-body outlets (wall pushes, couch-cushion stomps) while happy so the pathway exists.',
      },
      {
        title: 'Mini-Step 2: Catch Hungry / Sensory Sparks 10 Mins Early',
        desc: 'Offer crunchy snacks (jaw proprioception calms the nervous system) during witching hours.',
      },
      {
        title: 'Mini-Step 3: Post-Storm “Good Kid, Flooded Body” Reconnection',
        desc: 'Explicitly separate {child}’s goodness from the hitting once calm so shame doesn’t fester.',
      },
      {
        title: 'Mini-Step 4: Action-Based Repair (Once Calm)',
        desc: 'Invite fetching an ice pack, rebuilding blocks, or drawing a heart instead of forced “sorry.”',
      },
    ],
    inTheMoment: {
      trigger:
        'Right when {child} swings to hit, bite, kick, or hurls a hard toy across the room',
      script:
        '“I won’t let you hit / throw blocks. You’re really mad right now, {child}, and my job is keeping every body safe—I’m right here with you.”',
      boundary:
        'Step in close as the calm “Sturdy Pilot”: gently block hands or remove the hard object immediately using the fewest, slowest words possible.',
      miniSteps: [
        'Move close immediately and block physically with calm, gentle hands—never shout from across the room.',
        'Keep your voice low and slow (8–12 words max) while his downstairs brain is flooded.',
        '20 minutes later when calm, affirm goodness + practice repair: “You’re a good kid who had a huge mad wave—let’s check on brother / rebuild together.”',
      ],
    },
    dailyTips: [
      {
        title: 'Use “I Won’t Let You…” With Calm Hands (Sturdy Pilot)',
        action:
          'Saying “Stop hitting!” asks an offline brain to self-inhibit. Saying “I won’t let you hit” while gently blocking shows *you* are securely flying the plane.',
        script:
          '“I won’t let you hit me. You’re super mad I turned that off, and I’m keeping both our bodies safe.”',
      },
      {
        title: 'Protect Against the “Bad Kid” Shame Spiral Afterward',
        action:
          'Deeply feeling kids secretly feel terrible after hitting—and shame triggers repeat explosions. Affirm their core goodness once calm.',
        script:
          '“Earlier a giant mad wave took over your hands, {child}. You are always a good kid inside, and I’m helping you practice safer mad moves.”',
      },
      {
        title: 'Play “Push the Wall Into the Yard” While Everyone Is Calm',
        action:
          'Rehearse heavy-work anger outlets during fun daytime moments.',
        script:
          '“Practice round! Pretend someone grabbed your truck—let’s push this wall with both hands as hard as we can for 8 seconds!”',
      },
      {
        title: 'Use Crunchy Chewing to Ground Buzzy Nervous Systems',
        action:
          'Occupational therapists and Robyn Gobbel (2023) highlight crunchy/chewy snacks + sipping through a straw to calm aggressive jaw/body surges (especially for biting toddlers!).',
        script:
          '“Looks like our bodies have big chompy energy—let’s crunch giant pretzels / apple slices together!”',
      },
      {
        title: 'Model Adult Repair Whenever *You* Snap or Yell',
        action:
          'Dr. Aliza Pressman (2024) calls adult repair the single strongest teacher of emotional regulation.',
        script:
          '“{child}, earlier I yelled when you threw that toy. Holding the boundary is my job, and yelling is on me—I’m practicing calm breaths too.”',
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
    reframe:
      'Imagine being deep in the cliffhanger finale of your favorite show while wrapped in a warm blanket, and someone walks by without looking and yanks the power cord out of the wall yelling, “Screen time’s up, go fold laundry!”',
    whyItHappens:
      'Pediatric researcher Dr. Jenny Radesky (AAP Media lead) explains that screens flood young brains with passive dopamine while immobilizing the body; abrupt shut-offs cause a steep neurochemical drop (“dopamine cliff”). Joining {child}’s world for the final 90 seconds + letting *him* press Power Off builds a neurological bridge.',
    whatToDrop:
      'Drop shouting “5 more minutes!” from another room AND never cave to “just one more episode” *after* screaming starts (intermittent reinforcement multiplies tomorrow’s meltdown).',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 13: Emotional Tantrums & Ch. 2: Two Things Are True',
      media: 'Good Inside Screen Time Guide & Podcast: “Tantrums Trigger Me”',
      science:
        'Dr. Jenny Radesky, MD (Univ. of Michigan / AAP, 2020–2025 pediatric media & emotion-regulation research — joint engagement & transition bridges).',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: Set Exact Episode Units *Before* Pressing Play',
        desc: 'Count in story endings (“Two Blueys”), never abstract minute timers.',
      },
      {
        title: 'Mini-Step 2: Sit Together for the Final 90 Seconds',
        desc: 'Join the couch and chat briefly about the characters before credits roll.',
      },
      {
        title: 'Mini-Step 3: Hand {child} the Remote to Press Red Off',
        desc: 'Active thumb control activates prefrontal agency over the shut-off.',
      },
      {
        title: 'Mini-Step 4: Immediate Heavy-Movement or Crunchy Snack Bridge',
        desc: 'Launch straight from couch into cheetah-races or crunchy snacks to clear post-screen fog.',
      },
    ],
    inTheMoment: {
      trigger:
        'When credits roll and {child} screams “NOOO! ONE MORE SHOW!” or refuses to hand back the remote',
      script:
        '“Stopping a super fun show is SO hard, {child}—you wish we could watch ten episodes! Today’s two episodes are all done. Do you want to press the red button with your thumb, or want me to press it?”',
      boundary:
        'Zero extra episodes after tears begin—if he can’t press off within 5 seconds, press it calmly and welcome the tears in your lap.',
      miniSteps: [
        'Sit beside him 90 seconds BEFORE the episode ends and ask one warm question (“What is Bingo building?”).',
        'Offer remote control at the credits (“Thumb press or elbow press?”); if he freezes, press off calmly.',
        'Welcome the disappointment + offer a physical movement bridge once the wave crests.',
      ],
    },
    dailyTips: [
      {
        title: 'Sit on the Couch for the Final 90 Seconds Together',
        action:
          'Dr. Jenny Radesky’s research shows reconnecting socially *before* turning off media cuts transition tantrums dramatically.',
        script:
          '“Ooh, look how fast they’re running! Right when the credits song starts, {child} gets to press the red button.”',
      },
      {
        title: 'Let {child} Be the Official “Power-Off Boss”',
        action:
          'Pressing the button himself replaces helpless shock with agency.',
        script:
          '“Here’s the remote—press power off with your nose, your elbow, or your thumb?”',
      },
      {
        title: 'Bridge Straight Into Movement or Crunchy Food',
        action:
          'Post-screen brains feel sluggish and irritable; physical motion resets dopamine naturally.',
        script:
          '“TV is resting till tomorrow—race you like Bluey and Bingo to the snack drawer!”',
      },
      {
        title: 'Choose Slower Story Shows Over Rapid-Cut Algorithm Clips',
        action:
          'Gentle narrative pacing (Bluey, Trash Truck, Puffin Rock, Daniel Tiger) triggers far gentler transitions than hyper-fast clips.',
        script:
          '“Let’s pick two calm story episodes together—deal?”',
      },
      {
        title: 'Hold the Episode Contract Steady (Zero Slot-Machine Yielding)',
        action:
          'When boundaries stay 100% predictable while empathy stays 100% warm, begging fades within a week.',
        script:
          '“I know you’re super bummed it’s over—no more shows today, and I’ve got big hugs right here.”',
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
      '{child} trusts that feeling cautious in new places is completely normal, warms up from the sideline without shame, and takes brave steps at his own pace.',
    reframe:
      'Imagine walking onto an unfamiliar stage where 15 people already know the rules, and the host calls your name on a loudspeaker while everyone turns to stare—forcing you forward doesn’t make you brave; knowing you’re allowed to watch quietly from the side is what lets your heart rate drop.',
    whyItHappens:
      'Observant, deeply feeling kids scan every new person, class, or drill thoroughly before stepping in. Pushing or spotlighting triggers exposure/shame panic. Pairing Dr. Becky’s Learning Space with Yale psychologist Dr. Eli Lebowitz’s SPACE method (2021)—100% validation of the fear + 100% confidence they can tolerate small edge steps—builds lifelong self-trust.',
    whatToDrop:
      'Drop pushing {child} forward (“Go say hi! Everyone else is doing it!”), drop labeling him “shy” in front of adults, and step off early if a public shame spiral starts.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 19: Fears & Anxiety, Ch. 20: Hesitation & Shyness, & Ch. 25: Building Confidence',
      media: 'Good Inside Podcast: “How to Raise a Confident Kid” & “Confidence Isn’t Feeling Good. Confidence is Self-Trust.”',
      science:
        'Dr. Eli Lebowitz (Yale Child Study Center), Breaking Free of Child Anxiety and OCD (2021 — SPACE supportive statements); CBT Graded Exposure.',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: 3-Sentence “Movie Preview” Before Arriving',
        desc: 'Describe what the room looks/sounds like and exactly where you’ll sit together.',
      },
      {
        title: 'Mini-Step 2: Car-Ride “Sideline Observer Pass” + Coach Brief',
        desc: 'Make watching from your lap 100% allowed and privately ask coaches/hosts for zero spotlight.',
      },
      {
        title: 'Mini-Step 3: Home Status-Flip Role-Play (Coach / Doctor {child})',
        desc: 'Play out the activity on stuffed animals at home where {child} holds total control.',
      },
      {
        title: 'Mini-Step 4: Celebrate Edge-Sitting & Self-Trust',
        desc: 'Notice staying near the activity and listening to his body until micro-tries emerge.',
      },
    ],
    inTheMoment: {
      trigger:
        'When {child} freezes, hides behind your legs, or bolts crying from a new drill, class, or party',
      script:
        '“New drills/rooms feel really big in your tummy right now, {child}—watching beside me counts 100%! Let’s hang right here on our safe sideline until your body feels ready.”',
      boundary:
        'Zero forced performance AND zero hour-long public crying exposure—use a calm 5-minute Shame-Shield Exit to a private bench/tree if flooded.',
      miniSteps: [
        'Shield {child} warmly from well-meaning adults (“He likes observing first—he’ll wave when warmed up!”).',
        'Deliver Eli Lebowitz’s SPACE formula: 100% empathy (“Feels scary”) + 100% confidence (“And we can hang right by the edge together”).',
        'If tears spiral in front of peers, step to a private tree/car within 5 minutes so humiliation doesn’t wire to the venue.',
      ],
    },
    dailyTips: [
      {
        title: 'Grant an Official “Watching Counts 100%” Pass in the Car',
        action:
          'Explicit permission to just observe turns off the amygdala alarm so curiosity can eventually return.',
        script:
          '“Today your ONLY job at class/the party is sitting with me and watching how things work—watching counts 100%.”',
      },
      {
        title: 'Use Yale’s SPACE Formula (Empathy + Confidence)',
        action:
          'Dr. Eli Lebowitz’s clinical trials (2021) show anxious kids thrive when parents combine validation with steady belief.',
        script:
          '“I know that loud room feels scary in your tummy, {child}, AND I know you can sit right beside me while that feeling shrinks.”',
      },
      {
        title: 'Ask Coaches/Relatives for “Warm Ignore, Zero Spotlight”',
        action:
          'Hearing their name called out freezes cautious preschoolers.',
        script:
          '“(Privately to coach/host:) {child} warms up fastest when nobody calls on him—we’ll watch quietly on the edge until he jumps in!”',
      },
      {
        title: 'Flip Status With Home Role-Play (“Doctor / Coach {child}”)',
        action:
          'Let {child} run drills or checkups on a nervous teddy bear—being the expert dissolves fear.',
        script:
          '“Uh-oh, Bear is scared of the new soccer kick! Coach {child}, show Bear how Watching Pass works!”',
      },
      {
        title: 'Never Call Him “Shy” Within Earshot',
        action:
          'Dr. Becky (Ch. 20) warns kids absorb overheard labels as permanent truth. Describe his process instead.',
        script:
          '“{child} is a thoughtful observer—he likes checking out new spaces before jumping in!”',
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
      'Calm, pressure-free meals where {child} trusts internal hunger signals, keeps unwanted food in a No-Thank-You bowl, and explores new tastes over time.',
    reframe:
      'Imagine sitting down with a tight tummy while someone puts an unfamiliar, strong-smelling food right touching your safe plain rice—and watches every move of your fork urging, “Just take two bites!” Adrenaline spikes instantly and kills your appetite.',
    whyItHappens:
      'Mealtime pressure activates fight-or-flight adrenaline, which biologically shuts down hunger (Dr. Mona Delahooke, 2022). Pairing Ellyn Satter’s Division of Responsibility with Dr. Kay Toomey’s SOS “No-Thank-You Bowl” removes threat and restores natural appetite.',
    whatToDrop:
      'Drop 100% of bite-negotiations, bribes, praising bites, and grazing on snacks within 90 minutes of meals.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 22: Food and Eating Habits & Ch. 3: Know Your Job',
      media: 'Good Inside Podcast: “When Food Feels Scary” & “Yes, One-Year-Olds Have Tantrums”',
      science:
        'Dr. Mona Delahooke, Brain-Body Parenting (2022); Dr. Kay Toomey’s SOS Approach to Feeding; Ellyn Satter’s Division of Responsibility (sDOR).',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: Neutral “No-Thank-You Bowl” Beside Every Plate',
        desc: 'Give unwanted food a respectful table bowl so throwing stops.',
      },
      {
        title: 'Mini-Step 2: 90-Min Pre-Meal Kitchen Rest (Water Only)',
        desc: 'Serve structured sit-down snacks, then pause grazing so real hunger returns.',
      },
      {
        title: 'Mini-Step 3: 1 Safe Anchor + Ant-Sized Side Exposure',
        desc: 'Always serve safe rice/pasta alongside a 1-pea portion of family food on a separate dish.',
      },
      {
        title: 'Mini-Step 4: Silly Table Games & Zero Fork-Watching',
        desc: 'Keep eyes off {child}’s plate and invite zero-eating kitchen jobs (washing, tongs).',
      },
    ],
    inTheMoment: {
      trigger:
        'When {child} yells “No! Only rice!” or moves to throw unwanted food on the floor',
      script:
        '“{child}, your tummy is 100% the boss of what you eat tonight. Food stays on the table—anything you don’t want goes right in this No-Thank-You bowl.”',
      boundary:
        'Zero pressure to eat a single bite; if food is thrown, calmly slide the plate back and hand rice bites calmly.',
      miniSteps: [
        'Point neutrally to the empty No-Thank-You bowl before throwing starts.',
        'If he throws, calmly pull the plate out of reach with zero lecture.',
        'Look back at your own meal and ask a silly “Would You Rather” question to clear tension.',
      ],
    },
    dailyTips: [
      {
        title: 'Put Out the “No-Thank-You Bowl” Before Sitting Down',
        action:
          'Gives {child} instant sensory relief without throwing.',
        script:
          '“Anything your body doesn’t want near your rice can hop right into this No-Thank-You bowl!”',
      },
      {
        title: 'Hold Strict Division of Responsibility',
        action:
          'You choose menu + schedule (with 1 safe food); {child} chooses whether and how much.',
        script:
          '“Dinner is served! Your tummy is the boss of what it wants tonight—zero pressure.”',
      },
      {
        title: 'Close Grazing 90 Minutes Before Meals',
        action:
          'Protects natural hunger cues for mealtime.',
        script:
          '“Kitchen is resting so our tummies build a real appetite for dinner—want cold ice water?”',
      },
      {
        title: 'Offer “Ant-Sized” Learning Pieces on a Side Dish',
        action:
          'Microscopic pieces feel safe enough to eventually sniff or poke.',
        script:
          '“One teeny ant-sized piece is hanging out on the side plate—no need to eat it!”',
      },
      {
        title: 'Invite Zero-Taste Kitchen Jobs (Rinsing, Tongs)',
        action:
          'Safe hand/smell exposure precedes tasting by weeks.',
        script:
          '“I need a Chief Berry Washer at the sink—strictly washing, zero eating required!”',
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
    reframe:
      'When a 4-year-old stands holding an uncapped blue marker next to a blue wall and blurts “I didn’t do it!”, he isn’t plotting deception—he’s expressing **wishful thinking + shame panic**: “I wish SO badly I hadn’t done that so Mom and Dad still think I’m good!”',
    whyItHappens:
      'Developmental psychologist Dr. Victoria Talwar (McGill Child Honesty Lab) and Dr. Becky (Ch. 18) show that trap questions (“Did you spill this?” when you already see the puddle) corner young kids into defensive fibs. Removing traps and thanking honesty builds real integrity.',
    whatToDrop:
      'Drop courtroom “gotcha” questions you already know the answer to (“Did you eat that? Are you lying to me?!”).',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 18: Lying, Ch. 8: Reduce Shame, Increase Connection, & Ch. 9: Tell the Truth',
      media: 'Good Inside Podcast: “Why Kids Lie and What to Do About It”',
      science:
        'Dr. Victoria Talwar (McGill University Developmental Honesty Lab — wishful thinking & non-punitive truth promotion); Dr. Aliza Pressman, The 5 Principles of Parenting (2024 — Repair).',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: Zero “Gotcha” Trap Questions',
        desc: 'State what you see neutrally (“I see spilled milk!”) instead of testing {child}.',
      },
      {
        title: 'Mini-Step 2: Translate Fibs as “Wishful Thinking”',
        desc: 'Name how much {child} wishes the mistake hadn’t happened so shame melts.',
      },
      {
        title: 'Mini-Step 3: Warm “Truth Redo” + Teamwork Cleanup',
        desc: 'Offer a penalty-free redo and fix the mess side by side.',
      },
      {
        title: 'Mini-Step 4: Praise Courageous Honesty First',
        desc: 'Always thank {child} warmly for telling hard truths before solving the problem.',
      },
    ],
    inTheMoment: {
      trigger:
        'When {child} denies an obvious mess, hides something broken, or blames his sibling',
      script:
        '“Sounds like you REALLY wish that hadn’t spilled/broken, {child}! Everybody wishes mistakes didn’t happen—in our family you’re always safe telling me, and we can fix it together.”',
      boundary:
        'Still clean up or repair the mess together (accountability stays intact), without piling on “liar” shame.',
      miniSteps: [
        'Skip “Did you do this?”—state what you see with a calm face.',
        'Translate any blurted denial as wishful thinking (“You really wish it stayed unbroken!”).',
        'Move straight into side-by-side repair (“Grab the blue sponge with me!”).',
      ],
    },
    dailyTips: [
      {
        title: 'Never Ask a Question You Already Know the Answer To',
        action:
          'Skip courtroom traps; lead straight with observation and teamwork.',
        script:
          '“Whoa, I see marker on the table! Let’s grab the magic eraser together.”',
      },
      {
        title: 'Name the Wish Underneath the Fib',
        action:
          'Dr. Becky’s Ch. 18 script disarms defensiveness in seconds.',
        script:
          '“You wish SO badly that tower hadn’t gotten knocked over! You’re safe with me even when accidents happen.”',
      },
      {
        title: 'Offer a Warm, Zero-Penalty “Truth Redo”',
        action:
          'Let {child} practice shifting from panic to honesty.',
        script:
          '“Take a breath—I’m not mad. Want a quick redo to tell me what happened?”',
      },
      {
        title: 'Thank Bravery First Whenever {child} Confesses',
        action:
          'Talwar’s honesty lab proved praising truth-telling doubles future honesty.',
        script:
          '“Thank you for telling me even when you felt nervous, {child}—that took real courage. Let’s clean it up together.”',
      },
      {
        title: 'Model Adult Honesty About Your Own Mistakes',
        action:
          'Show {child} grown-ups own slip-ups safely in your home.',
        script:
          '“Oops, I accidentally stepped on your crayon and snapped it—wanted to tell you right away and get tape!”',
      },
    ],
  },
];

function inferSmartTitle(primaryArchetype, secondaryArchetype) {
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
 * a complete, blended 3-Part Playbook (Mindset, Calm Time, In the Moment).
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
    : inferSmartTitle(primary, secondary);

  const badge = secondary
    ? `${primary.badge.split('&')[0].trim()} & ${secondary.badge.split('&')[0].trim()}`
    : primary.badge;

  const currentReality = description.trim()
    ? description.trim()
    : `Working steadily with ${childName} on ${resolvedTitle.toLowerCase()}.`;

  const reframe = primary.reframe;

  const whyItHappens = secondary
    ? `${primary.whyItHappens} Alongside that, ${secondary.whyItHappens.charAt(0).toLowerCase()}${secondary.whyItHappens.slice(1)}`
    : primary.whyItHappens;

  const toddlerNote = isYoungToddler
    ? ' At toddler age (1–2), keep spoken phrases extra brief (5–8 calm words) and lead mostly with warm body presence, sensory redirection, and predictable rhythm.'
    : '';

  const whatToDrop = secondary
    ? `${primary.whatToDrop} Also: ${secondary.whatToDrop.charAt(0).toLowerCase()}${secondary.whatToDrop.slice(1)}`
    : primary.whatToDrop;

  const sources = secondary
    ? {
        book: `${primary.sources.book}; plus ${secondary.sources.book.replace(/^Good Inside \(Dr\. Becky Kennedy, 2022\),\s*/, '')}`,
        media: `${primary.sources.media} · ${secondary.sources.media.replace(/^Good Inside Podcast:\s*/, '')}`,
        science: `${primary.sources.science} Combined with ${secondary.sources.science}`,
      }
    : { ...primary.sources };

  const calmSteps = secondary
    ? [
        primary.calmSteps[0],
        primary.calmSteps[1],
        secondary.calmSteps[0] || secondary.calmSteps[1],
        primary.calmSteps[3],
      ]
    : [...primary.calmSteps];

  const inTheMoment = secondary
    ? {
        trigger: `${primary.inTheMoment.trigger} (and ${secondary.inTheMoment.trigger.replace(/^When\s+/i, '')})`,
        script: primary.inTheMoment.script,
        boundary: primary.inTheMoment.boundary,
        miniSteps: [
          primary.inTheMoment.miniSteps[0],
          secondary.inTheMoment.miniSteps[0],
          primary.inTheMoment.miniSteps[2] || primary.inTheMoment.miniSteps[1],
        ],
      }
    : { ...primary.inTheMoment, miniSteps: [...primary.inTheMoment.miniSteps] };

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
    reframe,
    whyItHappens: `${whyItHappens}${toddlerNote}`,
    whatToDrop,
    sources,
    calmSteps,
    stages: calmSteps, // backward-compatible alias
    inTheMoment,
    dailyTips: blendedTips,
    matchedDomains: secondary ? [primary.badge, secondary.badge] : [primary.badge],
    engine: 'good-inside-library',
  };
}

const VERIFIED_SOURCES_INDEX = `
Foundation — Dr. Becky Kennedy, PhD (Good Inside, 2022):
Ch.1 Good Inside | Ch.2 Two Things Are True | Ch.3 Know Your Job | Ch.6 Resilience > Happiness |
Ch.7 Behavior Is a Window | Ch.8 Reduce Shame, Increase Connection | Ch.9 Tell the Truth |
Ch.11 Building Connection Capital | Ch.12 Not Listening | Ch.13 Emotional Tantrums |
Ch.14 Aggressive Tantrums (Hitting, Biting, Throwing) | Ch.15 Sibling Rivalry |
Ch.16 Rudeness and Defiance | Ch.17 Whining | Ch.18 Lying | Ch.19 Fears and Anxiety |
Ch.20 Hesitation and Shyness | Ch.21 Frustration Intolerance | Ch.22 Food and Eating Habits |
Ch.23 Consent | Ch.24 Tears | Ch.25 Building Confidence | Ch.26 Perfectionism |
Ch.27 Separation Anxiety | Ch.28 Sleep | Ch.29 Deeply Feeling Kids.
Verified Good Inside Podcasts: "Sleep Struggles Are Separation Struggles", "Let's Talk Back-to-School", "Back to School Anxiety", "Monica and Adam Mosseri on Managing Separation Anxiety", "How to Raise a Confident Kid", "Confidence Isn't Feeling Good. Confidence is Self-Trust.", "Deeply Feeling Kids Need a Different Approach", "Tantrums Trigger Me", "Yes, One-Year-Olds Have Tantrums", "When Food Feels Scary", "When Your Kid Rejects You".
Modern Child Psychologists (2020–2025):
- Dr. Mona Delahooke, PhD — Brain-Body Parenting (2022)
- Dr. Eli Lebowitz, PhD (Yale Child Study Center) — Breaking Free of Child Anxiety and OCD / SPACE (2021)
- Dr. Aliza Pressman, PhD (Mount Sinai Parenting Center) — The 5 Principles of Parenting (2024)
- Robyn Gobbel, MSW — Raising Kids with Big, Baffling Behaviors (2023)
- Dr. Michaeleen Doucleff, PhD — Hunt, Gather, Parent (2021)
- Dr. Dan Siegel, MD & Dr. Tina Payne Bryson, PhD — The Power of Showing Up (2020)
- Dr. Ross W. Greene, PhD — The Explosive Child (6th ed., 2021)
- Dr. Jenny Radesky, MD (AAP Media Research, 2020–2025)
- Dr. Kay Toomey, PhD (SOS Approach to Feeding) & Ellyn Satter (sDOR)
- Dr. Victoria Talwar, PhD (McGill Child Honesty Lab)
`;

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

    const prompt = `You are a clinical pediatric psychologist combining Dr. Becky Kennedy's Good Inside framework with leading 2020-2025 child development psychologists.
Build an authentic 3-Part Growth Playbook for ${childName} (age ${childAge}) structured around:
1) Mindset & The Reframe (Kid's-eye adult analogy so the parent stops panicking + brain/body root cause + reflex to drop)
2) Calm Time & Connection (4 progressive outside-the-moment mini-steps + 7 rotating daily calm-time tips & scripts)
3) In the Moment (Exact script, sturdy boundary + 3-step heat-of-the-moment micro-sequence)

Parent's description:
"""
${description || customTitle}
"""
${customTitle ? `Preferred title hint: "${customTitle}"` : ''}
${topicNames.length > 0 ? `Selected focus tags: ${topicNames.join(', ')}` : ''}

STRICT CITATION ACCURACY RULE — only cite verified works from this index:
${VERIFIED_SOURCES_INDEX}

Return ONLY valid JSON matching this exact structure:
{
  "badge": "2-3 word tag",
  "title": "Constructive, warm playbook title",
  "currentReality": "1-2 sentence summary of what the parent sees",
  "northStar": "Long-term goal using {child}",
  "reframe": "Vivid 2-sentence 'Imagine...' adult analogy putting the parent in {child}'s shoes",
  "whyItHappens": "3-4 sentences on brain/body/attachment root cause using {child}",
  "whatToDrop": "1-2 sentences on the common parent reflex that accidentally escalates this",
  "sources": {
    "book": "Exact Good Inside (2022) chapter numbers & titles",
    "media": "Exact Good Inside podcast or article title",
    "science": "1-2 named modern child psychologists/books from 2020-2025 + clinical framework"
  },
  "calmSteps": [
    { "title": "Mini-Step 1: ...", "desc": "Concrete calm-time setup/connection step" },
    { "title": "Mini-Step 2: ...", "desc": "..." },
    { "title": "Mini-Step 3: ...", "desc": "..." },
    { "title": "Mini-Step 4: ...", "desc": "..." }
  ],
  "inTheMoment": {
    "trigger": "When {child} ...",
    "script": "“Exact warm, sturdy Good Inside words to say out loud using {child}”",
    "boundary": "Clear description of parent's sturdy boundary vs child's choice",
    "miniSteps": [
      "Step 1 right when it happens...",
      "Step 2...",
      "Step 3..."
    ]
  },
  "dailyTips": [
    {
      "title": "Actionable daily calm-time tip title (7 distinct tips total)",
      "action": "2-3 sentences of practical instructions",
      "script": "“Exact words to say using {child}”"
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

    if (!resp.ok) return localFallback;

    const data = await resp.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = JSON.parse(rawText);

    if (
      !parsed ||
      !parsed.title ||
      !parsed.reframe ||
      !Array.isArray(parsed.calmSteps) ||
      !parsed.inTheMoment ||
      !Array.isArray(parsed.dailyTips) ||
      parsed.dailyTips.length < 4
    ) {
      return localFallback;
    }

    const steps = parsed.calmSteps.slice(0, 4);
    return {
      badge: parsed.badge || localFallback.badge,
      title: customTitle.trim() || parsed.title,
      currentReality: parsed.currentReality || localFallback.currentReality,
      northStar: parsed.northStar || localFallback.northStar,
      reframe: parsed.reframe,
      whyItHappens: parsed.whyItHappens || localFallback.whyItHappens,
      whatToDrop: parsed.whatToDrop || localFallback.whatToDrop,
      sources: {
        book: parsed.sources?.book || localFallback.sources.book,
        media: parsed.sources?.media || localFallback.sources.media,
        science: parsed.sources?.science || localFallback.sources.science,
      },
      calmSteps: steps,
      stages: steps,
      inTheMoment: {
        trigger: parsed.inTheMoment.trigger || localFallback.inTheMoment.trigger,
        script: parsed.inTheMoment.script || localFallback.inTheMoment.script,
        boundary: parsed.inTheMoment.boundary || localFallback.inTheMoment.boundary,
        miniSteps: Array.isArray(parsed.inTheMoment.miniSteps)
          ? parsed.inTheMoment.miniSteps.slice(0, 4)
          : localFallback.inTheMoment.miniSteps,
      },
      dailyTips: parsed.dailyTips.slice(0, 7),
      matchedDomains: [parsed.badge || 'Custom AI Synthesis'],
      engine: 'gemini-ai',
    };
  } catch {
    return localFallback;
  }
}
