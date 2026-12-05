import { Link } from 'react-router-dom'
import {
  Mic, Languages, Users, FileText, ArrowRight,
  Globe2, Sparkles, Shield, Zap, Check
} from 'lucide-react'

const FEATURES = [
  {
    icon: Mic,
    title: 'Live Listening',
    desc: 'Capture speech as it happens. See original words and subtitles update in real time.',
  },
  {
    icon: Languages,
    title: 'Real-time translation',
    desc: 'Side-by-side original and translated text so everyone stays in the conversation.',
  },
  {
    icon: Users,
    title: 'Two-way interpreter',
    desc: 'Face-to-face mode for natural back-and-forth across languages — no device pass-around.',
  },
  {
    icon: FileText,
    title: 'AI meeting notes',
    desc: 'Summaries, key points, decisions, and tasks from every session — ready to share.',
  },
]

const STEPS = [
  { n: '1', title: 'Speak or listen', text: 'Start a session from your phone, tablet, or desktop.' },
  { n: '2', title: 'See both languages', text: 'Original speech and live translation appear together.' },
  { n: '3', title: 'Keep the insight', text: 'Save transcripts and get AI notes after the call.' },
]

const USE_CASES = [
  { title: 'International meetings', text: 'Follow every speaker without waiting for a human interpreter.' },
  { title: 'Client calls', text: 'Build trust when language is no longer a barrier.' },
  { title: 'Travel & daily life', text: 'Order, ask, and understand in the moment.' },
  { title: 'Learning & research', text: 'Capture talks and lectures with searchable notes.' },
]

