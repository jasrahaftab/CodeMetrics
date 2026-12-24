import { useNavigate } from 'react-router-dom';
import CTAButton from './CTAButton';

export default function FinalCTA() {
  const navigate = useNavigate();

  return (
    <>
      <section style={styles.ctaSection}>
        <div style={styles.ctaCard}>
          <div style={styles.tagline}>| READY TO INITIALIZE</div>
          <h2 style={styles.ctaTitle}>
            STOP CHECKING <span style={styles.accent}>THREE TABS</span>.<br />
            OWN YOUR CAMPUS RANK.
          </h2>
          <p style={styles.ctaDesc}>
            Link your LeetCode, Codeforces, and GeeksforGeeks handles once. Track every solved problem,
            rating jump, and streak from one clean developer dashboard.
          </p>
          <div style={styles.buttonRow}>
            <CTAButton variant="primary" onClick={() => navigate('/register')}>CREATE FREE ACCOUNT</CTAButton>
            <CTAButton variant="secondary" onClick={() => navigate('/leaderboard')}>VIEW LEADERBOARD</CTAButton>
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        <div style={styles.footerBrand}>
          <span style={styles.logoSymbol}>&gt;_</span>
          <span style={styles.logoText}>CODEMETRICS</span>
          <span style={styles.footerMeta}>// UNIVERSITY CODING ANALYTICS</span>
        </div>

        <div style={styles.footerLinks}>
          <a href="#how-it-works" style={styles.link}>How It Works</a>
          <a href="#features" style={styles.link}>Features</a>
          <a href="#leaderboard-preview" style={styles.link}>Leaderboard</a>
        </div>

        <div style={styles.footerCopy}>
          © {new Date().getFullYear()} CodeMetrics
        </div>
      </footer>
    </>
  );
}

const styles = {
  ctaSection: {
    padding: '70px 0 60px 0'
  },
  ctaCard: {
    backgroundColor: 'var(--bg-card)',
    border: '1px solid rgba(255, 230, 0, 0.28)',
    borderRadius: '12px',
    padding: '56px 32px',
    textAlign: 'center',
    boxShadow: '0 0 40px rgba(255, 230, 0, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '16px'
  },
  tagline: {
    color: 'var(--accent-yellow)',
    fontSize: '12px',
    fontFamily: 'var(--font-mono)',
    fontWeight: 'bold',
    letterSpacing: '0.8px'
  },
  ctaTitle: {
    fontSize: '40px',
    fontWeight: '900',
    lineHeight: '1.15',
    textTransform: 'uppercase',
    maxWidth: '720px'
  },
  accent: {
    color: 'var(--accent-yellow)',
    textShadow: '0 0 18px rgba(255, 230, 0, 0.4)'
  },
  ctaDesc: {
    color: 'var(--text-secondary)',
    fontSize: '15px',
    maxWidth: '580px',
    lineHeight: '1.65'
  },
  buttonRow: {
    display: 'flex',
    gap: '14px',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: '10px'
  },
  footer: {
    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
    padding: '28px 0 16px 0',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px'
  },
  footerBrand: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap'
  },
  logoSymbol: {
    color: 'var(--accent-yellow)',
    fontWeight: 'bold',
    fontSize: '18px'
  },
  logoText: {
    fontWeight: '900',
    fontSize: '16px',
    letterSpacing: '1px',
    color: 'var(--text-primary)'
  },
  footerMeta: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    marginLeft: '6px'
  },
  footerLinks: {
    display: 'flex',
    gap: '20px'
  },
  link: {
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    fontSize: '13px',
    fontFamily: 'var(--font-mono)'
  },
  footerCopy: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)'
  }
};

