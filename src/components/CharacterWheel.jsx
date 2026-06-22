import { nav } from '../data/content.js'

export default function CharacterWheel({ hovered, setHovered, onSelect, onClose }) {
  const hov = nav.find((n) => n.id === hovered)

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 70,
        background: 'rgba(8,8,10,.78)',
        backdropFilter: 'blur(3px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ position: 'relative', width: '420px', height: '420px', maxWidth: '92vw' }} onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background:
              'conic-gradient(from -120deg,#4d8fc4 0 60deg,#6fae2f 60deg 120deg,#ef8b27 120deg 180deg,#ec1e79 180deg 240deg,#21d4d4 240deg 300deg,#ffcf2b 300deg 360deg)',
            opacity: '.18',
          }}
        />
        <div style={{ position: 'absolute', inset: '48px', borderRadius: '50%', border: '2px dashed rgba(245,245,240,.18)' }} />

        {/* center label reflects the hovered node */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%,-50%)',
            width: '188px',
            height: '188px',
            borderRadius: '50%',
            background: '#0b0b0d',
            border: `2px solid ${hov ? hov.color : '#f5f5f0'}`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '0 18px',
            transition: 'border-color .2s',
          }}
        >
          <div style={{ fontFamily: "'Anton',sans-serif", fontSize: '30px', lineHeight: '.95', color: hov ? hov.color : '#f5f5f0', transition: 'color .2s' }}>
            {hov ? hov.label : 'SWITCH'}
          </div>
          <div style={{ fontSize: '13px', letterSpacing: '.16em', color: 'rgba(245,245,240,.6)', marginTop: '6px' }}>
            {hov ? hov.tag : 'Select a destination'}
          </div>
        </div>

        {/* nodes */}
        {nav.map((n) => (
          <div
            key={n.id}
            onClick={() => onSelect(n.id)}
            onMouseEnter={() => setHovered(n.id)}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: `translate(calc(-50% + ${n.tx}px), calc(-50% + ${n.ty}px))`,
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span
              style={{
                width: '62px',
                height: '62px',
                borderRadius: '50%',
                background: n.color,
                border: '3px solid #0b0b0d',
                boxShadow: '0 6px 16px rgba(0,0,0,.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: "'Anton',sans-serif",
                fontSize: '26px',
                color: '#0b0b0d',
              }}
            >
              {n.mono}
            </span>
            <span style={{ fontSize: '12px', fontWeight: '600', letterSpacing: '.12em', background: 'rgba(11,11,13,.7)', padding: '2px 8px', borderRadius: '3px' }}>
              {n.label}
            </span>
          </div>
        ))}

        <div style={{ position: 'absolute', bottom: '-46px', left: 0, right: 0, textAlign: 'center', fontSize: '12px', letterSpacing: '.22em', color: 'rgba(245,245,240,.45)' }}>
          CLICK A CHARACTER · ESC TO CLOSE
        </div>
      </div>
    </div>
  )
}
