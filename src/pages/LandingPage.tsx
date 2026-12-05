import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Mic, Languages, Users, FileText, ArrowRight, ArrowLeft,
  Globe2, Sparkles, Shield, Zap, Check
} from 'lucide-react'

const PAGES = [
  {
    id: 'welcome',
    badge: 'One name, many voices, endless connections',
    title: (
      <>
        Listen. Translate.{' '}
        <span style={{ color: '#2563EB' }}>Connect.</span>
      </>
    ),
    body: 'AI voice assistant for live speech, real-time translation, and smart meeting notes — so language never slows you down.',
    showPreview: true,
    bg: 'linear-gradient(165deg, #DBEAFE 0%, #EFF6FF 35%, #F0F9FF 70%, #ECFDF5 100%)',
  },
  {
    id: 'features',
    title: 'Everything in one place',
    body: 'Hear, understand, and act — live and after the conversation.',
    features: [
      { icon: Mic, title: 'Live Listening', desc: 'Captions as people speak', color: '#2563EB', bg: '#EFF6FF' },
      { icon: Languages, title: 'Real-time translation', desc: 'Original + translated side by side', color: '#7C3AED', bg: '#F5F3FF' },
      { icon: Users, title: 'Two-way interpreter', desc: 'Natural back-and-forth', color: '#0891B2', bg: '#ECFEFF' },
      { icon: FileText, title: 'AI meeting notes', desc: 'Summaries, decisions, tasks', color: '#059669', bg: '#ECFDF5' },
    ],
    bg: 'linear-gradient(165deg, #F5F3FF 0%, #EFF6FF 40%, #ECFEFF 100%)',
  },
  {
    id: 'ready',
    title: 'Ready when the conversation starts',
    body: 'Create your account or try the demo. This prototype has no live AI yet — you are exploring the product shell.',
    trust: [
      { icon: Zap, label: 'Low-latency captions', color: '#2563EB' },
      { icon: Globe2, label: 'Multi-language ready', color: '#7C3AED' },
      { icon: Shield, label: 'You control your data', color: '#059669' },
      { icon: Check, label: 'Meetings, travel, learning', color: '#0891B2' },
    ],
    bg: 'linear-gradient(165deg, #ECFDF5 0%, #EFF6FF 45%, #DBEAFE 100%)',
  },
] as const

