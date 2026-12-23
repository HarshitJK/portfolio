import { lazy, Suspense, useMemo, useRef, useState } from 'react'
import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion'
import { Github, Linkedin, ArrowUpRight, Plus, FileText, Search, X, Award, GraduationCap, Trophy } from 'lucide-react'
import { roles, notes, social, examples, type Project } from '../data/profile'
import { useVisible } from '../hooks/useVisible'
import type { Theme } from '../themes/useTheme'
import { Boundary, Download } from '../components/Common'
import { webgl } from '../utils/webgl'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import LogoLoop from '../components/reactbits/LogoLoop'
import { AtmosphericEffect, ElectricProject, Glare, HolographicAccent, ThemeText } from '../components/reactbits/Effects'

const technologies = {
  sd: [['React', 'react'], ['TypeScript', 'typescript'], ['JavaScript', 'javascript'], ['Node.js', 'nodedotjs'], ['FastAPI', 'fastapi'], ['MongoDB', 'mongodb'], ['PostgreSQL', 'postgresql'], ['Docker', 'docker'], ['Git', 'git'], ['Python', 'python']],
  cyber: [['Wireshark', 'wireshark'], ['Burp Suite', 'burpsuite'], ['Kali Linux', 'kalilinux'], ['Metasploit', 'metasploit'], ['Linux', 'linux'], ['Docker', 'docker'], ['Python', 'python'], ['Cloudflare', 'cloudflare'], ['GitHub', 'github']],
}

function Heading({ text, cyber, recruiter }: { text: string; cyber: boolean; recruiter: boolean }) {
  return <h2>{cyber ? <ThemeText text={text} cyber quiet={recruiter} /> : text}</h2>
}

