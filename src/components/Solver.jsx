import React, { useState } from 'react';
import './Solver.css';

const quests = [
  {
    id: 1,
    name: 'Anup Gupta',
    college: 'IIT Roorkee',
    time: '3 hours ago',
    subject: 'Mathematics',
    urgency: 'Critical',
    problem: 'Need help understanding recursion base cases in C++.',
    credits: 50,
    duration: '30 min',
    language: 'English',
    match: 92,
    avatar: null,
  },
  {
    id: 2,
    name: 'Riya Sharma',
    college: 'DTU',
    time: '4 hours ago',
    subject: 'Physics',
    urgency: 'Important',
    problem: 'Confused about deriving the wave equation. Please explain.',
    credits: 40,
    duration: '30 min',
    language: 'Hindi',
    match: 88,
    avatar: null,
  },
  {
    id: 3,
    name: 'Arjun Nair',
    college: 'BITS Pilani',
    time: '5 hours ago',
    subject: 'Programming',
    urgency: 'Critical',
    problem: 'Getting segmentation fault in linked list insertion.',
    credits: 60,
    duration: '1 hour',
    language: 'English',
    match: 94,
    avatar: null,
  },
  {
    id: 4,
    name: 'Meera Iyer',
    college: 'NIT Trichy',
    time: '6 hours ago',
    subject: 'Chemistry',
    urgency: 'Important',
    problem: 'Why does chirality affect the optical activity of molecules?',
    credits: 35,
    duration: '15 min',
    language: 'English',
    match: 86,
    avatar: null,
  },
  {
    id: 5,
    name: 'Karan Verma',
    college: 'VIT Vellore',
    time: '7 hours ago',
    subject: 'Mathematics',
    urgency: 'Normal',
    problem: 'Need help with integration by parts. Not getting the logic.',
    credits: 30,
    duration: '15 min',
    language: 'Hindi',
    match: 81,
    avatar: null,
  },
  {
    id: 6,
    name: 'Sneha Patil',
    college: 'PCCOE',
    time: '8 hours ago',
    subject: 'Physics',
    urgency: 'Normal',
    problem: 'How does electric potential differ from electric field?',
    credits: 25,
    duration: '30 min',
    language: 'English',
    match: 78,
    avatar: null,
  },
  {
    id: 7,
    name: 'Dev Malhotra',
    college: 'IIT Delhi',
    time: '9 hours ago',
    subject: 'Chemistry',
    urgency: 'Critical',
    problem: 'Struggling with electrochemical cell notation and EMF.',
    credits: 55,
    duration: '1 hour',
    language: 'English',
    match: 90,
    avatar: null,
  },
  {
    id: 8,
    name: 'Priya Singh',
    college: 'NSUT',
    time: '10 hours ago',
    subject: 'Programming',
    urgency: 'Important',
    problem: 'Help needed with dynamic programming — knapsack problem.',
    credits: 45,
    duration: '1 hour',
    language: 'Hinglish',
    match: 83,
    avatar: null,
  },
];

const urgencyColor = {
  Critical: 'badge-critical',
  Important: 'badge-important',
  Normal: 'badge-normal',
};

const subjectColor = {
  Mathematics: 'badge-math',
  Physics: 'badge-physics',
  Chemistry: 'badge-chemistry',
  Programming: 'badge-programming',
};

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('');
}

function MatchRing({ match }) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (match / 100) * circumference;

  return (
    <div className="match-ring-wrapper">
      <svg width="72" height="72" viewBox="0 0 72 72">
        <circle cx="36" cy="36" r={radius} className="ring-bg" strokeWidth="5" fill="none" />
        <circle
          cx="36" cy="36" r={radius}
          className="ring-fill"
          strokeWidth="5"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 36 36)"
        />
      </svg>
      <div className="match-text">
        <span className="match-percent">{match}%</span>
        <span className="match-label">Match</span>
      </div>
    </div>
  );
}

