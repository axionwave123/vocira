import { Outlet, Link, useLocation } from 'react-router-dom'

export default function PublicLayout() {
  const location = useLocation()
  const isLanding = location.pathname === '/'

  return (
    <div className="public-layout" style={{
      minHeight: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--color-bg)',
    }}>
      <header style={{
        flexShrink: 0,
        height: 'var(--header-height)',
        zIndex: 50,
        background: 'rgba(250, 243, 225, 0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-border)',
        padding: '0 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
      }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 9,
            background: 'linear-gradient(135deg, #FF6D1F, #FF8A4C)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(255, 109, 31, 0.35)',
          }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M3 12c2-4 4-6 6-6s4 2 6 6 4 6 6 6" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M3 16c2-3 4-4.5 6-4.5s4 1.5 6 4.5 4 4.5 6 4.5" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.75"/>
            </svg>
          </div>
          <span style={{
            fontSize: '1.1rem',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--color-deep)',
          }}>
            Vocira
          </span>
        </Link>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          {!isLanding && (
            <Link to="/" className="btn btn-ghost btn-sm">Home</Link>
          )}
          <Link to="/auth/signin" className="btn btn-ghost btn-sm">Sign in</Link>
          <Link to="/onboarding" className="btn btn-primary btn-sm">Get started</Link>
        </div>
      </header>
      <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </main>
    </div>
  )
}
