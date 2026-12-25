import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardNav from '../components/DashboardNav';
import { LEVEL_TIERS, getRankedPlayers } from '../data/leaderboardMockData';

// Minimal Leaderboard UI (Phase 6):
// Shows ONLY Position, Name, Points, and Level.
// Clicking any podium card or row opens /profile/:handle (profile UI stub).
// Every color and font comes strictly from :root CSS variables in src/index.css.
export default function Leaderboard() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [settingsNote, setSettingsNote] = useState(false);

  // Swap getRankedPlayers() with real backend data (GET /api/leaderboard) in Phase 10.
  const rankedPlayers = useMemo(() => getRankedPlayers(), []);

  const topThree = rankedPlayers.slice(0, 3);

  const filteredPlayers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return rankedPlayers;
    return rankedPlayers.filter((player) => player.name.toLowerCase().includes(query));
  }, [rankedPlayers, searchQuery]);

  function openProfile(player) {
    navigate(`/profile/${player.handle}`);
  }

  return (
    <div style={styles.pageContainer}>
      <DashboardNav
        activeItem="leaderboard"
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

      {/* Page Header */}
      <header style={styles.header}>
        <div>
          <div style={styles.liveLine}>
            <span className="cm-pulse-dot" style={styles.liveDot} />
            <span style={styles.tagline}>LIVE STANDINGS • RANKED BY POINTS (MOCK DATA)</span>
          </div>
          <h1 style={styles.title}>
            CODE <span style={styles.accent}>LEADERBOARD</span>
          </h1>
          <p style={styles.subtitle}>
            Click any player to view their profile. Rankings and levels update from total points.
          </p>
        </div>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search player name..."
          aria-label="Search player by name"
          style={styles.searchInput}
        />
      </header>

      {/* Top 3 Podium Cards (shown when not filtering or always for quick highlight) */}
      {!searchQuery.trim() && (
        <section className="cm-podium-grid" style={styles.podiumSection} aria-label="Top 3 players">
          {topThree.map((player) => {
            const isFirst = player.position === 1;
            const accent = isFirst
              ? 'var(--accent-yellow)'
              : player.position === 2
                ? 'var(--accent-cyan)'
                : 'var(--accent-green)';
            const sheen = isFirst
              ? 'var(--accent-yellow-sheen)'
              : player.position === 2
                ? 'var(--accent-cyan-sheen)'
                : 'var(--accent-green-sheen)';

            return (
              <article
                key={player.id}
                role="button"
                tabIndex={0}
                className="cm-card-hover"
                onClick={() => openProfile(player)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') openProfile(player);
                }}
                style={{
                  ...styles.podiumCard,
                  borderTop: `3px solid ${accent}`,
                  backgroundImage: `linear-gradient(150deg, ${sheen}, transparent 55%)`
                }}
              >
                <div style={styles.podiumTopRow}>
                  <span style={{ ...styles.podiumRank, color: accent }}>
                    #{player.position}
                  </span>
                  <span
                    style={{
                      ...styles.levelBadge,
                      color: player.level.color,
                      backgroundColor: player.level.bgColor,
                      borderColor: player.level.borderColor
                    }}
                  >
                    {player.level.name}
                  </span>
                </div>

                <div style={styles.podiumName}>{player.name}</div>

                <div style={styles.podiumBottomRow}>
                  <div>
                    <span style={{ ...styles.podiumPoints, color: accent }}>
                      {player.points.toLocaleString()}
                    </span>
                    <span style={styles.pointsUnit}> PTS</span>
                  </div>
                  <span style={styles.viewHint}>View Profile &rarr;</span>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Main Rankings Table (ONLY Position, Name, Points, Level) */}
      <section style={styles.tableCard}>
        <div style={styles.tableBar}>
          <span style={styles.tableBarTitle}>leaderboard.sql — {filteredPlayers.length} PLAYERS</span>
          <span style={styles.tableBarTag}>CLICK ROW FOR PROFILE</span>
        </div>

        <div style={styles.tableScroll}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>POSITION</th>
                <th style={styles.th}>NAME</th>
                <th style={{ ...styles.th, textAlign: 'right' }}>POINTS</th>
                <th style={{ ...styles.th, textAlign: 'right' }}>LEVEL</th>
              </tr>
            </thead>
            <tbody>
              {filteredPlayers.length === 0 ? (
                <tr>
                  <td colSpan={4} style={styles.emptyState}>
                    No players matched &ldquo;{searchQuery}&rdquo;.
                  </td>
                </tr>
              ) : (
                filteredPlayers.map((player) => {
                  const isTopThree = player.position <= 3;
                  const rankColor =
                    player.position === 1
                      ? 'var(--accent-yellow)'
                      : player.position === 2
                        ? 'var(--accent-cyan)'
                        : player.position === 3
                          ? 'var(--accent-green)'
                          : 'var(--text-secondary)';

                  return (
                    <tr
                      key={player.id}
                      className="cm-leaderboard-row"
                      tabIndex={0}
                      onClick={() => openProfile(player)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') openProfile(player);
                      }}
                      style={styles.tr}
                    >
                      <td style={{ ...styles.td, ...styles.positionCell, color: rankColor }}>
                        #{player.position}
                      </td>
                      <td style={styles.td}>
                        <span style={{ ...styles.nameText, fontWeight: isTopThree ? '900' : '700' }}>
                          {player.name}
                        </span>
                      </td>
                      <td style={{ ...styles.td, ...styles.pointsCell }}>
                        {player.points.toLocaleString()}
                        <span style={styles.pointsUnit}> pts</span>
                      </td>
                      <td style={{ ...styles.td, textAlign: 'right' }}>
                        <span
                          style={{
                            ...styles.levelBadge,
                            color: player.level.color,
                            backgroundColor: player.level.bgColor,
                            borderColor: player.level.borderColor
                          }}
                        >
                          {player.level.name}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Level Threshold Legend so users see how levels map to points */}
      <section style={styles.legendCard} aria-label="Level thresholds">
        <span style={styles.legendTitle}>LEVEL TIERS:</span>
        <div style={styles.legendPills}>
          {LEVEL_TIERS.map((tier) => (
            <span
              key={tier.name}
              style={{
                ...styles.legendChip,
                color: tier.color,
                backgroundColor: tier.bgColor,
                borderColor: tier.borderColor
              }}
            >
              {tier.name} ({tier.minPoints}+ pts)
            </span>
          ))}
        </div>
      </section>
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
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
    gap: '20px',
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
  title: {
    fontSize: '38px',
    fontWeight: '900',
    fontFamily: 'var(--font-main)',
    lineHeight: '1.08',
    textTransform: 'uppercase',
    marginBottom: '8px'
  },
  accent: {
    color: 'var(--accent-yellow)',
    textShadow: 'var(--accent-yellow-text-glow)'
  },
  subtitle: {
    color: 'var(--text-secondary)',
    fontSize: '14px',
    fontFamily: 'var(--font-main)'
  },
  searchInput: {
    width: '280px',
    maxWidth: '100%',
    padding: '11px 14px',
    backgroundColor: 'var(--bg-card-glass-deep)',
    border: '1px solid var(--border-strong)',
    borderRadius: '6px',
    color: 'var(--text-primary)',
    fontSize: '13px',
    fontFamily: 'var(--font-mono)',
    outline: 'none'
  },
  podiumSection: {
    marginBottom: '24px'
  },
  podiumCard: {
    backgroundColor: 'var(--bg-card-glass)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '10px',
    padding: '22px',
    boxShadow: 'var(--shadow-card)',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    cursor: 'pointer'
  },
  podiumTopRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '10px'
  },
  podiumRank: {
    fontSize: '28px',
    fontWeight: '900',
    fontFamily: 'var(--font-mono)',
    lineHeight: '1'
  },
  podiumName: {
    fontSize: '22px',
    fontWeight: '900',
    fontFamily: 'var(--font-main)',
    color: 'var(--text-primary)'
  },
  podiumBottomRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: '10px',
    paddingTop: '10px',
    borderTop: '1px solid var(--border-subtle)'
  },
  podiumPoints: {
    fontSize: '24px',
    fontWeight: '900',
    fontFamily: 'var(--font-mono)'
  },
  pointsUnit: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    fontWeight: '700'
  },
  viewHint: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-secondary)'
  },
  tableCard: {
    backgroundColor: 'var(--bg-card-glass-deep)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-card)',
    backdropFilter: 'blur(8px)',
    marginBottom: '20px'
  },
  tableBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '10px',
    padding: '12px 20px',
    backgroundColor: 'var(--bg-surface-subtle)',
    borderBottom: '1px solid var(--border-subtle)'
  },
  tableBarTitle: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    letterSpacing: '0.5px'
  },
  tableBarTag: {
    fontSize: '10px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    color: 'var(--accent-yellow)',
    backgroundColor: 'var(--accent-yellow-soft)',
    border: '1px solid var(--accent-yellow-border)',
    padding: '3px 8px',
    borderRadius: '4px'
  },
  tableScroll: {
    overflowX: 'auto'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left'
  },
  th: {
    padding: '14px 22px',
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    color: 'var(--text-muted)',
    letterSpacing: '0.8px',
    borderBottom: '1px solid var(--border-subtle)',
    whiteSpace: 'nowrap'
  },
  tr: {
    borderBottom: '1px solid var(--border-subtle)'
  },
  td: {
    padding: '16px 22px',
    whiteSpace: 'nowrap'
  },
  positionCell: {
    fontFamily: 'var(--font-mono)',
    fontSize: '16px',
    fontWeight: '900'
  },
  nameText: {
    fontFamily: 'var(--font-main)',
    fontSize: '15px',
    color: 'var(--text-primary)'
  },
  pointsCell: {
    textAlign: 'right',
    fontFamily: 'var(--font-mono)',
    fontSize: '15px',
    fontWeight: '700',
    color: 'var(--text-primary)'
  },
  levelBadge: {
    display: 'inline-block',
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    padding: '4px 10px',
    borderRadius: '4px',
    border: '1px solid',
    letterSpacing: '0.4px',
    textTransform: 'uppercase'
  },
  emptyState: {
    padding: '36px 22px',
    textAlign: 'center',
    fontFamily: 'var(--font-mono)',
    fontSize: '13px',
    color: 'var(--text-muted)'
  },
  legendCard: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
    padding: '14px 18px',
    backgroundColor: 'var(--bg-card-glass)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '8px'
  },
  legendTitle: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    color: 'var(--text-muted)',
    letterSpacing: '0.6px'
  },
  legendPills: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px'
  },
  legendChip: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    padding: '3px 9px',
    borderRadius: '4px',
    border: '1px solid'
  }
};
