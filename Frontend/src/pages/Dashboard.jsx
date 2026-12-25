import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardNav from '../components/DashboardNav';
import DashboardPlatformCard from '../components/DashboardPlatformCard';
import ActivityHeatmap from '../components/ActivityHeatmap';
import PlatformDistribution from '../components/PlatformDistribution';

// Helper to generate mock calendars in the EXACT { "YYYY-MM-DD": count } format
// returned by normalizeLeetcodeCalendar() in Frontend/normalize.js.
// In Phase 10, replace buildMockCalendar() with real normalized backend data!
function buildMockCalendar(seedOffset, density = 10, endDate = '2026-12-24') {
  const calendar = {};
  const end = new Date(`${endDate}T00:00:00Z`);

  for (let i = 139; i >= 0; i--) {
    const d = new Date(end);
    d.setUTCDate(end.getUTCDate() - i);
    const dateStr = d.toISOString().slice(0, 10);

    const score = (i * 17 + d.getUTCDay() * 13 + seedOffset) % density;
    if (i < 8) {
      calendar[dateStr] = (i % 3) + 1; // keep latest streak alive
    } else if (score >= density - 2) {
      calendar[dateStr] = 5;
    } else if (score >= density - 4) {
      calendar[dateStr] = 3;
    } else if (score >= density - 6) {
      calendar[dateStr] = 2;
    } else if (score >= density - 8) {
      calendar[dateStr] = 1;
    }
  }

  return calendar;
}

// Merge multiple { "YYYY-MM-DD": count } calendars for the "All Platforms" view.
function mergeCalendars(calendars) {
  const merged = {};
  for (const cal of calendars) {
    for (const [date, count] of Object.entries(cal)) {
      merged[date] = (merged[date] || 0) + count;
    }
  }
  return merged;
}

// =============================================================================
// PHASE 1 MOCK DATA
// Swap this object with an API response (e.g., useEffect + fetch('/api/dashboard'))
// when your Express + MongoDB backend is ready.
// =============================================================================
const MOCK_DASHBOARD_DATA = {
  student: {
    name: 'Aarav Mehta',
    handle: 'aarav_cf',
    college: 'NIT Trichy',
    branch: 'CSE',
    year: '3rd Year'
  },
  summary: {
    matrixScore: 2480,
    weeklyDelta: '+42 this week',
    collegeRank: 3,
    rankScope: 'CSE',
    percentile: 'Top 2.1%',
    totalInBranch: 140
  },
  platforms: {
    leetcode: {
      id: 'leetcode',
      name: 'LeetCode',
      handle: 'aarav_lc',
      solved: 482,
      easy: 184,
      medium: 246,
      hard: 52,
      globalRanking: 'Top 5.2% Global',
      contestRating: 1842,
      accentColor: 'var(--accent-yellow)',
      badgeBgColor: 'var(--accent-yellow-soft)',
      sheenColor: 'var(--accent-yellow-sheen)',
      // Replace with normalizeLeetcodeCalendar(apiResponse.submissionCalendar)
      calendar: buildMockCalendar(3, 12)
    },
    geeksforgeeks: {
      id: 'geeksforgeeks',
      name: 'GeeksforGeeks',
      handle: 'aarav_gfg',
      solved: 296,
      easy: 120,
      medium: 140,
      hard: 36,
      codingScore: 610,
      campusRank: 'Campus Rank #3',
      accentColor: 'var(--accent-green)',
      badgeBgColor: 'var(--accent-green-soft)',
      sheenColor: 'var(--accent-green-sheen)',
      calendar: buildMockCalendar(7, 13)
    },
    codeforces: {
      id: 'codeforces',
      name: 'Codeforces',
      handle: 'aarav_cf',
      solved: 218,
      easy: 96,
      medium: 92,
      hard: 30,
      currentRating: 1485,
      rankTitle: 'Specialist',
      accentColor: 'var(--accent-cyan)',
      badgeBgColor: 'var(--accent-cyan-soft)',
      sheenColor: 'var(--accent-cyan-sheen)',
      calendar: buildMockCalendar(11, 14)
    }
  }
};

