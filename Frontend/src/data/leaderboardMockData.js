// Shared mock leaderboard data + level calculation helper.
// Swap MOCK_LEADERBOARD_PLAYERS with an API response (e.g., GET /api/leaderboard)
// when your Express + MongoDB backend is ready.
// Every color references :root CSS Custom Properties from src/index.css.

export const LEVEL_TIERS = [
  {
    name: 'Apex',
    minPoints: 2600,
    color: 'var(--accent-yellow)',
    bgColor: 'var(--accent-yellow-soft)',
    borderColor: 'var(--accent-yellow-border)'
  },
  {
    name: 'Master',
    minPoints: 2200,
    color: 'var(--accent-cyan)',
    bgColor: 'var(--accent-cyan-soft)',
    borderColor: 'var(--accent-cyan-border)'
  },
  {
    name: 'Pro',
    minPoints: 1800,
    color: 'var(--accent-green)',
    bgColor: 'var(--accent-green-soft)',
    borderColor: 'var(--accent-green-border)'
  },
  {
    name: 'Challenger',
    minPoints: 1400,
    color: 'var(--text-primary)',
    bgColor: 'var(--bg-surface-hover)',
    borderColor: 'var(--border-strong)'
  },
  {
    name: 'Starter',
    minPoints: 0,
    color: 'var(--text-secondary)',
    bgColor: 'var(--bg-surface-subtle)',
    borderColor: 'var(--border-subtle)'
  }
];

export function getLevelFromPoints(points) {
  return LEVEL_TIERS.find((tier) => points >= tier.minPoints) || LEVEL_TIERS[LEVEL_TIERS.length - 1];
}

export const MOCK_LEADERBOARD_PLAYERS = [
  { id: '1', name: 'Elena Rostova', handle: 'elena_code', points: 2890 },
  { id: '2', name: 'Devon Vance', handle: 'devon_v', points: 2640 },
  { id: '3', name: 'Kenji Sato', handle: 'kenjisato', points: 2510 },
  { id: '4', name: 'Aarav Mehta', handle: 'aarav_cf', points: 2480 },
  { id: '5', name: 'Ananya Verma', handle: 'ananya_dev', points: 2295 },
  { id: '6', name: 'Sarah Connor', handle: 'sarah_c', points: 2040 },
  { id: '7', name: 'Rohan Kulkarni', handle: 'rohan_k', points: 1875 },
  { id: '8', name: 'Rahul Sharma', handle: 'rahul_dev', points: 1620 },
  { id: '9', name: 'Priya Nair', handle: 'priya_codes', points: 1490 },
  { id: '10', name: 'Mia Chen', handle: 'miachen', points: 1210 }
];

// Always derive position (rank) and level from sorted points so API swaps stay consistent.
export function getRankedPlayers() {
  return [...MOCK_LEADERBOARD_PLAYERS]
    .sort((a, b) => b.points - a.points)
    .map((player, index) => ({
      ...player,
      position: index + 1,
      level: getLevelFromPoints(player.points)
    }));
}
