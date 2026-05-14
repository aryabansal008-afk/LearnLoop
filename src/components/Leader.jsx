import React, { useState } from 'react';
import './Leader.css';

const tabs = ['All Time', 'This Month', 'This Week', 'My Rank'];
const tabIcons = { 'All Time': '🏆', 'This Month': '📅', 'This Week': '⏱', 'My Rank': '👤' };

const top3 = [
  { rank: 2, name: 'Riya Sharma',  title: 'Physics Expert',       points: '8,560', color: '#aaa' },
  { rank: 1, name: 'Arjun Nair',   title: 'Problem Solver Legend', points: '12,450', color: '#ff9100' },
  { rank: 3, name: 'Meera Iyer',   title: 'Concept Master',        points: '7,230', color: '#cd7f32' },
];

const rankBadgeColor = {
  1: { bg: 'rgba(255,145,0,0.2)',  border: '#ff9100', text: '#ff9100' },
  2: { bg: 'rgba(170,170,170,0.2)', border: '#aaa',   text: '#aaa' },
  3: { bg: 'rgba(205,127,50,0.2)', border: '#cd7f32', text: '#cd7f32' },
};

const titleColor = {
  'Physics Expert':       'title-blue',
  'Problem Solver Legend':'title-amber',
  'Concept Master':       'title-green',
  'Algorithms Pro':       'title-purple',
  'Math Whiz':            'title-green',
  'Physics Solver':       'title-blue',
  'Concept Clarity':      'title-purple',
  'Chemistry Ace':        'title-green',
  'Code Wizard':          'title-blue',
  'Bio Explorer':         'title-teal',
};

const tableData = [
  { rank: 4,  name: 'Karan Verma',  title: 'Algorithms Pro',  level: 18, points: '6,240', solved: 512, streak: 24 },
  { rank: 5,  name: 'Sneha Patil',  title: 'Math Whiz',       level: 17, points: '5,870', solved: 478, streak: 18 },
  { rank: 6,  name: 'Aditya Singh', title: 'Physics Solver',  level: 16, points: '5,210', solved: 421, streak: 15 },
  { rank: 7,  name: 'Anup Gupta',   title: 'Concept Clarity', level: 16, points: '4,980', solved: 398, streak: 14 },
  { rank: 8,  name: 'Halley Thomas',title: 'Chemistry Ace',   level: 15, points: '4,590', solved: 375, streak: 12 },
  { rank: 9,  name: 'Pranav Joshi', title: 'Code Wizard',     level: 15, points: '4,230', solved: 362, streak: 10 },
  { rank: 10, name: 'Tanya Mehta',  title: 'Bio Explorer',    level: 14, points: '3,890', solved: 330, streak: 9  },
];

const subjects = [
  { label: 'Mathematics', color: '#ff9100', pct: 32 },
  { label: 'Physics',     color: '#4fc3f7', pct: 24 },
  { label: 'Programming', color: '#9b9bff', pct: 18 },
  { label: 'Chemistry',   color: '#66bb6a', pct: 12 },
  { label: 'Others',      color: '#888',    pct: 14 },
];

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('');
}

