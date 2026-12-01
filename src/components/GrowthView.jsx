import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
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
  const [activePillar, setActivePillar] = useState('mindset'); // 'mindset' | 'calm' | 'moment'
  const [tipOffset, setTipOffset] = useState(0);
  const [sourcesExpanded, setSourcesExpanded] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [upgrading, setUpgrading] = useState(false);

  const calmSteps = useMemo(() => {
    if (Array.isArray(track.calmSteps) && track.calmSteps.length > 0) return track.calmSteps;
    if (Array.isArray(track.stages) && track.stages.length > 0) return track.stages;
    return [
      { title: 'Mini-Step 1: Connection Deposit When Calm', desc: 'Fill connection before coaching.' },
      { title: 'Mini-Step 2: Tiny Low-Stakes Practice', desc: 'Rehearse outside hard moments.' },
      { title: 'Mini-Step 3: Sturdy Daily Rhythm', desc: 'Notice effort and self-trust.' },
    ];
  }, [track.calmSteps, track.stages]);

  const safeStepIdx = Math.max(0, Math.min(calmSteps.length - 1, Number(stageIndex) || 0));

  const tips =
    Array.isArray(track.dailyTips) && track.dailyTips.length > 0
      ? track.dailyTips
      : [
          {
            title: 'Daily Calm-Time Rep',
            action: track.northStar || 'Stay warm, low-pressure, and consistent today.',
            script: track.customScript || '',
          },
        ];
  const tipIdx = getDailyTipIndex(track.id, tips.length, tipOffset);
  const activeTip = tips[tipIdx];

  const inTheMoment = track.inTheMoment || {
    trigger: `When ${childName} hits a hard moment around ${track.title.toLowerCase()}`,
    script: activeTip?.script || `“I’m right here with you, ${childName}. Two things can be true—this feels hard, AND we can get through it together.”`,
    boundary: 'Stay grounded as the Sturdy Pilot—hold safety calmly while validating the feeling.',
    miniSteps: [
      'Take one slow exhale first so your nervous system co-regulates theirs.',
      'Validate the feeling underneath without lecturing or cheerleading.',
      'Hold the calm boundary with as few words as possible.',
    ],
  };

  const isLegacyIncomplete =
    Boolean(track.isCustom) &&
    (!track.reframe || !track.inTheMoment || !track.sources || tips.length < 3);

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
        reframe: built.reframe,
        whyItHappens: built.whyItHappens,
        whatToDrop: built.whatToDrop,
        sources: built.sources,
        calmSteps: built.calmSteps,
        stages: built.calmSteps,
        inTheMoment: built.inTheMoment,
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
              Calm Step {safeStepIdx + 1}/{calmSteps.length}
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
            title="Delete custom playbook"
            aria-label="Delete custom playbook"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>

      {/* 1-Tap Upgrade Banner for older custom goals */}
      {isLegacyIncomplete && onUpdateTrack && (
        <div
          style={{
            background: 'hsl(42, 78%, 95%)',
            border: '1px solid var(--amber-500)',
            borderRadius: 'var(--radius-md)',
            padding: '10px 12px',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <p style={{ fontSize: '0.8rem', color: 'var(--ink-primary)', lineHeight: 1.4 }}>
            Upgrade this goal to the full 3-Part Good Inside format (Kid’s-Eye Reframe, Calm-Time Mini-Steps, and In-the-Moment Script)?
          </p>
          <button
            type="button"
            className="btn-primary"
            style={{ minHeight: 36, fontSize: '0.82rem' }}
            disabled={upgrading}
            onClick={handleUpgradeLegacyTrack}
          >
            <Wand2 size={14} />
            {upgrading ? 'Upgrading Playbook…' : 'Upgrade to 3-Part Playbook'}
          </button>
        </div>
      )}

      {/* Dr. Becky's 3-Part Segmented Pillar Tabs */}
      <div
        role="tablist"
        aria-label="Playbook pillars"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 4,
          background: 'var(--bg-subtle)',
          padding: 4,
          borderRadius: 'var(--radius-md)',
        }}
      >
        {[
          { id: 'mindset', label: '1. Mindset', sub: 'The Reframe' },
          { id: 'calm', label: '2. Calm Time', sub: 'Connect & Prep' },
          { id: 'moment', label: '3. In Moment', sub: 'Say & Do' },
        ].map((tab) => {
          const isActive = activePillar === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActivePillar(tab.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '7px 4px',
                borderRadius: 'var(--radius-sm)',
                border: isActive ? '1px solid var(--border-hairline)' : '1px solid transparent',
                background: isActive ? 'var(--bg-surface)' : 'transparent',
                boxShadow: isActive ? 'var(--shadow-xs)' : 'none',
                cursor: 'pointer',
                transition: 'all 0.14s ease',
              }}
            >
              <span
                style={{
                  fontSize: '0.77rem',
                  fontWeight: 700,
                  color: isActive ? 'var(--sage-700)' : 'var(--ink-secondary)',
                  lineHeight: 1.2,
                }}
              >
                {tab.label}
              </span>
              <span
                style={{
                  fontSize: '0.67rem',
                  color: isActive ? 'var(--ink-secondary)' : 'var(--ink-muted)',
                  marginTop: 1,
                }}
              >
                {tab.sub}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── PILLAR 1: MINDSET & THE REFRAME (Why This Is Happening) ── */}
      {activePillar === 'mindset' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          {/* Kid's-Eye Reframe (MGI) */}
          {track.reframe && (
            <div
              style={{
                background: 'var(--sage-50)',
                border: '1px solid hsl(154, 24%, 83%)',
                borderRadius: 'var(--radius-md)',
                padding: '12px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: 5,
              }}
            >
              <span
                style={{
                  fontSize: '0.71rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: 'var(--sage-700)',
                }}
              >
                The Reframe · In {childName}’s Shoes
              </span>
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '0.97rem',
                  lineHeight: 1.45,
                  color: 'var(--ink-primary)',
                }}
              >
                {formatScript(track.reframe, childName)}
              </p>
            </div>
          )}

          {/* Brain & Body Root Cause */}
          {track.whyItHappens && (
            <div className="strategy-detail">
              <div className="detail-heading">Why This Is Happening (Brain & Attachment)</div>
              <p className="detail-text">{formatScript(track.whyItHappens, childName)}</p>
            </div>
          )}

          {/* Reflex to Drop so we don't escalate */}
          {track.whatToDrop && (
            <div
              style={{
                background: 'var(--bg-canvas)',
                borderLeft: '3px solid var(--amber-500)',
                borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
                padding: '8px 11px',
              }}
            >
              <div className="detail-heading" style={{ color: 'var(--amber-700)', marginBottom: 2 }}>
                Parent Reflex to Drop (So We Don’t Panic)
              </div>
              <p style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)', lineHeight: 1.44 }}>
                {formatScript(track.whatToDrop, childName)}
              </p>
            </div>
          )}

          {track.northStar && (
            <div className="strategy-detail">
              <div className="detail-heading">Long-Term North Star</div>
              <p className="detail-text" style={{ fontSize: '0.83rem' }}>
                {formatScript(track.northStar, childName)}
              </p>
            </div>
          )}
        </div>
      )}

      {/* ── PILLAR 2: CALM TIME & CONNECTION (How to Develop & Prevent) ── */}
      {activePillar === 'calm' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Today's Rotating Calm-Time Tip */}
          <div className="script-box" style={{ gap: 8 }}>
            <div className="script-mode-row">
              <span
                className="script-mode-label"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                <Sparkles size={13} />
                {tipOffset === 0 ? 'Today’s Calm-Time Tip' : 'Calm-Time Tip'} ({tipIdx + 1}/{tips.length})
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
                  Calm-Time Words
                </div>
                <p className="script-quote" style={{ fontSize: '0.9rem' }}>
                  {formatScript(activeTip.script, childName)}
                </p>
              </div>
            )}
          </div>

          {/* Progressive Calm-Time Mini-Steps */}
          <div className="strategy-detail">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <span className="detail-heading">
                Outside-the-Moment Mini-Steps (Tap Current Focus)
              </span>
              <span style={{ fontSize: '0.73rem', fontWeight: 600, color: 'var(--sage-700)' }}>
                {safeStepIdx + 1} of {calmSteps.length}
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${calmSteps.length}, 1fr)`,
                gap: 4,
                margin: '4px 0 6px',
              }}
            >
              {calmSteps.map((_, i) => (
                <div
                  key={i}
                  style={{
                    height: 5,
                    borderRadius: 999,
                    background: i <= safeStepIdx ? 'var(--sage-600)' : 'var(--border-hairline)',
                    transition: 'background 0.2s ease',
                  }}
                />
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {calmSteps.map((step, idx) => {
                const isCurrent = idx === safeStepIdx;
                const isDone = idx < safeStepIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onSetStage(track.id, idx)}
                    style={{
                      textAlign: 'left',
                      padding: '8px 10px',
                      borderRadius: 'var(--radius-sm)',
                      border: isCurrent
                        ? '1.5px solid var(--sage-600)'
                        : '1px solid var(--border-hairline)',
                      background: isCurrent ? 'var(--sage-50)' : 'var(--bg-surface)',
                      cursor: 'pointer',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 6,
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          color: isCurrent ? 'var(--sage-700)' : 'var(--ink-primary)',
                        }}
                      >
                        {isDone ? '✓ ' : ''}
                        {formatScript(step.title, childName)}
                      </span>
                      {isCurrent && (
                        <span
                          style={{
                            fontSize: '0.67rem',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            color: 'var(--sage-700)',
                          }}
                        >
                          Practicing
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--ink-secondary)', marginTop: 2, lineHeight: 1.4 }}>
                      {formatScript(step.desc, childName)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── PILLAR 3: IN THE MOMENT (What to Say & Do When It Happens) ── */}
      {activePillar === 'moment' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          {inTheMoment.trigger && (
            <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', lineHeight: 1.4 }}>
              <strong style={{ color: 'var(--ink-primary)' }}>When it happens:</strong>{' '}
              {formatScript(inTheMoment.trigger, childName)}
            </div>
          )}

          {/* Verbatim In-the-Moment Script */}
          <div className="script-box" style={{ gap: 6 }}>
            <span className="script-mode-label">What to Say in the Moment</span>
            <p className="script-quote">{formatScript(inTheMoment.script, childName)}</p>
          </div>

          {/* Sturdy Boundary */}
          {inTheMoment.boundary && (
            <div className="strategy-detail">
              <div className="detail-heading">Sturdy Boundary (“Know Your Job”)</div>
              <p className="detail-text" style={{ fontSize: '0.84rem' }}>
                {formatScript(inTheMoment.boundary, childName)}
              </p>
            </div>
          )}

          {/* 1-2-3 Heat-of-the-Moment Mini-Steps */}
          {Array.isArray(inTheMoment.miniSteps) && inTheMoment.miniSteps.length > 0 && (
            <div className="strategy-detail">
              <div className="detail-heading">In-the-Moment Mini-Steps</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 3 }}>
                {inTheMoment.miniSteps.map((stepText, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                      padding: '8px 10px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-subtle)',
                      fontSize: '0.82rem',
                      color: 'var(--ink-primary)',
                      lineHeight: 1.42,
                    }}
                  >
                    <span
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        background: 'var(--sage-600)',
                        color: '#fff',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: 1,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <span>{formatScript(stepText, childName)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Verified Sources Bar (Good Inside + Modern Child Psychologists) */}
      {track.sources && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            fontSize: '0.74rem',
            color: 'var(--sage-700)',
            background: 'var(--sage-50)',
            padding: '8px 10px',
            borderRadius: 'var(--radius-sm)',
            lineHeight: 1.38,
          }}
        >
          <button
            type="button"
            onClick={() => setSourcesExpanded((v) => !v)}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 6,
              width: '100%',
              background: 'none',
              border: 'none',
              padding: 0,
              textAlign: 'left',
              color: 'inherit',
              font: 'inherit',
              cursor: 'pointer',
            }}
          >
            <span style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
              <BookOpen size={13} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>Sources:</strong> {track.sources.book}
              </span>
            </span>
            {sourcesExpanded ? (
              <ChevronUp size={14} style={{ flexShrink: 0, marginTop: 2 }} />
            ) : (
              <ChevronDown size={14} style={{ flexShrink: 0, marginTop: 2 }} />
            )}
          </button>

          {sourcesExpanded && (
            <div
              style={{
                paddingLeft: 19,
                paddingTop: 4,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                color: 'var(--ink-secondary)',
              }}
            >
              {track.sources.media && (
                <div>
                  <strong style={{ color: 'var(--sage-700)' }}>Podcasts & Media:</strong>{' '}
                  {track.sources.media}
                </div>
              )}
              {track.sources.science && (
                <div>
                  <strong style={{ color: 'var(--sage-700)' }}>Child Psychology & Research:</strong>{' '}
                  {track.sources.science}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 1-Tap Daily Check-In & Wins Tracker */}
      <div className="card-log-bar">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="card-log-prompt">Log today’s rep or small win:</span>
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
            placeholder="Optional note (e.g. did 15m Boss of Play, smooth pickup…)"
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
      reframe: draftPlaybook.reframe,
      whyItHappens: draftPlaybook.whyItHappens,
      whatToDrop: draftPlaybook.whatToDrop,
      sources: draftPlaybook.sources,
      calmSteps: draftPlaybook.calmSteps,
      stages: draftPlaybook.calmSteps,
      inTheMoment: draftPlaybook.inTheMoment,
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
            Dr. Becky’s 3-part method for {currentChild.name}: <strong>1. Mindset</strong> (why), <strong>2. Calm Time</strong> (connect & prep), and <strong>3. In the Moment</strong>.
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

      {/* Good Inside Principle Banner */}
      <div className="reframe-banner">
        <span className="reframe-kicker">Why We Start With The Reframe</span>
        <p className="reframe-text">
          When we remember what the world feels like in {currentChild.name}’s shoes, we stop panicking. Then we build skills during <strong>Calm Time</strong>—never mid-meltdown—and stay sturdy <strong>In the Moment</strong>.
        </p>
      </div>

      {/* Growth Playbook List */}
      {allTracksForChild.length === 0 ? (
        <div className="empty-state">
          <Sprout size={26} color="var(--sage-600)" />
          <div className="empty-title">No growth playbooks for {currentChild.name} yet</div>
          <p className="empty-sub">
            Describe any struggle or habit for {currentChild.name} (sleep, biting, weaning, sharing)—Safe Harbor builds the full Reframe, Calm-Time steps, and In-the-Moment scripts for you.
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

      {/* Intelligent 3-Part Good Inside Playbook Builder Sheet */}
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
                    : '3-Part Good Inside Playbook'}
                </h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                  {builderStep === 'describe'
                    ? 'Describe the situation—Safe Harbor synthesizes Mindset, Calm Time & In-the-Moment guides.'
                    : 'Grounded in Dr. Becky’s Good Inside + modern child psychology'}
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
                    ? 'Synthesizing 3-Part Playbook…'
                    : 'Build 3-Part Good Inside Playbook'}
                </button>
              </form>
            ) : (
              draftPlaybook && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                    <span className="meta-tag helped">
                      Reframe · {draftPlaybook.calmSteps.length} Calm Steps · {draftPlaybook.dailyTips.length} Daily Tips · In-Moment Script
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

                  {/* 1. Mindset & Reframe Preview */}
                  <div
                    style={{
                      background: 'var(--sage-50)',
                      border: '1px solid hsl(154, 24%, 83%)',
                      borderRadius: 'var(--radius-md)',
                      padding: '11px 13px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                    }}
                  >
                    <span className="detail-heading" style={{ color: 'var(--sage-700)' }}>
                      1. Mindset & The Reframe (In {currentChild.name}’s Shoes)
                    </span>
                    <p
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '0.93rem',
                        color: 'var(--ink-primary)',
                        lineHeight: 1.44,
                      }}
                    >
                      {formatScript(draftPlaybook.reframe, currentChild.name)}
                    </p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', lineHeight: 1.44 }}>
                      {formatScript(draftPlaybook.whyItHappens, currentChild.name)}
                    </p>
                  </div>

                  {/* 2. Calm Time Mini-Steps Preview */}
                  <div className="strategy-detail">
                    <span className="detail-heading">
                      2. Calm Time & Connection ({draftPlaybook.calmSteps.length} Mini-Steps + {draftPlaybook.dailyTips.length} Daily Tips)
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 3 }}>
                      {draftPlaybook.calmSteps.map((st, i) => (
                        <div
                          key={i}
                          style={{
                            padding: '7px 10px',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--border-hairline)',
                            background: 'var(--bg-surface)',
                          }}
                        >
                          <div style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                            {formatScript(st.title, currentChild.name)}
                          </div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--ink-secondary)', marginTop: 1 }}>
                            {formatScript(st.desc, currentChild.name)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3. In the Moment Script + Mini-Steps Preview */}
                  <div className="script-box" style={{ gap: 7 }}>
                    <span className="script-mode-label">3. In the Moment (Say & Do)</span>
                    <p className="script-quote" style={{ fontSize: '0.92rem' }}>
                      {formatScript(draftPlaybook.inTheMoment.script, currentChild.name)}
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 4,
                        paddingTop: 6,
                        borderTop: '1px dashed var(--border-soft)',
                        fontSize: '0.78rem',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {draftPlaybook.inTheMoment.miniSteps.map((ms, idx) => (
                        <div key={idx}>
                          <strong>{idx + 1}.</strong> {formatScript(ms, currentChild.name)}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Verified Sources Preview */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 7,
                      fontSize: '0.75rem',
                      color: 'var(--sage-700)',
                      background: 'var(--bg-subtle)',
                      padding: '9px 11px',
                      borderRadius: 'var(--radius-sm)',
                      lineHeight: 1.4,
                    }}
                  >
                    <BookOpen size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <div>
                        <strong>Good Inside:</strong> {draftPlaybook.sources.book} · {draftPlaybook.sources.media}
                      </div>
                      <div style={{ marginTop: 3, color: 'var(--ink-secondary)' }}>
                        <strong>Child Psychology:</strong> {draftPlaybook.sources.science}
                      </div>
                    </div>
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