const PLATFORM_TABS = [
  { id: 'all', label: 'All Platforms' },
  { id: 'leetcode', label: 'LeetCode' },
  { id: 'geeksforgeeks', label: 'GFG' },
  { id: 'codeforces', label: 'Codeforces' }
];

const PREVIEW_TOPICS = ['Dynamic Programming', 'Sliding Window', 'Graphs (BFS/DFS)', 'Binary Search', 'Trees'];

export default function Dashboard() {
  const navigate = useNavigate();
  const [settingsNote, setSettingsNote] = useState(false);
  const [activeHeatmapTab, setActiveHeatmapTab] = useState('all');
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSynced, setLastSynced] = useState('Just now');

  // Swap this variable with React state populated by your backend API later.
  const { student, summary, platforms } = MOCK_DASHBOARD_DATA;

  const platformList = [platforms.leetcode, platforms.geeksforgeeks, platforms.codeforces];
  const totalSolved = platformList.reduce((sum, p) => sum + p.solved, 0);

  const unifiedDifficulty = [
    { label: 'Easy', count: platformList.reduce((sum, p) => sum + p.easy, 0), color: 'var(--accent-green)' },
    { label: 'Medium', count: platformList.reduce((sum, p) => sum + p.medium, 0), color: 'var(--accent-yellow)' },
    { label: 'Hard', count: platformList.reduce((sum, p) => sum + p.hard, 0), color: 'var(--accent-red)' }
  ];

  // Choose which calendar object drives the Activity Heatmap.
  const selectedCalendar =
    activeHeatmapTab === 'all'
      ? mergeCalendars(platformList.map((p) => p.calendar))
      : platforms[activeHeatmapTab].calendar;

  const selectedLabel = PLATFORM_TABS.find((t) => t.id === activeHeatmapTab)?.label.toUpperCase();

  function handleSync() {
    if (isSyncing) return;
    setIsSyncing(true);
    setTimeout(() => {
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setLastSynced(now);
      setIsSyncing(false);
    }, 600);
  }

  return (
    <div style={styles.pageContainer}>
      {/* 1. Minimal Navigation Bar */}
      <DashboardNav
        activeItem="dashboard"
        onSettingsClick={() => setSettingsNote((prev) => !prev)}
      />

      {settingsNote && (
        <div style={styles.noticeBanner}>
          <span>Settings page is scheduled for Phase 2 (handle management &amp; theme controls).</span>
          <button type="button" className="cm-nav-link" onClick={() => setSettingsNote(false)}>
            Dismiss
          </button>
        </div>
      )}

      {/* Hero Greeting + Live Status Strip */}
      <section style={styles.headerRow}>
        <div>
          <div style={styles.liveLine}>
            <span className="cm-pulse-dot" style={styles.liveDot} />
            <span style={styles.tagline}>LIVE PROFILE STREAM • SYNCED {lastSynced.toUpperCase()}</span>
          </div>
          <h1 style={styles.pageTitle}>
            WELCOME, <span style={styles.accentText}>{student.name}</span>
          </h1>
          <div style={styles.metaRow}>
            <span style={styles.metaPill}>{student.college}</span>
            <span style={styles.metaPill}>{student.branch}</span>
            <span style={styles.metaPill}>{student.year}</span>
            <span style={styles.rankHeroPill}>
              #{summary.collegeRank} IN {summary.rankScope} • {summary.percentile}
            </span>
          </div>
        </div>

        <div style={styles.headerActions}>
          <button type="button" className="cm-nav-link" onClick={handleSync}>
            {isSyncing ? 'Syncing...' : 'Sync Stats'}
          </button>
          <button
            type="button"
            className="cm-nav-link cm-nav-link--active"
            onClick={() => navigate('/leaderboard')}
          >
            View Leaderboard
          </button>
        </div>
      </section>

      {/* 2. Top Overview KPI Row (Unified Summary) */}
      <section className="cm-dashboard-kpi-grid" style={styles.sectionSpacing}>
        {/* KPI 1: Total Problems Solved */}
        <article
          className="cm-card-hover"
          style={{
            ...styles.kpiCard,
            borderTop: '3px solid var(--accent-yellow)',
            backgroundImage: 'linear-gradient(145deg, var(--accent-yellow-sheen), transparent 55%)'
          }}
        >
          <div style={styles.kpiTopRow}>
            <span style={styles.kpiLabel}>TOTAL PROBLEMS SOLVED</span>
            <span style={styles.deltaBadge}>{summary.weeklyDelta}</span>
          </div>
          <div style={{ ...styles.kpiValue, ...styles.yellowGlowValue }}>{totalSolved}</div>
          <div style={styles.kpiCaption}>Combined across LeetCode, GFG &amp; Codeforces</div>
        </article>

        {/* KPI 2: Unified Difficulty Breakdown */}
        <article
          className="cm-card-hover"
          style={{
            ...styles.kpiCard,
            borderTop: '3px solid var(--accent-green)',
            backgroundImage: 'linear-gradient(145deg, var(--accent-green-sheen), transparent 55%)'
          }}
        >
          <div style={styles.kpiLabel}>UNIFIED DIFFICULTY BREAKDOWN</div>
          <div style={styles.difficultyList}>
            {unifiedDifficulty.map((item) => {
              const pct = totalSolved > 0 ? Math.round((item.count / totalSolved) * 100) : 0;
              return (
                <div key={item.label} style={styles.diffRow}>
                  <div style={styles.diffHeader}>
                    <span style={{ ...styles.diffLabel, color: item.color }}>{item.label}</span>
                    <span style={styles.diffValue}>
                      {item.count} ({pct}%)
                    </span>
                  </div>
                  <div style={styles.progressTrack}>
                    <div
                      style={{
                        ...styles.progressFill,
                        width: `${pct}%`,
                        backgroundColor: item.color
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </article>

        {/* KPI 3: Overall Matrix Score / College Rank */}
        <article
          className="cm-card-hover"
          style={{
            ...styles.kpiCard,
            borderTop: '3px solid var(--accent-cyan)',
            backgroundImage: 'linear-gradient(145deg, var(--accent-cyan-sheen), transparent 55%)'
          }}
        >
          <div style={styles.kpiTopRow}>
            <span style={styles.kpiLabel}>MATRIX SCORE / COLLEGE RANK</span>
            <span style={styles.cyanBadge}>{summary.percentile}</span>
          </div>
          <div style={styles.rankRow}>
            <span style={{ ...styles.kpiValue, color: 'var(--accent-cyan)' }}>
              #{summary.collegeRank}
            </span>
            <span style={styles.rankContext}>in {summary.rankScope}</span>
          </div>
          <div style={styles.kpiCaption}>
            Score: <strong style={styles.scoreHighlight}>{summary.matrixScore}</strong> • Out of{' '}
            {summary.totalInBranch} peers
          </div>
        </article>
      </section>

      {/* 3. Interactive Activity Heatmap (Real-data-ready for normalize.js) */}
      <section style={styles.sectionSpacing}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>CONSISTENCY MATRIX</h2>
          <div style={styles.tabGroup}>
            {PLATFORM_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`cm-nav-link ${activeHeatmapTab === tab.id ? 'cm-nav-link--active' : ''}`}
                onClick={() => setActiveHeatmapTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <ActivityHeatmap calendar={selectedCalendar} platformLabel={selectedLabel} />
      </section>

      {/* 4. Platform-Specific Breakdown Grid (3 Cards) */}
      <section style={styles.sectionSpacing}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>PLATFORM BREAKDOWN</h2>
          <span style={styles.sectionTag}>3 CONNECTED PROFILES</span>
        </div>

        <div className="cm-dashboard-platform-grid">
          <DashboardPlatformCard
            number="01"
            name={platforms.leetcode.name}
            handle={platforms.leetcode.handle}
            primaryValue={platforms.leetcode.solved}
            primaryLabel="Problems Solved"
            secondaryValue={platforms.leetcode.contestRating}
            secondaryLabel="Contest Rating"
            easy={platforms.leetcode.easy}
            medium={platforms.leetcode.medium}
            hard={platforms.leetcode.hard}
            badgeText={platforms.leetcode.globalRanking}
            accentColor={platforms.leetcode.accentColor}
            badgeBgColor={platforms.leetcode.badgeBgColor}
            sheenColor={platforms.leetcode.sheenColor}
          />

          <DashboardPlatformCard
            number="02"
            name={platforms.geeksforgeeks.name}
            handle={platforms.geeksforgeeks.handle}
            primaryValue={platforms.geeksforgeeks.codingScore}
            primaryLabel="Overall Coding Score"
            secondaryValue={platforms.geeksforgeeks.solved}
            secondaryLabel="Total Solved"
            easy={platforms.geeksforgeeks.easy}
            medium={platforms.geeksforgeeks.medium}
            hard={platforms.geeksforgeeks.hard}
            badgeText={platforms.geeksforgeeks.campusRank}
            accentColor={platforms.geeksforgeeks.accentColor}
            badgeBgColor={platforms.geeksforgeeks.badgeBgColor}
            sheenColor={platforms.geeksforgeeks.sheenColor}
          />

          <DashboardPlatformCard
            number="03"
            name={platforms.codeforces.name}
            handle={platforms.codeforces.handle}
            primaryValue={platforms.codeforces.currentRating}
            primaryLabel="Current Rating"
            secondaryValue={platforms.codeforces.solved}
            secondaryLabel="Problems Solved"
            easy={platforms.codeforces.easy}
            medium={platforms.codeforces.medium}
            hard={platforms.codeforces.hard}
            badgeText={platforms.codeforces.rankTitle}
            accentColor={platforms.codeforces.accentColor}
            badgeBgColor={platforms.codeforces.badgeBgColor}
            sheenColor={platforms.codeforces.sheenColor}
          />
        </div>
      </section>

      {/* 5. Interactive Distribution + 6. Reserved AI Peer Trends Slot */}
      <div className="cm-dashboard-lower-grid">
        <PlatformDistribution items={platformList} totalSolved={totalSolved} />

        {/* Future Phase Placeholder Card with subtle preview chips */}
        <section style={styles.comingSoonCard} aria-label="AI Peer Trends coming soon">
          <span style={styles.comingSoonBadge}>PHASE 2 SLOT</span>
          <h2 style={styles.comingSoonTitle}>AI Peer Trends (Phase 2)</h2>
          <p style={styles.comingSoonCaption}>
            Coming soon: See which DSA topics your friends are solving this week.
          </p>
          <div style={styles.previewChips}>
            {PREVIEW_TOPICS.map((topic) => (
              <span key={topic} style={styles.topicChip}>
                {topic}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

const styles = {
  pageContainer: {
    margin: '7px 12px 2px 12px',
    padding: '0 12px 54px 12px'
  },
  noticeBanner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
    backgroundColor: 'var(--accent-yellow-soft)',
    border: '1px solid var(--accent-yellow-border)',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    padding: '10px 16px',
    borderRadius: '6px',
    marginBottom: '20px'
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
    gap: '16px',
    marginBottom: '26px'
  },
  liveLine: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '8px'
  },
  liveDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: 'var(--accent-green)',
    display: 'inline-block'
  },
  tagline: {
    color: 'var(--accent-yellow)',
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    letterSpacing: '0.6px'
  },
  pageTitle: {
    fontSize: '36px',
    fontWeight: '900',
    fontFamily: 'var(--font-main)',
    lineHeight: '1.08',
    textTransform: 'uppercase',
    marginBottom: '12px'
  },
  accentText: {
    color: 'var(--accent-yellow)',
    textShadow: 'var(--accent-yellow-text-glow)'
  },
  metaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    alignItems: 'center'
  },
  metaPill: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-secondary)',
    backgroundColor: 'var(--bg-card-glass)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '4px',
    padding: '4px 10px'
  },
  rankHeroPill: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    color: 'var(--accent-cyan)',
    backgroundColor: 'var(--accent-cyan-soft)',
    border: '1px solid var(--accent-cyan-border)',
    borderRadius: '4px',
    padding: '4px 10px'
  },
  headerActions: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap'
  },
  sectionSpacing: {
    marginBottom: '26px'
  },
  kpiCard: {
    backgroundColor: 'var(--bg-card-glass)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '10px',
    padding: '22px',
    boxShadow: 'var(--shadow-card)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '12px'
  },
  kpiTopRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px'
  },
  kpiLabel: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    color: 'var(--text-muted)',
    letterSpacing: '0.6px'
  },
  deltaBadge: {
    fontSize: '10px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    color: 'var(--accent-green)',
    backgroundColor: 'var(--accent-green-soft)',
    border: '1px solid var(--accent-green-border)',
    padding: '2px 8px',
    borderRadius: '4px'
  },
  cyanBadge: {
    fontSize: '10px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    color: 'var(--accent-cyan)',
    backgroundColor: 'var(--accent-cyan-soft)',
    border: '1px solid var(--accent-cyan-border)',
    padding: '2px 8px',
    borderRadius: '4px'
  },
  kpiValue: {
    fontSize: '42px',
    fontWeight: '900',
    fontFamily: 'var(--font-mono)',
    lineHeight: '1.05'
  },
  yellowGlowValue: {
    color: 'var(--accent-yellow)',
    textShadow: 'var(--accent-yellow-text-glow)'
  },
  kpiCaption: {
    fontSize: '12px',
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-main)'
  },
  difficultyList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  diffRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  diffHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '12px',
    fontFamily: 'var(--font-mono)'
  },
  diffLabel: {
    fontWeight: '700'
  },
  diffValue: {
    color: 'var(--text-secondary)'
  },
  progressTrack: {
    width: '100%',
    height: '7px',
    backgroundColor: 'var(--bg-track)',
    borderRadius: '999px',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    borderRadius: '999px',
    transition: 'width 0.3s ease'
  },
  rankRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '10px'
  },
  rankContext: {
    fontSize: '16px',
    fontWeight: '700',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-primary)'
  },
  scoreHighlight: {
    color: 'var(--accent-yellow)',
    fontFamily: 'var(--font-mono)'
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
    marginBottom: '12px'
  },
  sectionTitle: {
    fontSize: '18px',
    fontWeight: '900',
    fontFamily: 'var(--font-main)',
    letterSpacing: '0.6px'
  },
  sectionTag: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)'
  },
  tabGroup: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px'
  },
  comingSoonCard: {
    backgroundColor: 'var(--bg-card-glass)',
    backgroundImage: 'linear-gradient(155deg, var(--accent-yellow-sheen), transparent 60%)',
    border: '2px dashed var(--border-dashed)',
    borderRadius: '10px',
    padding: '28px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    gap: '12px',
    backdropFilter: 'blur(8px)'
  },
  comingSoonBadge: {
    fontSize: '10px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    color: 'var(--accent-yellow)',
    backgroundColor: 'var(--accent-yellow-soft)',
    border: '1px solid var(--accent-yellow-border)',
    padding: '4px 10px',
    borderRadius: '4px',
    letterSpacing: '0.8px'
  },
  comingSoonTitle: {
    fontSize: '20px',
    fontWeight: '900',
    fontFamily: 'var(--font-main)',
    color: 'var(--text-primary)'
  },
  comingSoonCaption: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-main)',
    maxWidth: '320px',
    lineHeight: '1.6'
  },
  previewChips: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '8px',
    marginTop: '6px'
  },
  topicChip: {
    fontSize: '10px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    backgroundColor: 'var(--bg-surface-subtle)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '999px',
    padding: '4px 10px',
    filter: 'blur(0.4px)'
  }
};
