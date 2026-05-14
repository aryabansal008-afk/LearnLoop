import React, { useState } from 'react';
import './Arena.css';

const communities = [
  { icon: '👥', name: 'LearnLoop Community', desc: 'Official community for all learners & mentors', members: '12.4K', active: true },
  { icon: 'Σ', name: 'Mathematics', members: '8.7K' },
  { icon: '⚛', name: 'Physics', members: '6.1K' },
  { icon: '</', name: 'Programming', members: '9.3K' },
  { icon: '🧪', name: 'Chemistry', members: '4.2K' },
  { icon: '🌿', name: 'Biology', members: '3.8K' },
  { icon: '💻', name: 'Computer Science', members: '7.2K' },
  { icon: '📖', name: 'English', members: '2.9K' },
  { icon: '🏆', name: 'Competitive Exams', members: '5.6K' },
];

const contributors = [
  { rank: 1, name: 'Arjun Nair', points: '2.3K', crown: '👑' },
  { rank: 2, name: 'Riya Sharma', points: '1.8K', crown: '🥈' },
  { rank: 3, name: 'Meera Iyer', points: '1.6K', crown: '🥉' },
  { rank: 4, name: 'Karan Verma', points: '1.2K', crown: null },
  { rank: 5, name: 'Sneha Patil', points: '980', crown: null },
];

const activeMembers = [
  { name: 'Arjun Nair', status: 'Solving in Mathematics' },
  { name: 'Riya Sharma', status: 'Exploring in Physics' },
  { name: 'Karan Verma', status: 'Helping in Programming' },
  { name: 'Meera Iyer', status: 'Discussing in Chemistry' },
  { name: 'Aditya Singh', status: 'Learning in Biology' },
];

const guidelines = [
  'Be respectful and supportive',
  'No spam or self-promotion',
  'Share quality content',
  'Help others grow',
];

const tabs = ['Trending', 'Recent', 'Unanswered', 'Most Helpful'];
const tabIcons = { Trending: '', Recent: '⏱', Unanswered: '💬', 'Most Helpful': '⭐' };

const discussions = [
  {
    id: 1,
    title: 'How to visualize complex numbers on Argand plane?',
    tag: 'Mathematics',
    tagColor: 'tag-math',
    author: 'Anup Gupta',
    time: '2 hours ago',
    replies: 12,
    views: 248,
    hot: true,
    participants: 8,
  },
  {
    id: 2,
    title: 'Best resources to prepare for JEE Advanced?',
    tag: 'Physics',
    tagColor: 'tag-physics',
    author: 'Riya Sharma',
    time: '4 hours ago',
    replies: 18,
    views: 362,
    hot: true,
    participants: 12,
  },
  {
    id: 3,
    title: 'Dynamic Programming vs Greedy – When to use what?',
    tag: 'Programming',
    tagColor: 'tag-prog',
    author: 'Karan Verma',
    time: '6 hours ago',
    replies: 24,
    views: 512,
    hot: true,
    participants: 15,
  },
  {
    id: 4,
    title: 'Organic Chemistry: Reagent Cheat Sheet',
    tag: 'Chemistry',
    tagColor: 'tag-chem',
    author: 'Meera Iyer',
    time: '7 hours ago',
    replies: 9,
    views: 196,
    hot: false,
    participants: 6,
  },
];

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('');
}

function AvatarStack({ count }) {
  const colors = ['#ff9100', '#4fc3f7', '#66bb6a', '#ce93d8'];
  return (
    <div className="avatar-stack">
      {[...Array(Math.min(3, count))].map((_, i) => (
        <div
          key={i}
          className="stack-avatar"
          style={{ background: colors[i], zIndex: 3 - i, marginLeft: i === 0 ? 0 : '-8px' }}
        >
          {String.fromCharCode(65 + i)}
        </div>
      ))}
      {count > 3 && <span className="stack-more">+{count - 3}</span>}
    </div>
  );
}

