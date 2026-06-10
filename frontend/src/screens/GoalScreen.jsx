import React, { useState } from 'react';
import { Card, ProgressBar, StepLabel, Btn, BackBtn } from '../components/UI';

const GOALS = [
  { id: 'Lose Weight',     icon: '🔥', sub: 'Burn calories, improve cardio' },
  { id: 'Build Strength',  icon: '💪', sub: 'Lift heavier, get stronger' },
  { id: 'Gain Muscle',     icon: '🏆', sub: 'Build size and definition' },
  { id: 'Improve Fitness', icon: '⚡', sub: 'Overall health and energy' },
];

export default function GoalScreen({ onNext, onBack }) {
  const [selected, setSelected] = useState('');
  const [error, setError] = useState(false);

  function handleNext() {
    if (!selected) { setError(true); return; }
    onNext({ goal: selected });
  }

  return (
    <Card>
      <BackBtn onClick={onBack} />
      <ProgressBar step={2} total={4} />
      <StepLabel step={2} total={4} />

      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
        What is your main goal?
      </h2>
      <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 28, lineHeight: 1.5 }}>
        Choose one goal so we can create the right weekly plan for you
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: error ? 8 : 28 }}>
        {GOALS.map(g => {
          const active = selected === g.id;
          return (
            <button
              key={g.id}
              onClick={() => { setSelected(g.id); setError(false); }}
              style={{
                padding: '15px 20px',
                border: `1.5px solid ${active ? 'var(--black)' : 'var(--mid)'}`,
                borderRadius: 'var(--radius)',
                background: active ? 'var(--black)' : 'var(--off-white)',
                color: active ? 'var(--white)' : 'var(--black)',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex', alignItems: 'center', gap: 12,
                transition: 'all 0.18s',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: active ? 'rgba(255,255,255,0.15)' : 'var(--mid)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 17,
              }}>
                {g.icon}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{g.id}</div>
                <div style={{ fontSize: 12, opacity: 0.7, marginTop: 1 }}>{g.sub}</div>
              </div>
            </button>
          );
        })}
      </div>

      {error && (
        <div style={{ color: '#e05555', fontSize: 12, marginBottom: 12 }}>
          Please select a goal to continue
        </div>
      )}

      <Btn onClick={handleNext}>Next</Btn>
    </Card>
  );
}
