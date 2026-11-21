import { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'
import SuggestedQuestions from './SuggestedQuestions'
import TypingIndicator from './TypingIndicator'

// Before the first question, the chat area invites one instead of sitting empty.
function EmptyState({ busy, onPickQuestion }) {
  return (
    <div className="flex min-h-full flex-col justify-center px-2 py-6 sm:px-6">
      <h2 className="max-w-[22ch] font-display text-3xl leading-tight font-semibold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-100">
        Ask anything about Chris&apos;s work, study and skills.
      </h2>
      <p className="mt-3 max-w-prose text-base text-stone-600 dark:text-stone-400">
        Answers come from Chris&apos;s CV only. Pick a question to start, or type your own below.
      </p>
      <div className="mt-6">
        <SuggestedQuestions onPick={onPickQuestion} disabled={busy} />
      </div>
    </div>
  )
}

export default function MessageList({ messages, showTyping, busy, onPickQuestion }) {
  const bottomRef = useRef(null)

  // Keep the newest text in view while the answer streams in.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, showTyping])

  if (messages.length === 0) {
    return (
      <div className="flex-1 overflow-y-auto px-4">
        <EmptyState busy={busy} onPickQuestion={onPickQuestion} />
      </div>
    )
  }

  return (
    <div className="flex-1 space-y-4 overflow-y-auto px-4 py-6">
      {messages.map((message) => (
        <MessageBubble
          key={message.id}
          role={message.role}
          text={message.text}
          isError={message.isError}
        />
      ))}
      {showTyping && <TypingIndicator />}
      <div ref={bottomRef} />
    </div>
  )
}