const Systems = lazy(() => import('../components/Systems'))
function Skills({ profile, cyber, recruiter }: Theme) {
  const reduced = useReducedMotion()
  const { ref, visible } = useVisible(!recruiter)
  const [selected, select] = useState(0)
  const logos = useMemo(() => technologies[cyber ? 'cyber' : 'sd'].map(([title, slug]) => ({
    title, ariaLabel: title, node: <span className="tech-logo"><img src={'/logos/' + slug + '.svg'} alt="" loading="lazy" />{title}</span>,
  })), [cyber])
  const diagram =
    !recruiter &&
    webgl() &&
    !matchMedia('(pointer:coarse), (prefers-reduced-motion:reduce)').matches
  return (
    <section id="skills" className="blockSection skills-section">
      {cyber && <AtmosphericEffect cyber quiet={recruiter} />}
      <div className="wrap split">
        <div>
          <Heading text={cyber ? 'Security skills' : 'Technical skills'} cyber={cyber} recruiter={recruiter} />
          {diagram && (
            <div className="diagram" ref={ref} aria-hidden>
              {visible && (
                <Boundary>
                  <Suspense fallback={null}>
                    <Systems
                      {...{
                        cyber,
                        selected,
                        select,
                        count: profile.skills.length,
                      }}
                    />
                  </Suspense>
                </Boundary>
              )}
            </div>
          )}
        </div>
        <div className="skills">
          {profile.skills.map(([title, list], i) => (
            <button
              key={title}
              onClick={() => select(i)}
              aria-pressed={selected === i}
            >
              <b>{title}</b>
              <span>{list}</span>
              {selected === i && (
                <>
                  <m.i layoutId="line" />
                  <small>{examples[cyber ? 'cyber' : 'sd'][i]}</small>
                </>
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="wrap technology-rail">
        <p className="micro">Tools & technologies</p>
        {recruiter || reduced ? <div className="static-logos">{logos.map(logo => <span key={logo.title}>{logo.node}</span>)}</div> : <LogoLoop logos={logos} speed={34} logoHeight={27} gap={46} fadeOut pauseOnHover ariaLabel="Technology logos" />}
      </div>
    </section>
  )
}
function Projects({ profile, cyber, recruiter }: Theme) {
  const reduced = useReducedMotion()
  const [query, setQuery] = useState('')
  const [technology, setTechnology] = useState('')
  const [selected, setSelected] = useState<Project | null>(null)
  const modal = useRef<HTMLDialogElement>(null)
  const stacks = useMemo(() => [...new Set(profile.projects.flatMap(([, stack]) => stack.split(', ')))].sort(), [profile])
  const filtered = profile.projects.filter(project => (!technology || project[1].split(', ').includes(technology)) && project.join(' ').toLowerCase().includes(query.toLowerCase().trim()))
  return (
    <section id="projects" className="blockSection">
      <div className="wrap">
        <div className="sectionTitle flex justify-between flex-wrap items-center gap-5">
          <Heading text={cyber ? 'Cybersecurity projects' : 'Featured projects'} cyber={cyber} recruiter={recruiter} />
          <a
            className="out"
            href={social.GitHub}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={19} />
            GitHub <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="project-filters">
          <label className="project-search"><Search size={19} /><input type="search" aria-label="Search projects" placeholder="Search projects" value={query} onChange={e => setQuery(e.target.value)} /></label>
          <label className="technology-select"><span>Technology</span><select aria-label="Filter by technology" value={technology} onChange={e => setTechnology(e.target.value)}><option value="">All technologies</option>{stacks.map(stack => <option key={stack}>{stack}</option>)}</select></label>
          <span className="micro results" aria-live="polite">{filtered.length} of {profile.projects.length} projects</span>
          {(query || technology) && <button className="filter-reset" onClick={() => { setQuery(''); setTechnology('') }}>Clear filters</button>}
        </div>
        <div className="projects">
          {filtered.map((project) => {
            const [name, stack, desc, detail] = project
            const card = (
            <ProjectLighting cyber={cyber} quiet={recruiter || !!reduced}>
            <m.details
              key={name + recruiter}
              open={recruiter}
              className="panel"
              initial={
                recruiter ||
                matchMedia('(prefers-reduced-motion:reduce)').matches
                  ? false
                  : { opacity: 0.65, y: 10 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <summary>
                <span className="micro">
                  {cyber ? 'Security' : 'Development'}
                </span>
                <Plus />
                <h3>{name}</h3>
                <p>{desc}</p>
                <div className="chips">
                  {stack.split(', ').map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </summary>
              <p className="detail">{detail}</p>
            </m.details>
            <button className="project-detail-button" onClick={() => {setSelected(project); modal.current?.showModal()}}>View project <ArrowUpRight size={15} /></button>
            </ProjectLighting>)
            return name === 'IGU Sentinel' ? <ElectricProject key={name} enabled={!recruiter}>{card}</ElectricProject> : <div key={name} className="project-frame">{card}</div>
          })}
        </div>
        {!filtered.length && <div className="empty-projects"><p>No projects match these filters.</p><button className="button" onClick={() => {setQuery(''); setTechnology('')}}>Show all projects</button></div>}
        <dialog ref={modal} className="project-modal" aria-label="Project details" onClose={() => setSelected(null)}>
          {selected && <><div className="flex justify-between items-center gap-4"><span className="micro">{cyber ? 'Security project' : 'Development project'}</span><button className="icon" aria-label="Close project details" onClick={() => modal.current?.close()}><X /></button></div><h3>{selected[0]}</h3><p className="lead">{selected[2]}</p><div className="chips">{selected[1].split(', ').map(tech => <span key={tech}>{tech}</span>)}</div><h4>Implementation</h4><p>{selected[3]}</p></>}
        </dialog>
        {cyber && (
          <div className="research split">
            <div>
              <div className="micro">Security research</div>
              <Heading text="Technical writeups" cyber recruiter={recruiter} />
            </div>
            <div>
              {notes.map(([title, text], index) => (
                <details className="note" key={title}>
                  <summary>
                    {title}
                    <Plus />
                  </summary>
                  <div className="writeup-content"><span className="micro">{index === 0 ? 'IGU Sentinel · Passive detection' : 'SOC Shield · Audit trail'}</span><p>{text}</p><h4>{index === 0 ? 'Detection workflow' : 'Access control workflow'}</h4><ol>{(index === 0 ? ['Capture packet and one-way network flow evidence.', 'Apply rules, statistical analysis and machine learning to identify anomalies.', 'Retain supporting evidence with alerts in hash-chained logs.'] : ['Validate the analyst role against the requested resource.', 'Record successful actions and denied requests in the audit trail.', 'Review the incident history alongside asset inventory.']).map(step => <li key={step}>{step}</li>)}</ol></div>
                </details>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
function ProjectLighting({ cyber, quiet, children }: { cyber: boolean; quiet: boolean; children: React.ReactNode }) {
  if (quiet) return <div className="project-spotlight static-spotlight">{children}</div>
  return <SpotlightCard className="project-spotlight" spotlightColor={cyber ? '#27e1a2' : '#e94b46'} intensity={0.23} borderGlow={0.6} grain={0}>{children}</SpotlightCard>
}
function Experience({ cyber, recruiter }: Theme) {
  const [expanded, setExpanded] = useState<string | null>(null)
  return (
    <section id="experience" className="blockSection">
      <div className="wrap">
        <div className="split">
          <Heading text={cyber ? 'Technical leadership' : 'Development experience'} cyber={cyber} recruiter={recruiter} />
          <m.div className="timeline" initial={recruiter ? false : {opacity: .7}} whileInView={{opacity: 1}} viewport={{once: true}}>
            {(cyber ? [...roles].reverse() : roles).map(
              ([date, name, text]) => (
                <article key={name}>
                  <div className="micro">{date}</div>
                  <button className="timeline-toggle" aria-expanded={recruiter || expanded === name} onClick={() => setExpanded(expanded === name ? null : name)}><h3>{name}</h3><Plus size={18} /></button>
                  <strong>Technical Lead</strong>
                  <p className={recruiter || expanded === name ? 'timeline-description expanded' : 'timeline-description'}>{text}</p>
                </article>
              ),
            )}
          </m.div>
        </div>
        <div className="facts">
          <article>
            <GraduationCap className="fact-icon" />
            <h3>Education</h3>
            <p>B.E. Computer Science and Engineering (Cyber Security)</p>
            <p>
              Velammal Engineering College
              <br />
              2024 – 2028 · CGPA 8.00
            </p>
          </article>
          <article>
            <HolographicAccent cyber={cyber} quiet={recruiter} />
            <Trophy className="fact-icon" />
            <h3>{cyber ? 'CTF achievements' : 'Competitions'}</h3>
            {cyber ? (
              <p>
                2nd place · VIT Cyscom CTF
                <br />
                3rd place · VIT CyberQuest CTF
              </p>
            ) : (
              <p>
                1st place · VEC Prompt Craft
                <br />
                Finalist · ECLIPSE 24-Hour Hackathon
                <br />
                Finalist · Odoo × NMIT Bangalore Hackathon ’26
              </p>
            )}
          </article>
          <article>
            <HolographicAccent cyber={cyber} quiet={recruiter} />
            <Award className="fact-icon" />
            <h3>Certifications</h3>
            <p>
              NVIDIA · Introduction to Networking
              <br />
              NPTEL · Data Analytics with Python
              {!cyber && (
                <>
                  <br />
                  Scaler · JavaScript
                </>
              )}
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
function Contact(theme: Theme) {
  const preview = useRef<HTMLDialogElement>(null)
  const [show, set] = useState(false)
  return (
    <section id="contact" className="blockSection">
      <div className="wrap">
        <div className="split">
          <div>
            <Heading text="Get in touch" cyber={theme.cyber} recruiter={theme.recruiter} />
            <p>
              {theme.cyber
                ? 'I’m looking for a junior cybersecurity analyst role.'
                : 'I’m looking for a software engineering internship.'}
            </p>
            <div className="flex gap-6 mt-7">
              <a
                className="out"
                href={social.LinkedIn}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={18} />
                LinkedIn <ArrowUpRight size={17} />
              </a>
              <a
                className="out"
                href={social.GitHub}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={18} />
                GitHub <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <div id="resume">
            <h3>
              {theme.cyber ? 'Cybersecurity' : 'Software development'} resume
            </h3>
            <div className="flex flex-wrap gap-3 mt-6">
              <Glare enabled={!theme.cyber && !theme.recruiter}><button
                className="button primary"
                onClick={() => {
                  set(true)
                  preview.current?.showModal()
                }}
              >
                <FileText size={18} />
                Preview PDF
              </button></Glare>
              <Download {...theme} />
            </div>
          </div>
        </div>
        <dialog
          className="preview"
          aria-label="Resume preview"
          ref={preview}
          onClose={() => set(false)}
        >
          <div className="flex justify-between items-center mb-4">
            <a
              href={theme.pdf}
              className="out"
              target="_blank"
              rel="noreferrer"
            >
              Open PDF <ArrowUpRight />
            </a>
            <button onClick={() => preview.current?.close()}>Close</button>
          </div>
          {show && (
            <img
              src={theme.pdf.replace('.pdf', '.png')}
              alt={theme.profile.pdf + ' preview'}
            />
          )}
          <Download {...theme} />
        </dialog>
        <footer>
          © Harshit JK <span>HOLMES PROTOCOL</span>
        </footer>
      </div>
    </section>
  )
}
export function Portfolio(theme: Theme) {
  return (
    <LazyMotion features={domAnimation}>
      <section id="about" className="blockSection">
        <m.div className="wrap split" initial={theme.recruiter ? false : {opacity: .7}} whileInView={{opacity: 1}} viewport={{once: true}}>
          <Heading text="About me" cyber={theme.cyber} recruiter={theme.recruiter} />
          <p className="lead">{theme.profile.about}</p>
        </m.div>
      </section>
      <Skills key={'skills-' + theme.mode} {...theme} />
      <Projects key={'projects-' + theme.mode} {...theme} />
      <Experience {...theme} />
      <Contact {...theme} />
    </LazyMotion>
  )
}
