import React from 'react';

// ── Progress Bar ──────────────────────────────────────────────
export function ProgressBar({ step, total }) {
  return (
    <div style={{ display: 'flex', gap: 6, marginBottom: 24 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            height: 4,
            flex: 1,
            borderRadius: 4,
            background:
              i < step - 1 ? 'var(--black)'
              : i === step - 1 ? 'var(--accent)'
              : 'var(--mid)',
            transition: 'background 0.3s',
          }}
        />
      ))}
    </div>
  );
}

// ── Step Label ────────────────────────────────────────────────
export function StepLabel({ step, total }) {
  return (
    <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 16 }}>
      Step {step} of {total}
    </div>
  );
}

// ── Primary Button ────────────────────────────────────────────
export function Btn({ children, onClick, accent, disabled, loading }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        width: '100%',
        padding: '16px',
        background: disabled || loading ? 'var(--mid)' : accent ? 'var(--accent)' : 'var(--black)',
        color: disabled || loading ? 'var(--text-muted)' : accent ? 'var(--black)' : 'var(--white)',
        border: 'none',
        borderRadius: 'var(--btn-radius)',
        fontFamily: "'Syne', sans-serif",
        fontSize: 16,
        fontWeight: 700,
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        letterSpacing: 0.3,
        transition: 'background 0.18s, transform 0.1s',
      }}
    >
      {loading ? 'Please wait…' : children}
    </button>
  );
}

// ── Back Button ───────────────────────────────────────────────
export function BackBtn({ onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: 'none', border: 'none', cursor: 'pointer',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 14, color: 'var(--text-muted)',
        padding: '0 0 16px 0',
        display: 'flex', alignItems: 'center', gap: 4,
      }}
    >
      ← Back
    </button>
  );
}

// ── Card Wrapper ──────────────────────────────────────────────
export function Card({ children, centered }) {
  return (
    <div
      className="screen-enter"
      style={{
        width: '100%',
        maxWidth: 420,
        background: 'var(--white)',
        borderRadius: 'var(--card-radius)',
        padding: centered ? '48px 32px' : '36px 32px',
        boxShadow: '0 2px 40px rgba(0,0,0,0.07)',
        textAlign: centered ? 'center' : undefined,
      }}
    >
      {children}
    </div>
  );
}

// ── Error Message ─────────────────────────────────────────────
export function ErrMsg({ msg }) {
  if (!msg) return null;
  return <div style={{ color: '#e05555', fontSize: 12, marginTop: 4 }}>{msg}</div>;
}

// ── Footer Note ───────────────────────────────────────────────
export function FooterNote({ children }) {
  return (
    <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginTop: 16, lineHeight: 1.5 }}>
      {children}
    </p>
  );
}
