/**
 * Safe Harbor — Long-Term Growth Playbooks
 *
 * Structured authentically around Dr. Becky Kennedy's Good Inside 3-Part Framework:
 *   1) Mindset & The Reframe (Why this is happening + Kid's-Eye View so parents don't panic)
 *   2) Calm Time & Connection (Outside-the-moment prep, mini-steps & rotating daily reps)
 *   3) In the Moment (Exact script, sturdy boundary & 1-2-3 micro-steps when it happens)
 *
 * Grounded in Dr. Becky Kennedy's Good Inside (book & podcast) alongside leading
 * child psychologists from the past 5 years (Delahooke, Lebowitz, Pressman, Gobbel,
 * Doucleff, Siegel & Bryson, Greene, Radesky, and Toomey).
 */

export const BUILTIN_GROWTH_TRACKS = [
  // ── 1. LIKING SCHOOL & RECLAIMING AUTONOMY (TOO MANY RULES) ──
  {
    id: 'liking-school-autonomy',
    childId: 'child1',
    badge: 'School & Autonomy',
    title: 'Liking School & Reclaiming Autonomy (Too Many Rules)',
    currentReality:
      'Hates all schools—old and new—because teachers are always telling him what to do, directing who to play with, and making him nap when his body isn’t tired.',
    northStar:
      '{child} feels real pockets of choice, status, and self-direction inside the school day, stops feeling “bossed around all day,” and finds genuine bright spots he looks forward to.',
    reframe:
      'Imagine clocking into an office for 6 straight hours where managers tell you where to sit on a rug, assign which stranger you must build blocks with, and force you to lie motionless on a mat in the dark for an hour when you’re wide awake—and when you vent to your spouse, they smile brightly and say, “Oh come on, your bosses are so nice! Isn’t work fun?!”',
    whyItHappens:
      'When a bright, strong-willed, deeply feeling 4-year-old hates EVERY school (even with kind teachers), the problem isn’t the building—it’s Autonomy Starvation. Psychologists call the instinctive pushback against constant external direction “counterwill”: {child}’s brain protects his personhood by declaring “I hate all schools!” As Dr. Becky and Dr. Michaeleen Doucleff show, young kids resist being micromanaged, yet thrive when trusted with status, real choices, and “helper” partnership.',
    whatToDrop:
      'Drop the sales pitch (“Your teachers are so nice! Friends are fun!”). Cheerleading makes {child} feel misunderstood and forces him to shout “I HATE SCHOOL!” louder just to be believed.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 16: Rudeness and Defiance, Ch. 25: Building Confidence, & Ch. 29: Deeply Feeling Kids',
      media: 'Good Inside Podcast: “Deeply Feeling Kids Need a Different Approach”, “Let’s Talk Back-to-School”, & “How to Raise a Confident Kid”',
      science:
        'Dr. Michaeleen Doucleff, Hunt, Gather, Parent (2021 — TEAM autonomy & “acolyte” helper status vs. adult micromanaging); Dr. Mona Delahooke, Brain-Body Parenting (2022); Deci & Ryan Self-Determination Theory.',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: Daily 15-Min “{child} Is the Boss” Play',
        desc: 'Refill his depleted power cup after school with 15 minutes where he directs 100% of Mom/Dad’s play.',
      },
      {
        title: 'Mini-Step 2: 3 Real Morning Power Decisions',
        desc: 'Load 3 genuine choices into breakfast/walk-in before 6 hours of teacher rules begin.',
      },
      {
        title: 'Mini-Step 3: Teacher Partnership (Job + Solo Play + Nap Pouch)',
        desc: 'Ask teachers for a high-status Classroom Helper role, parallel-play permission, and a quiet non-sleeper nap pouch.',
      },
      {
        title: 'Mini-Step 4: Spot “One Thing YOU Decided Today”',
        desc: 'At dinner, ask where he was the boss today so his brain notices pockets of agency at school.',
      },
    ],
    inTheMoment: {
      trigger:
        'When {child} groans “I hate school! Teachers always tell me what to do and make me nap!”',
      script:
        '“You’re right, {child}—at school, teachers tell you when to clean up, who to play near, AND make you lie on a nap mat. Having bosses all day feels exhausting for a kid with big ideas! You don’t have to pretend you love rules, and I’m right on your side.”',
      boundary:
        'Going to school stays a calm non-negotiable (“School is a Tuesday plan”), while his feelings about rules are 100% allowed without argument.',
      miniSteps: [
        'Exhale & drop the pep talk—nod warmly so he sees you genuinely get why rules feel hard.',
        'Name Two Things Are True: “You hate being bossed around all day, AND your sturdy body can handle school until pickup.”',
        'Hand over an immediate micro-choice: “You’re the Boss of how we get to the door—dinosaur stomps or walking backward?”',
      ],
    },
    dailyTips: [
      {
        title: '15 Minutes of “{child} Is the Boss” Play After School',
        action:
          'After 6 hours of following adult rules, his autonomy tank is empty. Set a 15-minute timer at home where HE directs Mom or Dad completely (within safety)—where you sit, what silly voice you use, and what to build.',
        script:
          '“Teachers were in charge all day at school—for the next 15 minutes, YOU are the total Boss of Dad/Mom! Tell me my first job.”',
      },
      {
        title: 'Ask His Teacher for a High-Status “Classroom Specialist Job”',
        action:
          'In Hunt, Gather, Parent (2021) and Good Inside, strong-willed 4-year-olds hate being *managed* but light up when trusted with *responsibility*. Ask his teacher for a daily job during tough transitions (Line Scout, Plant Scientist, Book Inspector).',
        script:
          '“(To teacher:) {child} struggles when he feels directed all day, even when everyone is kind—could he have a small ‘specialist job’ during transitions so he feels like your partner?”',
      },
      {
        title: 'Protect His Right to Solo & Parallel Play (Who to Play With)',
        action:
          'Well-meaning teachers often nudge “Go play blocks with Leo!”, which makes an autonomous child dig in and resent peers. Ask teachers to let him choose solo/parallel play first, and coach a boundary phrase he owns.',
        script:
          '“Even at school, you get to check with your body about play. If someone nudges you into a group and you want space, you can say: ‘I’m building solo right now, maybe next turn.’”',
      },
      {
        title: 'Upgrade Nap Mat Into a “Non-Sleeper Choice Pouch”',
        action:
          'Being forced to sleep when wide awake feels like captivity. Partner with his teacher so after 15 minutes of quiet rest, {child} can open his own zipper pouch and *choose* between 2–3 silent items (Seek-and-Find book, reusable stickers, soft pipe cleaners).',
        script:
          '“Nobody can force an awake 4-year-old brain to sleep! After quiet rest starts, YOU get to pick which secret activity comes out of your nap pouch.”',
      },
      {
        title: 'Load 3 Real “Power Decisions” Into Every School Morning',
        action:
          'Skip fake choices (“Ready for shoes?”). Give 3 concrete morning choices where his vote genuinely wins—which snack goes in the top slot, which silly handshake at the gate, and which path to walk.',
        script:
          '“Before school rules start, we need three {child}-Boss decisions: pretzels or apple slices on top? Secret fist-bump or dinosaur high-five at drop-off?”',
      },
      {
        title: 'Validate “Too Many Bosses” Proactively on Sunday/Morning',
        action:
          'When you name his exact complaint *before* he has to fight you to prove it, his nervous system relaxes because you’re finally on the same team.',
        script:
          '“I was thinking about how many rules preschool has—circle time, cleanup bells, nap mats. That takes real stamina for a kid with his own big plans!”',
      },
      {
        title: 'Ask “Where Were YOU the Boss Today?” (Never “Was School Good?”)',
        action:
          '“Did you like school today?” invites an automatic “NO!” Instead, at dinner or bedtime, ask a tiny agency-spotting question that trains his brain to recall moments he held control.',
        script:
          '“Tell me one thing YOU decided all by yourself at school today—even something tiny, like which marker color you grabbed or what tower you built!”',
      },
    ],
  },

  // ── 2. MEALTIME PEACE & FOOD COURAGE ────────────────────────
  {
    id: 'mealtime-peace',
    childId: 'child1',
    badge: 'Eating & Autonomy',
    title: 'Mealtime Peace & Food Courage',
    currentReality:
      'Fights meals at home and school, prefers grazing on snacks, some days refuses everything except white rice, and throws non-preferred food even knowing it’s wrong.',
    northStar:
      'Calm, zero-battle family meals where {child} trusts his own hunger cues, keeps unwanted food in a No-Thank-You bowl, and gradually explores tiny tastes alongside safe rice.',
    reframe:
      'Imagine arriving at a dinner party with a tight, anxious stomach where a giant squid tentacle is placed right touching your plain toast, while two giants lean over you watching every forkful saying, “Just try one bite! Look how yummy!” Your throat would close up—and you’d want that tentacle off your plate immediately.',
    whyItHappens:
      'Eating and sleeping are the only bodily functions a parent cannot physically force. As Dr. Mona Delahooke (Brain-Body Parenting, 2022) and Dr. Becky explain, mealtime pressure triggers a sympathetic fight-or-flight surge—releasing adrenaline that biologically shuts down digestion and appetite! Plain white rice is 100% predictable every single bite; unfamiliar textures touching his safe rice trigger sensory threat throwing to defend his body autonomy.',
    whatToDrop:
      'Drop 100% of bite-coaxing, bribing (“two bites of chicken for dessert”), praising bites, and staring at his fork—even gentle pressure kills appetite.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 22: Food and Eating Habits & Ch. 3: Know Your Job',
      media: 'Good Inside Podcast: “When Food Feels Scary” & “Yes, One-Year-Olds Have Tantrums” (food throwing)',
      science:
        'Dr. Mona Delahooke, Brain-Body Parenting (2022 — interoceptive safety & appetite); Dr. Kay Toomey’s SOS Approach to Feeding (sensory hierarchy & Learning Bowl); Ellyn Satter’s Division of Responsibility (sDOR).',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: Set Out a “No-Thank-You Bowl” Every Meal',
        desc: 'Place an empty small bowl beside his plate BEFORE sitting down so unwanted food has a legal home off his plate.',
      },
      {
        title: 'Mini-Step 2: Rebuild True Hunger (90-Min Kitchen Rest)',
        desc: 'Serve seated snacks at predictable times, then close grazing (water only) 90–120 mins before meals.',
      },
      {
        title: 'Mini-Step 3: Safe Rice Anchor + Ant-Sized Side Plate',
        desc: 'Always include plain safe rice alongside a comically tiny (1-pea) piece of family food on a separate dish.',
      },
      {
        title: 'Mini-Step 4: Zero-Eating Kitchen Helper & Silly Table Talk',
        desc: 'Invite washing/tongs jobs before dinner and play table games so nobody watches his fork.',
      },
    ],
    inTheMoment: {
      trigger:
        'When {child} yells “Yuck! Only rice!” or moves to throw unwanted food off his plate',
      script:
        '“{child}, you never have to eat anything your body doesn’t want. Food stays on the table—anything you don’t want near your rice goes right into this No-Thank-You bowl.”',
      boundary:
        'His job: whether and how much he eats (even if it’s 100% plain rice tonight). Your job: keeping food on the table—if throwing continues, calmly slide the plate out of reach without anger.',
      miniSteps: [
        'Keep your face neutral and tap the empty No-Thank-You bowl right beside his plate.',
        'If he throws anyway, calmly move the plate back with zero lecture: “Looks like that food felt too close—I’ll hold the plate right here and pass bites of rice when you’re ready.”',
        'Immediately pivot your eyes to your own food and ask a goofy non-food question to drop table adrenaline.',
      ],
    },
    dailyTips: [
      {
        title: 'Put Out the “No-Thank-You Bowl” Before He Sits Down',
        action:
          'Dr. Kay Toomey’s SOS Feeding research shows throwing happens when non-preferred food feels like a sensory invasion. An empty discard bowl gives him respectful control without the floor.',
        script:
          '“Here is your No-Thank-You bowl right next to your rice—if anything on your plate bugs you, drop it right in there!”',
      },
      {
        title: 'Practice Strict Division of Responsibility (Zero Bite-Talk)',
        action:
          'Your job: what, when, and where food is served (always including 1 safe anchor like rice). His job: whether and how much enters his mouth. Trust that calm tables unlock curiosity over weeks.',
        script:
          '“Dinner is rice, chicken, and cucumbers. Your tummy is 100% the boss of what it wants tonight—no pressure at all.”',
      },
      {
        title: 'Close Grazing 90–120 Minutes Before Dinner',
        action:
          'Constant snacking keeps blood glucose just high enough to erase mealtime hunger. Serve snacks seated, then hold a warm kitchen boundary before dinner.',
        script:
          '“Kitchen is resting so our tummies get nice and hungry for dinner! You’re allowed to be mad about waiting—want ice water while we build?”',
      },
      {
        title: 'Serve “Deconstructed” With Kid Tongs in the Center',
        action:
          'Sauces or foods touching white rice trigger instant disgust in sensitive 4-year-olds. Keep his rice plain and put other foods in center bowls with big tongs he can operate.',
        script:
          '“Your rice is 100% plain just how you like it. Want to be the Tongs-Boss and serve Dad a piece of broccoli?”',
      },
      {
        title: 'Use the “1 Corn Kernel / Ant-Sized Piece” Rule',
        action:
          'Full portions overwhelm cautious eaters. Place a microscopic piece (one bean, one rice-sized shred of meat) on a separate side dish—tiny feels safe enough to eventually poke or sniff.',
        script:
          '“I put one teeny-tiny ant-sized piece on the explorer plate just to say hi. Zero need to eat it!”',
      },
      {
        title: 'Treat School Pickup as “Real Second Lunch” (Zero Guilt)',
        action:
          'Noisy, rushed preschool cafeterias shut down sensitive appetites. Pack zero-pressure safe finger foods + rice in a thermos, and bring a substantial calm snack plate right to pickup without quizzing his lunchbox.',
        script:
          '“School is so busy it’s hard for tummies to eat there! I packed your crunchy snack box for the car.”',
      },
      {
        title: 'Take the Spotlight Completely Off His Plate',
        action:
          'Dr. Aliza Pressman (The 5 Principles of Parenting, 2024) emphasizes lowering surveillance at family meals. Angle slightly away, enjoy your food, and play “Would You Rather.”',
        script:
          '“Quick table question—would you rather have spaghetti for hair or marshmallows for toes?!”',
      },
    ],
  },

  // ── 3. SCHOOL SAFETY & AFTER-SCHOOL RESTRAINT COLLAPSE ──────
  {
    id: 'school-safe-harbor',
    childId: 'child1',
    badge: 'School & Separation',
    title: 'School Safety & Pickup Restraint Collapse',
    currentReality:
      'Says new kids feel scary and hates Chinese & naps, tells us “good day” at pickup, then immediately breaks down because he’s been bottled up all day and is starving.',
    northStar:
      '{child} feels tethered to Mom & Dad across the school day, refuels silently at pickup before crashing, and slowly builds safety around peers and Chinese.',
    reframe:
      'Imagine spending 7 hours at a new job where everyone speaks fast Mandarin, 15 coworkers you barely know bump into your desk, you skip lunch, and you smile politely all day—then the second you get into your partner’s car, they ask 5 peppy questions. You’d burst into tears before leaving the parking lot.',
    whyItHappens:
      'Saying “good day” at the door and exploding two minutes later is textbook After-School Restraint Collapse (Robyn Gobbel, Raising Kids with Big, Baffling Behaviors, 2023). {child} burns 100% of his prefrontal energy masking around unfamiliar kids and decoding Chinese on an empty stomach. He melts down WITH you because you are his Safe Harbor (Siegel & Bryson, The Power of Showing Up, 2020)—the one place his mask can finally drop.',
    whatToDrop:
      'Drop all pickup questions for the first 30 minutes (“How was your day? Who did you play with? Did you eat?”)—even happy questions tax an empty, overstimulated brain.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 27: Separation Anxiety, Ch. 20: Hesitation & Shyness, & Ch. 24: Tears',
      media: 'Good Inside Podcast: “Back to School Anxiety” & “Monica and Adam Mosseri on Managing Separation Anxiety”',
      science:
        'Robyn Gobbel, Raising Kids with Big, Baffling Behaviors (2023 — nervous-system window of tolerance & post-school collapse); Siegel & Bryson, The Power of Showing Up (2020 — Safe, Seen, Soothed, Secure); Andrea Loewen Nair.',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: Silent “Feed-First” Pickup Ritual',
        desc: 'Greet with a warm hug + immediate safe food in hand before buckling, with zero school questions for 30+ mins.',
      },
      {
        title: 'Mini-Step 2: Morning “Wrist Heart Hug Button” Tether',
        desc: 'Draw matching hearts on your wrist and his wrist (plus a family photo in his nap bag) to bridge separation.',
      },
      {
        title: 'Mini-Step 3: Take Shame Out of Chinese at Home',
        desc: 'Never quiz Chinese words; keep home demand-free or let him laugh at Mom/Dad getting silly words wrong.',
      },
      {
        title: 'Mini-Step 4: Shrink “Scary Kids” to One Safe Buddy',
        desc: 'Arrange one 25-minute playground meetup with a single gentle classmate right beside Mom/Dad.',
      },
    ],
    inTheMoment: {
      trigger:
        'Right at pickup when {child} says “good day” and then melts down screaming, crying, or raging 2 minutes later',
      script:
        '“{child}, you worked SO hard holding your body together all day at school—and your tummy is starving. You’re safe with me now. Let all the tired feelings out while we munch.”',
      boundary:
        'Zero teaching or correcting tone during the 4 PM crash—protect physical safety calmly while treating hunger + sensory exhaustion first.',
      miniSteps: [
        'Hand over safe crunchy/carb food + water immediately before starting the drive or walking inside.',
        'Lower sensory input right away (no radio/questions in car, dim lights at home, cozy couch corner).',
        'Welcome the tears without fixing: remind yourself “This meltdown is proof I am his Safe Harbor.”',
      ],
    },
    dailyTips: [
      {
        title: 'The Zero-Question, Snack-in-Hand Pickup',
        action:
          'Greet him with delight in your eyes, hand him substantial safe food BEFORE the car seat, and ask zero questions for 30 minutes so blood sugar recovers before words are needed.',
        script:
          '“{child}! So happy to see your face. Here’s your snack box—zero talking needed, just munch and chill.”',
      },
      {
        title: 'Draw a “Nap-Time Hug Button” on Both Wrists',
        action:
          'Nap time is when classroom distractions stop and separation loneliness spikes. Draw matching small hearts on both wrists so pressing his heart sends a hug to yours.',
        script:
          '“Whenever nap time feels long or lonely, press this heart on your wrist—it zaps a hug straight to mine!”',
      },
      {
        title: 'Validate “Chinese & New Kids Feel Scary” Without Fixing',
        action:
          'Deeply feeling kids hate environments where they don’t understand every word right away—it triggers “I’m failing” alarm. Naming that out loud takes away the shame.',
        script:
          '“Hearing Chinese words you don’t know yet AND walking into a room of new kids feels really big! Anybody would feel nervous—you don’t have to know every word.”',
      },
      {
        title: 'Play the Clueless Student With Chinese (Flip Competence)',
        action:
          'Never quiz him (“How do you say apple in Chinese?”). If Chinese comes up, pretend YOU are hilariously confused so he gets the high-status laugh.',
        script:
          '“Wait… does ‘xièxie’ mean ‘giant purple T-Rex’?! No way—tell silly Dad!”',
      },
      {
        title: 'Turn 15 “Scary Kids” Into ONE Playground Face',
        action:
          'A loud group triggers Watchdog brain threat detection (Gobbel, 2023), whereas one gentle classmate at a familiar park beside Mom/Dad builds a safe classroom anchor.',
        script:
          '“Big rooms of kids feel loud. Let’s just meet one calm buddy at our park right next to Mom and Dad.”',
      },
      {
        title: 'Create a 15-Minute “Sensory Cozy Cave” After School',
        action:
          'Before dinner or evening routines, give his nervous system 15 minutes of dim lights, heavy blanket, audio story, or quiet rice/snack.',
        script:
          '“Your Cozy Cave is ready on the couch with your blanket and snack—time for your body to recharge.”',
      },
      {
        title: 'Bridge Bedtime/Drop-Off to Your *Next* Reunion Plan',
        action:
          'In Dr. Becky’s separation podcast with Adam & Monica Mosseri, pointing a 4-year-old’s mind *past* the separation to a specific post-school ritual calms attachment panic.',
        script:
          '“Right when I pick you up today, we’re eating warm rice balls and reading the dragon book on the big chair—hold onto that plan for me!”',
      },
    ],
  },

  // ── 4. BRAVERY IN THE "LEARNING SPACE" (NEW THINGS & SOCCER) ─
  {
    id: 'brave-learning-space',
    childId: 'child1',
    badge: 'Confidence & Bravery',
    title: 'Bravery in the “Learning Space” (Trying New Things)',
    currentReality:
      'Very scared to try new things even with us right there—at soccer class, when asked to try a new drill, he broke down, ran away, and cried on the field for an hour after everyone left.',
    northStar:
      '{child} recognizes that feeling “wobbly” when something is new is safe and normal, warms up from the sideline without shame, and takes small brave steps at his own pace.',
    reframe:
      'Imagine showing up to an adult dance class where everyone else seems to know the choreography, and the instructor suddenly points at you on a bright stage yelling, “Your turn—do the spin in front of everyone!” If you froze and ran off crying while 15 people stared and packed their bags around you, the humiliation would hurt 10x worse than the dance step.',
    whyItHappens:
      'Dr. Becky calls the gap between Not Knowing and Knowing “The Learning Space.” Deeply feeling 4-year-olds secretly expect themselves to master a new soccer drill instantly; being asked to perform something unfamiliar in public triggers acute shame/exposure flight. Once {child} bolts, noticing peers watching or leaving locks in a secondary shame spiral. Combining Dr. Becky’s Learning Space with Yale psychologist Dr. Eli Lebowitz’s SPACE method (100% validation + 100% confidence, zero spotlight pressure) rewires bravery.',
    whatToDrop:
      'Drop sideline coaxing (“Come on buddy, it’s easy, look at the other kids!”) and never stay exposed on an open field for an hour of public crying—protect him from audience shame early.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy, 2022), Ch. 25: Building Confidence, Ch. 26: Perfectionism, & Ch. 20: Hesitation and Shyness',
      media: 'Good Inside Podcast: “Confidence Isn’t Feeling Good. Confidence is Self-Trust.” & “How to Raise a Confident Kid” + Article: “The Learning Space™”',
      science:
        'Dr. Eli Lebowitz (Yale Child Study Center), Breaking Free of Child Anxiety and OCD (2021 — SPACE: 100% validation + 100% confidence); Dr. Aliza Pressman, The 5 Principles of Parenting (2024); CBT Graded Exposure.',
    },
    calmSteps: [
      {
        title: 'Mini-Step 1: Draw the “Squiggly Learning Space” When Calm',
        desc: 'Map Not Knowing → Wobbly Squiggle → Knowing on paper at home, and model Mom & Dad wobbling at new things daily.',
      },
      {
        title: 'Mini-Step 2: Car-Ride “Sideline Observer Pass” + Coach Brief',
        desc: 'Before arriving, make watching from your lap 100% allowed and privately ask the coach for zero name-calling spotlight.',
      },
      {
        title: 'Mini-Step 3: 3-Minute Backyard “Coach {child}” Role-Play',
        desc: 'Play silly soccer at home where HE invents new drills for YOU and laughs when you wobble.',
      },
      {
        title: 'Mini-Step 4: Celebrate Edge-Sitting & Micro-Tries',
        desc: 'Praise staying near the field and listening to his body until 30-second brave tries happen naturally.',
      },
    ],
    inTheMoment: {
      trigger:
        'When a coach introduces an unfamiliar drill and {child} freezes, clings, or bolts crying across the field',
      script:
        '“Whoa, that new drill surprised your body and felt way too big right now, {child}! Watching from the sideline counts 100%—let’s step over to our private tree spot together until your body feels safe.”',
      boundary:
        'Never push his body onto the field AND never stay exposed in front of a crowd during a shame spiral—use the 5-Minute Shame-Shield Exit to co-regulate privately.',
      miniSteps: [
        'Signal the coach a warm wave (“We’re taking a quick breather!”) so zero adult eyes stay locked on {child}.',
        'Walk/scoop him within 3–5 minutes to a private spot (shade tree or car tailgate) out of peer sightlines so humiliation doesn’t wire to soccer.',
        'Use Eli Lebowitz’s SPACE sentence once breathing slows: “New things feel scary in your tummy (validation), AND I know step by step your body is learning how soccer works (confidence).”',
      ],
    },
    dailyTips: [
      {
        title: 'Draw the “Squiggly Learning Space” on a Napkin (When Calm)',
        action:
          'At home when relaxed, draw two dots—“Not Knowing Yet” and “Knowing”—connected by a big messy squiggle. Give him language for that tight tummy feeling days BEFORE soccer.',
        script:
          '“Between Not Knowing and Knowing is the Learning Space! Whenever anyone tries a new soccer kick, their tummy feels wobbly right here. Wobbly doesn’t mean stop—it means your brain is growing.”',
      },
      {
        title: 'Grant an Official “Sideline Observer Pass” in the Car',
        action:
          'Paradoxically, telling an anxious 4-year-old “You don’t have to do ANY drills today” lowers amygdala threat alarms enough that curiosity can switch back on.',
        script:
          '“Today at soccer, your ONLY job is sitting with me and watching how the games work. Even if coach calls everyone for a new drill, watching counts 100%.”',
      },
      {
        title: '15-Second Coach Pre-Brief: “Warm Ignore, Zero Spotlight”',
        action:
          'Well-meaning coaches call a hesitant child’s name (“Come try it, {child}!”), which feels like a blinding floodlight. Privately ask the coach at arrival to let him observe until he steps in.',
        script:
          '“(To coach:) {child} warms up best by watching quietly without being called on—we’ll hang on the sideline until he chooses to jump in!”',
      },
      {
        title: 'Use the “5-Minute Shame-Shield Exit” If He Bolts',
        action:
          'Staying on the field for an hour while other kids play and pack up cements deep public shame. Step calmly to a private tree or the car within 5 minutes to co-regulate.',
        script:
          '“That new drill felt way too fast today. Let’s go sit in our cozy private spot away from the crowd—you’re safe, and there’s always next week.”',
      },
      {
        title: 'Model Mom & Dad “Wobbling” Out Loud Every Day',
        action:
          '4-year-olds see adults do everything effortlessly, so not knowing feels like a defect. Narrate your own small struggles at home without frustration.',
        script:
          '“Hmm, I’ve never cooked this recipe before—I’m in my Learning Space! Part of me worries I’ll mess up, AND I can try one step.”',
      },
      {
        title: 'Play “Coach {child}” in the Hallway (Flip the Status)',
        action:
          'Roll a ball at home for 3 minutes where HE invents brand-new tricky drills for YOU—and you dramatically wobble, miss, and laugh.',
        script:
          '“Coach {child}, invent a super tricky soccer move for Dad! Whoa, I wobbled—good thing I’m in my Learning Space!”',
      },
      {
        title: 'Define Confidence as Self-Trust (Dr. Becky’s Core Rule)',
        action:
          'In “Confidence Isn’t Feeling Good. Confidence is Self-Trust,” Dr. Becky explains confidence is staying on your own side when uncomfortable—celebrate edge-sitting!',
        script:
          '“New drills felt scary today, and you listened to your body and watched two whole games beside me. That’s real self-trust.”',
      },
    ],
  },
];

/**
 * Deterministically picks today's daily tip index (rotating each calendar day),
 * plus an optional manual offset when the parent taps Next/Prev tip.
 */
export function getDailyTipIndex(trackId, totalTips, manualOffset = 0) {
  if (!totalTips || totalTips <= 0) return 0;
  const dayNumber = Math.floor(Date.now() / 86400000);
  let hash = 0;
  const str = String(trackId || '');
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) % 997;
  }
  const idx = (dayNumber + hash + manualOffset) % totalTips;
  return idx < 0 ? idx + totalTips : idx;
}
