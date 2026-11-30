import { useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Plus, Search, Sparkles, X } from 'lucide-react';
import {
  getOrderedSituationChips,
  matchStrategiesForSituation,
} from '../lib/situationMatcher';
import StrategyCard from './StrategyCard';

export default function QuickSituationMatcher({
  profile,
  activeParentName,
  allStrategies,
  logs,
  favorites,
  chipUsage,
  isTired,
  onRecordChipUsage,
  onToggleFav,
  onOpenLogSheet,
  onAddCustomScript,
  onDeleteCustomScript,
}) {
  const [query, setQuery] = useState('');
  const [selectedChipIds, setSelectedChipIds] = useState([]);
  const [showAllChips, setShowAllChips] = useState(false);
  const [saveFormOpen, setSaveFormOpen] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customScript, setCustomScript] = useState('');
  const [customShort, setCustomShort] = useState('');

  const orderedChips = useMemo(
    () => getOrderedSituationChips(chipUsage),
    [chipUsage]
  );

  // Always show top 6 most-used chips + any currently checked chip outside the top 6
  const visibleChips = useMemo(() => {
    if (showAllChips) return orderedChips;
    const top6 = orderedChips.slice(0, 6);
    const topIds = new Set(top6.map((c) => c.id));
    const extras = orderedChips.filter(
      (c) => !topIds.has(c.id) && selectedChipIds.includes(c.id)
    );
    return [...top6, ...extras];
  }, [orderedChips, showAllChips, selectedChipIds]);

  const isActive = selectedChipIds.length > 0 || query.trim().length >= 2;

  const matchResult = useMemo(() => {
    if (!isActive) return null;
    return matchStrategiesForSituation(allStrategies, logs, favorites, {
      selectedChipIds,
      query,
      isTired,
    });
  }, [isActive, allStrategies, logs, favorites, selectedChipIds, query, isTired]);

  const handleToggleChip = (chipId) => {
    const isRemoving = selectedChipIds.includes(chipId);
    setSelectedChipIds((prev) =>
      isRemoving ? prev.filter((id) => id !== chipId) : [...prev, chipId]
    );
    if (!isRemoving && onRecordChipUsage) {
      onRecordChipUsage([chipId]);
    }
  };

  const handleClearAll = () => {
    setQuery('');
    setSelectedChipIds([]);
    setSaveFormOpen(false);
  };

  const handleOpenSaveForm = () => {
    const suggestedTitle =
      query.trim() ||
      (matchResult?.matchSummary ? `For ${matchResult.matchSummary}` : '');
    setCustomTitle(suggestedTitle.slice(0, 60));
    setCustomScript('');
    setCustomShort('');
    setSaveFormOpen(true);
  };

  const handleSaveCustom = (e) => {
    e.preventDefault();
    if (!customTitle.trim() || !customScript.trim()) return;
    const triggerId = matchResult?.primaryTriggerId || 'boundaries';
    onAddCustomScript({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      createdBy: activeParentName || profile.parent1Name || 'Mom',
      triggerId,
      triggers: [triggerId],
      title: customTitle.trim(),
      principle: 'Our Family Script',
      worksWhenTired: true,
      lowWords: Boolean(customShort.trim()),
      mgi: `Saved by ${activeParentName || 'Parent'} for what works in our home.`,
      scriptFlooded: customShort.trim() || customScript.trim(),
      scriptStandard: customScript.trim(),
      bodyAction: '',
      avoid: [],
      isCustom: true,
    });
    setSaveFormOpen(false);
    setCustomTitle('');
    setCustomScript('');
    setCustomShort('');
  };

  const hiddenCount = Math.max(0, orderedChips.length - visibleChips.length);

  return (
    <section
      className="surface-card"
      style={{
        padding: '14px 14px 13px',
        gap: 10,
        borderColor: isActive ? 'var(--sage-600)' : undefined,
      }}
      aria-label="Quick situation finder"
    >
      <div className="section-header">
        <span
          className="section-label"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--sage-700)' }}
        >
          <Sparkles size={13} />
          Flustered? Quick Match
        </span>
        {isActive ? (
          <button
            type="button"
            className="filter-chip"
            style={{ minHeight: 28, padding: '0 9px', fontSize: '0.74rem' }}
            onClick={handleClearAll}
          >
            Clear
          </button>
        ) : (
          <span style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
            Top 6 adapt over time
          </span>
        )}
      </div>

      {/* Quick Manual Situation Input */}
      <div style={{ position: 'relative' }}>
        <Search
          size={16}
          color="var(--ink-muted)"
          style={{
            position: 'absolute',
            left: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
          }}
        />
        <input
          id="sos-quick-situation-input"
          type="text"
          className="text-input"
          style={{ paddingLeft: 36, paddingRight: query ? 36 : 12, minHeight: 42 }}
          placeholder={`Type what’s happening with ${profile.childName || 'Liam'}…`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button
            type="button"
            aria-label="Clear situation text"
            onClick={() => setQuery('')}
            style={{
              position: 'absolute',
              right: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 26,
              height: 26,
              borderRadius: '50%',
              border: 'none',
              background: 'var(--surface-muted)',
              color: 'var(--ink-secondary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* 6 Adaptive Multi-Select Checkboxes */}
      <div className="chip-wrap" role="group" aria-label="Quick situation checkboxes">
        {visibleChips.map((chip) => {
          const checked = selectedChipIds.includes(chip.id);
          return (
            <button
              key={chip.id}
              type="button"
              id={`quick-chip-${chip.id}`}
              className={`filter-chip ${checked ? 'active' : ''}`}
              aria-pressed={checked}
              onClick={() => handleToggleChip(chip.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '6px 11px',
              }}
            >
              {checked && <Check size={13} strokeWidth={2.6} />}
              <span>{chip.label}</span>
            </button>
          );
        })}

        {hiddenCount > 0 && (
          <button
            type="button"
            className="filter-chip"
            onClick={() => setShowAllChips(true)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 3,
              padding: '6px 10px',
              borderStyle: 'dashed',
              color: 'var(--ink-muted)',
            }}
          >
            <span>More (+{hiddenCount})</span>
            <ChevronDown size={13} />
          </button>
        )}

        {showAllChips && (
          <button
            type="button"
            className="filter-chip"
            onClick={() => setShowAllChips(false)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 3,
              padding: '6px 10px',
              color: 'var(--ink-muted)',
            }}
          >
            <span>Show top 6</span>
            <ChevronUp size={13} />
          </button>
        )}
      </div>

      {/* Instant Matched Scripts */}
      {isActive && matchResult && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            marginTop: 4,
            paddingTop: 10,
            borderTop: '1px solid var(--border-soft)',
          }}
        >
          <div className="section-header" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
            <span className="section-label">
              Best Right Now
              {matchResult.matchSummary ? ` · ${matchResult.matchSummary}` : ''}
            </span>
            <span style={{ fontSize: '0.73rem', color: 'var(--ink-muted)' }}>
              Backed by Dr. Becky’s <em>Good Inside</em> & clinical child development (sources cited on each card)
            </span>
          </div>

          <div className="strategy-list">
            {matchResult.topMatches.map(({ strategy, stat, isTriggerSpecific, isFav }) => (
              <StrategyCard
                key={strategy.id}
                strategy={strategy}
                childName={profile.childName}
                stat={stat}
                isTriggerSpecific={isTriggerSpecific}
                isFav={isFav}
                defaultLowWords={false}
                showShortHint={matchResult.inferredTired}
                onToggleFav={onToggleFav}
                onDeleteCustom={onDeleteCustomScript}
                onQuickLog={(strat, outcome) => {
                  const usedChips = [
                    ...selectedChipIds,
                    ...(matchResult.inferredChipIds || []),
                  ];
                  if (usedChips.length > 0 && onRecordChipUsage) {
                    onRecordChipUsage(usedChips);
                  }
                  onOpenLogSheet({
                    triggerId: matchResult.primaryTriggerId,
                    strategyId: strat.id,
                    strategyTitle: strat.title,
                    outcome,
                    wasTired: matchResult.inferredTired,
                    wasFlooded: matchResult.inferredFlooded,
                    notes: query.trim() || '',
                  });
                }}
              />
            ))}
          </div>

          {/* Save Custom Script Escape Hatch */}
          {!saveFormOpen ? (
            <button
              type="button"
              className="btn-secondary"
              style={{ minHeight: 38, fontSize: '0.82rem' }}
              onClick={handleOpenSaveForm}
            >
              <Plus size={15} />
              None quite fit? Save a custom script for this
            </button>
          ) : (
            <form
              onSubmit={handleSaveCustom}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                padding: 12,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--surface-muted)',
              }}
            >
              <div className="section-header">
                <span className="section-label">Save Custom Script</span>
                <button
                  type="button"
                  className="filter-chip"
                  style={{ minHeight: 26, padding: '0 8px', fontSize: '0.72rem' }}
                  onClick={() => setSaveFormOpen(false)}
                >
                  Cancel
                </button>
              </div>
              <input
                type="text"
                className="text-input"
                placeholder="Situation title (e.g. Shoes before daycare)"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                required
              />
              <textarea
                className="text-area"
                style={{ minHeight: 68 }}
                placeholder="What to say (full calm script)…"
                value={customScript}
                onChange={(e) => setCustomScript(e.target.value)}
                required
              />
              <input
                type="text"
                className="text-input"
                placeholder="Optional short low-battery version"
                value={customShort}
                onChange={(e) => setCustomShort(e.target.value)}
              />
              <button type="submit" className="btn-primary" style={{ minHeight: 40 }}>
                Save Script to Family Playbook
              </button>
            </form>
          )}
        </div>
      )}
    </section>
  );
}
