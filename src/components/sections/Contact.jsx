import { contacts } from '../../data/content.js'

export default function Contact() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr minmax(300px,330px)', gap: '48px', alignItems: 'center', animation: 'ls-rise .4s ease' }}>
      <div>
        <div style={{ fontSize: '13px', letterSpacing: '.3em', color: '#21d4d4', marginBottom: '6px' }}>iFRUIT · CONTACT</div>
        <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: 'clamp(38px,6vw,84px)', lineHeight: '.9', textTransform: 'uppercase' }}>
          Got a
          <br />
          job for me?
        </h2>
        <p style={{ marginTop: '20px', maxWidth: '480px', fontSize: '18px', lineHeight: '1.6', color: 'rgba(245,245,240,.7)', fontWeight: '300' }}>
          Pick up the phone. Whether it&apos;s a heist-sized build or a quick consult, I reply fast —
          usually before the cops show up.
        </p>
        <div style={{ display: 'flex', gap: '12px', marginTop: '30px', flexWrap: 'wrap' }}>
          <a href="mailto:jaamaaj26@gmail.com" style={{ textDecoration: 'none', background: '#21d4d4', color: '#0b0b0d', fontWeight: '600', fontSize: '15px', letterSpacing: '.1em', padding: '15px 26px', borderRadius: '4px' }}>
            SEND A MESSAGE
          </a>
          <a href="#" style={{ textDecoration: 'none', border: '1px solid rgba(245,245,240,.3)', color: '#f5f5f0', fontWeight: '500', fontSize: '15px', letterSpacing: '.1em', padding: '15px 26px', borderRadius: '4px' }}>
            DOWNLOAD CV
          </a>
        </div>
      </div>

      {/* iFruit phone */}
      <div style={{ justifySelf: 'center', width: '280px', background: '#1a1a1e', borderRadius: '38px', padding: '14px', border: '2px solid #2a2a2f', boxShadow: '0 30px 60px rgba(0,0,0,.5)' }}>
        <div style={{ background: '#0b0b0d', borderRadius: '26px', overflow: 'hidden', aspectRatio: '9/19', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 22px 8px 22px', fontSize: '13px', fontWeight: '600' }}>
            <span>21:47</span>
            <span style={{ letterSpacing: '.05em' }}>5G ▮▮▮ ◐</span>
          </div>
          <div style={{ textAlign: 'center', padding: '8px 0 18px 0' }}>
            <div style={{ fontFamily: "'Anton',sans-serif", fontSize: '34px' }}>21:47</div>
            <div style={{ fontSize: '12px', letterSpacing: '.2em', color: 'rgba(245,245,240,.5)' }}>SATURDAY, LS</div>
          </div>
          <div style={{ flex: '1', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', padding: '14px 24px', alignContent: 'start' }}>
            {contacts.map((c) => (
              <a key={c.label} href={c.href} style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '7px' }}>
                <span style={{ width: '54px', height: '54px', borderRadius: '15px', background: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Anton',sans-serif", fontSize: '22px', color: '#0b0b0d' }}>
                  {c.icon}
                </span>
                <span style={{ fontSize: '11px', color: 'rgba(245,245,240,.7)', letterSpacing: '.04em' }}>{c.label}</span>
              </a>
            ))}
          </div>
          <div style={{ height: '5px', width: '110px', background: 'rgba(245,245,240,.4)', borderRadius: '3px', margin: '0 auto 12px auto' }} />
        </div>
      </div>
    </div>
  )
}
