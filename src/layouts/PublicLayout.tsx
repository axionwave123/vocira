import { Outlet, Link, useLocation } from 'react-router-dom'

export default function PublicLayout() {
  const location = useLocation()
  const isLanding = location.pathname === '/'

  return (
    <div className="public-layout">
      <header className="public-header" style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(255,255,255,0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-border)',
        padding: '12px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12
      }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: 'linear-gradient(135deg, #2563EB, #3B82F6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M3 12c2-4 4-6 6-6s4 2 6 6 4 6 6 6" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M3 16c2-3 4-4.5 6-4.5s4 1.5 6 4.5 4 4.5 6 4.5" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.7"/>
            </svg>
          </div>
          <span style={{
            fontSize: '1.15rem',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--color-deep)'
          }}>
            Vocira
          </span>
        </Link>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {!isLanding && (
            <Link to="/" className="btn btn-ghost btn-sm">Home</Link>
          )}
          <Link to="/auth/signin" className="btn btn-ghost btn-sm">Sign in</Link>
          <Link to="/onboarding" className="btn btn-primary btn-sm">Get started</Link>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
