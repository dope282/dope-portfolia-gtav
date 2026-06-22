import { experience } from '../../data/content.js'

export default function ExperienceMap({ selectedPin, setSelectedPin }) {
  const selExp = experience[selectedPin]

  return (
    <div style={{ animation: 'ls-rise .4s ease' }}>
      <div style={{ fontSize: '13px', letterSpacing: '.3em', color: '#ec1e79', marginBottom: '6px' }}>LOCATIONS · CAREER LOG</div>
      <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: 'clamp(34px,5vw,60px)', lineHeight: '.92', textTransform: 'uppercase', marginBottom: '24px' }}>The Map</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr minmax(300px,380px)', gap: '24px', alignItems: 'start' }}>
        {/* stylised Los Santos map */}
        <div style={{ position: 'relative', aspectRatio: '4/3', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(245,245,240,.12)', background: '#0f1418' }}>
          <svg viewBox="0 0 400 300" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            <rect x="0" y="0" width="400" height="300" fill="#0f1418" />
            <polygon points="40,30 360,60 380,250 70,270 20,150" fill="#1c2a1e" />
            <polygon points="200,40 360,60 380,180 250,150" fill="#22331f" />
            <path d="M30 90 L370 130" stroke="#39414a" strokeWidth="6" fill="none" />
            <path d="M120 20 L160 280" stroke="#39414a" strokeWidth="5" fill="none" />
            <path d="M40 200 L380 220" stroke="#39414a" strokeWidth="4" fill="none" />
            <path d="M60 60 L300 250" stroke="#4a3a16" strokeWidth="3" fill="none" />
            <path d="M248,102 L152,156 L104,216 L296,198" stroke="#ec1e79" strokeWidth="2.5" strokeDasharray="7 6" fill="none" />
          </svg>

          {experience.map((pin, i) => (
            <div
              key={pin.num}
              onClick={() => setSelectedPin(i)}
              style={{ position: 'absolute', cursor: 'pointer', left: pin.x, top: pin.y, transform: 'translate(-50%,-100%)', zIndex: 2 }}
            >
              <div
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50% 50% 50% 0',
                  transform: 'rotate(-45deg)',
                  background: i === selectedPin ? '#ffcf2b' : '#ec1e79',
                  border: '2px solid #0b0b0d',
                  boxShadow: '0 4px 10px rgba(0,0,0,.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ transform: 'rotate(45deg)', fontFamily: "'Anton',sans-serif", fontSize: '13px', color: '#0b0b0d' }}>{pin.num}</span>
              </div>
            </div>
          ))}
        </div>

        {/* detail card for the selected location */}
        <div style={{ background: '#131316', border: '1px solid rgba(245,245,240,.12)', borderRadius: '8px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ec1e79' }} />
            <span style={{ fontSize: '13px', letterSpacing: '.2em', color: '#ec1e79' }}>{selExp.year}</span>
          </div>
          <div style={{ fontFamily: "'Anton',sans-serif", fontSize: '28px', lineHeight: '1', textTransform: 'uppercase' }}>{selExp.role}</div>
          <div style={{ fontSize: '16px', color: 'rgba(245,245,240,.6)', marginTop: '6px' }}>{selExp.org}</div>
          <p style={{ marginTop: '14px', fontSize: '15px', lineHeight: '1.55', color: 'rgba(245,245,240,.7)', fontWeight: '300' }}>{selExp.note}</p>

          <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {experience.map((e, i) => (
              <div
                key={e.num}
                onClick={() => setSelectedPin(i)}
                style={{
                  cursor: 'pointer',
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'center',
                  padding: '10px 12px',
                  borderRadius: '5px',
                  background: i === selectedPin ? 'rgba(236,30,121,.14)' : 'transparent',
                  border: `1px solid ${i === selectedPin ? 'rgba(236,30,121,.5)' : 'rgba(245,245,240,.1)'}`,
                }}
              >
                <span style={{ fontFamily: "'Anton',sans-serif", fontSize: '14px', color: i === selectedPin ? '#ffcf2b' : '#ec1e79', width: '18px' }}>{e.num}</span>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '600' }}>{e.role}</div>
                  <div style={{ fontSize: '12px', color: 'rgba(245,245,240,.45)' }}>{e.year}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
