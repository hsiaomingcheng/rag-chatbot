const STEPS = [
  'The CV is split into sections and turned into vectors.',
  'Each question is matched to the most relevant sections.',
  'Gemini answers using only those sections.',
]

const TECH = ['React', 'Vite', 'Tailwind', 'FastAPI', 'ChromaDB', 'Gemini', 'Vercel', 'Render']

// Small inline icons (24x24 viewBox) so no icon library is needed.
const ICONS = {
  github: (
    <svg viewBox="0 0 16 16" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm3.5 5.3a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM6 12v6.5h3V12H6zm5 0v6.5h3v-3.4c0-1 .4-1.7 1.3-1.7.8 0 1.2.6 1.2 1.7v3.4h3v-4c0-2.4-1.1-3.7-3-3.7-1.2 0-2 .5-2.5 1.2V12h-3z" />
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
}

const LINKS = [
  { icon: 'globe', label: 'Portfolio website', href: 'https://portfolio.hsiao516.workers.dev' },
  { icon: 'github', label: 'Source code on GitHub', href: 'https://github.com/hsiaomingcheng/rag-chatbot' },
  { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/ming-cheng-hsiao/' },
  { icon: 'email', label: 'chris.hsiao.nz@gmail.com', href: 'mailto:chris.hsiao.nz@gmail.com' },
]

function Section({ title, children }) {
  return (
    <section>
      <h2 className="mb-1.5 text-sm font-semibold text-stone-900 dark:text-stone-100">
        {title}
      </h2>
      {children}
    </section>
  )
}

// Shown only on wide screens (see App.jsx), in the empty space beside the chat window.
export default function ProfileSidebar() {
  return (
    <aside className="hidden w-[352px] shrink-0 space-y-6 self-center overflow-y-auto text-sm text-stone-700 xl:block dark:text-stone-300">
      <div>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 dark:text-stone-100">
          Chris Hsiao
        </h2>
        <p className="mt-2 leading-relaxed">
          Frontend developer moving into full-stack, and exploring AI. Completed a Master of
          Applied Computing at Lincoln University. Holds a New Zealand open work visa.
        </p>
      </div>

      <Section title="About this site">
        <p className="leading-relaxed">
          An AI assistant that answers questions about Chris using his CV: experience, education
          and skills. It only answers from the CV, and says so when the answer is not there.
        </p>
      </Section>

      <Section title="How it works">
        <ol className="list-decimal space-y-1 pl-5 leading-relaxed marker:text-rose-400">
          {STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </Section>

      <Section title="Built with">
        <ul className="flex flex-wrap gap-1.5">
          {TECH.map((name) => (
            <li
              key={name}
              className="rounded-full bg-amber-100/80 px-2.5 py-0.5 text-xs font-medium text-amber-900 dark:bg-amber-400/10 dark:text-amber-200"
            >
              {name}
            </li>
          ))}
        </ul>
      </Section>

      {/* No heading: the icons already say what these are. */}
      <section>
        <ul className="space-y-1.5">
          {LINKS.map(({ icon, label, href }) => (
            <li key={href}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded text-stone-700 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 hover:text-rose-600 dark:text-stone-300 dark:hover:text-rose-300"
              >
                <span className="text-rose-400">{ICONS[icon]}</span>
                <span className="underline decoration-rose-200 underline-offset-4">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  )
}
