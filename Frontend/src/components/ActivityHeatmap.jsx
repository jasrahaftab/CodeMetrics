import { useMemo, useState } from 'react';

// Activity Heatmap built directly for the { "YYYY-MM-DD": count } object shape
// returned by normalizeLeetcodeCalendar() in Frontend/normalize.js.
// Every color and font comes strictly from :root CSS variables in src/index.css.
const WEEKS_TO_SHOW = 20;
const DAY_LABELS = ['', 'Mon', '', 'Wed', '', 'Fri', ''];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function getHeatToken(count) {
  if (!count || count <= 0) return 'var(--heat-0)';
  if (count === 1) return 'var(--heat-1)';
  if (count <= 2) return 'var(--heat-2)';
  if (count <= 4) return 'var(--heat-3)';
  return 'var(--heat-4)';
}

export default function ActivityHeatmap({ calendar = {}, endDate = '2026-12-24', platformLabel = 'ALL PLATFORMS' }) {
  const [hoveredDay, setHoveredDay] = useState(null);

  const { weeks, monthLabels, stats } = useMemo(() => {
    const end = new Date(`${endDate}T00:00:00Z`);
    const totalDays = WEEKS_TO_SHOW * 7;
    const allDays = [];

    let activeDays = 0;
    let totalSubmissions = 0;
    let maxInDay = 0;
    let bestStreak = 0;
    let runningStreak = 0;

    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date(end);
      d.setUTCDate(end.getUTCDate() - i);
      const dateStr = d.toISOString().slice(0, 10);
      const count = calendar[dateStr] || 0;

      if (count > 0) {
        activeDays += 1;
        totalSubmissions += count;
        if (count > maxInDay) maxInDay = count;
        runningStreak += 1;
        if (runningStreak > bestStreak) bestStreak = runningStreak;
      } else {
        runningStreak = 0;
      }

      allDays.push({
        date: dateStr,
        count,
        month: d.getUTCMonth()
      });
    }

    // Current streak counts backward from the latest day
    let currentStreak = 0;
    for (let i = allDays.length - 1; i >= 0; i--) {
      if (allDays[i].count > 0) currentStreak += 1;
      else break;
    }

    // Group into columns of 7 days (1 week per column)
    const groupedWeeks = [];
    const labels = [];
    let lastMonth = -1;

    for (let w = 0; w < WEEKS_TO_SHOW; w++) {
      const slice = allDays.slice(w * 7, w * 7 + 7);
      groupedWeeks.push(slice);

      const firstMonth = slice[0].month;
      if (firstMonth !== lastMonth) {
        labels.push(MONTH_NAMES[firstMonth]);
        lastMonth = firstMonth;
      } else {
        labels.push('');
      }
    }

    return {
      weeks: groupedWeeks,
      monthLabels: labels,
      stats: { activeDays, totalSubmissions, maxInDay, currentStreak, bestStreak }
    };
  }, [calendar, endDate]);

  return (
    <section className="cm-card-hover" style={styles.card}>
      {/* Terminal-style header */}
      <div style={styles.header}>
        <div>
          <div style={styles.kicker}>| SUBMISSION HEATMAP • {platformLabel}</div>
          <h2 style={styles.title}>Activity Grid — Last {WEEKS_TO_SHOW} Weeks</h2>
        </div>

        <div style={styles.hoverReadout}>
          {hoveredDay ? (
            <>
              <span style={styles.readoutDate}>{hoveredDay.date}</span>
              <span style={styles.readoutCount}>
                {hoveredDay.count} submission{hoveredDay.count === 1 ? '' : 's'}
              </span>
            </>
          ) : (
            <span style={styles.readoutHint}>HOVER A CELL TO INSPECT</span>
          )}
        </div>
      </div>

      {/* Quick computed stats strip */}
      <div style={styles.statsStrip}>
        <div style={styles.statItem}>
          <span style={styles.statValue}>{stats.totalSubmissions}</span>
          <span style={styles.statLabel}>SUBMISSIONS</span>
        </div>
        <div style={styles.statItem}>
          <span style={{ ...styles.statValue, color: 'var(--accent-green)' }}>{stats.activeDays}</span>
          <span style={styles.statLabel}>ACTIVE DAYS</span>
        </div>
        <div style={styles.statItem}>
          <span style={{ ...styles.statValue, color: 'var(--accent-yellow)' }}>{stats.currentStreak}d</span>
          <span style={styles.statLabel}>CURRENT STREAK</span>
        </div>
        <div style={styles.statItem}>
          <span style={{ ...styles.statValue, color: 'var(--accent-cyan)' }}>{stats.bestStreak}d</span>
          <span style={styles.statLabel}>BEST STREAK</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statValue}>{stats.maxInDay}</span>
          <span style={styles.statLabel}>PEAK DAY</span>
        </div>
      </div>

      {/* Scrollable Heatmap Grid */}
      <div style={styles.gridScroll}>
        <div style={styles.gridWrapper}>
          {/* Month Header Row */}
          <div style={styles.monthRow}>
            <div style={styles.dayLabelSpacer} />
            {monthLabels.map((label, idx) => (
              <div key={idx} style={styles.monthCell}>
                {label}
              </div>
            ))}
          </div>

          {/* Main Day Columns */}
          <div style={styles.matrixRow}>
            <div style={styles.dayLabelCol}>
              {DAY_LABELS.map((label, idx) => (
                <div key={idx} style={styles.dayLabel}>
                  {label}
                </div>
              ))}
            </div>

            <div style={styles.weekColumns}>
              {weeks.map((week, wIdx) => (
                <div key={wIdx} style={styles.weekCol}>
                  {week.map((day) => (
                    <div
                      key={day.date}
                      className="cm-heat-cell"
                      title={`${day.date}: ${day.count} submission${day.count === 1 ? '' : 's'}`}
                      onMouseEnter={() => setHoveredDay(day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      style={{
                        ...styles.cell,
                        backgroundColor: getHeatToken(day.count)
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Intensity Legend */}
      <div style={styles.footerRow}>
        <span style={styles.schemaHint}>
          Data shape matches normalizeLeetcodeCalendar() — ready for Phase 10 API
        </span>
        <div style={styles.legend}>
          <span style={styles.legendText}>Less</span>
          {[0, 1, 2, 3, 5].map((level) => (
            <span
              key={level}
              style={{
                ...styles.legendCell,
                backgroundColor: getHeatToken(level)
              }}
            />
          ))}
          <span style={styles.legendText}>More</span>
        </div>
      </div>
    </section>
  );
}

const styles = {
  card: {
    backgroundColor: 'var(--bg-card-glass-deep)',
    backgroundImage: 'linear-gradient(135deg, var(--accent-green-sheen), transparent 45%)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '10px',
    padding: '24px',
    boxShadow: 'var(--shadow-card)',
    display: 'flex',
    flexDirection: 'column',
    gap: '18px'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '12px'
  },
  kicker: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    fontWeight: '700',
    color: 'var(--accent-green)',
    letterSpacing: '0.6px',
    marginBottom: '4px'
  },
  title: {
    fontSize: '18px',
    fontWeight: '700',
    fontFamily: 'var(--font-main)',
    color: 'var(--text-primary)'
  },
  hoverReadout: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: 'var(--bg-surface-subtle)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '6px',
    padding: '6px 12px',
    fontFamily: 'var(--font-mono)',
    fontSize: '11px'
  },
  readoutDate: {
    color: 'var(--text-secondary)'
  },
  readoutCount: {
    color: 'var(--accent-yellow)',
    fontWeight: '700'
  },
  readoutHint: {
    color: 'var(--text-muted)',
    letterSpacing: '0.4px'
  },
  statsStrip: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '14px',
    padding: '12px 16px',
    backgroundColor: 'var(--bg-surface-subtle)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '8px'
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
    minWidth: '105px',
    gap: '2px'
  },
  statValue: {
    fontSize: '20px',
    fontWeight: '900',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-primary)',
    lineHeight: '1.15'
  },
  statLabel: {
    fontSize: '10px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    letterSpacing: '0.5px'
  },
  gridScroll: {
    overflowX: 'auto',
    paddingBottom: '4px'
  },
  gridWrapper: {
    display: 'inline-flex',
    flexDirection: 'column',
    gap: '6px'
  },
  monthRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  dayLabelSpacer: {
    width: '32px',
    flexShrink: 0
  },
  monthCell: {
    width: '18px',
    fontSize: '10px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)',
    whiteSpace: 'nowrap'
  },
  matrixRow: {
    display: 'flex',
    gap: '6px'
  },
  dayLabelCol: {
    width: '32px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    flexShrink: 0
  },
  dayLabel: {
    height: '18px',
    display: 'flex',
    alignItems: 'center',
    fontSize: '10px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)'
  },
  weekColumns: {
    display: 'flex',
    gap: '6px'
  },
  weekCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  cell: {
    width: '18px',
    height: '18px'
  },
  footerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px'
  },
  schemaHint: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)'
  },
  legend: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  legendText: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--text-muted)'
  },
  legendCell: {
    width: '14px',
    height: '14px',
    borderRadius: '3px',
    border: '1px solid var(--heat-border)',
    display: 'inline-block'
  }
};

