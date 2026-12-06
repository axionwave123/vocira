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
        <span style={{ color: '#FF6D1F' }}>Connect.</span>
      </>
    ),
    body: 'AI voice for live speech, real-time translation, and smart notes — so language never slows you down.',
  },
  {
    id: 'features',
    title: 'Everything in one place',
    body: 'Hear, understand, and act — live and after the conversation.',
    features: [
      { icon: Mic, title: 'Live Listening', desc: 'Captions as people speak' },
      { icon: Languages, title: 'Real-time translation', desc: 'Original + translated side by side' },
      { icon: Users, title: 'Two-way interpreter', desc: 'Natural back-and-forth' },
      { icon: FileText, title: 'AI meeting notes', desc: 'Summaries, decisions, tasks' },
    ],
  },
  {
    id: 'ready',
    title: 'Ready when talk starts',
    body: 'Create an account or try the demo. Prototype only — no live AI yet.',
    trust: [
      { icon: Zap, label: 'Low-latency captions' },
      { icon: Globe2, label: 'Multi-language ready' },
      { icon: Shield, label: 'You control your data' },
      { icon: Check, label: 'Meetings, travel, learning' },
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
      height: '100%',
      maxHeight: 'calc(100dvh - var(--header-height))',
      display: 'flex',
      flexDirection: 'column',
      background: 'linear-gradient(180deg, #FAF3E1 0%, #F5E7C6 55%, #FAF3E1 100%)',
      maxWidth: 480,
      margin: '0 auto',
      width: '100%',
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Progress */}
      <div style={{
        flexShrink: 0,
        display: 'flex',
        gap: 6,
        justifyContent: 'center',
        padding: '10px 20px 0',
      }}>
        {PAGES.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Page ${i + 1}`}
            onClick={() => setPage(i)}
            style={{
              width: i === page ? 18 : 7,
              height: 7,
              borderRadius: 4,
              border: 'none',
              padding: 0,
              background: i === page ? '#FF6D1F' : 'rgba(34,34,34,0.18)',
              cursor: 'pointer',
              transition: 'all 180ms ease',
            }}
          />
        ))}
      </div>

      {/* Content — no scroll, fills remaining space */}
      <div style={{
        flex: 1,
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '8px 20px',
        overflow: 'hidden',
      }}>
        {page === 0 && (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            alignSelf: 'center',
            padding: '5px 11px',
            borderRadius: 999,
            background: 'rgba(255,255,255,0.7)',
            color: '#FF6D1F',
            fontSize: 11,
            fontWeight: 600,
            marginBottom: 10,
            border: '1px solid rgba(255,109,31,0.2)',
          }}>
            <Sparkles size={12} />
            {current.badge}
          </div>
        )}

        <h1 style={{
          fontSize: page === 0 ? '1.55rem' : '1.35rem',
          fontWeight: 800,
          letterSpacing: '-0.03em',
          color: '#222222',
          lineHeight: 1.15,
          margin: '0 0 8px',
          textAlign: 'center',
        }}>
          {current.title}
        </h1>

        <p style={{
          fontSize: 13,
          color: '#5C5C5C',
          lineHeight: 1.45,
          textAlign: 'center',
          margin: '0 auto 12px',
          maxWidth: 320,
        }}>
          {current.body}
        </p>

        {page === 0 && (
          <div style={{
            background: '#222222',
            borderRadius: 16,
            padding: '14px 12px',
            textAlign: 'center',
            boxShadow: '0 12px 28px rgba(34,34,34,0.25)',
          }}>
            <div style={{
              width: 42, height: 42, borderRadius: '50%',
              background: 'linear-gradient(135deg, #FF6D1F, #FF8A4C)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 6px',
              boxShadow: '0 0 0 6px rgba(255,109,31,0.25)',
            }}>
              <Mic size={18} color="white" />
            </div>
            <p style={{ color: 'rgba(250,243,225,0.65)', fontSize: 10, margin: '0 0 2px' }}>Live session</p>
            <p style={{ color: '#FAF3E1', fontWeight: 600, fontSize: 13, margin: '0 0 8px' }}>Listening…</p>
            <div style={{
              background: 'rgba(250,243,225,0.08)',
              borderRadius: 10,
              padding: '8px 10px',
              textAlign: 'left',
              border: '1px solid rgba(250,243,225,0.12)',
            }}>
              <div style={{ fontSize: 9, color: 'rgba(250,243,225,0.45)', marginBottom: 3 }}>EN → ZH</div>
              <p style={{ color: '#FAF3E1', fontSize: 11, margin: '0 0 3px', lineHeight: 1.35 }}>
                We should ship the beta by December.
              </p>
              <p style={{ color: '#FF8A4C', fontSize: 11, margin: 0, lineHeight: 1.35 }}>
                我们应该在十二月前发布测试版。
              </p>
            </div>
          </div>
        )}

        {'features' in current && current.features && (
          <div style={{ display: 'grid', gap: 8 }}>
            {current.features.map(f => (
              <div key={f.title} style={{
                display: 'flex',
                gap: 10,
                alignItems: 'center',
                padding: '10px 12px',
                background: 'rgba(255,255,255,0.75)',
                borderRadius: 12,
                border: '1px solid var(--color-border)',
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: '#FFF0E8',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <f.icon size={16} color="#FF6D1F" />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 650, fontSize: 13, color: '#222' }}>{f.title}</div>
                  <div style={{ fontSize: 11, color: '#8A8A8A', marginTop: 1 }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {'trust' in current && current.trust && (
          <div style={{ display: 'grid', gap: 8 }}>
            {current.trust.map(t => (
              <div key={t.label} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                background: 'rgba(255,255,255,0.75)',
                borderRadius: 12,
                border: '1px solid var(--color-border)',
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 9,
                  background: '#FFF0E8',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <t.icon size={15} color="#FF6D1F" />
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#222' }}>{t.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom controls — fixed in layout, no scroll */}
      <div style={{
        flexShrink: 0,
        padding: '10px 20px 14px',
        paddingBottom: 'max(14px, env(safe-area-inset-bottom))',
        background: 'rgba(250, 243, 225, 0.9)',
        borderTop: '1px solid var(--color-border-soft)',
      }}>
        {isLast ? (
          <div style={{ display: 'grid', gap: 8 }}>
            <button
              type="button"
              className="btn btn-primary btn-lg btn-block"
              onClick={() => navigate('/onboarding')}
            >
              Get started <ArrowRight size={16} />
            </button>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setPage(page - 1)}>
                <ArrowLeft size={15} /> Back
              </button>
              <Link to="/auth/signin" className="btn btn-ghost" style={{ flex: 1, textAlign: 'center' }}>
                Sign in
              </Link>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 8 }}>
            {!isFirst && (
              <button
                type="button"
                className="btn btn-secondary"
                style={{ flex: 1 }}
                onClick={() => setPage(page - 1)}
              >
                <ArrowLeft size={15} /> Previous
              </button>
            )}
            <button
              type="button"
              className="btn btn-primary btn-lg"
              style={{ flex: isFirst ? 1 : 1.4 }}
              onClick={() => setPage(page + 1)}
            >
              Next <ArrowRight size={15} />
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
              marginTop: 8,
              background: 'none',
              border: 'none',
              color: '#8A8A8A',
              fontSize: 11,
              cursor: 'pointer',
              padding: 2,
            }}
          >
            Skip intro
          </button>
        )}
      </div>
    </div>
  )
}
