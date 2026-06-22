import ImageSlot from './ImageSlot.jsx'
import { art } from '../data/content.js'

export default function LoadingScreen({ progress, loaded, onEnter }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: '#0b0b0d',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', inset: 0 }}>
        <ImageSlot
          src={art.loadingArt[0]}
          placeholder="Drop loading art #1"
          radius={0}
          style={{ position: 'absolute', inset: 0, animation: 'ls-panel 9s infinite' }}
        />
        <ImageSlot
          src={art.loadingArt[1]}
          placeholder="Drop loading art #2"
          radius={0}
          style={{ position: 'absolute', inset: 0, animation: 'ls-panel 9s 4.5s infinite' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg,rgba(11,11,13,.55) 0%,rgba(11,11,13,.15) 40%,rgba(11,11,13,.92) 100%)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: '36px',
          left: '40px',
          fontFamily: "'Anton',sans-serif",
          fontSize: '30px',
          letterSpacing: '.06em',
          color: '#f5f5f0',
        }}
      >
        ET<span style={{ color: '#ec1e79' }}>.</span>
      </div>

      <div style={{ position: 'relative', zIndex: 2, padding: '0 40px 46px 40px' }}>
        <div
          style={{
            fontSize: '13px',
            letterSpacing: '.34em',
            color: 'rgba(245,245,240,.5)',
            marginBottom: '10px',
          }}
        >
          DOPESTAR GAMES
        </div>
        <div
          style={{
            fontFamily: "'Anton',sans-serif",
            fontSize: 'clamp(48px,9vw,128px)',
            lineHeight: '.9',
            color: '#f5f5f0',
            textShadow: '0 6px 30px rgba(0,0,0,.6)',
          }}
        >
          LOS DOPES
          <br />
          <span style={{ color: '#ec1e79' }}>PORTFOLIO</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '30px', maxWidth: '560px' }}>
          <div
            style={{
              width: '26px',
              height: '26px',
              border: '3px solid rgba(245,245,240,.25)',
              borderTopColor: '#21d4d4',
              borderRadius: '50%',
              animation: 'ls-spin .9s linear infinite',
              flex: 'none',
            }}
          />
          <div style={{ flex: '1' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '12px',
                letterSpacing: '.22em',
                color: 'rgba(245,245,240,.6)',
                marginBottom: '8px',
              }}
            >
              <span>LOADING SESSION</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div style={{ height: '6px', background: 'rgba(245,245,240,.12)', borderRadius: '3px', overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg,#21d4d4,#ec1e79)',
                  borderRadius: '3px',
                  width: `${progress}%`,
                  transition: 'width .12s linear',
                }}
              />
            </div>
          </div>
        </div>

        {loaded ? (
          <div
            onClick={onEnter}
            style={{
              marginTop: '30px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '14px',
              animation: 'ls-blink 1.3s infinite',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '34px',
                height: '34px',
                border: '2px solid #f5f5f0',
                borderRadius: '6px',
                fontSize: '15px',
                fontWeight: '600',
              }}
            >
              ↵
            </span>
            <span style={{ fontSize: '18px', fontWeight: '600', letterSpacing: '.28em' }}>
              PRESS ENTER TO START
            </span>
          </div>
        ) : (
          <div style={{ marginTop: '30px', fontSize: '13px', letterSpacing: '.26em', color: 'rgba(245,245,240,.4)' }}>
            PREPARING LOS SANTOS…
          </div>
        )}
      </div>
    </div>
  )
}
