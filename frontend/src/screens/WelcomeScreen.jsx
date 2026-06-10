import React from 'react';
import { Card, Btn, FooterNote } from '../components/UI';

const features = [
  { icon: '🎯', title: 'Choose your goal', sub: 'Strength, weight loss & more' },
  { icon: '📅', title: 'Pick your schedule', sub: '2–5 days per week' },
  { icon: '⚡', title: 'Get your plan instantly', sub: 'Structured & beginner-friendly' },
];

export default function WelcomeScreen({ onNext }) {
  return (
    <Card centered>
      <div style={{
        width: 120, height: 120,
        background: 'var(--black)',
        borderRadius: '50% 50% 50% 30% / 50% 50% 30% 50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 52, margin: '0 auto 28px',
        animation: 'float 3s ease-in-out infinite',
      }}>
        🏋️
      </div>

      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 38, fontWeight: 800, color: 'var(--black)', letterSpacing: -1.5, lineHeight: 1 }}>
        Gym<span style={{ color: 'var(--accent)' }}>Start</span>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: 15, margin: '12px auto 28px', maxWidth: 240, lineHeight: 1.5 }}>
        Build your beginner weekly gym plan in minutes
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
        {features.map(f => (
          <div key={f.title} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            background: 'var(--off-white)', borderRadius: 12,
            padding: '12px 16px', textAlign: 'left',
          }}>
            <span style={{ fontSize: 20 }}>{f.icon}</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{f.title}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{f.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <Btn accent onClick={onNext}>Get Started →</Btn>
      <FooterNote>Free to use · No credit card required</FooterNote>
    </Card>
  );
}
