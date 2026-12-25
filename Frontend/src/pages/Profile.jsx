import { useNavigate, useParams } from 'react-router-dom';
import DashboardNav from '../components/DashboardNav';
import { getRankedPlayers } from '../data/leaderboardMockData';

// Stub Profile UI (linked from every Leaderboard row/card).
// Full profile stats & platform breakdowns will be built in a later phase.
export default function Profile() {
  const { handle } = useParams();
  const navigate = useNavigate();

  const player = getRankedPlayers().find((p) => p.handle === handle);

  return (
    <div style={styles.pageContainer}>
      <DashboardNav activeItem="leaderboard" onSettingsClick={() => navigate('/dashboard')} />

      <div style={styles.wrapper}>
        <section className="cm-card-hover" style={styles.card}>
          <div style={styles.topRow}>
            <span style={styles.badge}>PROFILE PREVIEW — UI STUB</span>
            <button
              type="button"
              className="cm-nav-link"
              onClick={() => navigate('/leaderboard')}
            >
              &larr; Back to Leaderboard
            </button>
          </div>

          {player ? (
            <>
              <h1 style={styles.name}>{player.name}</h1>

              <div style={styles.statGrid}>
                <div style={styles.statBox}>
                  <span style={styles.statLabel}>POSITION</span>
                  <span style={{ ...styles.statValue, color: 'var(--accent-yellow)' }}>
                    #{player.position}
                  </span>
                </div>

                <div style={styles.statBox}>
                  <span style={styles.statLabel}>POINTS</span>
                  <span style={{ ...styles.statValue, color: 'var(--accent-cyan)' }}>
                    {player.points.toLocaleString()}
                  </span>
                </div>

                <div style={styles.statBox}>
                  <span style={styles.statLabel}>LEVEL</span>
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
              </div>

              <div style={styles.comingSoonSlot}>
                Full profile page (connected platform cards, difficulty split, and activity heatmap)
                will be added in a later phase.
              </div>
            </>
          ) : (
            <div style={styles.comingSoonSlot}>
              Player profile not found for this link.
            </div>
          )}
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
  wrapper: {
    display: 'flex',
    justifyContent: 'center',
    padding: '24px 0'
  },
  card: {
    width: '100%',
    maxWidth: '680px',
    backgroundColor: 'var(--bg-card-glass-deep)',
    border: '1px solid var(--border-subtle)',
    borderTop: '3px solid var(--accent-yellow)',
    borderRadius: '10px',
    padding: '30px',
    boxShadow: 'var(--shadow-card)',
    display: 'flex',
    flexDirection: 'column',
    gap: '22px'
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px'
  },
  badge: {
    fontSize: '10px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    color: 'var(--accent-yellow)',
    backgroundColor: 'var(--accent-yellow-soft)',
    border: '1px solid var(--accent-yellow-border)',
    padding: '4px 10px',
    borderRadius: '4px',
    letterSpacing: '0.6px'
  },
  name: {
    fontSize: '34px',
    fontWeight: '900',
    fontFamily: 'var(--font-main)',
    color: 'var(--text-primary)'
  },
  statGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '14px'
  },
  statBox: {
    backgroundColor: 'var(--bg-surface-subtle)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '8px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '8px'
  },
  statLabel: {
    fontSize: '10px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    letterSpacing: '0.6px'
  },
  statValue: {
    fontSize: '28px',
    fontWeight: '900',
    fontFamily: 'var(--font-mono)',
    lineHeight: '1.1'
  },
  levelBadge: {
    fontSize: '12px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    padding: '5px 12px',
    borderRadius: '4px',
    border: '1px solid',
    textTransform: 'uppercase'
  },
  comingSoonSlot: {
    border: '2px dashed var(--border-dashed)',
    backgroundColor: 'var(--bg-surface-subtle)',
    borderRadius: '8px',
    padding: '22px',
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    color: 'var(--text-secondary)',
    textAlign: 'center',
    lineHeight: '1.6'
  }
};
