import React, { useState } from 'react';
import './Quest.css';

function Quest() {
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [selectedUrgency, setSelectedUrgency] = useState('Critical');
  const [selectedDuration, setSelectedDuration] = useState('30 min');
  const [subject, setSubject] = useState('Mathematics');
  const [topic, setTopic] = useState('');
  const [doubt, setDoubt] = useState('');

  const languages = ['English', 'Hindi', 'Hinglish', 'Other'];
  const urgencies = [
    { label: 'Normal', icon: '' },
    { label: 'Important', icon: '' },
    { label: 'Critical', icon: '' },
  ];
  const durations = ['15 min', '30 min', '1 hour', 'Flexible'];

  const subjects = [
    'Mathematics', 'Physics', 'Chemistry', 'Biology',
    'Computer Science', 'History', 'English', 'Economics'
  ];

  const circleIcons = [
    'Maths', 'Physics', 'Chemistry', 'Biology',
    'IT', 'History', 'English', 'Economics'];

  return (
    <div className="quest-page">
      {/* Left circular upload */}
      <div className="quest-left">
        <div className="circle-wheel">
          <div className="circle-ring">
            {circleIcons.map((icon, i) => {
              const angle = (i / circleIcons.length) * 360;
              const rad = (angle * Math.PI) / 180;
              const r = 110;
              const x = r * Math.sin(rad);
              const y = -r * Math.cos(rad);
              return (
                <div
                  key={i}
                  className={`circle-icon ${i === 2 ? 'active-icon' : ''}`}
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                >
                   <span className="circle-icon-text">{icon}</span>
                </div>
              );
            })}
          </div>
          <div className="circle-center">
            <div className="upload-center">
              <span className="upload-img-icon">🖼️</span>
              <p className="upload-label">UPLOAD IMAGE</p>
              <p className="upload-sub">Drag & drop or<br />click to upload</p>
            </div>
          </div>
        </div>

        <div className="or-divider">OR</div>

        <button className="type-doubt-btn">
          <span></span> TYPE YOUR DOUBT
        </button>
      </div>

      {/* Center form */}
      <div className="quest-center">
        <div className="quest-card">
          <h2 className="quest-title">ASK A DOUBT</h2>
          <p className="quest-subtitle">Upload your doubt and let the best minds help you conquer it</p>

          <textarea
            className="doubt-textarea"
            placeholder="Explain your doubt, concept, or problem..."
            value={doubt}
            onChange={(e) => setDoubt(e.target.value)}
          />

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">SUBJECT</label>
              <div className="select-wrapper">
                <span className="select-icon"></span>
                <select
                  className="subject-select"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                >
                  {subjects.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">TOPIC</label>
              <input
                className="topic-input"
                placeholder="e.g. Recursion, Integration, Trigonometry"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">LANGUAGE PREFERENCE</label>
            <div className="btn-group">
              {languages.map(lang => (
                <button
                  key={lang}
                  className={`option-btn ${selectedLanguage === lang ? 'selected' : ''}`}
                  onClick={() => setSelectedLanguage(lang)}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">
                <span className="label-icon"></span> URGENCY LEVEL
              </label>
              <div className="btn-group">
                {urgencies.map(u => (
                  <button
                    key={u.label}
                    className={`urgency-btn ${selectedUrgency === u.label ? 'selected-urgency' : ''}`}
                    onClick={() => setSelectedUrgency(u.label)}
                  >
                    <span>{u.icon}</span>
                    <span>{u.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-icon"></span> SESSION DURATION
              </label>
              <div className="btn-group">
                {durations.map(d => (
                  <button
                    key={d}
                    className={`option-btn ${selectedDuration === d ? 'selected' : ''}`}
                    onClick={() => setSelectedDuration(d)}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button className="launch-btn">
            <span className="launch-decorator">◆</span>
            LAUNCH QUEST
            <span className="launch-decorator">◆</span>
          </button>
        </div>
      </div>

      {/* Right AI preview */}
      <div className="quest-right">
        <div className="ai-card">
          <div className="ai-header">
            <span className="ai-icon">🤖</span>
            <span className="ai-title">AI ASSIST PREVIEW</span>
          </div>

          <div className="ai-field">
            <p className="ai-field-label">DETECTED SUBJECT</p>
            <p className="ai-field-value">Mathematics</p>
          </div>

          <div className="ai-field">
            <p className="ai-field-label">DETECTED TOPIC</p>
            <p className="ai-field-value">Trigonometry</p>
          </div>

          <div className="ai-field">
            <p className="ai-field-label">ESTIMATED DIFFICULTY</p>
            <p className="ai-field-value amber">Medium <span></span></p>
          </div>

          <div className="ai-generating">
            <p className="generating-label">GENERATING...</p>
            <p className="generating-sub">Finding similar questions</p>
            <div className="generating-dots">
              <span className="dot active-dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Quest;