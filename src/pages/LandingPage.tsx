import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Mic, Languages, Users, FileText, ArrowRight, ArrowLeft,
  Globe2, Sparkles, Shield, Zap, Check
} from 'lucide-react'

/** Soft illustration matching the Vocira connect art (globe + two people + translation) */
function ConnectIllustration() {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      maxWidth: 340,
      margin: '0 auto 8px',
      aspectRatio: '1.15',
    }}>
      {/* Soft globe */}
      <div style={{
        position: 'absolute',
        left: '50%',
        top: '42%',
        transform: 'translate(-50%, -50%)',
        width: '78%',
        aspectRatio: '1',
        borderRadius: '50%',
        background: 'radial-gradient(circle at 40% 35%, rgba(147,197,253,0.55), rgba(59,130,246,0.12) 55%, transparent 70%)',
        border: '1px solid rgba(147,197,253,0.35)',
        boxShadow: 'inset 0 0 40px rgba(191,219,254,0.4)',
      }} />

      {/* Arc lines */}
      <svg viewBox="0 0 320 280" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden>
        <defs>
          <linearGradient id="arc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path d="M60 150 Q160 70 260 150" fill="none" stroke="url(#arc)" strokeWidth="1.5" strokeDasharray="4 6" />
        <path d="M80 165 Q160 100 240 165" fill="none" stroke="url(#arc)" strokeWidth="1" strokeDasharray="3 5" opacity="0.7" />
        {/* waveform */}
        <g stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" opacity="0.7">
          <line x1="118" y1="148" x2="118" y2="156" />
          <line x1="126" y1="142" x2="126" y2="162" />
          <line x1="134" y1="138" x2="134" y2="166" />
          <line x1="186" y1="138" x2="186" y2="166" />
          <line x1="194" y1="142" x2="194" y2="162" />
          <line x1="202" y1="148" x2="202" y2="156" />
        </g>
      </svg>

      {/* Center translate badge */}
      <div style={{
        position: 'absolute',
        left: '50%',
        top: '48%',
        transform: 'translate(-50%, -50%)',
        width: 52,
        height: 52,
        borderRadius: '50%',
        background: 'linear-gradient(145deg, #EFF6FF, #DBEAFE)',
        border: '2px solid rgba(59,130,246,0.45)',
        boxShadow: '0 0 0 6px rgba(59,130,246,0.12), 0 8px 24px rgba(37,99,235,0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2,
      }}>
        <span style={{ fontSize: 15, fontWeight: 700, color: '#1D4ED8', letterSpacing: '-0.02em' }}>文A</span>
      </div>

      {/* Left person bubble */}
      <div style={{
        position: 'absolute',
        left: 8,
        top: '28%',
        zIndex: 3,
        background: 'white',
        borderRadius: 12,
        padding: '6px 10px',
        boxShadow: '0 4px 14px rgba(37,99,235,0.12)',
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        fontSize: 12,
        fontWeight: 600,
        color: '#1E293B',
        border: '1px solid rgba(226,232,240,0.9)',
      }}>
        <span style={{ fontSize: 14 }}>🇬🇧</span> Hello!
      </div>

      {/* Right person bubble */}
      <div style={{
        position: 'absolute',
        right: 8,
        top: '28%',
        zIndex: 3,
        background: 'white',
        borderRadius: 12,
        padding: '6px 10px',
        boxShadow: '0 4px 14px rgba(37,99,235,0.12)',
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        fontSize: 12,
        fontWeight: 600,
        color: '#1E293B',
        border: '1px solid rgba(226,232,240,0.9)',
      }}>
        <span style={{ fontSize: 14 }}>🇨🇳</span> 你好!
      </div>

      {/* Left figure */}
      <div style={{
        position: 'absolute',
        left: 12,
        bottom: 8,
        width: 88,
        height: 110,
        zIndex: 1,
      }}>
        <svg viewBox="0 0 88 110" width="100%" height="100%" aria-hidden>
          <ellipse cx="44" cy="104" rx="28" ry="6" fill="rgba(147,197,253,0.35)" />
          <path d="M22 108 C22 72 28 58 44 58 C60 58 66 72 66 108 Z" fill="#BFDBFE" />
          <circle cx="44" cy="42" r="18" fill="#BFDBFE" />
          <path d="M30 36 Q44 28 58 36" fill="none" stroke="#93C5FD" strokeWidth="6" strokeLinecap="round" />
          <circle cx="38" cy="44" r="2" fill="#1E3A5F" />
          <circle cx="50" cy="44" r="2" fill="#1E3A5F" />
          <path d="M40 52 Q44 55 48 52" fill="none" stroke="#1E3A5F" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="48" y="70" width="14" height="22" rx="3" fill="#1E3A5F" opacity="0.85" />
        </svg>
      </div>

      {/* Right figure */}
      <div style={{
        position: 'absolute',
        right: 12,
        bottom: 8,
        width: 88,
        height: 110,
        zIndex: 1,
      }}>
        <svg viewBox="0 0 88 110" width="100%" height="100%" aria-hidden>
          <ellipse cx="44" cy="104" rx="28" ry="6" fill="rgba(147,197,253,0.35)" />
          <path d="M22 108 C22 72 28 58 44 58 C60 58 66 72 66 108 Z" fill="#BFDBFE" />
          <circle cx="44" cy="42" r="18" fill="#BFDBFE" />
          <path d="M28 40 Q44 22 60 40" fill="#93C5FD" />
          <circle cx="38" cy="44" r="2" fill="#1E3A5F" />
          <circle cx="50" cy="44" r="2" fill="#1E3A5F" />
          <path d="M40 52 Q44 55 48 52" fill="none" stroke="#1E3A5F" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="26" y="70" width="14" height="22" rx="3" fill="#1E3A5F" opacity="0.85" />
        </svg>
      </div>
    </div>
  )
}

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
    body: 'Vocira is your AI voice assistant for live speech, real-time translation, and smart meeting notes — so language never slows the conversation.',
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
      minHeight: 'calc(100vh - 56px)',
      display: 'flex',
      flexDirection: 'column',
      background: 'linear-gradient(180deg, #E8F2FF 0%, #F0F7FF 40%, #F8FBFF 100%)',
      maxWidth: 480,
      margin: '0 auto',
      width: '100%',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Soft decorative blobs */}
      <div style={{
        position: 'absolute',
        top: -40,
        right: -60,
        width: 200,
        height: 200,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(147,197,253,0.45), transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        bottom: 120,
        left: -80,
        width: 220,
        height: 220,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(191,219,254,0.5), transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Progress dots */}
      <div style={{
        display: 'flex',
        gap: 6,
        justifyContent: 'center',
        padding: '14px 24px 0',
        position: 'relative',
        zIndex: 1,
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
              background: i === page ? '#2563EB' : 'rgba(37, 99, 235, 0.22)',
              cursor: 'pointer',
              transition: 'all 180ms ease',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '12px 22px 8px',
        position: 'relative',
        zIndex: 1,
        minHeight: 0,
        overflow: 'hidden',
      }}>
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: page === 0 ? 'flex-start' : 'center',
          minHeight: 0,
        }}>
          {/* Badge */}
          {page === 0 && (
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              alignSelf: 'center',
              padding: '6px 12px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.75)',
              color: '#2563EB',
              fontSize: 12,
              fontWeight: 600,
              marginBottom: 14,
              marginTop: 8,
              boxShadow: '0 2px 8px rgba(37,99,235,0.08)',
            }}>
              <Sparkles size={13} />
              {current.badge}
            </div>
          )}

          <h1 style={{
            fontSize: page === 0 ? '1.75rem' : '1.5rem',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: '#0F172A',
            lineHeight: 1.15,
            marginBottom: 10,
            textAlign: 'center',
          }}>
            {current.title}
          </h1>

          <p style={{
            fontSize: 13.5,
            color: '#64748B',
            lineHeight: 1.55,
            textAlign: 'center',
            marginBottom: page === 0 ? 6 : 18,
            maxWidth: 340,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}>
            {current.body}
          </p>

          {/* Page 0: illustration + live card */}
          {page === 0 && (
            <>
              <ConnectIllustration />

              <div style={{
                background: 'linear-gradient(160deg, #1E3A5F 0%, #0F172A 100%)',
                borderRadius: 18,
                padding: '18px 16px',
                boxShadow: '0 14px 36px rgba(15, 23, 42, 0.28)',
                textAlign: 'center',
                marginTop: 4,
              }}>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #2563EB, #60A5FA)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 8px',
                  boxShadow: '0 0 0 8px rgba(37,99,235,0.22)',
                }}>
                  <Mic size={20} color="white" />
                </div>
                <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 11, marginBottom: 2 }}>Live session</p>
                <p style={{ color: 'white', fontWeight: 600, fontSize: 14, marginBottom: 10 }}>Listening…</p>
                <div style={{
                  background: 'rgba(255,255,255,0.08)',
                  borderRadius: 12,
                  padding: '10px 12px',
                  textAlign: 'left',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', marginBottom: 4 }}>EN → ZH</div>
                  <p style={{ color: 'white', fontSize: 12, marginBottom: 4, lineHeight: 1.4 }}>
                    We should ship the beta by December.
                  </p>
                  <p style={{ color: '#93C5FD', fontSize: 12, lineHeight: 1.4 }}>
                    我们应该在十二月前发布测试版。
                  </p>
                </div>
              </div>
            </>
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
                  background: 'rgba(255,255,255,0.88)',
                  borderRadius: 14,
                  border: '1px solid rgba(255,255,255,0.95)',
                  boxShadow: '0 4px 14px rgba(37, 99, 235, 0.06)',
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 11,
                    background: f.bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <f.icon size={18} color={f.color} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 650, fontSize: 14, color: '#0F172A' }}>{f.title}</div>
                    <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Trust */}
          {'trust' in current && current.trust && (
            <div style={{ display: 'grid', gap: 10 }}>
              {current.trust.map(t => (
                <div key={t.label} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '13px 14px',
                  background: 'rgba(255,255,255,0.88)',
                  borderRadius: 14,
                  boxShadow: '0 4px 14px rgba(37, 99, 235, 0.06)',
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

      {/* Bottom */}
      <div style={{
        padding: '12px 22px 18px',
        paddingBottom: 'max(18px, env(safe-area-inset-bottom))',
        position: 'relative',
        zIndex: 1,
      }}>
        {isLast ? (
          <div style={{ display: 'grid', gap: 10 }}>
            <button
              type="button"
              className="btn btn-primary btn-lg btn-block"
              onClick={() => navigate('/onboarding')}
              style={{ borderRadius: 999 }}
            >
              Get started <ArrowRight size={18} />
            </button>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" className="btn btn-secondary" style={{ flex: 1, borderRadius: 999 }} onClick={() => setPage(page - 1)}>
                <ArrowLeft size={16} /> Back
              </button>
              <Link to="/auth/signin" className="btn btn-ghost" style={{ flex: 1, textAlign: 'center', borderRadius: 999 }}>
                Sign in
              </Link>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 10 }}>
            {!isFirst && (
              <button
                type="button"
                className="btn btn-secondary"
                style={{ flex: 1, borderRadius: 999 }}
                onClick={() => setPage(page - 1)}
              >
                <ArrowLeft size={16} /> Previous
              </button>
            )}
            <button
              type="button"
              className="btn btn-primary btn-lg"
              style={{ flex: isFirst ? 1 : 1.4, borderRadius: 999 }}
              onClick={() => setPage(page + 1)}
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
              color: '#94A3B8',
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
