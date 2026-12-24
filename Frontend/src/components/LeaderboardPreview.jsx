import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CTAButton from './CTAButton';

const PREVIEW_ROWS = [
  { name: 'Aarav Mehta', handle: 'aarav_cf', branch: 'CSE', year: '3rd', lc: 420, cf: 1640, gfg: 380, total: 800, streak: 34 },
  { name: 'Ananya Verma', handle: 'ananya_dev', branch: 'IT', year: '4th', lc: 510, cf: 1520, gfg: 410, total: 920, streak: 48 },
  { name: 'Rohan Kulkarni', handle: 'rohan_k', branch: 'CSE', year: '2nd', lc: 315, cf: 1410, gfg: 260, total: 575, streak: 19 },
  { name: 'Priya Nair', handle: 'priya_codes', branch: 'ECE', year: '3rd', lc: 290, cf: 1380, gfg: 310, total: 600, streak: 22 },
  { name: 'Kabir Sharma', handle: 'kabir_s', branch: 'IT', year: '2nd', lc: 260, cf: 1295, gfg: 225, total: 485, streak: 15 }
];

const BRANCHES = ['ALL', 'CSE', 'IT', 'ECE'];

export default function LeaderboardPreview() {
  const [branch, setBranch] = useState('ALL');
  const navigate = useNavigate();

  const filteredRows = PREVIEW_ROWS
    .filter((row) => branch === 'ALL' || row.branch === branch)
    .sort((a, b) => b.total - a.total);

  return (
    <section id="leaderboard-preview" style={styles.section}>
      <div style={styles.topBar}>
        <div>
          <div style={styles.tagline}>| LIVE PREVIEW — SAMPLE DATA</div>
          <h2 style={styles.title}>
            UNIVERSITY <span style={styles.accent}>LEADERBOARD</span>
          </h2>
          <p style={styles.subtitle}>
            Filter peers by branch and see combined stats across LeetCode, Codeforces, and GeeksforGeeks.
          </p>
        </div>

        <div style={styles.filterGroup}>
          {BRANCHES.map((item) => {
            const active = branch === item;
            return (
              <button
                key={item}
                onClick={() => setBranch(item)}
                style={{
                  ...styles.filterBtn,
                  backgroundColor: active ? 'var(--accent-yellow)' : 'rgba(255, 255, 255, 0.04)',
                  color: active ? '#000000' : 'var(--text-secondary)',
                  borderColor: active ? 'var(--accent-yellow)' : 'rgba(255, 255, 255, 0.12)'
                }}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div style={styles.terminalShell}>
        <div style={styles.shellHeader}>
          <span style={styles.shellTitle}>campus_rankings.sql — {branch} COHORT</span>
          <span style={styles.shellBadge}>MOCK DATA</span>
        </div>

        <div style={styles.tableScroll}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>RANK</th>
                <th style={styles.th}>STUDENT</th>
                <th style={styles.th}>BRANCH</th>
                <th style={styles.th}>YEAR</th>
                <th style={styles.th}>LEETCODE</th>
                <th style={styles.th}>CF RATING</th>
                <th style={styles.th}>GFG</th>
                <th style={styles.th}>STREAK</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row, idx) => (
                <tr key={row.handle} style={styles.tr}>
                  <td style={{ ...styles.td, ...styles.rankCell }}>
                    {idx === 0 ? '#01' : `#0${idx + 1}`}
                  </td>
                  <td style={styles.td}>
                    <div style={styles.studentName}>{row.name}</div>
                    <div style={styles.studentHandle}>@{row.handle}</div>
                  </td>
                  <td style={styles.td}>
                    <span style={styles.branchPill}>{row.branch}</span>
                  </td>
                  <td style={{ ...styles.td, color: 'var(--text-secondary)' }}>{row.year}</td>
                  <td style={{ ...styles.td, fontFamily: 'var(--font-mono)' }}>{row.lc}</td>
                  <td style={{ ...styles.td, fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>
                    {row.cf}
                  </td>
                  <td style={{ ...styles.td, fontFamily: 'var(--font-mono)', color: 'var(--accent-green)' }}>
                    {row.gfg}
                  </td>
                  <td style={{ ...styles.td, fontFamily: 'var(--font-mono)', color: 'var(--accent-yellow)' }}>
                    {row.streak}d
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={styles.bottomCtaRow}>
        <span style={styles.bottomNote}>
          Showing sample preview rows. Connect your profile to appear on the real campus board.
        </span>
        <CTAButton variant="secondary" onClick={() => navigate('/leaderboard')}>EXPLORE FULL LEADERBOARD</CTAButton>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '70px 0 40px 0'
  },
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
    gap: '20px',
    marginBottom: '28px'
  },
  tagline: {
    color: 'var(--accent-cyan)',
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
    marginBottom: '10px'
  },
  accent: {
    color: 'var(--accent-cyan)',
    textShadow: '0 0 18px rgba(6, 182, 212, 0.35)'
  },
  subtitle: {
    color: 'var(--text-secondary)',
    fontSize: '15px',
    maxWidth: '560px'
  },
  filterGroup: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  },
  filterBtn: {
    border: '1px solid',
    borderRadius: '4px',
    padding: '8px 14px',
    fontSize: '12px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    cursor: 'pointer',
    letterSpacing: '0.5px'
  },
  terminalShell: {
    backgroundColor: '#0d1117',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)'
  },
  shellHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 20px',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
  },
  shellTitle: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    letterSpacing: '0.5px'
  },
  shellBadge: {
    fontSize: '10px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    color: 'var(--accent-yellow)',
    backgroundColor: 'rgba(255, 230, 0, 0.1)',
    padding: '3px 8px',
    borderRadius: '4px'
  },
  tableScroll: {
    overflowX: 'auto'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    fontSize: '14px'
  },
  th: {
    padding: '14px 20px',
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    letterSpacing: '0.8px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    whiteSpace: 'nowrap'
  },
  tr: {
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
  },
  td: {
    padding: '16px 20px',
    whiteSpace: 'nowrap'
  },
  rankCell: {
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    color: 'var(--accent-yellow)'
  },
  studentName: {
    fontWeight: '700',
    color: 'var(--text-primary)'
  },
  studentHandle: {
    fontSize: '12px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)'
  },
  branchPill: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-primary)',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    padding: '3px 8px',
    borderRadius: '4px'
  },
  bottomCtaRow: {
    marginTop: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px'
  },
  bottomNote: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)'
  }
};

