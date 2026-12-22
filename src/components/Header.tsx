import { useEffect, useState, useRef } from 'react'
import {
  BriefcaseBusiness,
  CodeXml,
  Shield,
  SquareTerminal,
  Menu,
  X,
  ArrowUp,
} from 'lucide-react'
import type { Theme } from '../themes/useTheme'
const links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact']
export function Header({ mode, setMode, recruiter, setRecruiter }: Theme) {
  const [menu, open] = useState(false)
  const [active, setActive] = useState('home')
  const dialog = useRef<HTMLDialogElement>(null)
  const [log, setLog] = useState<string[]>([])
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main section[id]'),
    )
    function update() {
      let current = 'home'
      sections.forEach((s) => {
        if (s.getBoundingClientRect().top < innerHeight * 0.33) current = s.id
      })
      setActive(
        window.scrollY + innerHeight >= document.body.scrollHeight - 3
          ? 'contact'
          : current,
      )
    }
    function close(e: KeyboardEvent) {
      if (e.key === 'Escape' && menu) {
        open(false)
        document.querySelector<HTMLButtonElement>('.menu')?.focus()
      }
    }
    if (menu) document.querySelector<HTMLAnchorElement>('nav a')?.focus()
    update()
    window.addEventListener('scroll', update)
    window.addEventListener('keydown', close)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('keydown', close)
    }
  }, [menu])
  const help =
    'help · about · skills · projects · experience · resume · contact · theme sd · theme cyber · clear'
  function run(input: string) {
    const cmd = input.trim().toLowerCase()
    if (cmd === 'clear') return setLog([])
    if (
      [
        'about',
        'skills',
        'projects',
        'experience',
        'resume',
        'contact',
        'home',
      ].includes(cmd)
    ) {
      dialog.current?.close()
      location.hash = cmd
      document.getElementById(cmd)?.scrollIntoView()
      return
    }
    let output =
      cmd === 'help' ? help : 'Unknown command. Type help for options.'
    if (cmd === 'theme sd' || cmd === 'theme cyber') {
      setMode(cmd === 'theme sd' ? 'sd' : 'cyber')
      output = 'Switched to ' + cmd.slice(6).toUpperCase()
    }
    setLog([...log.slice(-6), '> ' + cmd, output])
  }
  return (
    <>
      <header>
        <div className="bar flex items-center justify-between">
          <a
            href="#home"
            className="brand flex items-center"
            onClick={() => open(false)}
          >
            <i />
            HOLMES <span>PROTOCOL</span>
          </a>
          <nav
            aria-label="Primary"
            id="navigation"
            className={menu ? 'open' : ''}
          >
            {links.map((label) => (
              <a
                key={label}
                href={'#' + label.toLowerCase()}
                aria-current={
                  active === label.toLowerCase() ? 'location' : undefined
                }
                onClick={() => open(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="tools flex items-center">
            <div
              className="switch flex"
              aria-label="Portfolio mode"
              role="group"
            >
              <button
                aria-pressed={mode === 'sd'}
                onClick={() => setMode('sd')}
              >
                <CodeXml size={16} />
                SD
              </button>
              <button
                aria-pressed={mode === 'cyber'}
                onClick={() => setMode('cyber')}
              >
                <Shield size={14} />
                CYBER
              </button>
            </div>
            <button
              className="icon"
              aria-label="Open terminal"
              title="Portfolio terminal"
              onClick={() => {
                open(false)
                dialog.current?.showModal()
                dialog.current?.querySelector('input')?.focus()
              }}
            >
              <SquareTerminal />
            </button>
            <button
              className="icon"
              aria-label="Recruiter mode"
              title="Recruiter mode · simplified view"
              aria-pressed={recruiter}
              onClick={() => setRecruiter(!recruiter)}
            >
              <BriefcaseBusiness />
            </button>
            <button
              className="icon menu"
              aria-label="Navigation menu"
              aria-expanded={menu}
              aria-controls="navigation"
              onClick={() => open(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      {menu && (
        <button
          className="shade"
          aria-label="Close menu"
          onClick={() => open(false)}
        />
      )}
      <dialog aria-label="Portfolio terminal" ref={dialog}>
        <div className="flex justify-between items-center">
          <strong>Portfolio terminal</strong>
          <button
            aria-label="Close terminal"
            className="icon"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <p>{help}</p>
        <div aria-live="polite">
          {log.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
        <form
          className="flex items-center gap-3"
          onSubmit={(e) => {
            e.preventDefault()
            const field = e.currentTarget.elements.namedItem(
              'cmd',
            ) as HTMLInputElement
            run(field.value)
            field.value = ''
          }}
        >
          <span>{mode} &gt;</span>
          <input
            autoComplete="off"
            name="cmd"
            aria-label="Command"
            maxLength={64}
          />
          <button>Run</button>
        </form>
      </dialog>
      {active !== 'home' && (
        <a className="back icon" aria-label="Back to top" href="#home">
          <ArrowUp />
        </a>
      )}
    </>
  )
}
