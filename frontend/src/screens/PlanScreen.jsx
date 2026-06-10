import React, { useState } from 'react';
import { Card, ProgressBar, StepLabel, Btn, BackBtn, FooterNote } from '../components/UI';
import { PLANS } from '../planData';
import { api } from '../api';

export default function PlanScreen({ state, onNext, onBack }) {
  const plan = PLANS[state.goal]?.[state.days] || [];
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  async function handleSave() {
    setLoading(true);
    setApiError('');
    try {
      await api.savePlan(state.user.id, state.goal, state.days, plan);
      onNext();
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <BackBtn onClick={onBack} />
      <ProgressBar step={4} total={4} />
      <StepLabel step={4} total={4} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 700 }}>
          Your Weekly Plan
        </h2>
        <span style={{
          fontSize: 12, fontWeight: 600,
          padding: '4px 10px',
          background: 'var(--accent)',
          borderRadius: 20,
          color: 'var(--black)',
          whiteSpace: 'nowrap',
        }}>
          {state.goal}
        </span>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 20, lineHeight: 1.5 }}>
        Based on your goal and availability
      </p>

      <div style={{ maxHeight: 280, overflowY: 'auto', paddingRight: 4, marginBottom: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {plan.map((item, i) => (
            <div key={i} style={{
              border: '1.5px solid var(--mid)',
              borderRadius: 'var(--radius)',
              padding: '16px 18px',
              background: 'var(--off-white)',
            }}>
              <div style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 14, fontWeight: 700,
                color: 'var(--black)',
                marginBottom: 8,
                display: 'flex', alignItems: 'center', gap: 8,
              }}>
                {item.day}
                <span style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 11, fontWeight: 500,
                  padding: '2px 8px',
                  borderRadius: 20,
                  background: 'var(--accent)',
                  color: 'var(--black)',
                }}>
                  {item.label}
                </span>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
                {item.exercises.map((ex, j) => (
                  <li key={j} style={{ fontSize: 13, color: '#444', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--text-muted)', flexShrink: 0, display: 'inline-block' }} />
                    {ex}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div style={{ height: 1, background: 'var(--mid)', margin: '0 0 20px' }} />

      {apiError && (
        <div style={{ color: '#e05555', fontSize: 13, marginBottom: 12, textAlign: 'center' }}>
          {apiError}
        </div>
      )}

      <Btn onClick={handleSave} loading={loading}>Save Plan ✓</Btn>
      <FooterNote>Your plan is saved to your account and can be accessed any time.</FooterNote>
    </Card>
  );
}
