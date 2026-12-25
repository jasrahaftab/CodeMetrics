import { useNavigate } from 'react-router-dom';

// Minimal top navigation for the Dashboard page.
// Uses only :root CSS variables and shared .cm-nav-link hover/click classes.
export default function DashboardNav({ activeItem = 'dashboard', onSettingsClick }) {
  const navigate = useNavigate();

  function handleLogout() {
    // Replace with real logout API call (clear token/cookie) when backend auth is connected.
    navigate('/');
  }

  return (
    <header style={styles.navBar}>
      <button
        type="button"
        onClick={() => navigate('/')}
        style={styles.brandButton}
        aria-label="Go to Code Matrix Home"
      >
        <span style={styles.logoSymbol}>&gt;_</span>
        <span style={styles.logoText}>CODEMATRIX</span>
        <span style={styles.statusPill}>
          <span style={styles.statusDot} />
          PHASE 1
        </span>
      </button>

      <nav style={styles.linkRow} aria-label="Dashboard navigation">
        <button
          type="button"
          className={`cm-nav-link ${activeItem === 'dashboard' ? 'cm-nav-link--active' : ''}`}
          onClick={() => navigate('/dashboard')}
        >
          Dashboard
        </button>

        <button
          type="button"
          className={`cm-nav-link ${activeItem === 'leaderboard' ? 'cm-nav-link--active' : ''}`}
          onClick={() => navigate('/leaderboard')}
        >
          Leaderboard
        </button>

        <button
          type="button"
          className={`cm-nav-link ${activeItem === 'settings' ? 'cm-nav-link--active' : ''}`}
          onClick={onSettingsClick}
        >
          Settings
        </button>

        <button
          type="button"
          className="cm-nav-link cm-nav-link--danger"
          onClick={handleLogout}
        >
          Logout
        </button>
      </nav>
    </header>
  );
}

const styles = {
  navBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px',
    padding: '10px 0 28px 0',
    marginBottom: '20px'
  },
  brandButton: {
    background: 'none',
    border: 'none',
    padding: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer'
  },
  logoSymbol: {
    color: 'var(--accent-yellow)',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    fontSize: '22px'
  },
  logoText: {
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-main)',
    fontWeight: '900',
    fontSize: '20px',
    letterSpacing: '1px'
  },
  statusPill: {
    backgroundColor: 'var(--bg-surface-subtle)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '20px',
    padding: '4px 10px',
    fontSize: '10px',
    color: 'var(--accent-yellow)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    letterSpacing: '0.5px'
  },
  statusDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: 'var(--accent-yellow)'
  },
  linkRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '10px'
  }
};

