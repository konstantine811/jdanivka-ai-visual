// MPK Mini Play: 25 клавіш C2 (48) — C4 (72)
export const MIDI_MIN = 48
export const MIDI_MAX = 72

export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

/** A4 = 69 = 440 Hz */
export function midiNoteToFreq(note: number): number {
  return 440 * Math.pow(2, (note - 69) / 12)
}

export function formatNoteName(midi: number): string {
  return `${NOTE_NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`
}

const BLACK_OFFSETS = [1, 3, 6, 8, 10] // індекси чорних у 12-нотній октаві

export function isBlackKey(midi: number): boolean {
  return BLACK_OFFSETS.includes(midi % 12)
}

/** Індекс білої клавіші (0–14) перед даною чорною для позиціонування */
export function whiteIndexBeforeBlack(midi: number): number {
  const octaveIndex = Math.floor((midi - MIDI_MIN) / 12)
  const inOctave = midi % 12
  const map: Record<number, number> = { 1: 0, 3: 1, 6: 3, 8: 4, 10: 5 }
  return octaveIndex * 7 + (map[inOctave] ?? 0)
}
