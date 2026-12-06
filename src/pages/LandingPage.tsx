import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Mic, Languages, Users, FileText, ArrowRight, ArrowLeft,
  Globe2, Sparkles, Shield, Zap
} from 'lucide-react'

const PAGES = [
  {
    id: 'welcome',
    eyebrow: 'VOCIRA',
    title: 'Listen. Translate. Connect.',
    body: 'Real-time voice translation and smart notes — so language never slows the conversation.',
  },
  {
    id: 'features',
    eyebrow: 'FEATURES',
    title: 'Built for real talk',
    body: 'Everything you need in the moment and after.',
    features: [
      { icon: Mic, title: 'Live Listening', desc: 'Captions as people speak' },
      { icon: Languages, title: 'Live translation', desc: 'Side-by-side languages' },
      { icon: Users, title: 'Interpreter mode', desc: 'Two-way conversations' },
      { icon: FileText, title: 'AI notes', desc: 'Summaries & decisions' },
    ],
  },
  {
    id: 'ready',
    eyebrow: 'GET STARTED',
    title: 'Ready when you are',
    body: 'Jump into the demo or create an account. Prototype shell — no live AI connected yet.',
    points: [
      { icon: Zap, label: 'Fast captions' },
      { icon: Globe2, label: 'Many languages' },
      { icon: Shield, label: 'Your data stays yours' },
    ],
  },
] as const

