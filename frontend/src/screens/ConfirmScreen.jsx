import React from 'react';
import { Card, Btn, FooterNote } from '../components/UI';
import { PLANS } from '../planData';

export default function ConfirmScreen({ state, onRestart }) {
  const sessionCount = (PLANS[state.goal]?.[state.days] || []).length;
  const firstName = state.user?.full_name?.split(' ')[0] || 'there';

  return (
    <Card centered>
      <div style={{
        width: 80, height: 80,
        borderRadius: '50%',
        background: 'var(--accent)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 36,
        margin: '0 auto 20px',
        animation: 'popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}>
        ✓
      </div>

      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 10 }}>
        Plan Saved!
      </h2>
      <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.6, marginBottom: 24 }}>
        Your beginner weekly workout plan is ready to follow, {firstName}. Stay consistent and you'll start seeing results within weeks.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 28 }}>
        {[
          { label: `${firstName}'s Plan`, dark: true },
          { label: state.goal },
          { label: `${state.days} days/week` },
          { label: `${sessionCount} sessions` },
        ].map(p => (
          <div key={p.label} style={{
            padding: '6px 14px',
            borderRadius: 20,
            fontSize: 13, fontWeight: 500,
            background: p.dark ? 'var(--black)' : 'var(--off-white)',
            border: `1.5px solid ${p.dark ? 'var(--black)' : 'var(--mid)'}`,
            color: p.dark ? 'var(--white)' : 'var(--black)',
          }}>
            {p.label}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Btn accent onClick={() => alert(`🏋️ Let's go, ${firstName}! Open your first workout session and give it your best.\n\n(In the full app, this would launch your first session tracker.)`)}>
          Start Workout →
        </Btn>
        <button
          onClick={onRestart}
          style={{
            width: '100%', padding: 16,
            background: 'var(--off-white)',
            color: 'var(--black)',
            border: '1.5px solid var(--mid)',
            borderRadius: 'var(--btn-radius)',
            fontFamily: "'Syne', sans-serif",
            fontSize: 16, fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Create New Plan
        </button>
      </div>

      <FooterNote>
        🔒 Your data is protected under our privacy policy.<br />
        We only use it to generate and display your plan.
      </FooterNote>
    </Card>
  );
}
