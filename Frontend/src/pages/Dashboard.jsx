import Navbar from '../components/Navbar';

export default function Dashboard() {
  return (
    <div style={styles.pageContainer}>
      <Navbar />
      <div style={styles.card}>
        <div style={styles.tagline}>| PHASE 5 — COMING NEXT</div>
        <h1 style={styles.title}>DASHBOARD</h1>
        <p style={styles.text}>
          Your unified CodeMetrics stats, difficulty breakdown, and streaks will live here.
        </p>
      </div>
    </div>
  );
}

const styles = {
  pageContainer: {
    margin: '7px 12px 2px 12px',
    padding: '0 12px 60px 12px'
  },
  card: {
    backgroundColor: 'var(--bg-card)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '10px',
    padding: '40px',
    maxWidth: '640px',
    margin: '40px auto',
    textAlign: 'center'
  },
  tagline: {
    color: 'var(--accent-yellow)',
    fontSize: '12px',
    fontFamily: 'var(--font-mono)',
    fontWeight: 'bold',
    marginBottom: '10px'
  },
  title: {
    fontSize: '36px',
    fontWeight: '900',
    marginBottom: '12px'
  },
  text: {
    color: 'var(--text-secondary)',
    fontSize: '14px'
  }
};
