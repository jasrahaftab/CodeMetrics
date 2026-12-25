import { useState } from 'react';

// Interactive SVG donut + percentage breakdown bars.
// Hovering a slice or platform row highlights that slice and shows its details in the center.
const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function PlatformDistribution({ items, totalSolved }) {
  const [activeId, setActiveId] = useState(null);

  let offset = 0;
  const segments = items.map((item) => {
    const share = totalSolved > 0 ? item.solved / totalSolved : 0;
    const percentage = Math.round(share * 100);
    const length = share * CIRCUMFERENCE;

    const segment = {
      ...item,
      percentage,
      strokeDasharray: `${length} ${CIRCUMFERENCE - length}`,
      strokeDashoffset: -offset
    };

    offset += length;
    return segment;
  });

  const activeSegment = segments.find((seg) => seg.id === activeId);

  return (
    <section className="cm-card-hover" style={styles.card}>
      <div style={styles.header}>
        <div>
          <div style={styles.kicker}>| PLATFORM DISTRIBUTION</div>
          <h2 style={styles.title}>Solved Share by Platform</h2>
        </div>
        <span style={styles.totalPill}>
          {activeSegment ? `${activeSegment.name.toUpperCase()} • ${activeSegment.percentage}%` : `${totalSolved} TOTAL`}
        </span>
      </div>

      <div style={styles.body}>
        {/* SVG Donut Ring */}
        <div style={styles.donutWrapper}>
          <svg width="144" height="144" viewBox="0 0 144 144" aria-label="Platform distribution chart">
            <circle
              cx="72"
              cy="72"
              r={RADIUS}
              fill="none"
              stroke="var(--bg-track)"
              strokeWidth="14"
            />
            {segments.map((seg) => {
              const isHighlighted = !activeId || activeId === seg.id;
              return (
                <circle
                  key={seg.id}
                  className="cm-donut-arc"
                  cx="72"
                  cy="72"
                  r={RADIUS}
                  fill="none"
                  stroke={seg.accentColor}
                  strokeWidth={activeId === seg.id ? 18 : 14}
                  opacity={isHighlighted ? 1 : 0.35}
                  strokeDasharray={seg.strokeDasharray}
                  strokeDashoffset={seg.strokeDashoffset}
                  transform="rotate(-90 72 72)"
                  onMouseEnter={() => setActiveId(seg.id)}
                  onMouseLeave={() => setActiveId(null)}
                />
              );
            })}
          </svg>
          <div style={styles.donutCenter}>
            <span
              style={{
                ...styles.donutNumber,
                color: activeSegment ? activeSegment.accentColor : 'var(--text-primary)'
              }}
            >
              {activeSegment ? `${activeSegment.percentage}%` : totalSolved}
            </span>
            <span style={styles.donutCaption}>
              {activeSegment ? activeSegment.name.toUpperCase() : 'SOLVED'}
            </span>
          </div>
        </div>

        {/* Interactive Percentage Bars */}
        <div style={styles.barList}>
          {segments.map((seg) => (
            <div
              key={seg.id}
              className="cm-slice-row"
              onMouseEnter={() => setActiveId(seg.id)}
              onMouseLeave={() => setActiveId(null)}
              style={{
                opacity: !activeId || activeId === seg.id ? 1 : 0.55
              }}
            >
              <div style={styles.barLabelRow}>
                <span style={styles.nameWithDot}>
                  <span style={{ ...styles.dot, backgroundColor: seg.accentColor }} />
                  {seg.name}
                </span>
                <span style={styles.statsText}>
                  {seg.solved} solved ({seg.percentage}%)
                </span>
              </div>

              <div style={styles.track}>
                <div
                  style={{
                    ...styles.fill,
                    width: `${seg.percentage}%`,
                    backgroundColor: seg.accentColor
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  card: {
    backgroundColor: 'var(--bg-card-glass-deep)',
    backgroundImage: 'linear-gradient(135deg, var(--accent-cyan-sheen), transparent 45%)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '10px',
    padding: '24px',
    boxShadow: 'var(--shadow-card)',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '12px',
    flexWrap: 'wrap'
  },
  kicker: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    color: 'var(--accent-cyan)',
    letterSpacing: '0.6px',
    marginBottom: '4px'
  },
  title: {
    fontSize: '18px',
    fontWeight: '700',
    fontFamily: 'var(--font-main)',
    color: 'var(--text-primary)'
  },
  totalPill: {
    fontSize: '10px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    color: 'var(--accent-yellow)',
    backgroundColor: 'var(--accent-yellow-soft)',
    border: '1px solid var(--accent-yellow-border)',
    padding: '4px 10px',
    borderRadius: '4px'
  },
  body: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '26px'
  },
  donutWrapper: {
    position: 'relative',
    width: '144px',
    height: '144px',
    flexShrink: 0
  },
  donutCenter: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none'
  },
  donutNumber: {
    fontSize: '26px',
    fontWeight: '900',
    fontFamily: 'var(--font-mono)',
    lineHeight: '1.1'
  },
  donutCaption: {
    fontSize: '9px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    letterSpacing: '0.5px'
  },
  barList: {
    flex: 1,
    minWidth: '210px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  barLabelRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13px',
    marginBottom: '6px'
  },
  nameWithDot: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    color: 'var(--text-primary)',
    fontWeight: '600',
    fontFamily: 'var(--font-main)'
  },
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    display: 'inline-block'
  },
  statsText: {
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-mono)',
    fontSize: '12px'
  },
  track: {
    width: '100%',
    height: '8px',
    backgroundColor: 'var(--bg-track)',
    borderRadius: '999px',
    overflow: 'hidden'
  },
  fill: {
    height: '100%',
    borderRadius: '999px',
    transition: 'width 0.3s ease'
  }
};
