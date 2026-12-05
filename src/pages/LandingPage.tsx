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
        <span style={{ color: 'var(--color-primary)' }}>Connect.</span>
      </>
    ),
    body: 'Vocira is your AI voice assistant for live speech, real-time translation, and smart meeting notes — so language never slows the conversation.',
    showPreview: true,
  },
  {
    id: 'features',
    title: 'Built for real conversations',
    body: 'Everything you need to hear, understand, and act — in the moment and after.',
    features: [
      { icon: Mic, title: 'Live Listening', desc: 'Captions update as people speak.' },
      { icon: Languages, title: 'Real-time translation', desc: 'Original and translated side by side.' },
      { icon: Users, title: 'Two-way interpreter', desc: 'Natural back-and-forth across languages.' },
      { icon: FileText, title: 'AI meeting notes', desc: 'Summaries, decisions, and tasks.' },
    ],
  },
  {
    id: 'how',
    title: 'How Vocira works',
    body: 'Three steps from silence to shared understanding.',
    steps: [
      { n: '1', title: 'Speak or listen', text: 'Start a session on phone, tablet, or desktop.' },
      { n: '2', title: 'See both languages', text: 'Original speech and live translation together.' },
      { n: '3', title: 'Keep the insight', text: 'Save transcripts and get AI notes after.' },
    ],
  },
  {
    id: 'use',
    title: 'Where Vocira shines',
    body: 'Made for the moments when language matters most.',
    cases: [
      { title: 'International meetings', text: 'Follow every speaker without waiting.' },
      { title: 'Client calls', text: 'Build trust across languages.' },
      { title: 'Travel & daily life', text: 'Ask, order, and understand in the moment.' },
      { title: 'Learning & research', text: 'Capture talks with searchable notes.' },
    ],
  },
  {
    id: 'ready',
    title: 'Ready when the conversation starts',
    body: 'Create your account or jump into the demo. No live AI is connected yet — this is the product shell.',
    trust: [
      { icon: Zap, label: 'Low-latency captions' },
      { icon: Globe2, label: 'Multi-language ready' },
      { icon: Shield, label: 'You control your data' },
    ],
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
      background: 'linear-gradient(180deg, #EFF6FF 0%, #F8FAFC 45%, #FFFFFF 100%)',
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
              width: i === page ? 20 : 8,
              height: 8,
              borderRadius: 4,
              border: 'none',
              padding: 0,
              background: i <= page ? 'var(--color-primary)' : 'var(--color-border)',
              cursor: 'pointer',
              transition: 'all 180ms ease',
            }}
          />
        ))}
      </div>

      {/* Page content — single screen, no long scroll */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '20px 24px 12px',
        overflow: 'hidden',
      }}>
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          minHeight: 0,
        }}>
          {/* Badge on first page */}
          {'badge' in current && current.badge && (
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              alignSelf: 'center',
              padding: '6px 12px',
              borderRadius: 999,
              background: 'var(--color-primary-soft)',
              color: 'var(--color-primary)',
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
            fontSize: page === 0 ? '1.85rem' : '1.5rem',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: 'var(--color-deep)',
            lineHeight: 1.2,
            marginBottom: 12,
            textAlign: 'center',
          }}>
            {current.title}
          </h1>

          <p style={{
            fontSize: 14,
            color: 'var(--color-text-secondary)',
            lineHeight: 1.55,
            textAlign: 'center',
            marginBottom: 20,
            maxWidth: 360,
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
              boxShadow: '0 16px 40px rgba(15, 23, 42, 0.22)',
              position: 'relative',
              overflow: 'hidden',
              textAlign: 'center',
              marginTop: 4,
            }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(circle at 50% 15%, rgba(37,99,235,0.35), transparent 55%)',
              }} />
              <div style={{ position: 'relative' }}>
                <div style={{
                  width: 56, height: 56, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #2563EB, #60A5FA)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 10px',
                  boxShadow: '0 0 0 8px rgba(37,99,235,0.2)',
                }}>
                  <Mic size={22} color="white" />
                </div>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginBottom: 2 }}>Live session</p>
                <p style={{ color: 'white', fontWeight: 600, fontSize: 15, marginBottom: 12 }}>Listening…</p>
                <div style={{
                  background: 'rgba(255,255,255,0.08)',
                  borderRadius: 12,
                  padding: '10px 12px',
                  textAlign: 'left',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', marginBottom: 4 }}>EN → ES</div>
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

          {/* Features grid */}
          {'features' in current && current.features && (
            <div style={{ display: 'grid', gap: 10 }}>
              {current.features.map(f => (
                <div key={f.title} style={{
                  display: 'flex',
                  gap: 12,
                  alignItems: 'center',
                  padding: '12px 14px',
                  background: 'white',
                  borderRadius: 14,
                  border: '1px solid var(--color-border)',
                  boxShadow: 'var(--shadow-sm)',
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 11,
                    background: 'var(--color-primary-softer)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <f.icon size={18} color="var(--color-primary)" />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 650, fontSize: 14, color: 'var(--color-deep)' }}>{f.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 2 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Steps */}
          {'steps' in current && current.steps && (
            <div style={{ display: 'grid', gap: 14 }}>
              {current.steps.map(s => (
                <div key={s.n} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%',
                    background: 'var(--color-primary)',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: 14,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    {s.n}
                  </div>
                  <div>
                    <div style={{ fontWeight: 650, fontSize: 14, color: 'var(--color-deep)' }}>{s.title}</div>
                    <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginTop: 2, lineHeight: 1.4 }}>
                      {s.text}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Use cases */}
          {'cases' in current && current.cases && (
            <div style={{ display: 'grid', gap: 10 }}>
              {current.cases.map(u => (
                <div key={u.title} style={{
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start',
                  padding: '12px 14px',
                  background: 'white',
                  borderRadius: 14,
                  border: '1px solid var(--color-border)',
                }}>
                  <Check size={16} color="var(--color-success)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontWeight: 650, fontSize: 13, color: 'var(--color-deep)' }}>{u.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 2 }}>{u.text}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Ready / trust */}
          {'trust' in current && current.trust && (
            <div style={{ display: 'grid', gap: 10, marginBottom: 8 }}>
              {current.trust.map(t => (
                <div key={t.label} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '12px 14px',
                  background: 'white',
                  borderRadius: 14,
                  border: '1px solid var(--color-border)',
                }}>
                  <t.icon size={18} color="var(--color-primary)" />
                  <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--color-deep)' }}>{t.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Fixed bottom nav: Previous / Next or Get started */}
      <div style={{
        padding: '12px 24px 20px',
        paddingBottom: 'max(20px, env(safe-area-inset-bottom))',
        borderTop: '1px solid var(--color-border-soft)',
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(8px)',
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
              style={{ flex: isFirst ? 0 : 1, visibility: isFirst ? 'hidden' : 'visible', minWidth: isFirst ? 0 : undefined }}
              onClick={prev}
              disabled={isFirst}
            >
              <ArrowLeft size={16} /> Previous
            </button>
            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1.4 }}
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
              color: 'var(--color-text-muted)',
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
