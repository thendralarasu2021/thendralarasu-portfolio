export const LINKS = {
  github: 'https://github.com/thendralarasu2021',
  linkedin: 'https://linkedin.com/in/thendral-arasu-s-1b211223a',
  email: 'thenddralkaviya833@gmail.com',
  phone: '+91 9600334052',
  leetcode: 'https://leetcode.com/u/lowkOwoW5m',
}

export type Project = {
  title: string
  tagline: string
  badge?: string
  description: string
  highlights: string[]
  tech: string[]
  live?: string
  code?: string
  video?: string
  gradient: string
  icon: 'lead' | 'study' | 'creators' | 'automation' | 'eye' | 'book'
  featured?: boolean
}

export const PROJECTS: Project[] = [
  {
    title: 'LeadLens - AI Lead Qualifier',
    tagline: 'Turns a list of company websites into ranked, ready-to-call sales leads',
    badge: 'Hiring assignment - Caprae Capital',
    description:
      'Upload company websites as a CSV, describe your ideal customer, and LeadLens scrapes each site, validates emails, removes duplicates and uses Gemini to score every company High / Medium / Low with a reason and a personalised outreach opener.',
    highlights: [
      'Gemini scoring with a strict JSON schema, plus a rule-based fallback when the AI fails',
      'Live streaming results (NDJSON) with 4 concurrent workers',
      'robots.txt-aware scraping, MX email validation and de-duplication',
      '24-hour Supabase cache and HubSpot-ready CSV export',
    ],
    tech: ['Next.js 16', 'TypeScript', 'React 19', 'Tailwind CSS', 'Supabase', 'Gemini API', 'Vercel'],
    live: 'https://ai-lead-qualifier-for-saa-squatch.vercel.app',
    code: 'https://github.com/thendralarasu2021/AI-Lead-Qualifier-for-SaaSquatch',
    video: 'https://drive.google.com/file/d/1-55tsqOJ4t7yv_EdzF2VdMZpKPAYjpKq/view?usp=sharing',
    gradient: 'from-violet-600 via-purple-600 to-fuchsia-600',
    icon: 'lead',
    featured: true,
  },
  {
    title: 'GRT ECE Study Hub - AI Tutor',
    tagline: 'A 24/7 AI tutor for the Anna University R2024 ECE syllabus',
    badge: 'Used by 300+ students',
    description:
      'A live learning platform covering 8 semesters and 40+ subjects. Students ask questions, upload files and get AI-generated notes, with answers grounded in the right subject and unit notes.',
    highlights: [
      'n8n webhook workflows fetch the relevant notes and call Groq / Gemini',
      'PostgreSQL schema for semesters, subjects, units and notes',
      'Fixed a context-window overflow that was cutting off AI answers',
      'Telegram bot on the same backend (in progress)',
    ],
    tech: ['Next.js', 'Supabase', 'PostgreSQL', 'n8n', 'Groq', 'Gemini API', 'Vercel'],
    live: 'https://grt-ece-study-hub.vercel.app',
    gradient: 'from-sky-600 via-blue-600 to-indigo-600',
    icon: 'study',
    featured: true,
  },
  {
    title: 'Game of Creators',
    tagline: 'A creator competition platform with LinkedIn login and a live leaderboard',
    badge: 'Built for Persist Ventures',
    description:
      'Turned a client brief into a live platform where creators join campaigns, submit posts and compete on a weighted leaderboard.',
    highlights: [
      'LinkedIn OAuth 2.0 login via Supabase Auth',
      'Validated metrics-entry flow (the LinkedIn API restricts post metrics)',
      'Weighted SQL scoring engine on indexed tables',
      'Race conditions fixed with idempotent writes; Redis caching',
    ],
    tech: ['Next.js 15', 'TypeScript', 'Supabase', 'PostgreSQL', 'Upstash Redis', 'Tailwind CSS'],
    live: 'https://game-of-creators-new-thendralarasu.vercel.app',
    gradient: 'from-pink-600 via-rose-600 to-orange-500',
    icon: 'creators',
  },
  {
    title: 'Business Automation Suite',
    tagline: 'No-code + AI workflows that run a team’s daily reporting on autopilot',
    badge: 'Screening project - OpsLabs',
    description:
      'A set of automations built for an AI Automation Engineer assignment: daily AI company summaries delivered to Slack, a weekly Slack bot report, and a Python YouTube data scraper.',
    highlights: [
      'Make.com: Airtable -> OpenAI summary -> Google Doc -> Slack, every day',
      'Weekly Slack bot report for the team',
      'Python scraper on the YouTube Data API with retries and de-duplication',
      'Exports to CSV and Google Sheets, with setup documentation',
    ],
    tech: ['Make.com', 'Airtable', 'OpenAI API', 'Slack', 'Python', 'Google Sheets'],
    gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    icon: 'automation',
    featured: true,
  },
  {
    title: 'Glaucoma Detection',
    tagline: 'Deep learning for early glaucoma screening from retinal images',
    badge: 'Final-year project',
    description:
      'A CNN that classifies retinal fundus images to flag possible glaucoma, served through a simple Streamlit app.',
    highlights: [
      'OpenCV preprocessing and data augmentation',
      'Evaluated with precision, recall and F1 on a held-out test set',
      'Streamlit interface for quick predictions',
    ],
    tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Streamlit'],
    gradient: 'from-indigo-600 via-violet-600 to-purple-600',
    icon: 'eye',
  },
  {
    title: 'Multilingual Learning Platform',
    tagline: 'Course content served in multiple languages',
    badge: 'Academic project',
    description:
      'A Flask-based e-learning platform that translates course content on the fly, with a responsive web frontend.',
    highlights: [
      'Flask REST APIs with SQLAlchemy and MySQL',
      'Google Translate API integration',
      'Responsive HTML / CSS / JavaScript frontend',
    ],
    tech: ['Python', 'Flask', 'MySQL', 'Google Translate API', 'JavaScript'],
    gradient: 'from-blue-600 via-cyan-600 to-teal-600',
    icon: 'book',
  },
]

