import { createRoot } from 'react-dom/client'
import { MotionConfig, useReducedMotion } from 'framer-motion'
import { Hero } from './sections/Hero'
import { Portfolio } from './sections/Portfolio'
import { Header } from './components/Header'
import { Boundary } from './components/Common'
import { useTheme } from './themes/useTheme'
import { usePointer } from './hooks/usePointer'
import './style.css'
function App() {
  const theme = useTheme()
  const reduce = useReducedMotion()
  usePointer(theme.recruiter)
  return (
    <MotionConfig
      reducedMotion={reduce || theme.recruiter ? 'always' : 'never'}
    >
      <a className="skip" href="#about">
        Skip introduction
      </a>
      <Header {...theme} />
      <main>
        <Hero {...theme} />
        <Portfolio {...theme} />
      </main>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')!).render(
  <Boundary
    fallback={
      <a style={{ color: 'white' }} href="https://github.com/HarshitJK">
        View Harshit JK on GitHub
      </a>
    }
  >
    <App />
  </Boundary>,
)
