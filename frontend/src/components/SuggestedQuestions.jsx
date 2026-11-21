const QUESTIONS = [
  'Which companies has Chris worked for?',
  'What is Chris studying?',
  'What are Chris’s technical skills?',
  'What did Chris do at Bravo Star?',
]

export default function SuggestedQuestions({ onPick, disabled }) {
  return (
    <div className="flex flex-wrap gap-2">
      {QUESTIONS.map((question) => (
        <button
          key={question}
          type="button"
          disabled={disabled}
          onClick={() => onPick(question)}
          className="rounded-full border border-rose-200 px-3 py-1.5 text-sm text-rose-700 transition hover:bg-rose-50 disabled:opacity-50 dark:border-rose-900 dark:text-rose-300 dark:hover:bg-rose-950"
        >
          {question}
        </button>
      ))}
    </div>
  )
}
