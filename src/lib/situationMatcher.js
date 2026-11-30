import { computeStrategyStats } from './insights.js';

/**
 * Curated real-life meltdown & friction situations for quick 1-tap triage.
 * The UI shows the top 6 most-used chips for this family, adapting over time
 * as parents check chips or type matching situations.
 */
export const SITUATION_CHIPS = [
  {
    id: 'screaming',
    label: 'Screaming / Crying',
    triggers: ['flooded', 'overtired'],
    prefersLowWords: true,
    inferredFlooded: true,
    strategyBoosts: ['calm-body-fewest-words', 'pilot-in-turbulence', 'small-safe-space'],
    keywords: [
      'scream', 'screaming', 'cry', 'crying', 'meltdown', 'tantrum',
      'yell', 'yelling', 'shriek', 'wail', 'hysterical', 'losing it', 'sobbing',
    ],
  },
  {
    id: 'saying-no',
    label: 'Saying "No!"',
    triggers: ['boundaries'],
    prefersLowWords: false,
    strategyBoosts: [
      'true-boundary-what-i-will-do',
      'step-out-of-power-struggle',
      'two-choice-agency',
    ],
    keywords: [
      'no', 'refuse', 'refusing', 'wont', "won't", 'defiant', 'ignoring',
      'ignore', 'stubborn', 'argue', 'arguing', 'pushback', 'listening',
    ],
  },
  {
    id: 'hitting',
    label: 'Hitting / Throwing',
    triggers: ['physical'],
    prefersLowWords: true,
    strategyBoosts: [
      'safety-boundary-wont-let-you',
      'redirect-body-urge',
      'protect-your-body-no-guilt',
    ],
    keywords: [
      'hit', 'hitting', 'kick', 'kicking', 'throw', 'throwing', 'bite', 'biting',
      'push', 'pushing', 'shove', 'slam', 'spit', 'hurt', 'punch', 'pinch', 'scratch',
    ],
  },
  {
    id: 'talk-backfires',
    label: 'Talking Makes It Worse',
    triggers: ['dfk', 'flooded'],
    prefersLowWords: true,
    inferredFlooded: true,
    strategyBoosts: [
      'silent-sturdy-anchor',
      'micro-whisper-goodness',
      'sensory-reset-no-demands',
    ],
    keywords: [
      'talk', 'talking', 'worse', 'shut up', 'go away', 'angrier', 'cant hear',
      "can't hear", 'shame', 'deeply feeling', 'leave me', 'stop talking', 'dont look',
    ],
  },
  {
    id: 'bedtime',
    label: 'Bedtime / Bath',
    triggers: ['transitions', 'overtired', 'boundaries'],
    setsTired: true,
    strategyBoosts: [
      'soft-landing-rhythm',
      'playful-bridge',
      'two-choice-agency',
      'drop-demands-coregulate',
    ],
    keywords: [
      'bed', 'bedtime', 'sleep', 'nap', 'bath', 'shower', 'pajama', 'pajamas',
      'pjs', 'brush', 'teeth', 'toothbrush', 'night', 'story', 'lights',
    ],
  },
  {
    id: 'screens',
    label: 'Screen Time Off',
    triggers: ['transitions', 'boundaries'],
    strategyBoosts: [
      'join-before-leading',
      'two-things-are-true',
      'true-boundary-what-i-will-do',
    ],
    keywords: [
      'tv', 'ipad', 'tablet', 'screen', 'youtube', 'show', 'cartoon',
      'video', 'phone', 'turn off', 'pause', 'episode', 'movie',
    ],
  },
  {
    id: 'getting-dressed',
    label: 'Shoes / Getting Dressed',
    triggers: ['transitions', 'boundaries', 'frustrated'],
    strategyBoosts: ['playful-bridge', 'team-up-micro-step', 'two-choice-agency'],
    keywords: [
      'shoe', 'shoes', 'sock', 'socks', 'coat', 'jacket', 'shirt', 'pants',
      'dress', 'dressed', 'clothes', 'zipper', 'boots', 'hat', 'potty', 'diaper',
    ],
  },
  {
    id: 'leaving',
    label: 'Leaving / Car Seat',
    triggers: ['transitions', 'boundaries'],
    strategyBoosts: [
      'join-before-leading',
      'playful-bridge',
      'true-boundary-what-i-will-do',
    ],
    keywords: [
      'leave', 'leaving', 'park', 'playground', 'car', 'carseat', 'seat',
      'buckle', 'school', 'daycare', 'dropoff', 'pickup', 'store', 'go home',
    ],
  },
  {
    id: 'overtired',
    label: 'Overtired / Hungry',
    triggers: ['overtired', 'flooded'],
    setsTired: true,
    prefersLowWords: true,
    strategyBoosts: [
      'drop-demands-coregulate',
      'soft-landing-rhythm',
      'calm-body-fewest-words',
    ],
    keywords: [
      'tired', 'overtired', 'exhausted', 'sleepy', 'hungry', 'hangry',
      'snack', 'battery', 'crash', 'cranky', 'late', 'evening', 'witching',
    ],
  },
  {
    id: 'sibling',
    label: 'Sibling / Sharing',
    triggers: ['sharing', 'physical'],
    strategyBoosts: [
      'sportscast-protect-turns',
      'safety-boundary-wont-let-you',
      'two-things-are-true',
    ],
    keywords: [
      'brother', 'arlo', 'liam', 'baby', 'sibling', 'share', 'sharing',
      'mine', 'turn', 'grab', 'grabbed', 'toy', 'toys', 'fair', 'unfair', 'wait',
    ],
  },
  {
    id: 'frustrated',
    label: 'Stuck / Scared of New',
    triggers: ['frustrated', 'flooded'],
    strategyBoosts: ['jump-into-the-hole', 'team-up-micro-step', 'small-safe-space'],
    keywords: [
      'stuck', 'cant do', "can't do", 'broken', 'broke', 'wrong', 'plan',
      'changed', 'ruined', 'perfection', 'lego', 'puzzle', 'draw', 'frustrated',
      'hard', 'soccer', 'drill', 'coach', 'class', 'scared', 'afraid', 'shy',
      'new thing', 'ran away', 'participate',
    ],
  },
  {
    id: 'mealtime',
    label: 'Refusing Meal / Throwing Food',
    triggers: ['boundaries', 'physical', 'overtired'],
    strategyBoosts: [
      'safe-food-anchor-discard-bowl',
      'step-out-of-power-struggle',
      'two-choice-agency',
    ],
    keywords: [
      'eat', 'eating', 'food', 'dinner', 'lunch', 'breakfast', 'meal',
      'table', 'chair', 'yucky', 'plate', 'cup', 'milk', 'rice', 'snack',
      'snacks', 'snacking', 'picky', 'throw food', 'throws food', 'throwing food',
    ],
  },
  {
    id: 'after-school',
    label: 'After-School Crash',
    triggers: ['overtired', 'flooded', 'dfk'],
    setsTired: true,
    prefersLowWords: true,
    strategyBoosts: [
      'soft-landing-rhythm',
      'sensory-reset-no-demands',
      'drop-demands-coregulate',
    ],
    keywords: [
      'school', 'preschool', 'pickup', 'dropoff', 'nap', 'chinese',
      'teacher', 'classmates', 'starving', 'bottled', 'collapse',
    ],
  },
  {
    id: 'whining',
    label: 'Whining / Clinging',
    triggers: ['overtired', 'frustrated'],
    strategyBoosts: ['validate-magnitude', 'drop-demands-coregulate', 'playful-bridge'],
    keywords: [
      'whine', 'whining', 'cling', 'clingy', 'carry', 'hold me',
      'want mom', 'want dad', 'only mom', 'only dad', 'miss', 'separation',
    ],
  },
  {
    id: 'public',
    label: 'Public / Field Meltdown',
    triggers: ['flooded', 'physical', 'boundaries'],
    prefersLowWords: true,
    strategyBoosts: ['small-safe-space', 'pilot-in-turbulence', 'calm-body-fewest-words'],
    keywords: [
      'public', 'store', 'grocery', 'restaurant', 'target', 'costco',
      'mall', 'outside', 'staring', 'people', 'embarrassed', 'floor', 'field',
    ],
  },
];

