import { useCallback, useRef, useState } from 'react'
import { midiNoteToFreq } from '../utils/midi'

export type MidiStatus = 'idle' | 'connecting' | 'ready' | 'error'

export function useMidi() {
  const [status, setStatus] = useState<MidiStatus>('idle')
  const [message, setMessage] = useState('Натисніть кнопку, щоб підключити MIDI')
  const [activeNotes, setActiveNotes] = useState<Set<number>>(new Set())
  const [noteToVelocity, setNoteToVelocity] = useState<Map<number, number>>(new Map())

  const audioContextRef = useRef<AudioContext | null>(null)
  const oscillatorsRef = useRef<Map<number, { oscillator: OscillatorNode; gain: GainNode }>>(new Map())

  const startSound = useCallback((noteNumber: number) => {
    const ctx = audioContextRef.current
    if (!ctx) return

    const freq = midiNoteToFreq(noteNumber)
    const gain = ctx.createGain()
    gain.gain.value = 0.2

    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = freq
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()

    oscillatorsRef.current.set(noteNumber, { oscillator: osc, gain })
  }, [])

  const stopSound = useCallback((noteNumber: number) => {
    const entry = oscillatorsRef.current.get(noteNumber)
    if (!entry || !audioContextRef.current) return

    const ctx = audioContextRef.current
    entry.gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05)
    entry.oscillator.stop(ctx.currentTime + 0.06)
    oscillatorsRef.current.delete(noteNumber)
  }, [])

  const connect = useCallback(async () => {
    setStatus('connecting')
    setMessage('Запит доступу до MIDI та аудіо...')

    try {
      const ctx = new AudioContext()
      audioContextRef.current = ctx

      if (!navigator.requestMIDIAccess) {
        setStatus('error')
        setMessage('Ваш браузер не підтримує Web MIDI API (потрібен Chrome, Edge або Opera)')
        return
      }

      const midiAccess = await navigator.requestMIDIAccess()
      const inputs = midiAccess.inputs.values()

      let found = false
      for (const input of inputs) {
        found = true
        input.onmidimessage = (event: MIDIMessageEvent) => {
          const data = event.data
          if (!data || data.length < 3) return
          const cmd = data[0]
          const note = data[1]
          const velocity = data[2]
          if (cmd === 0x90 && velocity > 0) {
            setActiveNotes((prev) => new Set(prev).add(note))
            setNoteToVelocity((prev) => new Map(prev).set(note, velocity))
            startSound(note)
          } else if (cmd === 0x80 || (cmd === 0x90 && velocity === 0)) {
            setActiveNotes((prev) => {
              const next = new Set(prev)
              next.delete(note)
              return next
            })
            setNoteToVelocity((prev) => {
              const next = new Map(prev)
              next.delete(note)
              return next
            })
            stopSound(note)
          }
        }
      }

      if (!found) {
        setStatus('ready')
        setMessage('MIDI підключено. Під’єднайте клавіатуру та оновіть сторінку.')
      } else {
        setStatus('ready')
        setMessage('MIDI клавіатура підключена. Натискайте клавіші.')
      }
    } catch (err) {
      setStatus('error')
      setMessage(err instanceof Error ? err.message : 'Не вдалося підключити MIDI')
    }
  }, [startSound, stopSound])

  return {
    status,
    message,
    activeNotes,
    noteToVelocity,
    connect,
  }
}
