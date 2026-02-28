import type { MidiStatus } from '../hooks/useMidi'

type Props = {
  status: MidiStatus
  message: string
  onConnect: () => void
}

export function MidiHeader({ status, message, onConnect }: Props) {
  return (
    <header className="text-center mb-6">
      <h1 className="text-2xl font-semibold mb-2 text-slate-100">MIDI + звук</h1>
      <p className="text-slate-400 max-w-md mx-auto mb-4">{message}</p>

      {(status === 'idle' || status === 'error') && (
        <button
          type="button"
          onClick={onConnect}
          className="px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium transition"
        >
          Підключити MIDI
        </button>
      )}
      {status === 'connecting' && (
        <div className="text-slate-400">Підключення...</div>
      )}
    </header>
  )
}
