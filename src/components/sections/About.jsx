import ImageSlot from '../ImageSlot.jsx'
import { art } from '../../data/content.js'

const stat = { border: '1px solid rgba(245,245,240,.12)', padding: '16px', borderRadius: '5px' }
const statLabel = { fontSize: '12px', letterSpacing: '.2em', color: 'rgba(245,245,240,.45)' }
const statValue = { fontSize: '20px', fontWeight: '600', marginTop: '4px' }

export default function About({ money }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(280px,360px) 1fr',
        gap: '40px',
        animation: 'ls-rise .4s ease',
      }}
    >
      <div style={{ position: 'relative' }}>
        <ImageSlot src={art.aboutPortrait} placeholder="Drop a photo" radius={6} style={{ aspectRatio: '4/5' }} />
        <div
          style={{
            position: 'absolute',
            left: '14px',
            bottom: '14px',
            background: '#4d8fc4',
            color: '#0b0b0d',
            fontFamily: "'Anton',sans-serif",
            padding: '6px 14px',
            fontSize: '14px',
            letterSpacing: '.06em',
          }}
        >
          CHARACTER · DOPE
        </div>
      </div>

      <div>
        <div style={{ fontSize: '13px', letterSpacing: '.3em', color: '#4d8fc4', marginBottom: '8px' }}>BIOGRAPHY</div>
        <h2 style={{ fontFamily: "'Anton',sans-serif", fontSize: 'clamp(34px,5vw,64px)', lineHeight: '.92', textTransform: 'uppercase' }}>
          The full-stack
          <br />
          operator
        </h2>
        <p style={{ marginTop: '20px', maxWidth: '620px', fontSize: '18px', lineHeight: '1.6', color: 'rgba(245,245,240,.75)', fontWeight: '300' }}>
          Part engineer, part artist. I move between deep backend systems, slick front-ends and
          real-time 3D without dropping a frame. I&apos;ve shipped trading terminals, configurators
          and award-shortlisted brand sites — and I sweat the details on every one.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '14px', marginTop: '30px' }}>
          <div style={stat}>
            <div style={statLabel}>BASED IN</div>
            <div style={statValue}>ULAANBAATAR</div>
          </div>
          <div style={stat}>
            <div style={statLabel}>EXPERIENCE</div>
            <div style={statValue}>4+ Years</div>
          </div>
          <div style={stat}>
            <div style={statLabel}>STATUS</div>
            <div style={{ ...statValue, color: '#6fae2f' }}>Available</div>
          </div>
          <div style={stat}>
            <div style={statLabel}>RESPECT</div>
            <div style={{ ...statValue, color: '#6fae2f' }}>{money}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
