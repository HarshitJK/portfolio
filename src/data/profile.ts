export const social = {
  GitHub: 'https://github.com/HarshitJK',
  LinkedIn: 'https://linkedin.com/in/harshit-jk',
}
export type Mode = 'sd' | 'cyber'
export type Project = [
  name: string,
  stack: string,
  summary: string,
  detail: string,
]
export interface Profile {
  role: string
  intro: string
  about: string
  pdf: string
  skills: [string, string][]
  projects: Project[]
}
export const profiles: Record<Mode, Profile> = {
  sd: {
    role: 'Software Developer',
    intro:
      'I build full-stack applications with React, Node.js and FastAPI, from real-time messaging to production analytics.',
    about:
      'I study Computer Science and Engineering with a focus on Cyber Security at Velammal Engineering College. I like working where software meets day-to-day operations, whether that means tracking factory costs or helping a blood donation team coordinate its work.',
    pdf: 'Harshit JK SD Resume.pdf',
    skills: [
      ['Interface', 'React, TypeScript, JavaScript, HTML, CSS'],
      [
        'Services',
        'Node.js, Express, FastAPI, REST APIs, JWT, WebSockets, Socket.IO',
      ],
      ['Data', 'MongoDB, PostgreSQL, MySQL, SQL'],
      ['Infrastructure', 'Git, GitHub, Docker, AWS, Linux, Cloudflare'],
      ['Foundations', 'Python, C++, Data structures, Algorithms, RAG'],
    ],
    projects: [
      [
        'LoomSense',
        'Python, FastAPI, React, MongoDB, WebSockets, Docker',
        'A live view of textile production, from machine telemetry to order margins.',
        'I connected inventory, workforce, quality and buyer records to real-time machine updates. FastAPI endpoints break down wages and rework losses so teams can see where orders lose money.',
      ],
      [
        'LifeConnect',
        'Git, GitHub',
        'A blood donation platform built with the Youth Red Cross development team.',
        'As technical lead, I develop features in separate branches, review changes through pull requests and test fixes on the development branch before merging them into main.',
      ],
      [
        'Dayflow HRMS',
        'React, TypeScript, Express, Node.js, MongoDB, Socket.IO',
        'Employee records, attendance, payroll and manager approvals in one place.',
        'I built REST APIs with JWT authentication, role-based permissions and audit logs. Socket.IO keeps the interface in sync as requests move through approval.',
      ],
      [
        'NoTrace Anonymous Chat',
        'React, Node.js, Express, MongoDB, Socket.IO',
        'Real-time messages with end-to-end encryption and automatic deletion.',
        'I built phone-number-based messaging and protected the API with JWT authentication, rate limits and input validation.',
      ],
      [
        'DriveLegal',
        'Python, FastAPI, React, TypeScript, LLMs',
        'A multilingual assistant for questions about Indian traffic laws and fines.',
        'I combined retrieval-augmented search with location-aware fine calculations and added support for WhatsApp and Android.',
      ],
      [
        'Pattern Ledger',
        'TypeScript, React, Vite, Tailwind CSS, Zustand',
        'A twelve-week study planner for data structures and algorithms.',
        'I added spaced repetition, weekly reviews, progress analytics and reminders. Learners can back up their work in JSON or Excel.',
      ],
    ],
  },
  cyber: {
    role: 'Cybersecurity',
    intro:
      'I build defensive tools for network monitoring, endpoint detection and incident response.',
    about:
      'I study Computer Science and Engineering with a focus on Cyber Security at Velammal Engineering College. As technical lead at Cyventura, I design challenges for controlled CTF environments and help students practice ethical security research.',
    pdf: 'Harshit JK_Cybersecurity Resume.pdf',
    skills: [
      ['Network', 'TCP/IP, DNS, HTTP, TLS, PCAP, Traffic-flow analysis'],
      [
        'Security tools',
        'Wireshark, Burp Suite, Nmap, Kali Linux, Metasploit, SQLMap, Hydra, John the Ripper',
      ],
      ['Systems', 'Linux, Windows, Docker, AWS, Cloudflare, Git, GitHub'],
      ['Programming', 'Python, JavaScript, SQL, C++'],
    ],
    projects: [
      [
        'IGU Sentinel',
        'Python, XGBoost, Isolation Forest, TypeScript, Docker',
        'Passive network monitoring that leaves encrypted payloads private.',
        'I combined rule-based detection, statistics and machine learning to analyze packet captures and one-way flows. Each alert links to supporting evidence in hash-chained logs.',
      ],
      [
        'Lightweight EDR',
        'Python, psutil, Watchdog, Tkinter',
        'A real-time monitor for process behavior and filesystem changes.',
        'I added rules for suspicious behavior and ransomware-like file activity. The monitor supports automated responses, structured logging and a dashboard for reviewing events.',
      ],
      [
        'SOC Shield',
        'Node.js, Express, MySQL, JavaScript, Chart.js',
        'An incident management workspace for security operations teams.',
        'I built analyst workflows for incident reports and asset inventory. SQL-based roles control access, and the audit trail records denied requests alongside analyst activity.',
      ],
    ],
  },
}
export const roles = [
  [
    'Oct 2026 – Present',
    'Youth Red Cross',
    'I develop LifeConnect with the blood donation platform team and test fixes before they reach the main branch.',
  ],
  [
    'Jan 2026 – Present',
    'Cyventura Cybersecurity Club',
    'I lead technical events, maintain the AKIRA CTF platform and design hands-on challenges. I also co-organized AKIRA and AAZHI CTF and conducted technical seminars.',
  ],
]
export const notes = [
  [
    'What can a monitor learn without reading payloads?',
    'In IGU Sentinel, I use packet captures and one-way traffic flows as evidence. A rule can flag a known pattern while a statistical model can highlight an unusual flow. Keeping the evidence with the alert gives an analyst something concrete to review without decrypting the message.',
  ],
  [
    'Why log denied access?',
    'In SOC Shield, roles define what an analyst can do. An audit trail of successful actions alone leaves a gap when someone requests a restricted resource. Recording denials helps reviewers distinguish work that was completed from actions the system blocked.',
  ],
]

export const examples: Record<Mode, string[]> = {
  sd: [
    'Dayflow uses React and TypeScript for employee and manager workflows.',
    'LoomSense streams machine telemetry over WebSockets.',
    'Dayflow stores employee records in MongoDB.',
    'I packaged LoomSense with Docker and use GitHub pull requests on LifeConnect.',
    'Pattern Ledger schedules practice by algorithm pattern.',
  ],
  cyber: [
    'IGU Sentinel analyzes packet captures without decrypting payloads.',
    'I design hands-on challenges for Cyventura’s CTF events.',
    'IGU Sentinel runs in Docker.',
    'I used Python to track process and file activity in Lightweight EDR.',
  ],
}