function Arena() {
  const [activeTab, setActiveTab] = useState('Trending');
  const [activeCommunity, setActiveCommunity] = useState(0);

  return (
    <div className="arena-page">
      <div className="arena-inner">

        {/* Header */}
        <div className="arena-header">
          <h1 className="arena-title">ARENA</h1>
          <p className="arena-tagline">Connect. Collaborate. Conquer together.</p>
          <p className="arena-sub">Join communities. Share knowledge. Grow together.</p>
        </div>

        {/* Main Layout */}
        <div className="arena-layout">

          {/* LEFT — Communities */}
          <div className="arena-left">
            <div className="ai-card">
              <div className="section-label">
                <span>👥</span> EXPLORE COMMUNITIES
              </div>

              <div className="community-list">
                {communities.map((c, i) => (
                  <div
                    key={i}
                    className={`community-item ${activeCommunity === i ? 'community-active' : ''}`}
                    onClick={() => setActiveCommunity(i)}
                  >
                    <div className="community-icon-wrap">
                      <span className="community-icon">{c.icon}</span>
                    </div>
                    <div className="community-info">
                      <span className="community-name">{c.name}</span>
                      {c.desc && <span className="community-desc">{c.desc}</span>}
                    </div>
                    <div className="community-members">
                      <span className="members-count">{c.members}</span>
                      <span className="members-label">Members</span>
                    </div>
                  </div>
                ))}
              </div>

              <button className="create-community-btn">+ Create Community</button>
            </div>
          </div>

          {/* CENTER — Feed */}
          <div className="arena-center">

            {/* Community Banner */}
            <div className="ai-card community-banner">
              <div className="banner-left">
                <div className="banner-icon-ring">
                  <span className="banner-icon">👥</span>
                </div>
              </div>
              <div className="banner-body">
                <div className="banner-title-row">
                  <h2 className="banner-name">LearnLoop Community</h2>
                  <span className="official-badge">Official</span>
                </div>
                <p className="banner-desc">
                  The official community space for all LearnLoop users.<br />
                  Ask doubts, share resources, discuss strategies, and grow together.
                </p>
                <div className="banner-stats">
                  <div className="banner-stat"><span className="stat-icon">👥</span><span className="stat-val">12.4K</span><span className="stat-lbl">Members</span></div>
                  <div className="banner-stat"><span className="stat-icon">⏱</span><span className="stat-val">482</span><span className="stat-lbl">Online</span></div>
                  <div className="banner-stat"><span className="stat-icon">💬</span><span className="stat-val">2.1K</span><span className="stat-lbl">Discussions</span></div>
                  <div className="banner-stat"><span className="stat-icon">✉️</span><span className="stat-val">15.3K</span><span className="stat-lbl">Messages</span></div>
                </div>
              </div>
            </div>

            {/* Tabs + Start Discussion */}
            <div className="tabs-row">
              <div className="tabs-group">
                {tabs.map(tab => (
                  <button
                    key={tab}
                    className={`tab-btn ${activeTab === tab ? 'tab-active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    <span>{tabIcons[tab]}</span> {tab}
                  </button>
                ))}
              </div>
              <button className="start-discussion-btn">+ Start a Discussion</button>
            </div>

            {/* Discussion Cards */}
            <div className="discussion-list">
              {discussions.map(d => (
                <div key={d.id} className="ai-card discussion-card">
                  <div className="discussion-avatar">
                    <div className="disc-avatar-circle">{getInitials(d.author)}</div>
                  </div>
                  <div className="discussion-body">
                    <div className="discussion-title-row">
                      <span className="discussion-title">{d.title}</span>
                      <span className={`disc-tag ${d.tagColor}`}>{d.tag}</span>
                    </div>
                    <div className="discussion-meta">
                      <span className="disc-author">Asked by <strong>{d.author}</strong></span>
                      <span className="disc-time">· {d.time}</span>
                    </div>
                    <div className="discussion-stats">
                      <span className="disc-stat">💬 {d.replies} Replies</span>
                      <span className="disc-stat">👁 {d.views} Views</span>
                      {d.hot && <span className="disc-hot">🔥 Hot</span>}
                    </div>
                  </div>
                  <div className="discussion-right">
                    <AvatarStack count={d.participants} />
                  </div>
                </div>
              ))}
            </div>

            <button className="view-more-btn">View More Discussions ▾</button>
          </div>

          {/* RIGHT — Sidebar */}
          <div className="arena-right">

            {/* Top Contributors */}
            <div className="ai-card">
              <div className="section-label">TOP CONTRIBUTORS</div>
              <div className="contributors-list">
                {contributors.map((c) => (
                  <div key={c.rank} className="contributor-row">
                    <span className="contrib-rank">{c.rank}</span>
                    <div className="contrib-avatar">{getInitials(c.name)}</div>
                    <span className="contrib-name">{c.name}</span>
                    <span className="contrib-points">{c.points}</span>
                  </div>
                ))}
              </div>
              <button className="sidebar-link-btn">→ View Leaderboard</button>
            </div>

            {/* Active Now */}
            <div className="ai-card">
              <div className="section-label">
                <span className="active-dot-green"></span> ACTIVE NOW
              </div>
              <div className="active-list">
                {activeMembers.map((m, i) => (
                  <div key={i} className="active-row">
                    <div className="active-avatar">{getInitials(m.name)}</div>
                    <div className="active-info">
                      <span className="active-name">{m.name}</span>
                      <span className="active-status">{m.status}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="sidebar-link-btn">→ View All Members</button>
            </div>

            {/* Community Guidelines */}
            <div className="ai-card">
              <div className="section-label">
                <span className="active-dot-green"></span> COMMUNITY GUIDELINES
              </div>
              <div className="guidelines-list">
                {guidelines.map((g, i) => (
                  <div key={i} className="guideline-row">
                    <span className="guideline-icon">🛡</span>
                    <span className="guideline-text">{g}</span>
                  </div>
                ))}
              </div>
              <button className="sidebar-link-btn">→ Read Full Guidelines</button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Arena;