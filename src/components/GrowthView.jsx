import { useMemo, useState } from 'react';
import {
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
  X,
} from 'lucide-react';
import { formatScript } from '../data/strategies';
import { BUILTIN_GROWTH_TRACKS, getDailyTipIndex } from '../data/growthTracks';
import { formatRelativeTime } from '../lib/insights';

function GrowthTrackCard({
  track,
  childName,
  activeChildId,
  activeParentName,
  stageIndex,
  trackLogs,
  onSetStage,
  onLogCheckin,
  onDeleteLog,
  onDeleteTrack,
}) {
  const [tipOffset, setTipOffset] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState('');

  const stages = Array.isArray(track.stages) && track.stages.length > 0
    ? track.stages
    : [
        { title: 'Stage 1: Lower Pressure & Build Safety', desc: 'Focus on calm consistency.' },
        { title: 'Stage 2: Tiny Daily Reps', desc: 'Practice small, low-stakes steps.' },
        { title: 'Stage 3: Growing Confidence', desc: 'Notice effort and self-trust.' },
      ];
  const safeStageIdx = Math.max(0, Math.min(stages.length - 1, Number(stageIndex) || 0));
  const currentStage = stages[safeStageIdx];

  const tips = Array.isArray(track.dailyTips) && track.dailyTips.length > 0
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
          ? 'Hide why he does this & 4-stage plan'
          : 'Why he does this (science) & 4-stage plan'}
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
            placeholder={`Optional note (e.g. used No-Thank-You bowl, ate snack at pickup…)`}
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
  onDeleteCustomTrack,
}) {
  const [addOpen, setAddOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [badge, setBadge] = useState('Daily Habit');
  const [currentReality, setCurrentReality] = useState('');
  const [northStar, setNorthStar] = useState('');
  const [tipTitle, setTipTitle] = useState('');
  const [tipAction, setTipAction] = useState('');
  const [tipScript, setTipScript] = useState('');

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

  const handleSaveGoal = (e) => {
    e.preventDefault();
    if (!title.trim() || !tipAction.trim()) return;

    const newTrack = {
      id: `custom-growth-${crypto.randomUUID()}`,
      createdAt: new Date().toISOString(),
      createdBy: activeParentName || 'Mom',
      childId: currentChild.id,
      badge: badge.trim() || 'Family Goal',
      title: title.trim(),
      currentReality: currentReality.trim(),
      northStar: northStar.trim(),
      isCustom: true,
      stages: [
        {
          title: 'Stage 1: Lower Pressure & Hold Safety',
          desc: 'Drop power struggles and stay consistent on one calm boundary.',
        },
        {
          title: 'Stage 2: Tiny Daily Reps',
          desc: 'Practice micro-steps when calm—celebrate effort, not perfection.',
        },
        {
          title: 'Stage 3: Building Self-Trust',
          desc: `${currentChild.name} begins initiating or recovering faster with support.`,
        },
        {
          title: 'Stage 4: Steady Habit',
          desc: 'Feels familiar and safe most days.',
        },
      ],
      dailyTips: [
        {
          title: tipTitle.trim() || 'Daily Micro-Practice',
          action: tipAction.trim(),
          script: tipScript.trim(),
        },
      ],
    };

    onAddCustomTrack(newTrack);
    setTitle('');
    setCurrentReality('');
    setNorthStar('');
    setTipTitle('');
    setTipAction('');
    setTipScript('');
    setAddOpen(false);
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
          Big skills—eating peacefully, feeling safe at school, trying scary new things—aren’t taught during meltdowns. They grow through tiny, low-pressure daily reps when {currentChild.name}’s nervous system is calm.
        </p>
      </div>

      {/* Growth Track List */}
      {allTracksForChild.length === 0 ? (
        <div className="empty-state">
          <Sprout size={26} color="var(--sage-600)" />
          <div className="empty-title">No growth goals for {currentChild.name} yet</div>
          <p className="empty-sub">
            When you’re ready to work on a gentle long-term habit for {currentChild.name} (like sleep, weaning, sharing, or toddler transitions), tap <strong>Add Goal</strong> to track daily tips and wins.
          </p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => setAddOpen(true)}
          >
            Add first goal for {currentChild.name}
          </button>
        </div>
      ) : (
        <div className="strategy-list">
          {allTracksForChild.map((track) => (
            <GrowthTrackCard
              key={track.id}
              track={track}
              childName={currentChild.name}
              activeChildId={currentChild.id}
              activeParentName={activeParentName}
              stageIndex={growthStages[track.id] ?? 0}
              trackLogs={logsByTrack.get(track.id) || []}
              onSetStage={onSetStage}
              onLogCheckin={onLogCheckin}
              onDeleteLog={onDeleteLog}
              onDeleteTrack={onDeleteCustomTrack}
            />
          ))}
        </div>
      )}

      {/* Add Custom Growth Goal Modal Sheet */}
      {addOpen && (
        <div className="sheet-backdrop" onClick={() => setAddOpen(false)} role="dialog" aria-modal="true">
          <form
            className="sheet-panel"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveGoal}
          >
            <div className="sheet-handle" />
            <div className="sheet-header">
              <h2 className="sheet-title">Add Growth Goal for {currentChild.name}</h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setAddOpen(false)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <label className="field-group">
              <span className="field-label">What skill or habit are we building?</span>
              <input
                type="text"
                className="text-input"
                placeholder="e.g. Independent play, Potty confidence, Dropping pacifier"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </label>

            <label className="field-group">
              <span className="field-label">Area tag</span>
              <input
                type="text"
                className="text-input"
                placeholder="e.g. Confidence, Sleep, Sibling, Eating"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
              />
            </label>

            <label className="field-group">
              <span className="field-label">What we’re seeing right now (optional)</span>
              <textarea
                className="text-area"
                style={{ minHeight: 62 }}
                placeholder={`What makes this hard for ${currentChild.name} right now?`}
                value={currentReality}
                onChange={(e) => setCurrentReality(e.target.value)}
              />
            </label>

            <label className="field-group">
              <span className="field-label">Daily micro-practice (what we’ll do)</span>
              <textarea
                className="text-area"
                style={{ minHeight: 68 }}
                placeholder="e.g. Practice 3 minutes of special 1-on-1 play before asking him to play solo"
                value={tipAction}
                onChange={(e) => setTipAction(e.target.value)}
                required
              />
            </label>

            <label className="field-group">
              <span className="field-label">Go-to phrase to say (optional)</span>
              <input
                type="text"
                className="text-input"
                placeholder={`e.g. “You’re in your Learning Space, ${currentChild.name}—I’m right here.”`}
                value={tipScript}
                onChange={(e) => setTipScript(e.target.value)}
              />
            </label>

            <label className="field-group">
              <span className="field-label">Long-term North Star (optional)</span>
              <input
                type="text"
                className="text-input"
                placeholder="Where we hope to be in 1–2 months"
                value={northStar}
                onChange={(e) => setNorthStar(e.target.value)}
              />
            </label>

            <button type="submit" className="btn-primary">
              Save Growth Goal
            </button>
          </form>
        </div>
      )}
    </>
  );
}
