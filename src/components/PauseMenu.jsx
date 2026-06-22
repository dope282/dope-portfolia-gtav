import { nav } from '../data/content.js'
import About from './sections/About.jsx'
import Projects from './sections/Projects.jsx'
import Skills from './sections/Skills.jsx'
import ExperienceMap from './sections/ExperienceMap.jsx'
import Contact from './sections/Contact.jsx'
import Resume from './sections/Resume.jsx'

export default function PauseMenu({ screen, onNavigate, goHero, money, skillsShown, selectedPin, setSelectedPin }) {
  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', background: '#0c0c0e' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'repeating-linear-gradient(0deg,rgba(255,255,255,.018) 0 1px,transparent 1px 3px)',
          pointerEvents: 'none',
          opacity: '.6',
        }}
      />

      {/* top bar */}
      <div style={{ position: 'relative', zIndex: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '22px 44px 0 44px' }}>
        <div onClick={goHero} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', fontFamily: "'Anton',sans-serif", fontSize: '22px', letterSpacing: '.05em' }}>
          ET<span style={{ color: '#ec1e79' }}>.</span>
          <span style={{ fontFamily: "'Oswald',sans-serif", fontSize: '12px', fontWeight: '400', letterSpacing: '.3em', color: 'rgba(245,245,240,.4)' }}>/ PAUSE MENU</span>
        </div>
      </div>

      {/* tabs */}
      <div style={{ position: 'relative', zIndex: 3, display: 'flex', gap: '6px', padding: '18px 44px', borderBottom: '1px solid rgba(245,245,240,.1)', marginTop: '8px', flexWrap: 'wrap' }}>
        {nav.map((tab) => {
          const active = tab.id === screen
          return (
            <div
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              style={{
                cursor: 'pointer',
                padding: '11px 22px',
                fontSize: '15px',
                fontWeight: '600',
                letterSpacing: '.14em',
                background: active ? '#ec1e79' : 'rgba(245,245,240,.05)',
                color: active ? '#0b0b0d' : 'rgba(245,245,240,.55)',
                clipPath: 'polygon(0 0,100% 0,calc(100% - 10px) 100%,0 100%)',
              }}
            >
              {tab.label}
            </div>
          )
        })}
      </div>

      <div style={{ position: 'relative', zIndex: 2, padding: '38px 44px 90px 44px', minHeight: '60vh' }}>
        {screen === 'about' && <About money={money} />}
        {screen === 'projects' && <Projects />}
        {screen === 'skills' && <Skills money={money} skillsShown={skillsShown} />}
        {screen === 'experience' && <ExperienceMap selectedPin={selectedPin} setSelectedPin={setSelectedPin} />}
        {screen === 'contact' && <Contact />}
        {screen === 'resume' && <Resume />}
      </div>
    </div>
  )
}
