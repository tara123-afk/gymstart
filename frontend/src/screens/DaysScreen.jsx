import React, { useState } from 'react';
import { Card, ProgressBar, StepLabel, Btn, BackBtn } from '../components/UI';

const DAY_OPTIONS = [2, 3, 4, 5];

export default function DaysScreen({ onNext, onBack }) {
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState(false);

  function handleNext() {
    if (!selected) { setError(true); return; }
    onNext({ days: selected });
  }

  return (
    <Card>
      <BackBtn onClick={onBack} />
      <ProgressBar step={3} total={4} />
      <StepLabel step={3} total={4} />

      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
        How many days can you train?
      </h2>
      <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 28, lineHeight: 1.5 }}>
        Choose a schedule you can follow consistently
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: error ? 8 : 28 }}>
        {DAY_OPTIONS.map(n => {
          const active = selected === n;
          return (
            <button
              key={n}
              onClick={() => { setSelected(n); setError(false); }}
              style={{
                padding: '18px 10px',
                border: `1.5px solid ${active ? 'var(--black)' : 'var(--mid)'}`,
                borderRadius: 'var(--radius)',
                background: active ? 'var(--black)' : 'var(--off-white)',
                fontFamily: "'Syne', sans-serif",
                fontSize: 22,
                fontWeight: 700,
                color: active ? 'var(--white)' : 'var(--black)',
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'all 0.18s',
              }}
            >
              {n}
              <span style={{
                display: 'block',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12,
                fontWeight: 400,
                color: active ? 'var(--accent)' : 'var(--text-muted)',
                marginTop: 2,
              }}>
                days/week
              </span>
            </button>
          );
        })}
      </div>

      {error && (
        <div style={{ color: '#e05555', fontSize: 12, marginBottom: 12 }}>
          Please select the number of training days
        </div>
      )}

      <Btn accent onClick={handleNext}>Generate My Plan ⚡</Btn>
    </Card>
  );
}
