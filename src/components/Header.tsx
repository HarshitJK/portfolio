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
const commands = [...links.map(link => link.toLowerCase()), 'resume', 'theme sd', 'theme cyber', 'recruiter', 'help', 'clear']
export function Header({ mode, setMode, recruiter, setRecruiter }: Theme) {
  const [menu, open] = useState(false)
  const [active, setActive] = useState('home')
  const dialog = useRef<HTMLDialogElement>(null)
  const [log, setLog] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const [palette, setPalette] = useState(false)
  const history = useRef<string[]>([])
  const historyIndex = useRef(0)
  const progress = useRef<HTMLDivElement>(null)
  const suggestions = commands.filter(cmd => cmd.startsWith(query.trim().toLowerCase()))
  function showTerminal(asPalette = false) {
    open(false)
    setPalette(asPalette)
    if (!dialog.current?.open) dialog.current?.showModal()
    dialog.current?.querySelector('input')?.focus()
  }
  useEffect(() => {
    function update() {
      let current = 'home'
      document.querySelectorAll<HTMLElement>('main section[id]').forEach((s) => {
        if (s.getBoundingClientRect().top < innerHeight * 0.33) current = s.id
      })
      setActive(
        window.scrollY + innerHeight >= document.body.scrollHeight - 3
          ? 'contact'
          : current,
      )
      const distance = document.documentElement.scrollHeight - innerHeight
      if (progress.current) progress.current.style.transform = 'scaleX(' + (distance > 0 ? scrollY / distance : 0) + ')'
    }
    function close(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (document.querySelector('dialog[open]:not([aria-label="Portfolio terminal"])')) return
        showTerminal(true)
      }
      if (e.key === 'Escape' && menu) {
        open(false)
        document.querySelector<HTMLButtonElement>('.menu')?.focus()
      }
    }
    if (menu) document.querySelector<HTMLAnchorElement>('nav a')?.focus()
    update()
    window.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    window.addEventListener('keydown', close)
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('keydown', close)
      observer.disconnect()
    }
  }, [menu])
  const help =
    commands.join(' · ')
  function run(input: string) {
    const cmd = input.trim().toLowerCase()
    if (!cmd) return
    history.current = [...history.current.slice(-49), cmd]
    historyIndex.current = history.current.length
    setQuery('')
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
    if (cmd === 'recruiter') {
      setRecruiter(!recruiter)
      output = recruiter ? 'Cinematic view enabled' : 'Recruiter view enabled'
    }
    setLog(previous => [...previous.slice(-12), '> ' + cmd, output])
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
              title="Portfolio terminal · Ctrl+K"
              onClick={() => showTerminal()}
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
        <div className="scroll-progress" ref={progress} aria-hidden="true" />
      </header>
      {recruiter && <div className="recruiter-banner"><span>Recruiter view</span><a href="#resume">Resume <ArrowUp size={13} /></a><button onClick={() => setRecruiter(false)}>Return to cinematic view</button></div>}
      {menu && (
        <button
          className="shade"
          aria-label="Close menu"
          onClick={() => open(false)}
        />
      )}
      <dialog aria-label="Portfolio terminal" ref={dialog}>
        <div className="flex justify-between items-center">
          <strong>{palette ? 'Command palette' : 'Portfolio terminal'}</strong>
          <button
            aria-label="Close terminal"
            className="icon"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <p>{palette ? 'Jump to a section or change your view.' : help}</p>
        <div aria-live="polite">
          {log.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
        <form
          className="flex items-center gap-3"
          onSubmit={(e) => {
            e.preventDefault()
            run(query)
          }}
        >
          <span>{mode} &gt;</span>
          <input
            autoComplete="off"
            name="cmd"
            aria-label="Command"
            maxLength={64}
            value={query}
            placeholder="Type a command"
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Tab' && !e.shiftKey && query && suggestions.length && suggestions[0] !== query.trim().toLowerCase()) {
                e.preventDefault()
                setQuery(suggestions[0])
              }
              if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                e.preventDefault()
                historyIndex.current = Math.max(0, Math.min(history.current.length, historyIndex.current + (e.key === 'ArrowUp' ? -1 : 1)))
                setQuery(history.current[historyIndex.current] ?? '')
              }
            }}
          />
          <button>Run</button>
        </form>
        {(palette || query) && <div className="command-suggestions" aria-label="Available commands">{suggestions.map(cmd => <button key={cmd} onClick={() => run(cmd)}>{cmd}<span>Enter</span></button>)}</div>}
        <div className="terminal-keys"><span>↑ ↓ History</span><span>Tab Complete</span><span>Esc Close</span></div>
      </dialog>
      {active !== 'home' && (
        <a className="back icon" aria-label="Back to top" href="#home">
          <ArrowUp />
        </a>
      )}
    </>
  )
}
