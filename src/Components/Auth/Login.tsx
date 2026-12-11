import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../../supabase-client';

interface LoginFormProps {
  onAuthSuccess: (session: Session | null) => void;
  mode?: 'login' | 'signup';
}

type AuthMethod = 'email' | 'phone';

export default function LoginForm({ onAuthSuccess, mode = 'login' }: LoginFormProps) {
  const [authMethod, setAuthMethod] = useState<AuthMethod>('email');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'error' | 'success'>('success');
  const isSignUp = mode === 'signup';

  const handleEmailSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    if (isSignUp) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name: name.trim() } },
      });

      if (error) {
        setMessageType('error');
        setMessage(error.message);
      } else if (data.session) {
        onAuthSuccess(data.session);
      } else {
        setMessageType('success');
        setMessage('Account created. Check your email to verify your address.');
      }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setMessageType('error');
        setMessage(error.message);
      } else {
        onAuthSuccess(data.session);
      }
    }

    setLoading(false);
  };

  const handlePhoneSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    if (!otpSent) {
      const { error } = await supabase.auth.signInWithOtp({
        phone,
        options: isSignUp ? { data: { name: name.trim() } } : undefined,
      });

      if (error) {
        setMessageType('error');
        setMessage(error.message);
      } else {
        setOtpSent(true);
        setMessageType('success');
        setMessage('Verification code sent. Check your phone.');
      }
    } else {
      const { data, error } = await supabase.auth.verifyOtp({
        phone,
        token: otp,
        type: 'sms',
      });

      if (error) {
        setMessageType('error');
        setMessage(error.message);
      } else {
        onAuthSuccess(data.session);
      }
    }

    setLoading(false);
  };

  const changeMethod = (method: AuthMethod) => {
    setAuthMethod(method);
    setMessage('');
    setOtpSent(false);
    setOtp('');
  };

  return (
    <div className="auth-page">
      <header className="auth-topbar">
        <Link to="/login" className="brand">
          <span className="brand-mark" aria-hidden="true">↗</span>
          <span>Splitwise</span>
        </Link>
        <span className="auth-topbar-note">Simple, fair expense sharing</span>
      </header>

      <main className="auth-main">
        <section className="auth-promo">
          <span className="auth-promo-orbit auth-orbit-one" />
          <span className="auth-promo-orbit auth-orbit-two" />
          <div className="auth-promo-content">
            <span className="auth-promo-label">LESS SETTLING. MORE LIVING.</span>
            <h1>Good times are better when money is simple.</h1>
            <p>Keep shared expenses clear, balanced, and stress-free — wherever life takes you.</p>
            <div className="auth-promo-note">
              <span className="auth-check" aria-hidden="true">✓</span>
              One place for groups, expenses, and balances
            </div>
          </div>
        </section>

        <section className="auth-form-wrap">
          <div className="auth-form-card">
            <span className="auth-form-icon" aria-hidden="true">{isSignUp ? '✦' : '↗'}</span>
            <p className="eyebrow">{isSignUp ? 'GET STARTED' : 'WELCOME BACK'}</p>
            <h2>{isSignUp ? 'Create your account' : 'Sign in to Splitwise'}</h2>
            <p className="auth-form-intro">
              {isSignUp
                ? 'A better way to keep shared spending in sync.'
                : 'Your groups and expenses are right where you left them.'}
            </p>

            <div className="auth-method-tabs" role="tablist" aria-label="Sign-in method">
              <button
                type="button"
                role="tab"
                aria-selected={authMethod === 'email'}
                className={authMethod === 'email' ? 'auth-method-tab active' : 'auth-method-tab'}
                onClick={() => changeMethod('email')}
              >
                Email
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={authMethod === 'phone'}
                className={authMethod === 'phone' ? 'auth-method-tab active' : 'auth-method-tab'}
                onClick={() => changeMethod('phone')}
              >
                Phone
              </button>
            </div>

            {authMethod === 'email' ? (
              <form className="auth-form" onSubmit={handleEmailSubmit}>
                {isSignUp && (
                  <div className="auth-field">
                    <label htmlFor="signup-name">Your name</label>
                    <input
                      id="signup-name"
                      className="modern-input"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Alex Morgan"
                      autoComplete="name"
                      required
                    />
                  </div>
                )}
                <div className="auth-field">
                  <label htmlFor="auth-email">Email address</label>
                  <input
                    id="auth-email"
                    className="modern-input"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </div>
                <div className="auth-field">
                  <label htmlFor="auth-password">Password</label>
                  <input
                    id="auth-password"
                    className="modern-input"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="At least 6 characters"
                    autoComplete={isSignUp ? 'new-password' : 'current-password'}
                    minLength={6}
                    required
                  />
                </div>
                <button className="primary-action auth-submit" type="submit" disabled={loading}>
                  {loading
                    ? 'Please wait…'
                    : isSignUp ? 'Create account' : 'Sign in'}
                  {!loading && <span aria-hidden="true">→</span>}
                </button>
              </form>
            ) : (
              <form className="auth-form" onSubmit={handlePhoneSubmit}>
                {isSignUp && (
                  <div className="auth-field">
                    <label htmlFor="phone-signup-name">Your name</label>
                    <input
                      id="phone-signup-name"
                      className="modern-input"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Alex Morgan"
                      required
                    />
                  </div>
                )}
                <div className="auth-field">
                  <label htmlFor="auth-phone">Phone number</label>
                  <input
                    id="auth-phone"
                    className="modern-input"
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="+1 555 010 1234"
                    autoComplete="tel"
                    disabled={otpSent || loading}
                    required
                  />
                </div>
                {otpSent && (
                  <div className="auth-field">
                    <label htmlFor="auth-otp">Verification code</label>
                    <input
                      id="auth-otp"
                      className="modern-input"
                      value={otp}
                      onChange={(event) => setOtp(event.target.value)}
                      placeholder="Enter your code"
                      autoComplete="one-time-code"
                      required
                    />
                  </div>
                )}
                <button className="primary-action auth-submit" type="submit" disabled={loading}>
                  {loading ? 'Please wait…' : otpSent ? 'Verify and continue' : 'Send verification code'}
                  {!loading && <span aria-hidden="true">→</span>}
                </button>
                {otpSent && (
                  <button
                    className="auth-text-button"
                    type="button"
                    onClick={() => {
                      setOtpSent(false);
                      setOtp('');
                    }}
                  >
                    Change phone number
                  </button>
                )}
              </form>
            )}

            {message && (
              <p className={messageType === 'error' ? 'auth-message error' : 'auth-message success'} role="status">
                {message}
              </p>
            )}

            <p className="auth-switch">
              {isSignUp ? 'Already have an account?' : 'New to Splitwise?'}{' '}
              <Link to={isSignUp ? '/login' : '/signup'}>
                {isSignUp ? 'Sign in' : 'Create an account'}
              </Link>
            </p>
            <p className="auth-terms">By continuing, you agree to use Splitwise responsibly with your group.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
