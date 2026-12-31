import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../../supabase-client';
import BrandMark from '../Common/BrandMark';

interface LoginFormProps {
  onAuthSuccess: (session: Session | null) => void;
  mode?: 'login' | 'signup';
}

// Phone auth is temporarily disabled (requires a paid SMS provider in Supabase).
// Uncomment to re-enable later.
// type AuthMethod = 'email' | 'phone';

export default function LoginForm({ onAuthSuccess, mode = 'login' }: LoginFormProps) {
  // const [authMethod, setAuthMethod] = useState<AuthMethod>('email');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // const [phone, setPhone] = useState('');
  // const [otp, setOtp] = useState('');
  // const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'error' | 'success'>('success');
  const isSignUp = mode === 'signup';

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setMessage('');

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (error) {
      setMessageType('error');
      setMessage(error.message);
      setLoading(false);
    }
  };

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

  /*
  const handlePhoneSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedPhone = phone.replace(/[\s()-]/g, '');
    if (!/^\+\d{8,15}$/.test(normalizedPhone)) {
      setMessageType('error');
      setMessage('Enter a valid phone number with country code (e.g. +919876543210).');
      return;
    }

    setLoading(true);
    setMessage('');

    if (!otpSent) {
      const { error } = await supabase.auth.signInWithOtp({
        phone: normalizedPhone,
        options: isSignUp ? { data: { name: name.trim() } } : undefined,
      });

      if (error) {
        setMessageType('error');
        setMessage(error.message);
      } else {
        setPhone(normalizedPhone);
        setOtpSent(true);
        setMessageType('success');
        setMessage('Verification code sent. Check your phone.');
      }
    } else {
      const { data, error } = await supabase.auth.verifyOtp({
        phone: normalizedPhone,
        token: otp.trim(),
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
  */

  return (
    <div className="auth-page">
      <header className="auth-topbar">
        <Link to="/" className="brand">
          <span className="brand-mark"><BrandMark /></span>
          <span>Ekvaro</span>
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
            <h2>{isSignUp ? 'Create your account' : 'Sign in to Ekvaro'}</h2>
            <p className="auth-form-intro">
              {isSignUp
                ? 'A better way to keep shared spending in sync.'
                : 'Your groups and expenses are right where you left them.'}
            </p>

            {/* Phone auth tab temporarily disabled — uncomment with handlePhoneSubmit to re-enable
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
            */}

            <button
              type="button"
              className="google-auth-button"
              onClick={() => void handleGoogleSignIn()}
              disabled={loading}
            >
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" transform="translate(0 5)" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.73 6C44.43 37.97 46.98 31.82 46.98 24.55Z" />
                <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19Z" transform="translate(0 5)" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.44-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
              </svg>
              Continue with Google
            </button>
            <div className="auth-divider"><span>or continue with email</span></div>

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

            {/* Phone OTP form temporarily disabled
              <form className="auth-form" onSubmit={handlePhoneSubmit}>
                ...
              </form>
            */}

            {message && (
              <p className={messageType === 'error' ? 'auth-message error' : 'auth-message success'} role="status">
                {message}
              </p>
            )}

            <p className="auth-switch">
              {isSignUp ? 'Already have an account?' : 'New to Ekvaro?'}{' '}
              <Link to={isSignUp ? '/login' : '/signup'}>
                {isSignUp ? 'Sign in' : 'Create an account'}
              </Link>
            </p>
            <p className="auth-terms">
              By continuing, you agree to our{' '}
              <Link to="/terms">Terms &amp; Conditions</Link> and{' '}
              <Link to="/privacy">Privacy Policy</Link>.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
