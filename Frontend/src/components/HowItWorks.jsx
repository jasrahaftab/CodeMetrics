import React from 'react';

const STEPS = [
  {
    number: '01',
    title: 'Connect Your Profiles',
    description:
      'Create your campus account with college, branch, and year, then link your LeetCode, Codeforces, and GeeksforGeeks handles.',
    tag: 'SETUP // 60 SEC',
    accent: 'var(--accent-yellow)'
  },
  {
    number: '02',
    title: 'Normalize & Sync Stats',
    description:
      'CodeMetrics fetches your solved counts, ratings, streaks, and activity calendar into one unified performance profile.',
    tag: 'PIPELINE // AUTO SYNC',
    accent: 'var(--accent-green)'
  },
  {
    number: '03',
    title: 'Rank & Outperform Peers',
    description:
      'See exactly where you stand across your university, branch, and graduating year — and climb the board every week.',
    tag: 'COMPETE // LIVE RANK',
    accent: 'var(--accent-cyan)'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" style={styles.section}>
      <div style={styles.header}>
        <div style={styles.tagline}>| SYSTEM WORKFLOW</div>
        <h2 style={styles.title}>
          HOW <span style={styles.accent}>IT WORKS</span>
        </h2>
        <p style={styles.subtitle}>
          From scattered coding handles to a single campus scoreboard in three clean steps.
        </p>
      </div>

      <div style={styles.grid}>
        {STEPS.map((step) => (
          <div
            key={step.number}
            style={{ ...styles.card, borderTop: `3px solid ${step.accent}` }}
          >
            <div style={styles.cardTop}>
              <span style={{ ...styles.stepNumber, color: step.accent }}>{step.number}</span>
              <span style={styles.tag}>{step.tag}</span>
            </div>
            <h3 style={styles.cardTitle}>{step.title}</h3>
            <p style={styles.cardDesc}>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '80px 0 40px 0'
  },
  header: {
    marginBottom: '40px',
    maxWidth: '640px'
  },
  tagline: {
    color: 'var(--accent-yellow)',
    fontSize: '12px',
    fontFamily: 'var(--font-mono)',
    fontWeight: 'bold',
    marginBottom: '10px',
    letterSpacing: '0.5px'
  },
  title: {
    fontSize: '42px',
    fontWeight: '900',
    lineHeight: '1.1',
    textTransform: 'uppercase',
    marginBottom: '12px'
  },
  accent: {
    color: 'var(--accent-yellow)',
    textShadow: '0 0 18px rgba(255, 230, 0, 0.35)'
  },
  subtitle: {
    color: 'var(--text-secondary)',
    fontSize: '15px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '20px'
  },
  card: {
    backgroundColor: 'var(--bg-card)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '8px',
    padding: '28px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  cardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '6px'
  },
  stepNumber: {
    fontSize: '28px',
    fontWeight: '900',
    fontFamily: 'var(--font-mono)'
  },
  tag: {
    fontSize: '10px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    padding: '4px 8px',
    borderRadius: '4px',
    letterSpacing: '0.4px'
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: '700',
    color: 'var(--text-primary)'
  },
  cardDesc: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: '1.65'
  }
};

