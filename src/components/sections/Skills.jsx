import { skills, tools } from '../../data/content.js'

export default function Skills({ money, skillsShown }) {
  return (
    <div style={{ animation: 'ls-rise .4s ease' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '26px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <div style={{ fontSize: '13px', letterSpacing: '.3em', color: '#ef8b27', marginBottom: '6px' }}>CHARACTER STATS</div>
          <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: 'clamp(34px,5vw,60px)', lineHeight: '.92', textTransform: 'uppercase' }}>Skill Tree</h2>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '11px', letterSpacing: '.2em', color: 'rgba(245,245,240,.4)' }}>TOTAL RESPECT</div>
          <div style={{ fontFamily: "'Anton',sans-serif", fontSize: '30px', color: '#6fae2f' }}>{money}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(360px,1fr))', gap: '14px 40px', maxWidth: '980px' }}>
        {skills.map((k) => (
          <div key={k.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '7px' }}>
              <span style={{ fontSize: '16px', fontWeight: '600', letterSpacing: '.06em' }}>{k.label}</span>
              <span style={{ fontFamily: "'Anton',sans-serif", fontSize: '16px', color: '#ef8b27' }}>{k.value}</span>
            </div>
            <div style={{ height: '12px', background: 'rgba(245,245,240,.1)', borderRadius: '2px', overflow: 'hidden', border: '1px solid rgba(245,245,240,.08)' }}>
              <div
                style={{
                  height: '100%',
                  background: 'repeating-linear-gradient(90deg,#ef8b27 0 8px,#f0a04a 8px 10px)',
                  width: skillsShown ? `${k.value}%` : '0%',
                  transition: 'width 1.1s cubic-bezier(.22,1,.36,1)',
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '34px' }}>
        {tools.map((t) => (
          <span key={t} style={{ fontSize: '14px', letterSpacing: '.08em', padding: '9px 16px', border: '1px solid rgba(245,245,240,.16)', borderRadius: '40px', color: 'rgba(245,245,240,.82)' }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
