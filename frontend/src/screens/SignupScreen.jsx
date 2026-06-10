import React, { useState } from 'react';
import { Card, ProgressBar, StepLabel, Btn, ErrMsg, FooterNote } from '../components/UI';
import { api } from '../api';

export default function SignupScreen({ onNext }) {
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  function set(field, val) {
    setForm(f => ({ ...f, [field]: val }));
    setErrors(e => ({ ...e, [field]: '' }));
    setApiError('');
  }

  async function handleSubmit() {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Please enter your full name';
    if (!form.email.trim() || !form.email.includes('@') || !form.email.includes('.'))
      errs.email = 'Please enter a valid email address';
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';

    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const user = await api.signup(form.fullName.trim(), form.email.trim(), form.password);
      onNext({ user });
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = (field) => ({
    width: '100%',
    padding: '15px 18px',
    border: `1.5px solid ${errors[field] ? '#e05555' : 'var(--mid)'}`,
    borderRadius: 'var(--radius)',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 15,
    color: 'var(--black)',
    background: 'var(--off-white)',
    outline: 'none',
    WebkitBoxShadow: '0 0 0 1000px #F5F4F0 inset',
    WebkitTextFillColor: '#111111',
  });

  return (
    <Card>
      <ProgressBar step={1} total={4} />
      <StepLabel step={1} total={4} />

      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
        Create Your Account
      </h2>
      <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 28, lineHeight: 1.5 }}>
        Set up your account to generate your personalised weekly gym plan
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
        <div>
          <input
            style={inputStyle('fullName')}
            type="text"
            placeholder="Full Name"
            value={form.fullName}
            onChange={e => set('fullName', e.target.value)}
            autoComplete="name"
          />
          <ErrMsg msg={errors.fullName} />
        </div>
        <div>
          <input
            style={inputStyle('email')}
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={e => set('email', e.target.value)}
            autoComplete="email"
          />
          <ErrMsg msg={errors.email} />
        </div>
        <div style={{ position: 'relative' }}>
          <input
            style={{ ...inputStyle('password'), paddingRight: 44 }}
            type={showPw ? 'text' : 'password'}
            placeholder="Password (min. 6 characters)"
            value={form.password}
            onChange={e => set('password', e.target.value)}
            autoComplete="new-password"
          />
          <button
            onClick={() => setShowPw(v => !v)}
            style={{
              position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
              background: 'none', border: 'none', cursor: 'pointer', fontSize: 18,
              color: 'var(--text-muted)', padding: 0,
            }}
          >
            {showPw ? '🙈' : '👁'}
          </button>
          <ErrMsg msg={errors.password} />
        </div>
      </div>

      {apiError && (
        <div style={{ color: '#e05555', fontSize: 13, marginBottom: 12, textAlign: 'center' }}>
          {apiError}
        </div>
      )}

      <Btn onClick={handleSubmit} loading={loading}>Continue</Btn>

      <FooterNote>
        By continuing you agree to our{' '}
        <span style={{ color: 'var(--black)', textDecoration: 'underline', cursor: 'pointer' }}>Terms of Service</span>
        {' '}and{' '}
        <span style={{ color: 'var(--black)', textDecoration: 'underline', cursor: 'pointer' }}>Privacy Policy</span>.
        <br />
        Your data is collected only to generate your plan and is never sold to third parties.
      </FooterNote>
    </Card>
  );
}
