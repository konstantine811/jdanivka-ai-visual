import {
  MIDI_MIN,
  MIDI_MAX,
  NOTE_NAMES,
  isBlackKey,
  whiteIndexBeforeBlack,
} from '../../utils/midi'

const WHITE_KEY_HEIGHT = 120
const BLACK_KEY_HEIGHT_RATIO = 0.62

type Props = {
  activeNotes: Set<number>
  noteToVelocity: Map<number, number>
}

export function PianoKeys({ activeNotes, noteToVelocity }: Props) {
  const whiteKeys: number[] = []
  const blackKeys: number[] = []
  for (let m = MIDI_MIN; m <= MIDI_MAX; m++) {
    if (isBlackKey(m)) blackKeys.push(m)
    else whiteKeys.push(m)
  }

  return (
    <div
      className="relative w-full"
      style={{
        minWidth: 320,
        maxWidth: 720,
        margin: '0 auto',
      }}
    >
      {/* Білі клавіші — фіксована висота, щоб завжди були видно */}
      <div
        style={{
          display: 'flex',
          borderRadius: '0 0 8px 8px',
          overflow: 'hidden',
          border: '1px solid #475569',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          minHeight: WHITE_KEY_HEIGHT,
        }}
      >
        {whiteKeys.map((midi) => {
          const pressed = activeNotes.has(midi)
          const velocity = noteToVelocity.get(midi) ?? 0
          const intensity = 0.4 + (velocity / 127) * 0.6
          return (
            <div
              key={midi}
              style={{
                flex: 1,
                minWidth: 0,
                height: WHITE_KEY_HEIGHT,
                borderRight: '1px solid #64748b',
                backgroundColor: pressed ? `rgba(251, 191, 36, ${intensity})` : '#f1f5f9',
                boxShadow: pressed ? 'inset 0 -4px 8px rgba(0,0,0,0.2)' : undefined,
              }}
              title={`${NOTE_NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`}
            />
          )
        })}
      </div>

      {/* Чорні клавіші поверх білих */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: WHITE_KEY_HEIGHT * BLACK_KEY_HEIGHT_RATIO,
          pointerEvents: 'none',
        }}
      >
        {blackKeys.map((midi) => {
          const pressed = activeNotes.has(midi)
          const velocity = noteToVelocity.get(midi) ?? 0
          const intensity = 0.5 + (velocity / 127) * 0.5
          const whiteIdx = whiteIndexBeforeBlack(midi)
          const leftPercent = (whiteIdx + 0.5) * (100 / 15) - 2.2
          return (
            <div
              key={midi}
              style={{
                position: 'absolute',
                left: `${leftPercent}%`,
                width: '4.2%',
                height: '100%',
                borderRadius: '0 0 4px 4px',
                border: '1px solid #334155',
                backgroundColor: pressed ? `rgba(251, 191, 36, ${intensity})` : '#1e293b',
                boxShadow: pressed
                  ? 'inset 0 -2px 6px rgba(0,0,0,0.4)'
                  : '0 2px 4px rgba(0,0,0,0.3)',
                pointerEvents: 'auto',
              }}
              title={`${NOTE_NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`}
            />
          )
        })}
      </div>
    </div>
  )
}
