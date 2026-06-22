export default function Hud({ money, inMenu, flash, onToggleWheel }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 40, pointerEvents: 'none' }}>
      {/* top right: money + wanted stars + status */}
      <div style={{ position: 'absolute', top: '22px', right: '32px', textAlign: 'right' }}>
        <div style={{ fontFamily: "'Anton',sans-serif", fontSize: '30px', color: '#6fae2f', textShadow: '0 2px 4px rgba(0,0,0,.6)', lineHeight: '1' }}>
          {money}
        </div>
        <div style={{ display: 'flex', gap: '3px', justifyContent: 'flex-end', marginTop: '6px' }}>
          {[0, 0.2, 0.4, 0.6, 0.8].map((delay) => (
            <span key={delay} style={{ color: '#ffcf2b', fontSize: '16px', animation: `ls-star 1.6s ${delay}s infinite` }}>
              ★
            </span>
          ))}
        </div>
        <div style={{ fontSize: '11px', letterSpacing: '.18em', color: 'rgba(245,245,240,.55)', marginTop: '4px' }}>
          AVAILABLE FOR HIRE
        </div>
      </div>

      {/* bottom left: minimap (menu only) */}
      {inMenu && (
        <div
          style={{
            position: 'absolute',
            bottom: '26px',
            left: '30px',
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '3px solid rgba(245,245,240,.85)',
            boxShadow: '0 6px 20px rgba(0,0,0,.6)',
          }}
        >
          <div style={{ position: 'absolute', inset: 0, background: '#1c2a1e' }} />
          <div style={{ position: 'absolute', left: '-20%', top: '30%', width: '140%', height: '14px', background: '#39414a', transform: 'rotate(-12deg)' }} />
          <div style={{ position: 'absolute', left: '40%', top: '-20%', width: '12px', height: '140%', background: '#39414a', transform: 'rotate(8deg)' }} />
          <div style={{ position: 'absolute', left: '-10%', top: '64%', width: '130%', height: '9px', background: '#4a3a16' }} />
          <div style={{ position: 'absolute', left: '48%', top: '18%', width: '42%', height: '6px', background: '#ec1e79', transform: 'rotate(50deg)', transformOrigin: 'left' }} />
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 0,
              height: 0,
              borderLeft: '8px solid transparent',
              borderRight: '8px solid transparent',
              borderBottom: '16px solid #21d4d4',
              transform: 'translate(-50%,-50%)',
            }}
          />
          <div style={{ position: 'absolute', bottom: '8px', left: 0, right: 0, textAlign: 'center', fontSize: '10px', letterSpacing: '.18em', color: 'rgba(245,245,240,.85)', fontWeight: '600' }}>
            LOS SANTOS
          </div>
        </div>
      )}

      {/* switch button bottom right */}
      <div
        onClick={onToggleWheel}
        style={{
          position: 'absolute',
          bottom: '30px',
          right: '32px',
          pointerEvents: 'auto',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          background: 'rgba(11,11,13,.7)',
          border: '1px solid rgba(245,245,240,.25)',
          borderRadius: '40px',
          padding: '10px 18px',
          backdropFilter: 'blur(6px)',
        }}
      >
        <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'conic-gradient(#4d8fc4,#6fae2f,#ef8b27,#ec1e79,#21d4d4,#ffcf2b,#4d8fc4)' }} />
        <span style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '.16em' }}>SWITCH</span>
        <span style={{ fontSize: '11px', border: '1px solid rgba(245,245,240,.3)', borderRadius: '4px', padding: '1px 6px', color: 'rgba(245,245,240,.6)' }}>TAB</span>
      </div>

      {/* street flash on navigation */}
      {flash && (
        <div style={{ position: 'absolute', bottom: '200px', left: '30px', animation: 'ls-flash 1.6s ease forwards' }}>
          <div style={{ background: 'rgba(11,11,13,.6)', borderLeft: '4px solid #ec1e79', padding: '6px 16px', fontFamily: "'Anton',sans-serif", fontSize: '22px', letterSpacing: '.04em' }}>
            {flash}
          </div>
        </div>
      )}
    </div>
  )
}
