/**
 * Safe Harbor — Long-Term Growth & Skill-Building Tracks
 *
 * Unlike SOS (emergency meltdown triage), Growth tracks focus on slow,
 * low-pressure daily reps over weeks and months—backed by Dr. Becky Kennedy's
 * Good Inside framework and peer-reviewed developmental psychology.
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
    whyItHappens:
      'When a bright, strong-willed, deeply feeling 4-year-old hates EVERY school (even with kind teachers), the problem isn’t the building—it’s Autonomy Starvation and Counterwill. For 6+ hours, adults dictate when he sits, transitions, who he plays near, and force his awake body onto a nap mat. Developmental psychologists call the instinctive pushback against constant external direction “counterwill”: his brain protects his personhood by declaring “I hate all schools!” You cannot cheerlead him into liking captivity; you help him warm up to school by restoring micro-pockets of agency, status, and choice.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy), Ch. 16: Rudeness and Defiance, Ch. 25: Building Confidence, & Ch. 29: Deeply Feeling Kids',
      media: 'Podcast: “Deeply Feeling Kids Need a Different Approach” & “How to Raise a Confident Kid”',
      science:
        'Self-Determination Theory—Autonomy, Competence & Relatedness (Deci & Ryan, 2000) & Gordon Neufeld’s Counterwill / Agency Protection in Early Childhood (Hold On to Your Kids).',
    },
    stages: [
      {
        title: 'Stage 1: Drop the Sales Pitch & Validate “Too Many Bosses”',
        desc: 'Stop trying to convince him school is fun; name how exhausting it feels to follow teacher rules all day so his guard drops.',
      },
      {
        title: 'Stage 2: Refill His “Power Cup” Before & After School',
        desc: 'Give 3 real morning power choices + 15 minutes of post-school “{child} Is the Boss” play where he makes 100% of the rules.',
      },
      {
        title: 'Stage 3: Partner With Teachers on Status, Play & Nap Agency',
        desc: 'Replace feeling managed with an official Classroom Helper job, parallel-play permission, and a quiet non-sleeper nap pouch.',
      },
      {
        title: 'Stage 4: Spot “One Pocket Where I Was the Boss”',
        desc: 'Shift from “loving all of school” to noticing one corner, project, or choice each day that belonged to {child}.',
      },
    ],
    dailyTips: [
      {
        title: 'Validate “Too Many Bosses” (Zero Cheerleading)',
        action:
          'When {child} says “I hate school,” trying to sell the positives (“Your teachers are nice! Friends are fun!”) triggers stronger counterwill because he feels unheard. Agree out loud that being told what to do for hours is genuinely hard.',
        script:
          '“You’re right, {child}—at school, teachers tell you when to clean up, who to play near, AND make you lie on a nap mat. Having bosses all day feels frustrating for a kid with big ideas! You don’t have to pretend you love rules.”',
      },
      {
        title: '15 Minutes of “{child} Is the Boss” Play After School',
        action:
          'After 6 hours of following adult rules, his autonomy tank is on empty. Set a 15-minute timer at home where HE directs Mom or Dad completely (within safety)—tell you where to sit, what silly voice to use, and what to build.',
        script:
          '“Teachers were in charge all day at school—for the next 15 minutes, YOU are the total Boss of Dad/Mom! Tell me exactly what to do first.”',
      },
      {
        title: 'Ask His Teacher for an Official “Classroom Specialist Job”',
        action:
          'Strong-willed 4-year-olds hate being *managed*, yet light up when trusted with *status and responsibility*. Ask his teacher for a daily job that gives him purpose during transitions (Line Scout, Plant Scientist, Book Inspector, Door Holder).',
        script:
          '“(To teacher:) {child} struggles when he feels directed all day, even when everyone is kind—could he have a small ‘helper job’ during tough transitions so he feels like your partner?”',
      },
      {
        title: 'Protect His Right to Choose How & Who He Plays With',
        action:
          'Well-meaning teachers often nudge “Go play blocks with Leo!”, which makes an autonomous child dig in and hate peers. Ask teachers to let him choose solo or parallel play first, and give {child} a respectful boundary script he owns.',
        script:
          '“Even at school, you get to listen to your body about play. If a teacher suggests a group and you want space, you can say: ‘I’m building solo right now, maybe next turn.’”',
      },
      {
        title: 'Upgrade Nap Mat Into a “Non-Sleeper Choice Pouch”',
        action:
          'Being forced to sleep when wide awake feels like punishment. Partner with his teacher so after 15 minutes of quiet body rest, {child} gets to open a special zipper pouch and *choose* between 2–3 silent items (Seek-and-Find book, reusable stickers, soft pipe cleaners).',
        script:
          '“Nobody can force a 4-year-old brain to sleep! After quiet rest starts, YOU get to pick which secret activity comes out of your nap pouch.”',
      },
      {
        title: 'Load 3 Real “Power Decisions” Into Every Morning',
        action:
          'Don’t ask fake choices (“Ready for shoes?”). Give 3 concrete morning choices where his vote genuinely wins—which snack goes in the top compartment, which silly handshake at the door, and whether to hop or tiptoe to the gate.',
        script:
          '“Before school rules start, we need three {child}-Boss decisions: pretzels or apple slices on top? Secret fist-bump or dinosaur high-five at drop-off?”',
      },
      {
        title: 'Ask “Where Were YOU the Boss Today?” (Never “Was School Good?”)',
        action:
          '“Did you like school today?” invites an automatic “NO!” Instead, at bedtime or dinner, ask a tiny agency-hunting question that trains his brain to recall moments he had control.',
        script:
          '“Tell me one thing YOU decided all by yourself at school today—even something tiny, like which marker color you grabbed or what you built!”',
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
      'Calm, zero-battle family meals where {child} trusts his own hunger cues, keeps unwanted food on the table, and gradually explores tiny tastes alongside safe rice.',
    whyItHappens:
      'Eating and sleeping are the only bodily functions a parent cannot physically force. When a deeply feeling 4-year-old senses mealtime pressure, his sympathetic nervous system releases adrenaline—which biologically shuts down appetite—while unwanted food near his safe food (plain, predictable white rice) triggers sensory fight-or-flight throwing to protect his autonomy.',
    sources: {
      book: 'Good Inside (Dr. Becky Kennedy), Ch. 22: Food and Eating Habits & Ch. 3: Know Your Job',
      media: 'Podcast: “Yes, One-Year-Olds Have Tantrums” (food throwing) & “When Food Feels Scary”',
      science:
        'Ellyn Satter’s Division of Responsibility in Feeding (sDOR, Child of Mine) & Dr. Kay Toomey’s SOS Approach to Feeding (“No-Thank-You / Learning Bowl” sensory hierarchy).',
    },
    stages: [
      {
        title: 'Stage 1: End Table Battles & Replace Throwing',
        desc: 'Zero bite-pressure + introduce a neutral “No-Thank-You Bowl” so unwanted food goes in a bowl instead of on the floor.',
      },
      {
        title: 'Stage 2: Rebuild True Meal Hunger (Snack Windows)',
        desc: 'Serve sit-down snacks at scheduled times and close the kitchen 90–120 mins before meals (water only) so natural hunger returns.',
      },
      {
        title: 'Stage 3: Safe Rice Anchor + Pea-Sized Exposure',
        desc: 'Always serve safe rice alongside a comically tiny (1-pea) portion of family food on a separate dish with zero expectation to eat it.',
      },
      {
        title: 'Stage 4: Playful Sensory Curiosity',
        desc: 'Low-stakes touching, smelling, cooking helper roles, and calm table conversation unrelated to what he eats.',
      },
    ],
    dailyTips: [
      {
        title: 'Put Out a “No-Thank-You Bowl” Before He Sits Down',
        action:
          'Throwing happens when unwanted food on his plate feels like an invasion. Place an empty small bowl right next to his plate before friction starts. If he throws anyway, calmly move the plate out of reach without anger.',
        script:
          '“{child}, you never have to eat anything your body doesn’t want. Food stays on the table—anything you don’t want near your rice can go right into this No-Thank-You bowl.”',
      },
      {
        title: 'Practice Strict Division of Responsibility (Zero Bite-Talk)',
        action:
          'Your job: what, when, and where food is served (always including 1 safe anchor like rice). His job: whether and how much he eats—even if it’s 100% rice today. Drop all coaxing, bribing, or praising bites.',
        script:
          '“Here’s dinner: rice, chicken, and cucumbers. Your tummy is the boss of what you eat tonight—no pressure at all.”',
      },
      {
        title: 'Close Grazing 90–120 Minutes Before Meals',
        action:
          'Constant snacking keeps blood sugar just high enough to erase mealtime hunger. Serve snacks seated at the table, then hold a warm boundary 90–120 mins before dinner so he arrives genuinely hungry.',
        script:
          '“Kitchen is resting until dinner so our tummies get ready! You’re allowed to be mad about waiting—want a sip of water while we play?”',
      },
      {
        title: 'Serve “Deconstructed” & Family-Style',
        action:
          'Mixed textures or sauces touching white rice trigger instant disgust in sensitive 4-year-olds. Serve plain rice in his bowl and keep other foods in center bowls with big tongs he can operate himself.',
        script:
          '“Your rice is all plain just how you like it. If you want to be the tongs-boss and put one tiny piece in the explorer bowl, go for it!”',
      },
      {
        title: 'Use the “1 Corn Kernel / 1 Rice-Sized Piece” Rule',
        action:
          'Full toddler portions look overwhelming and scary. Offer microscopic “learning” pieces (one single bean, one tiny shred of meat) on a separate side plate—tiny feels safe enough to eventually sniff or lick.',
        script:
          '“I put one teeny-tiny ant-sized piece on the side plate just to say hi. You don’t have to eat it!”',
      },
      {
        title: 'Treat School Pickup as “Real Second Lunch” (Zero Guilt)',
        action:
          'Busy, noisy classrooms make eating at school extra hard for cautious kids. Pack zero-pressure safe finger foods + rice at school, and plan a calm, nutrient-dense “post-school platter” right at pickup without lecturing about his lunchbox.',
        script:
          '“School is so busy it’s hard for tummies to eat there! I brought your crunchy snack box for the ride home.”',
      },
      {
        title: 'Take the Spotlight Completely Off His Plate',
        action:
          'Sensitive kids freeze when watched. Angle your body slightly, eat your own meal with enjoyment, and play a silly table game (“Two Truths & a Silly Lie” or “Would You Rather”) without looking at his fork.',
        script:
          '“Wait—would you rather have spaghetti for hair or marshmallows for toes?!”',
      },
    ],
  },

  // ── 2. SCHOOL SAFETY & AFTER-SCHOOL RESTRAINT COLLAPSE ──────
  {
    id: 'school-safe-harbor',
    childId: 'child1',
    badge: 'School & Separation',
    title: 'School Safety & Pickup Restraint Collapse',
    currentReality:
      'Says he hates everything about school (new kids feel scary, hates naps, hates learning Chinese), tells us “good day” at pickup, then immediately breaks down from holding it in all day and being starving.',
    northStar:
      '{child} feels tethered to Mom & Dad during the school day, refuels smoothly at pickup before crashing, and slowly builds safety around classmates, rest time, and Chinese.',
    whyItHappens:
      'Saying “good day” at the door and exploding two minutes later is textbook After-School Restraint Collapse: {child} burns 100% of his executive energy masking around unfamiliar peers, lying still at nap, and hearing a language (Chinese) he hasn’t mastered yet—all on an empty stomach. He melts down WITH you because you are his Safe Harbor. And when a 4-year-old says “I hate everything,” it translates to: “Unfamiliar things make me feel unsafe and alone.”',
    sources: {
      book: 'Good Inside, Ch. 27: Separation Anxiety, Ch. 20: Hesitation & Shyness, & Ch. 29: Deeply Feeling Kids',
      media: 'Article: “How to Help Your Child With Separation Anxiety” & Back-to-School Toolkit',
      science:
        'After-School Restraint Collapse (Andrea Loewen Nair; Gordon Neufeld & Gabor Maté, Hold On to Your Kids) + executive-function & glycemic depletion in preschoolers.',
    },
    stages: [
      {
        title: 'Stage 1: Silent “Feed-First” Pickup Protocol',
        desc: 'Bring safe food directly to pickup, hug warmly, and ask ZERO questions about school for the first 30–45 minutes.',
      },
      {
        title: 'Stage 2: Validate “I Hate School” + Pocket Bridge',
        desc: 'Stop trying to convince him school is fun; validate how hard it feels and send a physical Mom/Dad connection anchor for nap time.',
      },
      {
        title: 'Stage 3: Lower Nap & Chinese Threat Levels',
        desc: 'Partner with teachers on a quiet-rest alternative during nap, and flip Chinese at home into zero-quiz comedy where he feels competent.',
      },
      {
        title: 'Stage 4: Shrink “Scary Kids” to One Safe Buddy',
        desc: 'Build 1-on-1 familiarity with a single gentle classmate outside school so the classroom has one safe peer anchor.',
      },
    ],
    dailyTips: [
      {
        title: 'The Zero-Question, Snack-in-Hand Pickup',
        action:
          'Greet him with a huge smile, hand him substantial safe food BEFORE buckling into the car, and ask zero questions (“How was school? What did you eat?”) for 30+ minutes. Even positive questions drain an empty brain.',
        script:
          '“{child}! So happy to see your face. Here’s your snack—you don’t have to talk at all, just munch and rest.”',
      },
      {
        title: 'Validate “I Hate Everything” Without Selling School',
        action:
          'Trying to cheerlead (“Your teachers are so nice! Chinese is cool!”) accidentally makes him feel misunderstood. Validate every single hard part while holding steady confidence that he can handle it.',
        script:
          '“School asks SO much of you, {child}—new kids you don’t know yet, Chinese words that sound unfamiliar, AND lying still at nap. No wonder part of you hates going! You can hate those parts, and I’m right here with you.”',
      },
      {
        title: 'Draw a “Nap-Time Hug Button” on Both Wrists',
        action:
          'Nap time is when classroom distractions stop and separation loneliness spikes. Draw matching small hearts on your wrist and his wrist (or tuck a family photo in his nap bag) so he has a tangible tether while resting.',
        script:
          '“Whenever nap time feels boring or lonely, press this heart on your wrist—it sends a hug straight to my wrist, and I’m pressing mine back to you.”',
      },
      {
        title: 'Ask Teachers for a “Quiet Rest Bag” on His Nap Mat',
        action:
          'For non-napping 4-year-olds, lying motionless for 60+ minutes feels like confinement. Ask his teacher if {child} can quietly hold a small soft fidget, lovie, or look at a picture book on his mat after 15 minutes of resting.',
        script:
          '“I talked with your teacher—your body doesn’t have to fall asleep at nap, it just gets quiet cozy time with your special buddy.”',
      },
      {
        title: 'Take the Shame Out of Chinese (Play the Clueless Student)',
        action:
          'Deeply feeling kids hate subjects where they don’t understand every word right away—it triggers “I’m failing” panic. Never quiz him on Chinese; either keep home 100% demand-free or let HIM laugh at you getting words silly-wrong.',
        script:
          '“Wait… does ‘nǐ hǎo’ mean ‘giant purple dinosaur’?! Tell silly Dad—no way!”',
      },
      {
        title: 'Turn “Scary New Kids” Into ONE Familiar Face',
        action:
          'A group of 15 preschoolers triggers social threat detection, whereas one calm classmate at a park with Mom/Dad feels safe. Ask his teacher who sits near him or has a gentle temperament for a 25-minute playground meetup.',
        script:
          '“Walking into a room of lots of kids feels big. Let’s just meet one kid at the playground with Mom and Dad right beside you.”',
      },
      {
        title: 'Expect & Welcome the 4 PM Release Wave',
        action:
          'When he says “good day” and melts down 3 minutes later, remind yourself: “He saved his hardest feelings for his safest people.” Dim lights at home, put out safe snacks, and let him cry or decompress with zero lessons.',
        script:
          '“You held your body together all day long at school, {child}. You’re home safe now—you can let all the tired feelings out.”',
      },
    ],
  },

  // ── 3. BRAVERY IN THE "LEARNING SPACE" (NEW THINGS & SOCCER) ─
  {
    id: 'brave-learning-space',
    childId: 'child1',
    badge: 'Confidence & Bravery',
    title: 'Bravery in the “Learning Space” (Trying New Things)',
    currentReality:
      'Very scared to try new things even with us right there—at soccer class, when asked to try a new drill, he broke down, ran away, and cried on the field for an hour after everyone left.',
    northStar:
      '{child} recognizes that feeling “wobbly” when something is new is normal and safe, warms up from the sideline without shame, and takes small brave steps at his own pace.',
    whyItHappens:
      'Dr. Becky calls the gap between Not Knowing and Knowing “The Learning Space.” Deeply feeling 4-year-olds secretly expect themselves to know a new soccer drill instantly; being asked to perform something unfamiliar in front of peers triggers acute exposure/shame flight (“Everyone will see I can’t do it!”). Once he bolts and cries, noticing other kids watching or going home locks in a secondary shame spiral that can last an hour.',
    sources: {
      book: 'Good Inside, Ch. 25: Building Confidence, Ch. 26: Perfectionism, & Ch. 20: Hesitation and Shyness',
      media: 'Article: “The Learning Space™ Is Key to Building Resilience” & Podcast: “Confidence is Self-Trust”',
      science:
        'Pediatric CBT Graded Exposure (breaking avoidance + shame loops), Vygotsky’s scaffolding, & Carol Dweck’s Growth Mindset research on process vs. performance.',
    },
    stages: [
      {
        title: 'Stage 1: Normalize the “Wobbly Learning Space” at Home',
        desc: 'Draw the Learning Space map when calm and model Mom & Dad making goofy mistakes out loud every day.',
      },
      {
        title: 'Stage 2: Pre-Class “Sideline Observer Pass”',
        desc: 'Remove performance pressure BEFORE arriving—explicitly make watching from Mom/Dad’s lap 100% allowed + ask coach not to spotlight him.',
      },
      {
        title: 'Stage 3: Shame-Shield Exit & Private Previews',
        desc: 'Protect him from long public crying spirals (step off early to regulate) + play 3-minute silly backyard “Coach {child}” games.',
      },
      {
        title: 'Stage 4: Micro-Reps (“Watch 1, Try 1 Together”)',
        desc: 'Celebrate listening to his body and staying near the edge until he chooses 30-second brave tries.',
      },
    ],
    dailyTips: [
      {
        title: 'Draw the “Squiggly Learning Space” on Paper (When Calm)',
        action:
          'At home when relaxed, draw two dots—“Not Knowing Yet” and “Knowing”—connected by a big messy squiggle. Give him language for that tight tummy feeling BEFORE the next soccer class.',
        script:
          '“Between Not Knowing and Knowing is the Learning Space! Whenever anyone tries a new soccer kick, their tummy feels wobbly here. Feeling wobbly doesn’t mean stop—it means your brain is growing.”',
      },
      {
        title: 'Give Him an Official “Sideline Observer Pass” in the Car',
        action:
          'Paradoxically, telling an anxious 4-year-old “You don’t have to do ANY drills today” lowers his amygdala threat alarm enough that curiosity can eventually turn back on.',
        script:
          '“Today at soccer, your ONLY job is sitting with me and watching how the games work. Even if coach calls everyone for a new drill, you get to check with your body first—watching counts 100%.”',
      },
      {
        title: '15-Second Coach Pre-Brief: “Warm Ignore, Zero Spotlight”',
        action:
          'Well-meaning coaches call a hesitant child’s name (“Come on buddy, try it!”), which feels like a blinding stage spotlight. Ask the coach privately at arrival to let {child} watch from the sideline with zero coaxing until he steps in himself.',
        script:
          '“(To coach:) {child} warms up best by watching quietly without being called on—we’ll hang on the edge until he’s ready to jump in!”',
      },
      {
        title: 'Use the “5-Minute Shame-Shield Exit” If He Bolts',
        action:
          'If a new drill triggers a flight-and-tears spiral, don’t stay on the field for an hour while kids watch or pack up—that wires the field with humiliation. Scoop/walk him calmly to a private tree or the car within 5 minutes to co-regulate.',
        script:
          '“That new drill surprised your body and felt way too big today, {child}. Let’s go sit in our cozy car spot away from the crowd. You’re safe, and there’s always next week.”',
      },
      {
        title: 'Model Mom & Dad “Wobbling” Out Loud at Home',
        action:
          '4-year-olds see adults do everything effortlessly, so not knowing feels like something is broken in them. Narrate your own small struggles every day without frustration.',
        script:
          '“Hmm, I’ve never cooked this recipe before—I’m in my Learning Space! Part of me feels nervous I’ll mess it up, AND I can try one step at a time.”',
      },
      {
        title: 'Play “Coach {child}” at Home (Flip the Status)',
        action:
          'Kick a ball in the hallway or yard for 3 minutes where HE invents silly drills for YOU—and you hilariously wobble or miss. Being in charge dissolves fear around the activity.',
        script:
          '“Coach {child}, invent a super tricky soccer move for Dad! Whoa, I wobbled—good thing I’m in my Learning Space!”',
      },
      {
        title: 'Praise Self-Trust, Not Performance',
        action:
          'Dr. Becky teaches that true confidence isn’t “being good at soccer”—it’s trusting “I can feel uncomfortable and stay on my own side.” Celebrate tiny boundary-edge moments.',
        script:
          '“New drills felt scary today, and you stayed right by the sideline with me and watched two whole games. That’s real bravery.”',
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
