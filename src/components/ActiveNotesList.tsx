import { formatNoteName } from '../utils/midi'

type Props = {
  activeNotes: Set<number>
  noteToVelocity: Map<number, number>
}

export function ActiveNotesList({ activeNotes, noteToVelocity }: Props) {
  if (activeNotes.size === 0) return null

  return (
    <div className="mt-4 flex flex-wrap gap-2 justify-center">
      {Array.from(activeNotes).map((note) => (
        <span
          key={note}
          className="px-3 py-1 rounded bg-amber-500/30 text-amber-200 text-sm font-mono"
        >
          {formatNoteName(note)} ({note}) vel: {noteToVelocity.get(note) ?? 0}
        </span>
      ))}
    </div>
  )
}
