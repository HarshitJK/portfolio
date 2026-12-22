import { lazy, Suspense, useRef, useState } from 'react'
import { LazyMotion, domAnimation, m } from 'framer-motion'
import { Github, Linkedin, ArrowUpRight, Plus, FileText } from 'lucide-react'
import { roles, notes, social, examples } from '../data/profile'
import { useVisible } from '../hooks/useVisible'
import type { Theme } from '../themes/useTheme'
import { Boundary, Download } from '../components/Common'
import { webgl } from '../utils/webgl'

const Systems = lazy(() => import('../components/Systems'))
function Skills({ profile, cyber, recruiter }: Theme) {
  const { ref, visible } = useVisible(!recruiter)
  const [selected, select] = useState(0)
  const diagram =
    !recruiter &&
    webgl() &&
    !matchMedia('(pointer:coarse), (prefers-reduced-motion:reduce)').matches
  return (
    <section id="skills" className="blockSection">
      <div className="wrap split">
        <div>
          <h2>{cyber ? 'Security' : 'Technical'} skills</h2>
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
    </section>
  )
}
function Projects({ profile, cyber, recruiter }: Theme) {
  return (
    <section id="projects" className="blockSection">
      <div className="wrap">
        <div className="sectionTitle flex justify-between flex-wrap items-center gap-5">
          <h2>{cyber ? 'Cybersecurity projects' : 'Featured projects'}</h2>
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
        <div className="projects">
          {profile.projects.map(([name, stack, desc, detail], i) => (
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
                  {cyber ? 'SEC' : 'DEV'} / 0{i + 1}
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
          ))}
        </div>
        {cyber && (
          <div className="research split">
            <div>
              <div className="micro">Security research</div>
              <h2>Technical writeups</h2>
            </div>
            <div>
              {notes.map(([title, text]) => (
                <details className="note" key={title}>
                  <summary>
                    {title}
                    <Plus />
                  </summary>
                  <p>{text}</p>
                </details>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
function Experience({ cyber }: Theme) {
  return (
    <section id="experience" className="blockSection">
      <div className="wrap">
        <div className="split">
          <h2>{cyber ? 'Technical leadership' : 'Development experience'}</h2>
          <div className="timeline">
            {(cyber ? [...roles].reverse() : roles).map(
              ([date, name, text]) => (
                <article key={name}>
                  <div className="micro">{date}</div>
                  <h3>{name}</h3>
                  <strong>Technical Lead</strong>
                  <p>{text}</p>
                </article>
              ),
            )}
          </div>
        </div>
        <div className="facts">
          <article>
            <h3>Education</h3>
            <p>B.E. Computer Science and Engineering (Cyber Security)</p>
            <p>
              Velammal Engineering College
              <br />
              2024 – 2028 · CGPA 8.00
            </p>
          </article>
          <article>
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
            <h2>Get in touch</h2>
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
              <button
                className="button primary"
                onClick={() => {
                  set(true)
                  preview.current?.showModal()
                }}
              >
                <FileText size={18} />
                Preview PDF
              </button>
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
        <div className="wrap split">
          <h2>About me</h2>
          <p className="lead">{theme.profile.about}</p>
        </div>
      </section>
      <Skills key={theme.mode} {...theme} />
      <Projects {...theme} />
      <Experience {...theme} />
      <Contact {...theme} />
    </LazyMotion>
  )
}