const CHIP_MAP = new Map(SITUATION_CHIPS.map((c) => [c.id, c]));

export function getChipById(id) {
  return CHIP_MAP.get(id) || null;
}

/**
 * Returns all chips sorted with the family's most frequently used chips first,
 * breaking ties by curated default priority order.
 */
export function getOrderedSituationChips(chipUsage = {}) {
  return [...SITUATION_CHIPS]
    .map((chip, idx) => ({
      ...chip,
      usageCount: Number(chipUsage?.[chip.id] || 0),
      defaultIndex: idx,
    }))
    .sort((a, b) => b.usageCount - a.usageCount || a.defaultIndex - b.defaultIndex);
}

function tokenize(text) {
  return (text || '')
    .toLowerCase()
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);
}

/**
 * Matches strategies against any combination of checked chips + manual free-text input,
 * incorporating historical family win rates for the active child, favorites, and Tired Mode.
 */
export function matchStrategiesForSituation(
  allStrategies,
  logs,
  favorites,
  { selectedChipIds = [], query = '', isTired = false } = {}
) {
  const cleanQuery = (query || '').trim().toLowerCase();
  const tokens = tokenize(cleanQuery);

  // Detect chips implicitly mentioned by manual input text
  const selectedSet = new Set(selectedChipIds);
  const inferredChipIds = [];
  if (cleanQuery.length >= 2) {
    for (const chip of SITUATION_CHIPS) {
      if (selectedSet.has(chip.id)) continue;
      const hit = chip.keywords.some((kw) =>
        kw.includes(' ')
          ? cleanQuery.includes(kw)
          : tokens.some((t) => t === kw || (kw.length >= 4 && t.startsWith(kw)))
      );
      if (hit) inferredChipIds.push(chip.id);
    }
  }

  const activeChips = [
    ...selectedChipIds.map((id) => ({ chip: CHIP_MAP.get(id), weight: 1.0 })),
    ...inferredChipIds.map((id) => ({ chip: CHIP_MAP.get(id), weight: 0.75 })),
  ].filter((entry) => Boolean(entry.chip));

  const inferredTired =
    isTired || activeChips.some((entry) => Boolean(entry.chip.setsTired));
  const inferredFlooded = activeChips.some((entry) => Boolean(entry.chip.inferredFlooded));
  const wantsLowWords =
    inferredTired || activeChips.some((entry) => Boolean(entry.chip.prefersLowWords));

  // Pick the most prominent trigger ID for quick logging pre-fill
  const triggerCounts = new Map();
  for (const { chip, weight } of activeChips) {
    chip.triggers.forEach((tId, idx) => {
      const pts = (idx === 0 ? 2 : 1) * weight;
      triggerCounts.set(tId, (triggerCounts.get(tId) || 0) + pts);
    });
  }
  let primaryTriggerId = inferredTired ? 'overtired' : 'flooded';
  let topTriggerPts = 0;
  for (const [tId, pts] of triggerCounts.entries()) {
    if (pts > topTriggerPts) {
      topTriggerPts = pts;
      primaryTriggerId = tId;
    }
  }

  const overallStats = computeStrategyStats(logs);
  const triggerStats = computeStrategyStats(logs, { triggerId: primaryTriggerId });

  const scored = allStrategies.map((strategy) => {
    const stat = triggerStats.get(strategy.id) || overallStats.get(strategy.id) || null;
    const isFav = favorites.includes(strategy.id);
    let score = 0;
    const matchedReasons = [];

    // 1. Chip matches (explicit checkboxes + inferred from text)
    for (const { chip, weight } of activeChips) {
      if (chip.strategyBoosts.includes(strategy.id)) {
        score += 7.5 * weight;
        if (!matchedReasons.includes(chip.label)) matchedReasons.push(chip.label);
      } else if (
        chip.triggers.some(
          (t) => strategy.triggers?.includes(t) || strategy.triggerId === t
        )
      ) {
        score += 4.0 * weight;
        if (!matchedReasons.includes(chip.label)) matchedReasons.push(chip.label);
      }
    }

    // 2. Direct free-text match against strategy title, scripts, and cues
    if (tokens.length > 0) {
      const titleLower = (strategy.title || '').toLowerCase();
      const bodyHaystack = [
        strategy.title,
        strategy.principle,
        strategy.scriptStandard,
        strategy.scriptFlooded,
        strategy.bodyAction,
        strategy.mgi,
      ]
        .join(' ')
        .toLowerCase();

      let tokenHits = 0;
      for (const t of tokens) {
        if (titleLower.includes(t)) {
          score += strategy.isCustom ? 5.5 : 3.2;
          tokenHits += 1;
        } else if (bodyHaystack.includes(t)) {
          score += strategy.isCustom ? 3.5 : 1.6;
          tokenHits += 1;
        }
      }
      if (tokenHits > 0 && strategy.isCustom) {
        matchedReasons.unshift('Your custom script');
      }
    }

    // 3. Family history, favorites, and Tired / Low-Words modifiers
    if (stat) score += stat.score * 2.5;
    if (isFav) score += 1.4;
    if (inferredTired && strategy.worksWhenTired) score += 2.4;
    if (wantsLowWords && strategy.lowWords) score += 1.6;
    if (strategy.id === 'after-storm-repair') score -= 4.0;

    return {
      strategy,
      stat,
      isTriggerSpecific: triggerStats.has(strategy.id),
      isFav,
      score,
      matchedReasons: matchedReasons.slice(0, 2),
    };
  });

  scored.sort((a, b) => b.score - a.score);

  const summaryLabels = activeChips.slice(0, 3).map((c) => c.chip.label);
  const matchSummary =
    summaryLabels.length > 0
      ? summaryLabels.join(' + ')
      : cleanQuery
        ? `“${query.trim()}”`
        : '';

  return {
    topMatches: scored.slice(0, 3),
    primaryTriggerId,
    inferredTired,
    inferredFlooded,
    inferredChipIds,
    matchSummary,
  };
}
