'use client';
import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/lib/i18n';

export default function LoginPage() {
  const { lang, setLang, login, setShowLoginModal } = useAppStore();
  const [email, setEmail] = useState('admin@thirdwave.co.jp');
  const [password, setPassword] = useState('password');

  function doLogin() {
    setShowLoginModal(true);
    setTimeout(() => {
      setShowLoginModal(false);
      login();
    }, 1400);
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    doLogin();
  }

  return (
    <div id="login-page">
      <div className="login-layout">
        {/* Left panel */}
        <div className="login-left">
          <div className="login-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="#CC0011" />
                <path d="M8 22 L16 10 L24 22" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M12 18 L20 18" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.18em', textTransform: 'uppercase', color: '#fff', lineHeight: 1 }}>THIRDWAVE</div>
                <div style={{ fontSize: 9, color: '#94A3B8', letterSpacing: '.06em', marginTop: 2 }}>PRODUCTS PLATFORM</div>
              </div>
            </div>
          </div>
          <h1 className="login-headline">
            {t(lang, 'loginHero1')}<br />
            <span style={{ color: '#FCA5A5' }}>{t(lang, 'loginHero2')}</span>
          </h1>
          <p className="login-lead">{t(lang, 'loginLead')}</p>
          <div className="login-steps">
            {[
              { key: 'loginStep1', cur: false },
              { key: 'loginStep2', cur: false },
              { key: 'loginStep3', cur: false },
              { key: 'loginStep4', cur: true },
            ].map(s => (
              <div key={s.key} className={`login-step${s.cur ? ' cur' : ''}`}>
                {t(lang, s.key)}
              </div>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div className="login-right">
          {/* Lang toggle */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 24 }}>
            <div className="lang-toggle">
              <button className={`lang-btn${lang === 'en' ? ' active' : ''}`} onClick={() => setLang('en')}>EN</button>
              <button className={`lang-btn${lang === 'ja' ? ' active' : ''}`} onClick={() => setLang('ja')}>JA</button>
            </div>
          </div>

          <div style={{ marginBottom: 8 }}>
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--red)' }}>
              {t(lang, 'loginEyebrow')}
            </span>
          </div>
          <h2 className="login-form-title">{t(lang, 'loginTitle')}</h2>
          <p className="login-form-sub">{t(lang, 'loginSub')}</p>

          <form onSubmit={handleLogin}>
            <div className="field">
              <label>{t(lang, 'loginEmailLabel')}</label>
              <input
                type="email"
                className="inp"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@thirdwave.co.jp"
                required
              />
            </div>
            <div className="field">
              <label>{t(lang, 'loginPasswordLabel')}</label>
              <input
                type="password"
                className="inp"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-full btn-lg" style={{ marginTop: 8 }}>
              {t(lang, 'loginBtn')}
            </button>
          </form>

          <div className="login-divider">{t(lang, 'loginOr')}</div>

          <button
            type="button"
            className="btn btn-secondary btn-full"
            onClick={doLogin}
          >
            {t(lang, 'loginDemoBtn')}
          </button>

          <div style={{ marginTop: 20, fontSize: 12, color: 'var(--muted)', lineHeight: 1.7 }}>
            {t(lang, 'loginNote')}
          </div>
        </div>
      </div>
    </div>
  );
}
