// What the small status pill shows for each value from useServerStatus.
const STATUS = {
  checking: { label: 'Connecting', dot: 'bg-stone-400', pulse: true },
  waking: { label: 'Waking up', dot: 'bg-amber-400', pulse: true },
  ready: { label: 'Online', dot: 'bg-emerald-500', pulse: false },
  unavailable: { label: 'Offline', dot: 'bg-rose-500', pulse: false },
}

export default function ChatHeader({ serverStatus }) {
  const status = STATUS[serverStatus] ?? STATUS.checking

  return (
    <header className="flex items-center gap-3 border-b border-stone-200 px-4 py-3 dark:border-stone-800">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-amber-400 to-rose-400 text-sm font-semibold text-white">
        CH
      </div>
      <div className="min-w-0 flex-1">
        <h1 className="font-display text-base font-semibold text-stone-900 dark:text-stone-100">
          Chat with Chris Hsiao
        </h1>
        <p className="truncate text-sm text-stone-500 dark:text-stone-400">
          AI assistant answering from Chris&apos;s CV
        </p>
      </div>
      <div
        className="flex shrink-0 items-center gap-1.5 rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-300"
        role="status"
      >
        <span className="relative flex h-2 w-2">
          {status.pulse && (
            <span className={`absolute inline-flex h-full w-full animate-ping rounded-full motion-reduce:animate-none opacity-75 ${status.dot}`} />
          )}
          <span className={`relative inline-flex h-2 w-2 rounded-full ${status.dot}`} />
        </span>
        {status.label}
      </div>
    </header>
  )
}
