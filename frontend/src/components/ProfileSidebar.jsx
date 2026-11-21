const STEPS = [
  'The CV is split into sections and turned into vectors.',
  'Each question is matched to the most relevant sections.',
  'Gemini answers using only those sections.',
]

const TECH = ['React', 'Vite', 'Tailwind', 'FastAPI', 'ChromaDB', 'Gemini', 'Vercel', 'Render']

const LINKS = [
  { label: 'GitHub (source code)', href: 'https://github.com/hsiaomingcheng/rag-chatbot' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ming-cheng-hsiao/' },
  { label: 'chris.hsiao.nz@gmail.com', href: 'mailto:chris.hsiao.nz@gmail.com' },
]

function Section({ title, children }) {
  return (
    <section>
      <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {title}
      </h2>
      {children}
    </section>
  )
}

// Shown only on wide screens (see App.jsx), in the empty space beside the chat window.
export default function ProfileSidebar() {
  return (
    <aside className="hidden w-[352px] shrink-0 space-y-6 self-center overflow-y-auto text-sm text-slate-700 xl:block dark:text-slate-300">
      <div>
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-base font-semibold text-white">
          CH
        </div>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Chris Hsiao</h2>
        <p className="mt-1 leading-relaxed">
          Frontend developer moving into full-stack, and exploring AI. Master of Applied
          Computing student at Lincoln University.
        </p>
      </div>

      <Section title="About this site">
        <p className="leading-relaxed">
          An AI assistant that answers questions about Chris using his CV: experience, education
          and skills. It only answers from the CV, and says so when the answer is not there.
        </p>
      </Section>

      <Section title="How it works">
        <ol className="list-decimal space-y-1 pl-5 leading-relaxed">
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
              className="rounded-full border border-slate-300 px-2.5 py-0.5 text-xs dark:border-slate-700"
            >
              {name}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Links">
        <ul className="space-y-1">
          {LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="text-indigo-600 underline underline-offset-2 hover:text-indigo-500 dark:text-indigo-400"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </aside>
  )
}
