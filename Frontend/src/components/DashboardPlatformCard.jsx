// Reusable platform breakdown card with glass surface, colored glow accent,
// and an inline Easy / Medium / Hard ratio bar. Uses only :root CSS variables.
export default function DashboardPlatformCard({
  number,
  name,
  handle,
  primaryValue,
  primaryLabel,
  secondaryValue,
  secondaryLabel,
  easy = 0,
  medium = 0,
  hard = 0,
  badgeText,
  accentColor,
  badgeBgColor,
  sheenColor
}) {
  const splitTotal = easy + medium + hard || 1;
  const easyPct = (easy / splitTotal) * 100;
  const mediumPct = (medium / splitTotal) * 100;
  const hardPct = (hard / splitTotal) * 100;

  return (
    <article
      className="cm-card-hover"
      style={{
        ...styles.card,
        borderTop: `3px solid ${accentColor}`,
        backgroundImage: `linear-gradient(155deg, ${sheenColor}, transparent 52%)`
      }}
    >
      <div style={styles.topRow}>
        <div>
          <div style={styles.cardTag}>PLATFORM {number}</div>
          <h3 style={styles.cardTitle}>{name}</h3>
        </div>
        <span style={styles.handlePill}>@{handle}</span>
      </div>

      <div style={styles.metricsRow}>
        <div>
          <div style={{ ...styles.primaryValue, color: accentColor }}>{primaryValue}</div>
          <div style={styles.label}>{primaryLabel}</div>
        </div>

        <div style={styles.secondaryBox}>
          <div style={styles.secondaryValue}>{secondaryValue}</div>
          <div style={styles.label}>{secondaryLabel}</div>
        </div>
      </div>

      {/* Mini Stacked Difficulty Ratio Bar */}
      <div style={styles.ratioBlock}>
        <div style={styles.ratioTrack}>
          <div style={{ ...styles.ratioSeg, width: `${easyPct}%`, backgroundColor: 'var(--accent-green)' }} />
          <div style={{ ...styles.ratioSeg, width: `${mediumPct}%`, backgroundColor: 'var(--accent-yellow)' }} />
          <div style={{ ...styles.ratioSeg, width: `${hardPct}%`, backgroundColor: 'var(--accent-red)' }} />
        </div>
        <div style={styles.ratioLegend}>
          <span style={{ color: 'var(--accent-green)' }}>E {easy}</span>
          <span style={{ color: 'var(--accent-yellow)' }}>M {medium}</span>
          <span style={{ color: 'var(--accent-red)' }}>H {hard}</span>
        </div>
      </div>

      <div style={styles.footer}>
        <span
          style={{
            ...styles.badge,
            color: accentColor,
            backgroundColor: badgeBgColor
          }}
        >
          {badgeText}
        </span>
      </div>
    </article>
  );
}

const styles = {
  card: {
    backgroundColor: 'var(--bg-card-glass)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '10px',
    padding: '22px',
    boxShadow: 'var(--shadow-card)',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px'
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '10px'
  },
  cardTag: {
    fontSize: '10px',
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)',
    letterSpacing: '0.6px'
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: '700',
    fontFamily: 'var(--font-main)',
    color: 'var(--text-primary)'
  },
  handlePill: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-secondary)',
    backgroundColor: 'var(--bg-surface-subtle)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '4px',
    padding: '3px 8px'
  },
  metricsRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: '12px'
  },
  primaryValue: {
    fontSize: '36px',
    fontWeight: '900',
    fontFamily: 'var(--font-mono)',
    lineHeight: '1.05'
  },
  secondaryBox: {
    textAlign: 'right'
  },
  secondaryValue: {
    fontSize: '21px',
    fontWeight: '700',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-primary)',
    lineHeight: '1.2'
  },
  label: {
    fontSize: '12px',
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-main)'
  },
  ratioBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    paddingTop: '10px',
    borderTop: '1px solid var(--border-subtle)'
  },
  ratioTrack: {
    display: 'flex',
    width: '100%',
    height: '6px',
    backgroundColor: 'var(--bg-track)',
    borderRadius: '999px',
    overflow: 'hidden'
  },
  ratioSeg: {
    height: '100%'
  },
  ratioLegend: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700'
  },
  footer: {
    display: 'flex',
    alignItems: 'center'
  },
  badge: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    padding: '4px 10px',
    borderRadius: '4px',
    letterSpacing: '0.3px'
  }
};
