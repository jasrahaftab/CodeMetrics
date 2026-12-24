import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import CTAButton from '../components/CTAButton';

const INITIAL_FORM = {
  name: '',
  email: '',
  password: '',
  college: '',
  branch: 'CSE',
  academicYear: '1st',
  leetcode: '',
  codeforces: '',
  gfg: ''
};

export default function Register() {
  const [mode, setMode] = useState('register'); // 'register' | 'login'
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const isRegister = mode === 'register';

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleModeSwitch(nextMode) {
    setMode(nextMode);
    setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.email.trim() || !form.password.trim()) {
      setError('Email and password are required.');
      return;
    }

    if (isRegister && (!form.name.trim() || !form.college.trim())) {
      setError('Name and college are required to create an account.');
      return;
    }

    if (isRegister && form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setError('');
    // Dummy submit for Phase 4 — backend auth connects in Phase 9
    console.log(`[CodeMetrics ${mode}]`, form);
    navigate('/dashboard');
  }

  return (
    <div style={styles.pageContainer}>
      <Navbar />

      <div style={styles.wrapper}>
        <div style={styles.card}>
          <div style={styles.terminalBar}>
            <span style={styles.terminalTitle}>
              {isRegister ? 'onboarding_init.ts — NEW ACCOUNT' : 'auth_session.ts — SIGN IN'}
            </span>
            <span style={styles.statusTag}>MOCK AUTH</span>
          </div>

          <div style={styles.cardBody}>
            <div style={styles.modeTabs}>
              <button
                type="button"
                onClick={() => handleModeSwitch('register')}
                style={{
                  ...styles.tabBtn,
                  backgroundColor: isRegister ? 'var(--accent-yellow)' : 'transparent',
                  color: isRegister ? '#000000' : 'var(--text-secondary)',
                  borderColor: isRegister ? 'var(--accent-yellow)' : 'rgba(255, 255, 255, 0.12)'
                }}
              >
                REGISTER
              </button>
              <button
                type="button"
                onClick={() => handleModeSwitch('login')}
                style={{
                  ...styles.tabBtn,
                  backgroundColor: !isRegister ? 'var(--accent-yellow)' : 'transparent',
                  color: !isRegister ? '#000000' : 'var(--text-secondary)',
                  borderColor: !isRegister ? 'var(--accent-yellow)' : 'rgba(255, 255, 255, 0.12)'
                }}
              >
                LOGIN
              </button>
            </div>

            <div style={styles.headerBlock}>
              <h1 style={styles.title}>
                {isRegister ? 'CREATE YOUR ' : 'WELCOME '}
                <span style={styles.accent}>{isRegister ? 'PROFILE' : 'BACK'}</span>
              </h1>
              <p style={styles.subtitle}>
                {isRegister
                  ? 'Add your campus details and coding handles to join the CodeMetrics leaderboard.'
                  : 'Sign in with your CodeMetrics email and password to access your dashboard.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} style={styles.form} noValidate>
              {isRegister && (
                <div style={styles.fieldGroup}>
                  <label htmlFor="name" style={styles.label}>FULL NAME *</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="e.g. Aarav Mehta"
                    value={form.name}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>
              )}

              <div style={styles.rowTwo}>
                <div style={styles.fieldGroup}>
                  <label htmlFor="email" style={styles.label}>EMAIL *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@university.edu"
                    value={form.email}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.fieldGroup}>
                  <label htmlFor="password" style={styles.label}>PASSWORD *</label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Min. 6 characters"
                    value={form.password}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>
              </div>

              {isRegister && (
                <>
                  <div style={styles.sectionDivider}>| CAMPUS DETAILS</div>

                  <div style={styles.fieldGroup}>
                    <label htmlFor="college" style={styles.label}>COLLEGE / UNIVERSITY *</label>
                    <input
                      id="college"
                      name="college"
                      type="text"
                      placeholder="e.g. NIT Trichy"
                      value={form.college}
                      onChange={handleChange}
                      style={styles.input}
                    />
                  </div>

                  <div style={styles.rowTwo}>
                    <div style={styles.fieldGroup}>
                      <label htmlFor="branch" style={styles.label}>BRANCH</label>
                      <select
                        id="branch"
                        name="branch"
                        value={form.branch}
                        onChange={handleChange}
                        style={styles.select}
                      >
                        <option value="CSE">CSE</option>
                        <option value="IT">IT</option>
                        <option value="ECE">ECE</option>
                        <option value="EEE">EEE</option>
                        <option value="ME">ME</option>
                        <option value="CE">CE</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div style={styles.fieldGroup}>
                      <label htmlFor="academicYear" style={styles.label}>ACADEMIC YEAR</label>
                      <select
                        id="academicYear"
                        name="academicYear"
                        value={form.academicYear}
                        onChange={handleChange}
                        style={styles.select}
                      >
                        <option value="1st">1st Year</option>
                        <option value="2nd">2nd Year</option>
                        <option value="3rd">3rd Year</option>
                        <option value="4th">4th Year</option>
                      </select>
                    </div>
                  </div>

                  <div style={styles.sectionDivider}>| CODING HANDLES (OPTIONAL FOR NOW)</div>

                  <div style={styles.rowThree}>
                    <div style={styles.fieldGroup}>
                      <label htmlFor="leetcode" style={styles.label}>LEETCODE</label>
                      <input
                        id="leetcode"
                        name="leetcode"
                        type="text"
                        placeholder="username"
                        value={form.leetcode}
                        onChange={handleChange}
                        style={styles.input}
                      />
                    </div>

                    <div style={styles.fieldGroup}>
                      <label htmlFor="codeforces" style={styles.label}>CODEFORCES</label>
                      <input
                        id="codeforces"
                        name="codeforces"
                        type="text"
                        placeholder="handle"
                        value={form.codeforces}
                        onChange={handleChange}
                        style={styles.input}
                      />
                    </div>

                    <div style={styles.fieldGroup}>
                      <label htmlFor="gfg" style={styles.label}>GEEKSFORGEEKS</label>
                      <input
                        id="gfg"
                        name="gfg"
                        type="text"
                        placeholder="username"
                        value={form.gfg}
                        onChange={handleChange}
                        style={styles.input}
                      />
                    </div>
                  </div>
                </>
              )}

              {error && <div style={styles.errorBox}>{error}</div>}

              <CTAButton type="submit" variant="primary" style={styles.submitBtn}>
                {isRegister ? 'CREATE ACCOUNT & CONTINUE' : 'LOGIN TO DASHBOARD'}
              </CTAButton>

              <p style={styles.footnote}>
                Dummy onboarding form for Frontend V1 — real authentication connects in Phase 9.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  pageContainer: {
    margin: '7px 12px 2px 12px',
    padding: '0 12px 60px 12px'
  },
  wrapper: {
    display: 'flex',
    justifyContent: 'center',
    padding: '20px 0 40px 0'
  },
  card: {
    width: '100%',
    maxWidth: '680px',
    backgroundColor: 'var(--bg-card)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)'
  },
  terminalBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 20px',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
  },
  terminalTitle: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    letterSpacing: '0.5px'
  },
  statusTag: {
    fontSize: '10px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    color: 'var(--accent-green)',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    padding: '3px 8px',
    borderRadius: '4px'
  },
  cardBody: {
    padding: '30px'
  },
  modeTabs: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '10px',
    marginBottom: '24px'
  },
  tabBtn: {
    padding: '10px 16px',
    border: '1px solid',
    borderRadius: '4px',
    fontSize: '12px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    letterSpacing: '0.8px',
    cursor: 'pointer'
  },
  headerBlock: {
    marginBottom: '24px'
  },
  title: {
    fontSize: '30px',
    fontWeight: '900',
    textTransform: 'uppercase',
    marginBottom: '8px'
  },
  accent: {
    color: 'var(--accent-yellow)',
    textShadow: '0 0 16px rgba(255, 230, 0, 0.35)'
  },
  subtitle: {
    color: 'var(--text-secondary)',
    fontSize: '14px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px'
  },
  sectionDivider: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    color: 'var(--accent-yellow)',
    marginTop: '10px',
    letterSpacing: '0.6px'
  },
  rowTwo: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '14px'
  },
  rowThree: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
    gap: '14px'
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  label: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-secondary)',
    letterSpacing: '0.5px'
  },
  input: {
    width: '100%',
    padding: '11px 12px',
    backgroundColor: '#0d1117',
    border: '1px solid rgba(255, 255, 255, 0.14)',
    borderRadius: '6px',
    color: 'var(--text-primary)',
    fontSize: '14px',
    fontFamily: 'var(--font-main)',
    outline: 'none'
  },
  select: {
    width: '100%',
    padding: '11px 12px',
    backgroundColor: '#0d1117',
    border: '1px solid rgba(255, 255, 255, 0.14)',
    borderRadius: '6px',
    color: 'var(--text-primary)',
    fontSize: '14px',
    fontFamily: 'var(--font-main)',
    outline: 'none'
  },
  errorBox: {
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    border: '1px solid rgba(239, 68, 68, 0.45)',
    color: '#fca5a5',
    borderRadius: '6px',
    padding: '10px 14px',
    fontSize: '13px',
    fontFamily: 'var(--font-mono)'
  },
  submitBtn: {
    width: '100%',
    marginTop: '8px',
    padding: '14px 24px'
  },
  footnote: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    textAlign: 'center',
    marginTop: '4px'
  }
};
