import { Outlet, Link, useLocation } from 'react-router-dom'

export default function PublicLayout() {
  const location = useLocation()
  const isLanding = location.pathname === '/'

  return (
    <div style={{
      minHeight: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      background: '#FAF3E1',
    }}>
      <header style={{
        flexShrink: 0,
        height: 52,
        padding: '0 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: '#FAF3E1',
        borderBottom: '1px solid #E8DCC0',
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 9, textDecoration: 'none' }}>
          <div style={{
            width: 28,
            height: 28,
            borderRadius: 8,
            background: '#FF6D1F',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M3 12c2-4 4-6 6-6s4 2 6 6 4 6 6 6" stroke="#FAF3E1" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M3 16c2-3 4-4.5 6-4.5s4 1.5 6 4.5 4 4.5 6 4.5" stroke="#FAF3E1" strokeWidth="2" strokeLinecap="round" opacity="0.7"/>
            </svg>
          </div>
          <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#222', letterSpacing: '-0.02em' }}>
            Vocira
          </span>
        </Link>

        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          {!isLanding && (
            <Link to="/" style={{
              padding: '7px 12px',
              fontSize: 13,
              fontWeight: 600,
              color: '#5C5C5C',
              textDecoration: 'none',
            }}>
              Home
            </Link>
          )}
          <Link to="/auth/signin" style={{
            padding: '7px 12px',
            fontSize: 13,
            fontWeight: 600,
            color: '#5C5C5C',
            textDecoration: 'none',
          }}>
            Sign in
          </Link>
          <Link to="/onboarding" style={{
            padding: '8px 14px',
            fontSize: 13,
            fontWeight: 700,
            color: '#fff',
            background: '#FF6D1F',
            borderRadius: 999,
            textDecoration: 'none',
          }}>
            Get started
          </Link>
        </div>
      </header>

      <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </main>
    </div>
  )
}
