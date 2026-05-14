import React, { useState } from 'react';
import './Showdown.css';

const analysisSteps = [
  { icon: '', label: 'Reading your doubt' },
  { icon: '', label: 'Detecting topic' },
  { icon: '', label: 'Classifying difficulty' },
  { icon: '', label: 'Generating similar questions' },
  { icon: '', label: 'Identifying weak concepts' },
  { icon: '', label: 'Creating quick revision sheet' },
];

const similarQuestions = [
  { id: 1, text: 'Find the eigenvalues and eigenvectors of the matrix [2 1 0 / 0 2 1 / 0 0 2]' },
  { id: 2, text: 'Find eigenvalues and eigenvectors of A = [1 2 0 / 2 1 2 / 0 2 1]' },
  { id: 3, text: 'If A is a 3x3 matrix with eigenvalues 2, 3, 5, find A².' },
  { id: 4, text: 'Find the eigenvalues of AᵀA where A = [1 0 2 / 0 1 0 / 0 1 0]' },
  { id: 5, text: 'Find eigenvalues and eigenvectors of a symmetric matrix of order 3.' },
];

const weakConcepts = [
  { icon: '📐', label: 'Characteristic Equation', percent: 72 },
  { icon: '🔢', label: 'Determinants', percent: 65 },
  { icon: '🔷', label: 'Eigenvalues', percent: 60 },
  { icon: '🔶', label: 'Eigenvectors', percent: 55 },
  { icon: '🧮', label: 'Matrix Operations', percent: 48 },
];

const revisionPoints = [
  {
    title: 'Eigenvalues',
    desc: 'Values of λ such that det(A − λI) = 0',
  },
  {
    title: 'Eigenvectors',
    desc: 'Non-zero vectors v such that Av = λv',
  },
  {
    title: 'Steps',
    steps: ['Find A − λI', 'Solve det(A − λI) = 0', 'Substitute λ in (A − λI)v = 0', 'Find non-zero v'],
  },
];

function DifficultyRing() {
  const radius = 54;
  const circumference = Math.PI * radius; // half circle
  const percent = 0.6;
  const offset = circumference * (1 - percent);

  return (
    <div className="diff-ring-wrapper">
      <svg width="140" height="80" viewBox="0 0 140 80">
        <path
          d="M 10 75 A 60 60 0 0 1 130 75"
          fill="none"
          stroke="rgba(255,145,0,0.15)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M 10 75 A 60 60 0 0 1 130 75"
          fill="none"
          stroke="#ff9100"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ filter: 'drop-shadow(0 0 6px rgba(255,145,0,0.7))' }}
        />
      </svg>
      <div className="diff-label">Medium</div>
    </div>
  );
}

function AIShowdown() {
  const [doubt] = useState('How do we find eigenvalues and eigenvectors of a 3x3 matrix?');

  return (
    <div className="ai-page">
      <div className="ai-inner">

        {/* Title */}
        <div className="ai-header">
          <h1 className="ai-main-title">
            SHOWDOWN <span className="ai-highlight">AI</span>
          </h1>
        </div>

        {/* Row 1 */}
        <div className="ai-row-top">

          {/* Box 1 — Your Doubt */}
          <div className="ai-card ai-doubt-card">
            <div className="card-num-title">
              <span className="card-num">1</span>
              <span className="card-title-label">YOUR DOUBT</span>
            </div>
            <p className="doubt-text">{doubt}</p>
            <div className="file-preview">
              <span className="file-icon">📄</span>
              <div className="file-info">
                <span className="file-name">matrix_doubt.png</span>
                <span className="file-meta">PNG · 1.2 MB</span>
              </div>
              <div className="file-thumb">
                <span className="thumb-placeholder">≋</span>
              </div>
            </div>
          </div>

          {/* Center Brain */}
          <div className="ai-brain-center">
            <div className="brain-ring-outer">
              <div className="brain-ring-inner">
                <span className="brain-icon">⚔️</span>
              </div>
            </div>
          </div>

          {/* Box 2 — AI Analyzing */}
          <div className="ai-card ai-analyze-card">
            <div className="card-num-title">
              <span className="card-num">2</span>
              <span className="card-title-label">AI IS ANALYZING...</span>
            </div>
            <div className="analyze-steps">
              {analysisSteps.map((step, i) => (
                <div key={i} className="analyze-row">
                  <span className="analyze-icon">{step.icon}</span>
                  <span className="analyze-label">{step.label}</span>
                  <span className="analyze-check">✓</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="ai-row-bottom">

          {/* Box 3 — Detected Topic */}
          <div className="ai-card ai-topic-card">
            <div className="card-num-title">
              <span className="card-num">3</span>
              <span className="card-title-label">DETECTED TOPIC</span>
            </div>
            <div className="topic-icon-wrap">
              <span className="topic-icon"></span>
            </div>
            <p className="topic-name">Linear Algebra</p>
            <p className="topic-sub">Eigenvalues & Eigenvectors<br />of a 3x3 Matrix</p>
            <div className="confidence-badge">Confidence: 95%</div>
          </div>

          {/* Box 4 — Difficulty */}
          <div className="ai-card ai-difficulty-card">
            <div className="card-num-title">
              <span className="card-num">4</span>
              <span className="card-title-label">DIFFICULTY LEVEL</span>
            </div>
            <DifficultyRing />
            <p className="diff-desc">
              Requires understanding of characteristic equation, determinants, and matrix operations.
            </p>
          </div>

          {/* Box 5 — Similar Questions */}
          <div className="ai-card ai-similar-card">
            <div className="card-num-title">
              <span className="card-num">5</span>
              <span className="card-title-label">5 SIMILAR QUESTIONS</span>
            </div>
            <div className="similar-list">
              {similarQuestions.map((q) => (
                <div key={q.id} className="similar-row">
                  <span className="similar-num">{q.id}</span>
                  <p className="similar-text">{q.text}</p>
                  <button className="view-btn">View</button>
                </div>
              ))}
            </div>
          </div>

          {/* Box 6 — Weak Concepts */}
          <div className="ai-card ai-weak-card">
            <div className="card-num-title">
              <span className="card-num">6</span>
              <span className="card-title-label">WEAK CONCEPTS</span>
            </div>
            <div className="weak-list">
              {weakConcepts.map((c, i) => (
                <div key={i} className="weak-row">
                  <span className="weak-icon">{c.icon}</span>
                  <div className="weak-info">
                    <span className="weak-label">{c.label}</span>
                    <div className="weak-bar-bg">
                      <div
                        className="weak-bar-fill"
                        style={{ width: `${c.percent}%` }}
                      />
                    </div>
                  </div>
                  <span className="weak-percent">{c.percent}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Box 7 — Quick Revision */}
          <div className="ai-card ai-revision-card">
            <div className="card-num-title">
              <span className="card-num">7</span>
              <span className="card-title-label">QUICK REVISION SHEET</span>
            </div>
            <p className="revision-heading">Eigenvalues & Eigenvectors</p>
            {revisionPoints.map((point, i) => (
              <div key={i} className="revision-block">
                <p className="revision-title">{i + 1}. {point.title}</p>
                {point.desc && <p className="revision-desc">{point.desc}</p>}
                {point.steps && (
                  <ul className="revision-steps">
                    {point.steps.map((s, j) => (
                      <li key={j}>{s}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <button className="download-btn">⬇ Download PDF</button>
          </div>

        </div>

        {/* Footer CTA */}
        <div className="ai-footer">
          <button className="retest-btn">
            <span></span> TAKE A RETEST
          </button>
        </div>

      </div>
    </div>
  );
}

export default AIShowdown;