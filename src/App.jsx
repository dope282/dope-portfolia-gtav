import { useEffect, useRef, useState } from 'react'
import { nav } from './data/content.js'
import LoadingScreen from './components/LoadingScreen.jsx'
import Hero from './components/Hero.jsx'
import PauseMenu from './components/PauseMenu.jsx'
import Hud from './components/Hud.jsx'
import CharacterWheel from './components/CharacterWheel.jsx'

const MONEY_TARGET = 2750000

export default function App() {
  const [screen, setScreen] = useState('loading')
  const [progress, setProgress] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [wheelOpen, setWheelOpen] = useState(false)
  const [hovered, setHovered] = useState(null)
  const [money, setMoney] = useState(0)
  const [heroStyle, setHeroStyle] = useState('neon')
  const [skillsShown, setSkillsShown] = useState(false)
  const [selectedPin, setSelectedPin] = useState(0)
  const [flash, setFlash] = useState(null)

  const moneyTimer = useRef(null)
  const flashTimer = useRef(null)

  const inMenu = !['loading', 'hero'].includes(screen)

  // ---- loading progress -------------------------------------------------
  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(id)
          return 100
        }
        return Math.min(100, p + (3 + Math.random() * 5))
      })
    }, 90)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (progress >= 100) setLoaded(true)
  }, [progress])

  // ---- count money up once we enter the game ----------------------------
  const animateMoney = () => {
    if (moneyTimer.current) return
    const start = Date.now()
    const dur = 1600
    moneyTimer.current = setInterval(() => {
      const t = Math.min(1, (Date.now() - start) / dur)
      const eased = 1 - Math.pow(1 - t, 3)
      setMoney(Math.round(MONEY_TARGET * eased))
      if (t >= 1) {
        clearInterval(moneyTimer.current)
        moneyTimer.current = null
      }
    }, 30)
  }

  const enterGame = () => {
    setScreen('hero')
    animateMoney()
  }

  const goTo = (id) => {
    const item = nav.find((n) => n.id === id)
    setScreen(id)
    setWheelOpen(false)
    setFlash(item ? item.label : null)
    if (flashTimer.current) clearTimeout(flashTimer.current)
    flashTimer.current = setTimeout(() => setFlash(null), 1600)
  }

  const goHero = () => setScreen('hero')
  const goProjects = () => goTo('projects')
  const toggleWheel = () => {
    if (screen === 'loading') return
    setWheelOpen((w) => !w)
  }

  // replay the skill-bar fill animation each time the SKILLS tab opens
  useEffect(() => {
    if (screen !== 'skills') return
    setSkillsShown(false)
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setSkillsShown(true)))
    return () => cancelAnimationFrame(r)
  }, [screen])

  // ---- keyboard: Enter to start, Tab for the wheel, Esc to close --------
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Enter' && screen === 'loading' && loaded) enterGame()
      else if (e.key === 'Tab') {
        e.preventDefault()
        toggleWheel()
      } else if (e.key === 'Escape') setWheelOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, loaded])

  useEffect(() => {
    return () => {
      clearInterval(moneyTimer.current)
      clearTimeout(flashTimer.current)
    }
  }, [])

  const moneyLabel = '$' + money.toLocaleString('en-US')

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', background: '#0b0b0d', overflow: 'hidden' }}>
      {screen === 'loading' && <LoadingScreen progress={progress} loaded={loaded} onEnter={enterGame} />}

      {screen === 'hero' && (
        <Hero heroStyle={heroStyle} setHeroStyle={setHeroStyle} onEnterCity={toggleWheel} onViewMissions={goProjects} />
      )}

      {inMenu && (
        <PauseMenu
          screen={screen}
          onNavigate={goTo}
          goHero={goHero}
          money={moneyLabel}
          skillsShown={skillsShown}
          selectedPin={selectedPin}
          setSelectedPin={setSelectedPin}
        />
      )}

      {screen !== 'loading' && (
        <Hud money={moneyLabel} inMenu={inMenu} flash={flash} onToggleWheel={toggleWheel} />
      )}

      {wheelOpen && (
        <CharacterWheel hovered={hovered} setHovered={setHovered} onSelect={goTo} onClose={() => setWheelOpen(false)} />
      )}
    </div>
  )
}