function QuestCard({ quest }) {
  return (
    <div className="quest-card-sh">
      <div className="card-left">
        <div className="avatar-circle">
          {getInitials(quest.name)}
        </div>
      </div>

      <div className="card-body">
        <div className="card-header-row">
          <span className="solver-name">{quest.name}</span>
          <span className="solver-college">{quest.college}</span>
          <span className="solver-time">· {quest.time}</span>
        </div>

        <div className="badge-row">
          <span className={`badge ${subjectColor[quest.subject] || 'badge-math'}`}>{quest.subject}</span>
          <span className={`badge ${urgencyColor[quest.urgency]}`}>{quest.urgency}</span>
        </div>

        <p className="problem-text">{quest.problem}</p>

        <div className="card-meta-row">
          <span className="meta-item">⭐ {quest.credits} Credits</span>
          <span className="meta-item">⏱ {quest.duration}</span>
          <span className="meta-item">🌐 {quest.language}</span>
        </div>
      </div>

      <div className="card-right">
        <button className="accept-btn">Accept Quest ›</button>
      </div>

      <div className="card-match">
        <MatchRing match={quest.match} />
      </div>
    </div>
  );
}

function SolverHub() {
  const [subject, setSubject] = useState('All Subjects');
  const [language, setLanguage] = useState('All Languages');
  const [urgency, setUrgency] = useState('All Levels');
  const [duration, setDuration] = useState('All Durations');

  const filtered = quests.filter(q => {
    if (subject !== 'All Subjects' && q.subject !== subject) return false;
    if (language !== 'All Languages' && q.language !== language) return false;
    if (urgency !== 'All Levels' && q.urgency !== urgency) return false;
    if (duration !== 'All Durations' && q.duration !== duration) return false;
    return true;
  });

  return (
    <div className="solver-page">
      <div className="solver-inner">

        {/* Header */}
        <div className="solver-header">
          <h1 className="solver-title">Solver Hub</h1>
          <p className="solver-subtitle">Discover quests. Solve problems. Earn reputation.</p>
        </div>

        {/* Filters */}
        <div className="filters-row">
          <div className="filter-box">
            <span className="filter-icon">📖</span>
            <div className="filter-text">
              <span className="filter-label">Subject</span>
              <select className="filter-select" value={subject} onChange={e => setSubject(e.target.value)}>
                <option>All Subjects</option>
                <option>Mathematics</option>
                <option>Physics</option>
                <option>Chemistry</option>
                <option>Programming</option>
              </select>
            </div>
            <span className="filter-arrow">▾</span>
          </div>

          <div className="filter-box">
            <span className="filter-icon">🌐</span>
            <div className="filter-text">
              <span className="filter-label">Language</span>
              <select className="filter-select" value={language} onChange={e => setLanguage(e.target.value)}>
                <option>All Languages</option>
                <option>English</option>
                <option>Hindi</option>
                <option>Hinglish</option>
              </select>
            </div>
            <span className="filter-arrow">▾</span>
          </div>

          <div className="filter-box">
            <span className="filter-icon">⚡</span>
            <div className="filter-text">
              <span className="filter-label">Urgency Level</span>
              <select className="filter-select" value={urgency} onChange={e => setUrgency(e.target.value)}>
                <option>All Levels</option>
                <option>Normal</option>
                <option>Important</option>
                <option>Critical</option>
              </select>
            </div>
            <span className="filter-arrow">▾</span>
          </div>

          <div className="filter-box">
            <span className="filter-icon">⏱</span>
            <div className="filter-text">
              <span className="filter-label">Session Duration</span>
              <select className="filter-select" value={duration} onChange={e => setDuration(e.target.value)}>
                <option>All Durations</option>
                <option>15 min</option>
                <option>30 min</option>
                <option>1 hour</option>
                <option>Flexible</option>
              </select>
            </div>
            <span className="filter-arrow">▾</span>
          </div>
        </div>

        {/* Quest List */}
        <div className="quest-list">
          {filtered.length > 0 ? filtered.map(quest => (
            <QuestCard key={quest.id} quest={quest} />
          )) : (
            <p className="no-results">No quests match your filters.</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default SolverHub;