export default function LandingPage() {
  return (
    <div style={{ background: 'var(--color-bg)', color: 'var(--color-text)' }}>
      {/* Hero */}
      <section style={{
        padding: '48px 24px 56px',
        background: 'linear-gradient(180deg, #EFF6FF 0%, #F8FAFC 55%, #FFFFFF 100%)',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 14px', borderRadius: 999,
            background: 'var(--color-primary-soft)',
            color: 'var(--color-primary)',
            fontSize: 13, fontWeight: 600, marginBottom: 20
          }}>
            <Sparkles size={14} />
            One name, many voices, endless connections
          </div>

          <h1 style={{
            fontSize: 'clamp(1.85rem, 5vw, 3rem)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: 'var(--color-deep)',
            lineHeight: 1.15,
            marginBottom: 16
          }}>
            Listen. Translate.{' '}
            <span style={{ color: 'var(--color-primary)' }}>Connect.</span>
          </h1>

          <p style={{
            fontSize: 'clamp(0.95rem, 2.5vw, 1.15rem)',
            color: 'var(--color-text-secondary)',
            maxWidth: 520,
            margin: '0 auto 28px',
            lineHeight: 1.6
          }}>
            Vocira is your AI voice assistant for live speech, real-time translation,
            and smart meeting notes — so language never slows the conversation.
          </p>

          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: 12,
            justifyContent: 'center', marginBottom: 36
          }}>
            <Link to="/onboarding" className="btn btn-primary btn-lg">
              Get started free <ArrowRight size={18} />
            </Link>
            <Link to="/app" className="btn btn-secondary btn-lg">
              Open app demo
            </Link>
          </div>

          {/* Product preview card */}
          <div style={{
            maxWidth: 400,
            margin: '0 auto',
            background: 'linear-gradient(145deg, #1E3A5F 0%, #0F172A 100%)',
            borderRadius: 24,
            padding: '32px 24px',
            boxShadow: '0 20px 50px rgba(15, 23, 42, 0.25)',
            position: 'relative',
            overflow: 'hidden',
            textAlign: 'center'
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(circle at 50% 20%, rgba(37,99,235,0.35), transparent 55%)'
            }} />
            <div style={{ position: 'relative' }}>
              <div style={{
                width: 64, height: 64, borderRadius: '50%',
                background: 'linear-gradient(135deg, #2563EB, #60A5FA)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 14px',
                boxShadow: '0 0 0 10px rgba(37,99,235,0.2)'
              }}>
                <Mic size={26} color="white" />
              </div>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, marginBottom: 4 }}>Live session</p>
              <p style={{ color: 'white', fontWeight: 600, fontSize: 16, marginBottom: 16 }}>Listening…</p>
              <div style={{
                background: 'rgba(255,255,255,0.08)',
                borderRadius: 14,
                padding: '12px 14px',
                textAlign: 'left',
                border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}>EN → ES</div>
                <p style={{ color: 'white', fontSize: 13, marginBottom: 6 }}>We should ship the beta by December.</p>
                <p style={{ color: '#93C5FD', fontSize: 13 }}>Deberíamos lanzar la beta en diciembre.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section style={{
        padding: '20px 24px',
        borderBottom: '1px solid var(--color-border)',
        background: 'white'
      }}>
        <div style={{
          maxWidth: 900,
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 16,
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          {[
            { icon: Zap, label: 'Low-latency live captions' },
            { icon: Globe2, label: 'Multi-language ready' },
            { icon: Shield, label: 'You control your data' },
          ].map(item => (
            <div key={item.label} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              fontSize: 13, color: 'var(--color-text-secondary)', fontWeight: 500
            }}>
              <item.icon size={16} color="var(--color-primary)" />
              {item.label}
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '56px 24px', maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <h2 style={{
            fontSize: 'clamp(1.4rem, 3vw, 1.85rem)',
            fontWeight: 700,
            color: 'var(--color-deep)',
            letterSpacing: '-0.02em',
            marginBottom: 10
          }}>
            Built for real conversations
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', maxWidth: 480, margin: '0 auto', lineHeight: 1.55 }}>
            Everything you need to hear, understand, and act — in the moment and after.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 16
        }}>
          {FEATURES.map(f => (
            <div key={f.title} className="card" style={{ height: '100%' }}>
              <div className="card-body">
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: 'var(--color-primary-softer)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 14
                }}>
                  <f.icon size={20} color="var(--color-primary)" />
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 650, color: 'var(--color-deep)', marginBottom: 8 }}>
                  {f.title}
                </h3>
                <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', lineHeight: 1.55 }}>
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section style={{
        padding: '56px 24px',
        background: 'white',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)'
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <h2 style={{
              fontSize: 'clamp(1.4rem, 3vw, 1.85rem)',
              fontWeight: 700,
              color: 'var(--color-deep)',
              letterSpacing: '-0.02em',
              marginBottom: 10
            }}>
              How Vocira works
            </h2>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Three steps from silence to shared understanding.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 20
          }}>
            {STEPS.map(s => (
              <div key={s.n} style={{ textAlign: 'center', padding: '8px 12px' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: 'var(--color-primary)',
                  color: 'white',
                  fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 14px',
                  fontSize: 15
                }}>
                  {s.n}
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 650, color: 'var(--color-deep)', marginBottom: 6 }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                  {s.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section style={{ padding: '56px 24px', maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <h2 style={{
            fontSize: 'clamp(1.4rem, 3vw, 1.85rem)',
            fontWeight: 700,
            color: 'var(--color-deep)',
            letterSpacing: '-0.02em',
            marginBottom: 10
          }}>
            Where Vocira shines
          </h2>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 12
        }}>
          {USE_CASES.map(u => (
            <div key={u.title} style={{
              padding: '18px 16px',
              borderRadius: 14,
              background: 'white',
              border: '1px solid var(--color-border)',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <Check size={18} color="var(--color-success)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontWeight: 650, fontSize: 14, color: 'var(--color-deep)', marginBottom: 4 }}>
                    {u.title}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.45 }}>
                    {u.text}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{
        padding: '56px 24px',
        background: 'linear-gradient(135deg, #1E3A5F 0%, #0F172A 100%)',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: 520, margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(1.35rem, 3vw, 1.75rem)',
            fontWeight: 700,
            color: 'white',
            letterSpacing: '-0.02em',
            marginBottom: 12
          }}>
            Ready when the conversation starts
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 24, lineHeight: 1.55 }}>
            Try the demo flow now — no account required for this prototype.
          </p>
          <Link to="/onboarding" className="btn btn-primary btn-lg">
            Get started <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '28px 24px',
        background: 'white',
        borderTop: '1px solid var(--color-border)',
        textAlign: 'center'
      }}>
        <div style={{ fontWeight: 700, color: 'var(--color-deep)', marginBottom: 6 }}>Vocira</div>
        <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 12 }}>
          One name, many voices, endless connections.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', fontSize: 13 }}>
          <Link to="/onboarding" style={{ color: 'var(--color-primary)' }}>Get started</Link>
          <Link to="/auth/signin" style={{ color: 'var(--color-text-secondary)' }}>Sign in</Link>
          <Link to="/app" style={{ color: 'var(--color-text-secondary)' }}>App demo</Link>
        </div>
        <p style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 16 }}>
          Prototype · Demo content only · No live AI APIs connected yet
        </p>
      </footer>
    </div>
  )
}