export default function LandingPage() {
  const [page, setPage] = useState(0)
  const navigate = useNavigate()
  const current = PAGES[page]
  const isFirst = page === 0
  const isLast = page === PAGES.length - 1

  const next = () => {
    if (!isLast) setPage(p => p + 1)
  }

  const prev = () => {
    if (!isFirst) setPage(p => p - 1)
  }

  return (
    <div style={{
      minHeight: 'calc(100vh - 56px)',
      display: 'flex',
      flexDirection: 'column',
      background: current.bg,
      transition: 'background 320ms ease',
      maxWidth: 480,
      margin: '0 auto',
      width: '100%',
    }}>
      {/* Progress dots */}
      <div style={{
        display: 'flex',
        gap: 6,
        justifyContent: 'center',
        padding: '16px 24px 0',
      }}>
        {PAGES.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to page ${i + 1}`}
            onClick={() => setPage(i)}
            style={{
              width: i === page ? 22 : 8,
              height: 8,
              borderRadius: 4,
              border: 'none',
              padding: 0,
              background: i === page ? '#2563EB' : 'rgba(37, 99, 235, 0.25)',
              cursor: 'pointer',
              transition: 'all 180ms ease',
            }}
          />
        ))}
      </div>

      {/* Page content */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '18px 24px 12px',
        overflow: 'hidden',
      }}>
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          minHeight: 0,
        }}>
          {'badge' in current && current.badge && (
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              alignSelf: 'center',
              padding: '6px 12px',
              borderRadius: 999,
              background: 'rgba(37, 99, 235, 0.12)',
              color: '#1D4ED8',
              fontSize: 12,
              fontWeight: 600,
              marginBottom: 16,
              textAlign: 'center',
            }}>
              <Sparkles size={13} />
              {current.badge}
            </div>
          )}

          <h1 style={{
            fontSize: page === 0 ? '1.85rem' : '1.55rem',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: '#0F172A',
            lineHeight: 1.2,
            marginBottom: 12,
            textAlign: 'center',
          }}>
            {current.title}
          </h1>

          <p style={{
            fontSize: 14,
            color: '#475569',
            lineHeight: 1.55,
            textAlign: 'center',
            marginBottom: 20,
            maxWidth: 340,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}>
            {current.body}
          </p>

          {/* Welcome preview */}
          {'showPreview' in current && current.showPreview && (
            <div style={{
              background: 'linear-gradient(145deg, #1E3A5F 0%, #0F172A 100%)',
              borderRadius: 20,
              padding: '22px 18px',
              boxShadow: '0 16px 40px rgba(37, 99, 235, 0.25)',
              position: 'relative',
              overflow: 'hidden',
              textAlign: 'center',
            }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(circle at 50% 15%, rgba(37,99,235,0.4), transparent 55%)',
              }} />
              <div style={{ position: 'relative' }}>
                <div style={{
                  width: 56, height: 56, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #2563EB, #60A5FA)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 10px',
                  boxShadow: '0 0 0 8px rgba(37,99,235,0.25)',
                }}>
                  <Mic size={22} color="white" />
                </div>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginBottom: 2 }}>Live session</p>
                <p style={{ color: 'white', fontWeight: 600, fontSize: 15, marginBottom: 12 }}>Listening…</p>
                <div style={{
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: 12,
                  padding: '10px 12px',
                  textAlign: 'left',
                  border: '1px solid rgba(255,255,255,0.12)',
                }}>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>EN → ES</div>
                  <p style={{ color: 'white', fontSize: 12, marginBottom: 4, lineHeight: 1.4 }}>
                    We should ship the beta by December.
                  </p>
                  <p style={{ color: '#93C5FD', fontSize: 12, lineHeight: 1.4 }}>
                    Deberíamos lanzar la beta en diciembre.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Features */}
          {'features' in current && current.features && (
            <div style={{ display: 'grid', gap: 10 }}>
              {current.features.map(f => (
                <div key={f.title} style={{
                  display: 'flex',
                  gap: 12,
                  alignItems: 'center',
                  padding: '12px 14px',
                  background: 'rgba(255,255,255,0.85)',
                  borderRadius: 14,
                  border: '1px solid rgba(255,255,255,0.9)',
                  boxShadow: '0 4px 14px rgba(15, 23, 42, 0.06)',
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 11,
                    background: f.bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <f.icon size={18} color={f.color} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 650, fontSize: 14, color: '#0F172A' }}>{f.title}</div>
                    <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Trust / ready */}
          {'trust' in current && current.trust && (
            <div style={{ display: 'grid', gap: 10 }}>
              {current.trust.map(t => (
                <div key={t.label} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '13px 14px',
                  background: 'rgba(255,255,255,0.85)',
                  borderRadius: 14,
                  border: '1px solid rgba(255,255,255,0.9)',
                  boxShadow: '0 4px 14px rgba(15, 23, 42, 0.06)',
                }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 1px 3px rgba(15,23,42,0.08)',
                  }}>
                    <t.icon size={18} color={t.color} />
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 600, color: '#0F172A' }}>{t.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom controls */}
      <div style={{
        padding: '12px 24px 20px',
        paddingBottom: 'max(20px, env(safe-area-inset-bottom))',
        background: 'rgba(255,255,255,0.75)',
        backdropFilter: 'blur(10px)',
        borderTop: '1px solid rgba(226, 232, 240, 0.8)',
      }}>
        {isLast ? (
          <div style={{ display: 'grid', gap: 10 }}>
            <button
              type="button"
              className="btn btn-primary btn-lg btn-block"
              onClick={() => navigate('/onboarding')}
            >
              Get started <ArrowRight size={18} />
            </button>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={prev}>
                <ArrowLeft size={16} /> Back
              </button>
              <Link to="/auth/signin" className="btn btn-ghost" style={{ flex: 1, textAlign: 'center' }}>
                Sign in
              </Link>
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-sm btn-block"
              onClick={() => navigate('/app')}
            >
              Skip to app demo
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              className="btn btn-secondary"
              style={{
                flex: isFirst ? 0 : 1,
                visibility: isFirst ? 'hidden' : 'visible',
                minWidth: isFirst ? 0 : undefined,
                paddingLeft: isFirst ? 0 : undefined,
                paddingRight: isFirst ? 0 : undefined,
              }}
              onClick={prev}
              disabled={isFirst}
            >
              <ArrowLeft size={16} /> Previous
            </button>
            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1.5 }}
              onClick={next}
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
              color: '#64748B',
              fontSize: 12,
              cursor: 'pointer',
              padding: 4,
            }}
          >
            Skip intro
          </button>
        )}
      </div>
    </div>
  )
}