export const SKILLS = [
  {
    title: 'Frontend',
    color: 'from-blue-500 to-cyan-500',
    icon: 'code',
    items: ['React', 'Next.js (App Router)', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5 & CSS3', 'Responsive UI'],
  },
  {
    title: 'Backend & APIs',
    color: 'from-purple-500 to-pink-500',
    icon: 'server',
    items: ['Node.js (Next.js API routes)', 'Python', 'Flask', 'REST APIs', 'OAuth 2.0 / JWT', 'Webhooks & streaming'],
  },
  {
    title: 'AI & Automation',
    color: 'from-fuchsia-500 to-violet-500',
    icon: 'bot',
    items: ['Gemini, OpenAI, Groq APIs', 'Prompt design', 'Structured JSON output', 'Context-window handling', 'n8n', 'Make.com'],
  },
  {
    title: 'Databases',
    color: 'from-amber-500 to-orange-500',
    icon: 'database',
    items: ['PostgreSQL (Supabase)', 'MySQL', 'SQLAlchemy', 'Schema design & indexing', 'Upstash Redis'],
  },
  {
    title: 'Testing & QA',
    color: 'from-emerald-500 to-green-500',
    icon: 'test',
    items: ['Selenium WebDriver', 'PyTest', 'Postman (API testing)', 'Manual & regression testing', 'GitHub Actions CI'],
  },
  {
    title: 'Tools & Workflow',
    color: 'from-rose-500 to-red-500',
    icon: 'wrench',
    items: ['Git & GitHub', 'Vercel', 'Claude Code & Codex', 'GitHub Copilot', 'Docker (basics)', 'Linux CLI'],
  },
]

export const CORE = ['Data Structures & Algorithms', 'OOP', 'DBMS', 'SDLC & Agile', 'HTTP & REST']
