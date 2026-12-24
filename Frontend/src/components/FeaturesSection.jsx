import React from 'react';

const FEATURES = [
  {
    code: 'MOD_01',
    title: 'Multi-Platform Aggregation',
    description:
      'Pull solved problems, contest ratings, and profile scores from LeetCode, Codeforces, and GeeksforGeeks into one dashboard.',
    accent: 'var(--accent-yellow)'
  },
  {
    code: 'MOD_02',
    title: 'University Leaderboards',
    description:
      'Compare yourself against real classmates with rankings built specifically for campus coding communities.',
    accent: 'var(--accent-green)'
  },
  {
    code: 'MOD_03',
    title: 'Branch & Year Filters',
    description:
      'Slice the rankings by college, department (CSE, IT, ECE), and academic year to find your true peer group.',
    accent: 'var(--accent-cyan)'
  },
  {
    code: 'MOD_04',
    title: 'Difficulty Breakdown',
    description:
      'Track Easy, Medium, and Hard progress side by side so you know whether you are building volume or depth.',
    accent: 'var(--accent-yellow)'
  },
  {
    code: 'MOD_05',
    title: 'Unified Streaks & Calendar',
    description:
      'Consistent daily effort visualized in one normalized activity heatmap — no more jumping across three tabs.',
    accent: 'var(--accent-green)'
  },
  {
    code: 'MOD_06',
    title: 'Focused, Noise-Free V1',
    description:
      'No bloated social feeds or random clutter. Just crisp performance metrics, rankings, and measurable progress.',
    accent: 'var(--accent-cyan)'
  }
];

export default function FeaturesSection() {
  return (
    <section id="features" style={styles.section}>
      <div style={styles.header}>
        <div style={styles.tagline}>| PLATFORM CAPABILITIES</div>
        <h2 style={styles.title}>
          BUILT FOR <span style={styles.accent}>CAMPUS COMPETITORS</span>
        </h2>
        <p style={styles.subtitle}>
          Everything you need to track coding consistency and turn solo practice into friendly university competition.
        </p>
      </div>

      <div style={styles.grid}>
        {FEATURES.map((feature) => (
          <div key={feature.code} style={styles.card}>
            <div style={styles.codeRow}>
              <span style={{ ...styles.dot, backgroundColor: feature.accent }}></span>
              <span style={styles.code}>{feature.code}</span>
            </div>
            <h3 style={styles.cardTitle}>{feature.title}</h3>
            <p style={styles.cardDesc}>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '70px 0 40px 0'
  },
  header: {
    marginBottom: '40px',
    maxWidth: '680px'
  },
  tagline: {
    color: 'var(--accent-green)',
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
    color: 'var(--accent-green)',
    textShadow: '0 0 18px rgba(16, 185, 129, 0.35)'
  },
  subtitle: {
    color: 'var(--text-secondary)',
    fontSize: '15px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
    gap: '20px'
  },
  card: {
    backgroundColor: 'rgba(17, 20, 26, 0.9)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '8px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  codeRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '4px'
  },
  dot: {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    display: 'inline-block'
  },
  code: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    letterSpacing: '0.8px'
  },
  cardTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: 'var(--text-primary)'
  },
  cardDesc: {
    fontSize: '13.5px',
    color: 'var(--text-secondary)',
    lineHeight: '1.65'
  }
};