function DonutChart() {
  const cx = 50, cy = 50, r = 36;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const slices = subjects.map(s => {
    const len = (s.pct / 100) * circ;
    const slice = { ...s, dasharray: `${len} ${circ - len}`, dashoffset: -offset };
    offset += len;
    return slice;
  });

  return (
    <div className="donut-wrap">
      <svg viewBox="0 0 100 100" width="90" height="90">
        <circle cx={cx} cy={cy} r={r} fill="#111" />
        {slices.map((s, i) => (
          <circle
            key={i}
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={s.color}
            strokeWidth="14"
            strokeDasharray={s.dasharray}
            strokeDashoffset={s.dashoffset}
            transform="rotate(-90 50 50)"
          />
        ))}
        <circle cx={cx} cy={cy} r="22" fill="#0d0d0d" />
      </svg>
      <div className="donut-legend">
        {subjects.map((s, i) => (
          <div key={i} className="legend-row">
            <span className="legend-dot" style={{ background: s.color }} />
            <span className="legend-label">{s.label}</span>
            <span className="legend-pct">{s.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PodiumCard({ player, center }) {
  const badge = rankBadgeColor[player.rank];
  return (
    <div className={`podium-card ${center ? 'podium-center' : 'podium-side'}`}>
      <div className="podium-rank-badge" style={{ background: badge.bg, border: `2px solid ${badge.border}` }}>
        <span style={{ color: badge.text, fontWeight: 800, fontSize: center ? '1.1rem' : '0.9rem' }}>
          {player.rank}
        </span>
      </div>
      <div className="podium-avatar-ring" style={{ borderColor: player.color, boxShadow: `0 0 20px ${player.color}44` }}>
        <div className="podium-avatar">{getInitials(player.name)}</div>
      </div>
      <p className="podium-name" style={{ fontSize: center ? '1.15rem' : '1rem' }}>{player.name}</p>
      <span className={`podium-title ${titleColor[player.title] || 'title-amber'}`}>{player.title}</span>
      <p className="podium-points">⭐ {player.points} Points</p>
    </div>
  );
}

function Leaderboard() {
  const [activeTab, setActiveTab] = useState('All Time');
  const [subject, setSubject] = useState('All Subjects');

  return (
    <div className="lb-page">
      <div className="lb-inner">

        {/* Header */}
        <div className="lb-header">
          <h1 className="lb-title">LEADERBOARD</h1>
          <p className="lb-subtitle">Recognizing top minds. Celebrating the solvers.</p>
        </div>

        <div className="lb-layout">
          <div className="lb-main">

            {/* Filter tabs */}
            <div className="lb-tabs-row">
              <div className="lb-tabs">
                {tabs.map(tab => (
                  <button
                    key={tab}
                    className={`lb-tab ${activeTab === tab ? 'lb-tab-active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    <span>{tabIcons[tab]}</span> {tab}
                  </button>
                ))}
              </div>
              <div className="subject-filter">
                <span>⊞</span>
                <select
                  className="subject-select-lb"
                  value={subject}
                  onChange={e => setSubject(e.target.value)}
                >
                  <option>All Subjects</option>
                  <option>Mathematics</option>
                  <option>Physics</option>
                  <option>Programming</option>
                  <option>Chemistry</option>
                </select>
                <span>▾</span>
              </div>
            </div>

            {/* Podium */}
            <div className="ai-card podium-section">
              <div className="podium-row">
                <PodiumCard player={top3[0]} center={false} />
                <PodiumCard player={top3[1]} center={true} />
                <PodiumCard player={top3[2]} center={false} />
              </div>
            </div>

            {/* Table */}
            <div className="ai-card table-section">
              <table className="lb-table">
                <thead>
                  <tr className="lb-thead-row">
                    <th>Rank</th>
                    <th>User</th>
                    <th>Level</th>
                    <th>Points</th>
                    <th>Questions Solved</th>
                    <th>Streak</th>
                  </tr>
                </thead>
                <tbody>
                  {tableData.map(row => (
                    <tr key={row.rank} className="lb-row">
                      <td className="lb-rank">{row.rank}</td>
                      <td className="lb-user-cell">
                        <div className="lb-avatar">{getInitials(row.name)}</div>
                        <span className="lb-name">{row.name}</span>
                        <span className={`lb-title-badge ${titleColor[row.title] || 'title-amber'}`}>
                          {row.title}
                        </span>
                      </td>
                      <td>
                        <span className="lb-level">
                          <span className="level-box">{row.level}</span> Lv. {row.level}
                        </span>
                      </td>
                      <td className="lb-points">{row.points}</td>
                      <td className="lb-solved">{row.solved}</td>
                      <td className="lb-streak">🔥 {row.streak} Days</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <button className="view-full-btn">View Full Leaderboard ↓</button>
            </div>

          </div>

          {/* Right Sidebar */}
          <div className="lb-sidebar">

            {/* Your Stats */}
            <div className="ai-card stats-card">
              <div className="section-label">👤 YOUR STATS</div>
              <div className="your-rank-badge">
                <span className="yr-icon">🥇</span>
              </div>
              <div className="stats-row">
                <span className="stats-label">Your Rank</span>
                <span className="stats-val amber">#14</span>
              </div>
              <div className="stats-row">
                <span className="stats-label">Your Points</span>
                <span className="stats-val amber">2,360</span>
              </div>
              <div className="stats-row">
                <span className="stats-label">Global Percentile</span>
                <span className="stats-val amber">Top 12%</span>
              </div>
              <button className="profile-btn">View Your Profile →</button>
            </div>

            {/* Top Subjects */}
            <div className="ai-card">
              <div className="section-label">TOP SUBJECTS</div>
              <DonutChart />
            </div>

            {/* Rewards */}
            <div className="ai-card rewards-card">
              <div className="section-label">REWARDS</div>
              <div className="rewards-body">
                <span className="rewards-trophy">🏆</span>
                <p className="rewards-text">
                  Top solvers earn badges, exclusive titles & leaderboard rewards!
                </p>
              </div>
              <button className="profile-btn">View Rewards →</button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;