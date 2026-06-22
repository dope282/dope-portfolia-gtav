import ImageSlot from '../ImageSlot.jsx'
import { projects } from '../../data/content.js'

export default function Projects() {
  return (
    <div style={{ animation: 'ls-rise .4s ease' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '26px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <div style={{ fontSize: '13px', letterSpacing: '.3em', color: '#6fae2f', marginBottom: '6px' }}>MISSION BRIEFINGS</div>
          <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: 'clamp(34px,5vw,60px)', lineHeight: '.92', textTransform: 'uppercase' }}>Selected Work</h2>
        </div>
        <div style={{ fontSize: '14px', letterSpacing: '.2em', color: 'rgba(245,245,240,.45)' }}>04 COMPLETED</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '20px' }}>
        {projects.map((p) => (
          <div
            key={p.code}
            style={{
              background: '#131316',
              border: '1px solid rgba(245,245,240,.1)',
              borderRadius: '7px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ position: 'relative', aspectRatio: '16/10' }}>
              <ImageSlot src={p.image} placeholder="Drop project shot" radius={0} />
              <div style={{ position: 'absolute', top: '12px', left: '12px', background: '#6fae2f', color: '#0b0b0d', fontFamily: "'Anton',sans-serif", fontSize: '13px', padding: '4px 10px', letterSpacing: '.05em' }}>
                {p.type}
              </div>
              <div style={{ position: 'absolute', top: '12px', right: '12px', fontFamily: "'Anton',sans-serif", fontSize: '13px', color: 'rgba(245,245,240,.7)' }}>
                {p.code}
              </div>
            </div>

            <div style={{ padding: '18px 18px 20px 18px', flex: '1', display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontFamily: "'Anton',sans-serif", fontSize: '24px', letterSpacing: '.02em', textTransform: 'uppercase' }}>{p.name}</div>
              <div style={{ color: '#6fae2f', fontSize: '14px', letterSpacing: '.16em', marginTop: '4px' }}>{p.stars}</div>
              <p style={{ marginTop: '10px', fontSize: '15px', lineHeight: '1.5', color: 'rgba(245,245,240,.65)', fontWeight: '300', flex: '1' }}>{p.desc}</p>

              <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap', marginTop: '14px' }}>
                {p.tags.map((t) => (
                  <span key={t} style={{ fontSize: '12px', letterSpacing: '.08em', padding: '5px 10px', border: '1px solid rgba(245,245,240,.18)', borderRadius: '3px', color: 'rgba(245,245,240,.8)' }}>
                    {t}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '16px', paddingTop: '14px', borderTop: '1px solid rgba(245,245,240,.1)' }}>
                <div>
                  <div style={{ fontSize: '11px', letterSpacing: '.2em', color: 'rgba(245,245,240,.4)' }}>PAYDAY</div>
                  <div style={{ fontFamily: "'Anton',sans-serif", fontSize: '20px', color: '#6fae2f' }}>{p.payout}</div>
                </div>
                <a href="#" style={{ textDecoration: 'none', color: '#0b0b0d', background: '#f5f5f0', fontWeight: '600', fontSize: '13px', letterSpacing: '.1em', padding: '9px 16px', borderRadius: '4px' }}>
                  REPLAY ▸
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