export default function LandingPage() {
  const [page, setPage] = useState(0)
  const navigate = useNavigate()
  const current = PAGES[page]
  const isFirst = page === 0
  const isLast = page === PAGES.length - 1

  return (
    <div style={{
      flex: 1,
      minHeight: 0,
      maxHeight: 'calc(100dvh - var(--header-height))',
      display: 'flex',
      flexDirection: 'column',
      background: '#FAF3E1',
      maxWidth: 440,
      margin: '0 auto',
      width: '100%',
      overflow: 'hidden',
    }}>
      {/* Dots */}
      <div style={{
        flexShrink: 0,
        display: 'flex',
        gap: 6,
        justifyContent: 'center',
        paddingTop: 12,
      }}>
        {PAGES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setPage(i)}
            aria-label={`Page ${i + 1}`}
            style={{
              width: i === page ? 20 : 6,
              height: 6,
              borderRadius: 3,
              border: 'none',
              background: i === page ? '#FF6D1F' : '#E8DCC0',
              cursor: 'pointer',
              transition: 'all 0.2s',
              padding: 0,
            }}
          />
        ))}
      </div>

      {/* Main */}
      <div style={{
        flex: 1,
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '12px 24px',
      }}>
        <p style={{
          textAlign: 'center',
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: '0.12em',
          color: '#FF6D1F',
          margin: '0 0 10px',
        }}>
          {current.eyebrow}
        </p>

        <h1 style={{
          textAlign: 'center',
          fontSize: page === 0 ? '1.75rem' : '1.5rem',
          fontWeight: 800,
          letterSpacing: '-0.03em',
          color: '#222222',
          lineHeight: 1.2,
          margin: '0 0 10px',
        }}>
          {current.title}
        </h1>

        <p style={{
          textAlign: 'center',
          fontSize: 14,
          color: '#5C5C5C',
          lineHeight: 1.5,
          margin: '0 auto 20px',
          maxWidth: 300,
        }}>
          {current.body}
        </p>

        {/* Page 1 visual */}
        {page === 0 && (
          <div style={{
            background: '#222222',
            borderRadius: 20,
            padding: '20px 16px',
            textAlign: 'center',
          }}>
            <div style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: '#FF6D1F',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px',
              boxShadow: '0 0 0 8px rgba(255,109,31,0.25)',
            }}>
              <Mic size={24} color="#FAF3E1" strokeWidth={2.2} />
            </div>
            <p style={{ color: 'rgba(250,243,225,0.55)', fontSize: 11, margin: '0 0 4px' }}>
              Live session
            </p>
            <p style={{ color: '#FAF3E1', fontWeight: 700, fontSize: 15, margin: '0 0 14px' }}>
              Listening…
            </p>
            <div style={{
              background: 'rgba(250,243,225,0.08)',
              borderRadius: 12,
              padding: '12px 14px',
              textAlign: 'left',
            }}>
              <p style={{ color: 'rgba(250,243,225,0.4)', fontSize: 10, margin: '0 0 6px', fontWeight: 600 }}>
                EN → ES
              </p>
              <p style={{ color: '#FAF3E1', fontSize: 13, margin: '0 0 6px', lineHeight: 1.4 }}>
                We should ship the beta by December.
              </p>
              <p style={{ color: '#FF6D1F', fontSize: 13, margin: 0, lineHeight: 1.4 }}>
                Deberíamos lanzar la beta en diciembre.
              </p>
            </div>
          </div>
        )}

        {/* Features */}
        {'features' in current && current.features && (
          <div style={{ display: 'grid', gap: 8 }}>
            {current.features.map((f) => (
              <div
                key={f.title}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 14px',
                  background: '#FFFFFF',
                  borderRadius: 14,
                  border: '1px solid #E8DCC0',
                }}
              >
                <div style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: '#FFF0E8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <f.icon size={18} color="#FF6D1F" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: '#222' }}>{f.title}</div>
                  <div style={{ fontSize: 12, color: '#8A8A8A', marginTop: 2 }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Trust points */}
        {'points' in current && current.points && (
          <div style={{ display: 'grid', gap: 8 }}>
            {current.points.map((p) => (
              <div
                key={p.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '14px 14px',
                  background: '#FFFFFF',
                  borderRadius: 14,
                  border: '1px solid #E8DCC0',
                }}
              >
                <div style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: '#222222',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <p.icon size={16} color="#FF6D1F" />
                </div>
                <span style={{ fontWeight: 650, fontSize: 14, color: '#222' }}>{p.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer actions */}
      <div style={{
        flexShrink: 0,
        padding: '12px 24px',
        paddingBottom: 'max(16px, env(safe-area-inset-bottom))',
      }}>
        {isLast ? (
          <div style={{ display: 'grid', gap: 8 }}>
            <button
              type="button"
              onClick={() => navigate('/onboarding')}
              style={{
                width: '100%',
                padding: '15px 20px',
                borderRadius: 999,
                border: 'none',
                background: '#FF6D1F',
                color: '#fff',
                fontWeight: 700,
                fontSize: 15,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              Get started <ArrowRight size={18} />
            </button>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                onClick={() => setPage(page - 1)}
                style={{
                  flex: 1,
                  padding: '12px',
                  borderRadius: 999,
                  border: '1px solid #E8DCC0',
                  background: '#F5E7C6',
                  color: '#222',
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <ArrowLeft size={15} /> Back
              </button>
              <Link
                to="/auth/signin"
                style={{
                  flex: 1,
                  padding: '12px',
                  borderRadius: 999,
                  border: '1px solid #E8DCC0',
                  background: 'transparent',
                  color: '#5C5C5C',
                  fontWeight: 600,
                  fontSize: 13,
                  textAlign: 'center',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                Sign in
              </Link>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 8 }}>
            {!isFirst && (
              <button
                type="button"
                onClick={() => setPage(page - 1)}
                style={{
                  flex: 1,
                  padding: '14px',
                  borderRadius: 999,
                  border: '1px solid #E8DCC0',
                  background: '#F5E7C6',
                  color: '#222',
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <ArrowLeft size={16} /> Back
              </button>
            )}
            <button
              type="button"
              onClick={() => setPage(page + 1)}
              style={{
                flex: isFirst ? 1 : 1.5,
                padding: '14px',
                borderRadius: 999,
                border: 'none',
                background: '#FF6D1F',
                color: '#fff',
                fontWeight: 700,
                fontSize: 15,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              Next <ArrowRight size={16} />
            </button>
          </div>
        )}

        {!isLast && (
          <button
            type="button"
            onClick={() => setPage(PAGES.length - 1)}
            style={{
              display: 'block',
              width: '100%',
              marginTop: 10,
              background: 'none',
              border: 'none',
              color: '#8A8A8A',
              fontSize: 12,
              cursor: 'pointer',
              padding: 4,
            }}
          >
            Skip
          </button>
        )}
      </div>
    </div>
  )
}
