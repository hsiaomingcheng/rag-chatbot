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
          className="rounded-full border border-rose-200 bg-white px-3.5 py-2 text-sm text-rose-700 transition hover:border-rose-300 hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 disabled:opacity-50 dark:border-rose-900 dark:bg-transparent dark:text-rose-300 dark:hover:bg-rose-950"
        >
          {question}
        </button>
      ))}
    </div>
  )
}
