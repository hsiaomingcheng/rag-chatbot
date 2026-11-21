import { useState } from 'react'

const MAX_LENGTH = 500 // keep in sync with MAX_QUESTION_CHARS in backend/config.py

export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState('')

  const submit = () => {
    const question = value.trim()
    if (!question || disabled) return
    onSend(question)
    setValue('')
  }

  const handleKeyDown = (event) => {
    // Enter sends, Shift+Enter inserts a new line.
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      submit()
    }
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
      className="flex items-end gap-2 border-t border-stone-200 px-4 py-3 dark:border-stone-800"
    >
      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={handleKeyDown}
        maxLength={MAX_LENGTH}
        rows={1}
        placeholder="Ask about Chris..."
        aria-label="Your question"
        className="max-h-32 min-h-[44px] flex-1 resize-none rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/30 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
      />
      <button
        type="submit"
        disabled={disabled || !value.trim()}
        className="h-[44px] rounded-xl bg-rose-600 px-5 text-sm font-medium text-white transition hover:bg-rose-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Send
      </button>
    </form>
  )
}
