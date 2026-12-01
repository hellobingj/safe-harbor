import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Heart,
  Plus,
  Sparkles,
  Sprout,
  Trash2,
  Wand2,
  X,
} from 'lucide-react';
import { formatScript } from '../data/strategies';
import { BUILTIN_GROWTH_TRACKS, getDailyTipIndex } from '../data/growthTracks';
import {
  QUICK_GROWTH_TOPICS,
  generateGrowthPlaybook,
} from '../lib/growthGenerator';
import { formatRelativeTime } from '../lib/insights';

function GrowthTrackCard({
  track,
  childName,
  childAge,
  activeChildId,
  activeParentName,
  stageIndex,
  trackLogs,
  onSetStage,
  onLogCheckin,
  onDeleteLog,
  onDeleteTrack,
  onUpdateTrack,
}) {
  const [tipOffset, setTipOffset] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [upgrading, setUpgrading] = useState(false);

  const stages =
    Array.isArray(track.stages) && track.stages.length > 0
      ? track.stages
      : [
          { title: 'Stage 1: Lower Pressure & Build Safety', desc: 'Focus on calm consistency.' },
          { title: 'Stage 2: Tiny Daily Reps', desc: 'Practice small, low-stakes steps.' },
          { title: 'Stage 3: Growing Confidence', desc: 'Notice effort and self-trust.' },
        ];
  const safeStageIdx = Math.max(0, Math.min(stages.length - 1, Number(stageIndex) || 0));
  const currentStage = stages[safeStageIdx];

  const tips =
    Array.isArray(track.dailyTips) && track.dailyTips.length > 0
      ? track.dailyTips
      : [
          {
            title: 'Daily Steady Rep',
            action: track.northStar || 'Stay warm, low-pressure, and consistent today.',
            script: track.customScript || '',
          },
        ];
  const tipIdx = getDailyTipIndex(track.id, tips.length, tipOffset);
  const activeTip = tips[tipIdx];

  const isIncompleteLegacyTrack =
    Boolean(track.isCustom) &&
    (!track.whyItHappens || !track.sources || tips.length < 3);

  const winsCount = trackLogs.filter((l) => l.kind === 'win').length;
  const totalReps = trackLogs.length;

  const handleRecord = (kind) => {
    onLogCheckin({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      parentName: activeParentName || 'Mom',
      childId: activeChildId || 'child1',
      childName: childName || 'Liam',
      trackId: track.id,
      trackTitle: track.title,
      kind,
      notes: noteText.trim(),
    });
    setNoteText('');
    setNoteOpen(false);
  };

  const handleUpgradeLegacyTrack = async () => {
    if (!onUpdateTrack || upgrading) return;
    setUpgrading(true);
    try {
      const built = await generateGrowthPlaybook({
        customTitle: track.title,
        description: track.currentReality || track.title,
        selectedTopics: [],
        childName,
        childAge,
      });
      onUpdateTrack({
        ...track,
        badge: built.badge,
        title: built.title,
        currentReality: built.currentReality,
        northStar: built.northStar,
        whyItHappens: built.whyItHappens,
        sources: built.sources,
        stages: built.stages,
        dailyTips: built.dailyTips,
      });
    } finally {
      setUpgrading(false);
    }
  };

  return (
    <article className="strategy-card" style={{ gap: 13 }}>
      {/* Header */}
      <div className="strategy-head">
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="strategy-meta-row">
            <span className="meta-tag">{track.badge || 'Long-Term Growth'}</span>
            <span className="meta-tag helped">
              Stage {safeStageIdx + 1} of {stages.length}
            </span>
            {totalReps > 0 && (
              <span className="meta-tag tired">
                {totalReps} {totalReps === 1 ? 'rep' : 'reps'}
                {winsCount > 0 ? ` · ${winsCount} wins` : ''}
              </span>
            )}
          </div>
          <h3 className="strategy-title">{formatScript(track.title, childName)}</h3>
        </div>

        {track.isCustom && onDeleteTrack && (
          <button
            type="button"
            className="star-btn"
            onClick={() => onDeleteTrack(track.id)}
            title="Delete custom goal"
            aria-label="Delete custom goal"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>

      {/* 1-Tap Upgrade Banner if an older custom track was saved without Good Inside synthesis */}
      {isIncompleteLegacyTrack && onUpdateTrack && (
        <div
          style={{
            background: 'var(--amber-50, hsl(42, 78%, 95%))',
            border: '1px solid var(--amber-500)',
            borderRadius: 'var(--radius-md)',
            padding: '10px 12px',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <p style={{ fontSize: '0.8rem', color: 'var(--ink-primary)', lineHeight: 1.4 }}>
            Want Safe Harbor to fill in the full Good Inside science, 4-stage plan, and 7 daily tips + scripts for this goal?
          </p>
          <button
            type="button"
            className="btn-primary"
            style={{ minHeight: 36, fontSize: '0.82rem' }}
            disabled={upgrading}
            onClick={handleUpgradeLegacyTrack}
          >
            <Wand2 size={14} />
            {upgrading ? 'Building Playbook…' : 'Upgrade to Full Good Inside Playbook'}
          </button>
        </div>
      )}

      {/* Stage Progress Bar + Stepper */}
      <div
        style={{
          background: 'var(--bg-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: '10px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: 7,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--sage-700)' }}>
            {formatScript(currentStage.title, childName)}
          </span>
          <div style={{ display: 'inline-flex', gap: 4, flexShrink: 0 }}>
            <button
              type="button"
              className="icon-btn"
              style={{ width: 26, height: 26 }}
              disabled={safeStageIdx === 0}
              onClick={() => onSetStage(track.id, safeStageIdx - 1)}
              aria-label="Previous stage"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              className="icon-btn"
              style={{ width: 26, height: 26 }}
              disabled={safeStageIdx >= stages.length - 1}
              onClick={() => onSetStage(track.id, safeStageIdx + 1)}
              aria-label="Next stage"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${stages.length}, 1fr)`, gap: 4 }}>
          {stages.map((_, i) => (
            <div
              key={i}
              style={{
                height: 5,
                borderRadius: 999,
                background: i <= safeStageIdx ? 'var(--sage-600)' : 'var(--border-hairline)',
                transition: 'background 0.2s ease',
              }}
            />
          ))}
        </div>

        <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', lineHeight: 1.42 }}>
          {formatScript(currentStage.desc, childName)}
        </p>
      </div>

      {/* Today's Rotating Tip */}
      <div className="script-box" style={{ gap: 8 }}>
        <div className="script-mode-row">
          <span
            className="script-mode-label"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            <Sparkles size={13} />
            {tipOffset === 0 ? 'Today’s Tip' : 'Daily Tip'} ({tipIdx + 1}/{tips.length})
          </span>
          {tips.length > 1 && (
            <div style={{ display: 'inline-flex', gap: 4 }}>
              <button
                type="button"
                className="filter-chip"
                style={{ minHeight: 24, padding: '0 8px', fontSize: '0.72rem' }}
                onClick={() => setTipOffset((o) => o - 1)}
              >
                Prev
              </button>
              <button
                type="button"
                className="filter-chip"
                style={{ minHeight: 24, padding: '0 8px', fontSize: '0.72rem' }}
                onClick={() => setTipOffset((o) => o + 1)}
              >
                Next tip
              </button>
            </div>
          )}
        </div>

        <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--ink-primary)' }}>
          {formatScript(activeTip.title, childName)}
        </div>
        <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', lineHeight: 1.48 }}>
          {formatScript(activeTip.action, childName)}
        </p>

        {activeTip.script && (
          <div
            style={{
              marginTop: 2,
              paddingTop: 8,
              borderTop: '1px dashed var(--border-soft)',
            }}
          >
            <div className="detail-heading" style={{ marginBottom: 3 }}>
              What to Say
            </div>
            <p className="script-quote" style={{ fontSize: '0.9rem' }}>
              {formatScript(activeTip.script, childName)}
            </p>
          </div>
        )}
      </div>

      {/* Always-visible Source Citation */}
      {track.sources && (
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 6,
            fontSize: '0.75rem',
            color: 'var(--sage-700)',
            background: 'var(--sage-50)',
            padding: '7px 10px',
            borderRadius: 'var(--radius-sm)',
            lineHeight: 1.38,
          }}
        >
          <BookOpen size={13} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            <strong>Source:</strong> {track.sources.book}
            {track.sources.media ? ` · ${track.sources.media}` : ''}
          </span>
        </div>
      )}

      {/* Expandable Why + Science + Full Roadmap */}
      <button
        type="button"
        className="expand-toggle"
        onClick={() => setDetailsOpen((o) => !o)}
      >
        {detailsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        {detailsOpen
          ? 'Hide why this happens & 4-stage plan'
          : 'Why this happens (science) & 4-stage plan'}
      </button>

      {detailsOpen && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {track.currentReality && (
            <div className="strategy-detail">
              <div className="detail-heading">What We’re Seeing</div>
              <p className="detail-text">{formatScript(track.currentReality, childName)}</p>
            </div>
          )}
          {track.whyItHappens && (
            <div className="strategy-detail">
              <div className="detail-heading">Why This Happens (Good Inside Lens)</div>
              <p className="detail-text">{formatScript(track.whyItHappens, childName)}</p>
            </div>
          )}
          {track.sources?.science && (
            <div className="strategy-detail">
              <div className="detail-heading">Clinical & Developmental Science</div>
              <p className="detail-text">{track.sources.science}</p>
            </div>
          )}
          {track.northStar && (
            <div className="strategy-detail">
              <div className="detail-heading">Long-Term North Star</div>
              <p className="detail-text">{formatScript(track.northStar, childName)}</p>
            </div>
          )}
          <div className="strategy-detail">
            <div className="detail-heading">Full Progression (Tap to Set Current Stage)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
              {stages.map((st, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSetStage(track.id, idx)}
                  style={{
                    textAlign: 'left',
                    padding: '8px 10px',
                    borderRadius: 'var(--radius-sm)',
                    border:
                      idx === safeStageIdx
                        ? '1.5px solid var(--sage-600)'
                        : '1px solid var(--border-hairline)',
                    background: idx === safeStageIdx ? 'var(--sage-50)' : 'var(--bg-surface)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                    {formatScript(st.title, childName)}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                    {formatScript(st.desc, childName)}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 1-Tap Daily Check-In & Wins Tracker */}
      <div className="card-log-bar">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="card-log-prompt">Track today’s rep or small win:</span>
          <button
            type="button"
            className="filter-chip"
            style={{ minHeight: 24, padding: '0 8px', fontSize: '0.72rem' }}
            onClick={() => setNoteOpen((v) => !v)}
          >
            {noteOpen ? 'Hide note' : '+ Add note'}
          </button>
        </div>

        {noteOpen && (
          <input
            type="text"
            className="text-input"
            style={{ minHeight: 38, fontSize: '0.84rem' }}
            placeholder="Optional note (e.g. used Boss of Play timer, great drop-off…)"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
          />
        )}

        <div className="outcome-btn-row">
          <button
            type="button"
            className="outcome-btn helped"
            onClick={() => handleRecord('win')}
          >
            <Sparkles size={14} />
            Tiny Win!
          </button>
          <button
            type="button"
            className="outcome-btn somewhat"
            onClick={() => handleRecord('practiced')}
          >
            <CheckCircle2 size={14} />
            Practiced
          </button>
          <button
            type="button"
            className="outcome-btn escalated"
            onClick={() => handleRecord('tough')}
          >
            <Heart size={14} />
            Hard Day
          </button>
        </div>

        {trackLogs.length > 0 && (
          <div style={{ marginTop: 4 }}>
            <button
              type="button"
              className="expand-toggle"
              style={{ fontSize: '0.76rem', padding: '4px 0' }}
              onClick={() => setHistoryOpen((v) => !v)}
            >
              {historyOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              {historyOpen
                ? 'Hide recent check-ins'
                : `Recent check-ins (${trackLogs.length})`}
            </button>

            {historyOpen && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 6 }}>
                {trackLogs.slice(0, 8).map((entry) => (
                  <div
                    key={entry.id}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      gap: 8,
                      padding: '7px 9px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-subtle)',
                      fontSize: '0.78rem',
                    }}
                  >
                    <div>
                      <div>
                        <strong>
                          {entry.kind === 'win'
                            ? 'Tiny Win'
                            : entry.kind === 'practiced'
                              ? 'Practiced tip'
                              : 'Hard day — stayed sturdy'}
                        </strong>{' '}
                        <span style={{ color: 'var(--ink-muted)' }}>
                          · {entry.parentName} · {formatRelativeTime(entry.createdAt)}
                        </span>
                      </div>
                      {entry.notes && (
                        <div style={{ color: 'var(--ink-secondary)', marginTop: 2 }}>
                          {entry.notes}
                        </div>
                      )}
                    </div>
                    {onDeleteLog && (
                      <button
                        type="button"
                        onClick={() => onDeleteLog(entry.id)}
                        aria-label="Delete check-in"
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--ink-muted)',
                          padding: 2,
                          cursor: 'pointer',
                        }}
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function GrowthView({
  profile,
  childrenList = [],
  activeChild,
  activeParentName,
  customTracks = [],
  growthStages = {},
  growthLogs = [],
  onSelectChild,
  onSetStage,
  onLogCheckin,
  onDeleteLog,
  onAddCustomTrack,
  onUpdateCustomTrack,
  onDeleteCustomTrack,
}) {
  const [addOpen, setAddOpen] = useState(false);
  const [builderStep, setBuilderStep] = useState('describe'); // 'describe' | 'preview'
  const [description, setDescription] = useState('');
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [customTitleOpen, setCustomTitleOpen] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [generating, setGenerating] = useState(false);
  const [draftPlaybook, setDraftPlaybook] = useState(null);
  const [editableDraftTitle, setEditableDraftTitle] = useState('');

  const kids =
    childrenList.length > 0
      ? childrenList
      : [{ id: 'child1', name: profile.childName || 'Liam', age: String(profile.childAge || '4') }];
  const currentChild = activeChild || kids[0];

  const allTracksForChild = useMemo(() => {
    const builtins = BUILTIN_GROWTH_TRACKS.filter((t) => t.childId === currentChild.id);
    const customs = customTracks.filter(
      (t) => (t.childId || 'child1') === currentChild.id
    );
    return [...customs, ...builtins];
  }, [currentChild.id, customTracks]);

  const logsByTrack = useMemo(() => {
    const map = new Map();
    const sorted = [...growthLogs].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
    for (const entry of sorted) {
      if ((entry.childId || 'child1') !== currentChild.id) continue;
      if (!map.has(entry.trackId)) map.set(entry.trackId, []);
      map.get(entry.trackId).push(entry);
    }
    return map;
  }, [growthLogs, currentChild.id]);

  const resetBuilderModal = () => {
    setAddOpen(false);
    setBuilderStep('describe');
    setDescription('');
    setSelectedTopics([]);
    setCustomTitleOpen(false);
    setCustomTitle('');
    setDraftPlaybook(null);
    setEditableDraftTitle('');
    setGenerating(false);
  };

  const toggleTopic = (topicId) => {
    setSelectedTopics((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const canGenerate =
    description.trim().length > 0 ||
    selectedTopics.length > 0 ||
    customTitle.trim().length > 0;

  const handleBuildPlaybook = async (e) => {
    e.preventDefault();
    if (!canGenerate || generating) return;
    setGenerating(true);
    try {
      const generated = await generateGrowthPlaybook({
        customTitle: customTitle.trim(),
        description: description.trim(),
        selectedTopics,
        childName: currentChild.name,
        childAge: currentChild.age,
      });
      setDraftPlaybook(generated);
      setEditableDraftTitle(generated.title);
      setBuilderStep('preview');
    } finally {
      setGenerating(false);
    }
  };

  const handleConfirmSavePlaybook = () => {
    if (!draftPlaybook) return;
    const newTrack = {
      id: `custom-growth-${crypto.randomUUID()}`,
      createdAt: new Date().toISOString(),
      createdBy: activeParentName || 'Mom',
      childId: currentChild.id,
      badge: draftPlaybook.badge || 'Family Playbook',
      title: editableDraftTitle.trim() || draftPlaybook.title,
      currentReality: draftPlaybook.currentReality,
      northStar: draftPlaybook.northStar,
      whyItHappens: draftPlaybook.whyItHappens,
      sources: draftPlaybook.sources,
      stages: draftPlaybook.stages,
      dailyTips: draftPlaybook.dailyTips,
      isCustom: true,
    };
    onAddCustomTrack(newTrack);
    resetBuilderModal();
  };

  return (
    <>
      <div className="section-header" style={{ alignItems: 'flex-start' }}>
        <div className="page-intro">
          <h1 className="page-title">Long-Term Growth</h1>
          <p className="page-subtitle">
            Not emergencies—slow, science-backed daily reps to build {currentChild.name}’s confidence over weeks.
          </p>
        </div>
        <button
          type="button"
          id="growth-add-goal-btn"
          className="btn-secondary"
          style={{ minHeight: 38, padding: '0 12px', flexShrink: 0 }}
          onClick={() => setAddOpen(true)}
        >
          <Plus size={16} />
          Add Goal
        </button>
      </div>

      {/* Child Selector */}
      {kids.length > 1 && (
        <div className="chip-wrap" role="group" aria-label="Select child for growth goals">
          {kids.map((kid) => (
            <button
              key={kid.id}
              type="button"
              className={`filter-chip ${currentChild.id === kid.id ? 'active' : ''}`}
              onClick={() => onSelectChild && onSelectChild(kid.id)}
            >
              {kid.name} ({kid.age})
            </button>
          ))}
        </div>
      )}

      {/* Good Inside Long-Game Principle Callout */}
      <div className="reframe-banner">
        <span className="reframe-kicker">How Long-Term Skills Grow</span>
        <p className="reframe-text">
          Big skills—liking school, eating peacefully, trying scary new things—aren’t taught during meltdowns. Describe any struggle via <strong>+ Add Goal</strong> and Safe Harbor builds a full Good Inside playbook with daily tips & scripts.
        </p>
      </div>

      {/* Growth Track List */}
      {allTracksForChild.length === 0 ? (
        <div className="empty-state">
          <Sprout size={26} color="var(--sage-600)" />
          <div className="empty-title">No growth playbooks for {currentChild.name} yet</div>
          <p className="empty-sub">
            Just describe a situation or habit you want help with for {currentChild.name} (like sleep, biting, weaning, or sharing)—Safe Harbor will search Good Inside teachings and write the complete playbook for you.
          </p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => setAddOpen(true)}
          >
            <Wand2 size={16} />
            Build a Playbook for {currentChild.name}
          </button>
        </div>
      ) : (
        <div className="strategy-list">
          {allTracksForChild.map((track) => (
            <GrowthTrackCard
              key={track.id}
              track={track}
              childName={currentChild.name}
              childAge={currentChild.age}
              activeChildId={currentChild.id}
              activeParentName={activeParentName}
              stageIndex={growthStages[track.id] ?? 0}
              trackLogs={logsByTrack.get(track.id) || []}
              onSetStage={onSetStage}
              onLogCheckin={onLogCheckin}
              onDeleteLog={onDeleteLog}
              onDeleteTrack={onDeleteCustomTrack}
              onUpdateTrack={onUpdateCustomTrack}
            />
          ))}
        </div>
      )}

      {/* Intelligent Good Inside Playbook Builder Sheet */}
      {addOpen && (
        <div
          className="sheet-backdrop"
          onClick={resetBuilderModal}
          role="dialog"
          aria-modal="true"
        >
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-handle" />
            <div className="sheet-header">
              <div>
                <h2 className="sheet-title">
                  {builderStep === 'describe'
                    ? `Build a Playbook for ${currentChild.name}`
                    : 'Your Good Inside Playbook'}
                </h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                  {builderStep === 'describe'
                    ? 'Just describe what’s hard—Safe Harbor writes the stages, science, and daily scripts.'
                    : `Sourced from Dr. Becky’s Good Inside & child development research`}
                </p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={resetBuilderModal}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            {builderStep === 'describe' ? (
              <form
                onSubmit={handleBuildPlaybook}
                style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                <label className="field-group">
                  <span className="field-label">
                    What’s going on, or what goal do you want help with?
                  </span>
                  <textarea
                    id="growth-goal-prompt"
                    className="text-area"
                    style={{ minHeight: 92 }}
                    placeholder={`Describe it naturally—e.g. “${currentChild.name} screams at bedtime and yells Go away Dad, only Mommy!” or “Gets jealous and rough whenever we hold the baby.”`}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </label>

                <div className="field-group">
                  <span className="field-label">
                    Optional quick topics (tap any that apply):
                  </span>
                  <div className="chip-wrap">
                    {QUICK_GROWTH_TOPICS.map((topic) => {
                      const active = selectedTopics.includes(topic.id);
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          className={`filter-chip ${active ? 'active' : ''}`}
                          style={{ fontSize: '0.77rem', padding: '6px 11px' }}
                          onClick={() => toggleTopic(topic.id)}
                        >
                          {topic.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {!customTitleOpen ? (
                  <button
                    type="button"
                    className="expand-toggle"
                    style={{ fontSize: '0.78rem' }}
                    onClick={() => setCustomTitleOpen(true)}
                  >
                    + Optional: give this goal a custom title
                  </button>
                ) : (
                  <label className="field-group">
                    <span className="field-label">Custom goal title (optional)</span>
                    <input
                      type="text"
                      className="text-input"
                      placeholder="Leave blank to let Safe Harbor title it automatically"
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                    />
                  </label>
                )}

                <button
                  type="submit"
                  id="growth-build-playbook-btn"
                  className="btn-primary"
                  disabled={!canGenerate || generating}
                >
                  <Wand2 size={16} />
                  {generating
                    ? 'Searching Good Inside & Building Guide…'
                    : 'Build Full Good Inside Playbook'}
                </button>
              </form>
            ) : (
              draftPlaybook && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                  {/* Ready Badge */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 6,
                      alignItems: 'center',
                    }}
                  >
                    <span className="meta-tag helped">
                      {draftPlaybook.stages.length} Stages · {draftPlaybook.dailyTips.length} Daily Tips + Scripts
                    </span>
                    <span className="meta-tag">{draftPlaybook.badge}</span>
                  </div>

                  {/* Editable Title */}
                  <label className="field-group">
                    <span className="field-label">Playbook Title (edit if you’d like)</span>
                    <input
                      type="text"
                      className="text-input"
                      value={editableDraftTitle}
                      onChange={(e) => setEditableDraftTitle(e.target.value)}
                    />
                  </label>

                  {/* Why It Happens */}
                  <div
                    style={{
                      background: 'var(--bg-subtle)',
                      borderRadius: 'var(--radius-md)',
                      padding: '11px 13px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 5,
                    }}
                  >
                    <span className="detail-heading">Why This Happens (Good Inside Lens)</span>
                    <p style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)', lineHeight: 1.46 }}>
                      {formatScript(draftPlaybook.whyItHappens, currentChild.name)}
                    </p>
                  </div>

                  {/* Sources */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 7,
                      fontSize: '0.76rem',
                      color: 'var(--sage-700)',
                      background: 'var(--sage-50)',
                      padding: '9px 11px',
                      borderRadius: 'var(--radius-sm)',
                      lineHeight: 1.4,
                    }}
                  >
                    <BookOpen size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <div>
                        <strong>Good Inside:</strong> {draftPlaybook.sources.book}
                      </div>
                      {draftPlaybook.sources.media && (
                        <div style={{ marginTop: 2 }}>
                          <strong>Media:</strong> {draftPlaybook.sources.media}
                        </div>
                      )}
                      {draftPlaybook.sources.science && (
                        <div style={{ marginTop: 2 }}>
                          <strong>Clinical Science:</strong> {draftPlaybook.sources.science}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 4 Stages Preview */}
                  <div className="strategy-detail">
                    <span className="detail-heading">4-Stage Roadmap</span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 3 }}>
                      {draftPlaybook.stages.map((st, i) => (
                        <div
                          key={i}
                          style={{
                            padding: '8px 10px',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--border-hairline)',
                            background: 'var(--bg-surface)',
                          }}
                        >
                          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                            {formatScript(st.title, currentChild.name)}
                          </div>
                          <div style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                            {formatScript(st.desc, currentChild.name)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 7 Daily Rotating Tips Preview */}
                  <div className="script-box" style={{ gap: 7 }}>
                    <span className="script-mode-label">
                      Sample Day 1 Tip (of {draftPlaybook.dailyTips.length} Rotating Daily Practices)
                    </span>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--ink-primary)' }}>
                      {formatScript(draftPlaybook.dailyTips[0].title, currentChild.name)}
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', lineHeight: 1.45 }}>
                      {formatScript(draftPlaybook.dailyTips[0].action, currentChild.name)}
                    </p>
                    {draftPlaybook.dailyTips[0].script && (
                      <p
                        className="script-quote"
                        style={{
                          fontSize: '0.88rem',
                          paddingTop: 6,
                          borderTop: '1px dashed var(--border-soft)',
                        }}
                      >
                        {formatScript(draftPlaybook.dailyTips[0].script, currentChild.name)}
                      </p>
                    )}
                    {draftPlaybook.dailyTips.length > 1 && (
                      <div
                        style={{
                          fontSize: '0.75rem',
                          color: 'var(--ink-muted)',
                          paddingTop: 4,
                        }}
                      >
                        <strong>Plus {draftPlaybook.dailyTips.length - 1} more daily tips included:</strong>{' '}
                        {draftPlaybook.dailyTips
                          .slice(1)
                          .map((t) => formatScript(t.title, currentChild.name))
                          .join(' · ')}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setBuilderStep('describe')}
                    >
                      <ArrowLeft size={15} />
                      Edit
                    </button>
                    <button
                      type="button"
                      id="growth-save-playbook-btn"
                      className="btn-primary"
                      style={{ flex: 1 }}
                      onClick={handleConfirmSavePlaybook}
                    >
                      Save Playbook to Growth
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </>
  );
}
