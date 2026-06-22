import ImageSlot from './ImageSlot.jsx'
import { themes, art } from '../data/content.js'

export default function Hero({ heroStyle, setHeroStyle, onEnterCity, onViewMissions }) {
  const hs = themes[heroStyle] || themes.neon

  // Active chip inverts to the accent; inactive chips stay muted.
  const chip = (key) =>
    heroStyle === key
      ? {
          bg: hs.accent === '#ffffff' ? '#0b0b0d' : hs.accent,
          color: hs.accent === '#ffffff' ? '#ffffff' : '#0b0b0d',
        }
      : { bg: 'rgba(125,125,125,.12)', color: hs.ink }

  const chips = [
    { key: 'neon', label: 'NEON NIGHT', onClick: () => setHeroStyle('neon') },
    { key: 'popart', label: 'POP ART', onClick: () => setHeroStyle('popart') },
    { key: 'mono', label: 'PAUSE MONO', onClick: () => setHeroStyle('mono') },
  ]

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', background: '#0b0b0d' }}>
      <div style={{ position: 'absolute', inset: 0, background: hs.bg, transition: 'background .5s ease' }} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px)',
          backgroundSize: '64px 64px',
          animation: 'ls-grid 6s linear infinite',
          opacity: '.5',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          padding: '0 6vw',
          flexWrap: 'wrap',
          gap: '40px',
        }}
      >
        <div style={{ flex: '1', minWidth: '300px', maxWidth: '760px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '7px 14px',
              border: `1px solid ${hs.accent}`,
              borderRadius: '40px',
              fontSize: '12px',
              letterSpacing: '.24em',
              color: hs.ink,
              marginBottom: '26px',
            }}
          >
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6fae2f', boxShadow: '0 0 10px #6fae2f' }} />
            ONLINE · AVAILABLE FOR WORK
          </div>
          <div style={{ fontSize: '15px', letterSpacing: '.3em', color: hs.sub, marginBottom: '8px' }}>
            FULLSTACK · 3D ARTIST · DESIGNER
          </div>
          <h1
            style={{
              fontFamily: "'Anton',sans-serif",
              fontSize: 'clamp(54px,10vw,148px)',
              lineHeight: '.86',
              color: hs.ink,
              textTransform: 'uppercase',
            }}
          >
            DOPE
            <br />
            <span style={{ color: hs.accent, WebkitTextStroke: `2px ${hs.ink}` }}>BUBU</span>
          </h1>
          <p style={{ marginTop: '24px', maxWidth: '480px', fontSize: '18px', lineHeight: '1.5', color: hs.sub, fontWeight: '300' }}>
            I build immersive web products end-to-end — from real-time backends to browser 3D and the
            pixels in between. Welcome to my city.
          </p>

          <div style={{ display: 'flex', gap: '14px', marginTop: '34px', flexWrap: 'wrap' }}>
            <div
              onClick={onEnterCity}
              style={{
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                background: hs.accent,
                color: '#0b0b0d',
                padding: '15px 26px',
                fontWeight: '600',
                fontSize: '15px',
                letterSpacing: '.12em',
                borderRadius: '4px',
              }}
            >
              ENTER THE CITY{' ET'}
              <span style={{ opacity: '.65', fontSize: '12px', border: '1px solid rgba(0,0,0,.35)', borderRadius: '4px', padding: '2px 7px' }}>
                TAB
              </span>
            </div>
            <div
              onClick={onViewMissions}
              style={{
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                border: `1px solid ${hs.sub}`,
                color: hs.ink,
                padding: '15px 26px',
                fontWeight: '500',
                fontSize: '15px',
                letterSpacing: '.12em',
                borderRadius: '4px',
              }}
            >
              VIEW MISSIONS
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '46px', alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '11px', letterSpacing: '.24em', color: hs.sub }}>VIBE</span>
            {chips.map((c) => {
              const cc = chip(c.key)
              return (
                <div
                  key={c.key}
                  onClick={c.onClick}
                  style={{
                    cursor: 'pointer',
                    padding: '7px 14px',
                    borderRadius: '3px',
                    fontSize: '12px',
                    letterSpacing: '.14em',
                    background: cc.bg,
                    color: cc.color,
                    border: '1px solid rgba(125,125,125,.3)',
                  }}
                >
                  {c.label}
                </div>
              )
            })}
          </div>
        </div>

        <div style={{ flex: 'none', width: 'min(38vw,440px)', minWidth: '260px', alignSelf: 'stretch', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: '100%', aspectRatio: '3/4', maxHeight: '78vh' }}>
            <div style={{ position: 'absolute', inset: '-10px', border: `2px solid ${hs.accent}`, borderRadius: '8px' }} />
            <ImageSlot
              src={art.heroPortrait}
              placeholder="Drop your portrait / character render"
              radius={6}
              style={{ filter: 'saturate(1.05)' }}
            />
            <div
              style={{
                position: 'absolute',
                left: '-10px',
                bottom: '-10px',
                background: hs.accent,
                color: '#0b0b0d',
                fontFamily: "'Anton',sans-serif",
                fontSize: '15px',
                letterSpacing: '.08em',
                padding: '8px 16px',
              }}
            >
              THE OPERATOR
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
