const tile = { border: '1px solid rgba(245,245,240,.14)', borderRadius: '7px', padding: '20px 34px', minWidth: '150px' }
const tileLabel = { fontSize: '12px', letterSpacing: '.2em', color: 'rgba(245,245,240,.45)' }
const tileValue = { fontFamily: "'Anton',sans-serif", fontSize: '40px' }

export default function Resume() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '30px 0', animation: 'ls-rise .4s ease' }}>
      <div style={{ fontFamily: "'Anton',sans-serif", fontSize: 'clamp(40px,7vw,96px)', lineHeight: '.9', color: '#ffcf2b', textShadow: '0 4px 0 rgba(0,0,0,.4)' }}>
        MISSION PASSED
      </div>
      <div style={{ fontSize: '15px', letterSpacing: '.3em', color: 'rgba(245,245,240,.5)', marginTop: '8px' }}>
        RESPECT EARNED · GRAB THE PAYDAY
      </div>

      <div style={{ display: 'flex', gap: '20px', marginTop: '34px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={tile}>
          <div style={tileLabel}>PROJECTS</div>
          <div style={{ ...tileValue, color: '#6fae2f' }}>08</div>
        </div>
        <div style={tile}>
          <div style={tileLabel}>YEARS</div>
          <div style={{ ...tileValue, color: '#21d4d4' }}>04</div>
        </div>
        <div style={tile}>
          <div style={tileLabel}>RESPECT</div>
          <div style={{ ...tileValue, color: '#ffcf2b' }}>100%</div>
        </div>
      </div>

      <a
        href="#"
        style={{
          textDecoration: 'none',
          marginTop: '40px',
          background: '#ffcf2b',
          color: '#0b0b0d',
          fontFamily: "'Anton',sans-serif",
          fontSize: '22px',
          letterSpacing: '.06em',
          padding: '18px 48px',
          borderRadius: '5px',
          boxShadow: '0 8px 0 #b8930f',
        }}
      >
        ↓ DOWNLOAD RÉSUMÉ
      </a>
    </div>
  )
}
