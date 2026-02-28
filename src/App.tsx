import { useMidi } from './hooks/useMidi'
import { MidiHeader } from './components/MidiHeader'
import { PianoKeys } from './components/PianoKeys'
import { ActiveNotesList } from './components/ActiveNotesList'

function App() {
  const { status, message, activeNotes, noteToVelocity, connect } = useMidi()

  return (
    <div className="min-h-screen flex flex-col items-center bg-slate-900 text-slate-100 p-6 md:p-8">
      <MidiHeader status={status} message={message} onConnect={connect} />

      {status === 'ready' && (
        <section className="w-full flex flex-col items-center" style={{ minWidth: 0 }}>
          <div className="w-full max-w-3xl px-2">
            <PianoKeys activeNotes={activeNotes} noteToVelocity={noteToVelocity} />
          </div>
          <p className="text-slate-500 text-sm mt-3">MPK Mini Play — 25 клавіш (C2–C4)</p>
          <ActiveNotesList activeNotes={activeNotes} noteToVelocity={noteToVelocity} />
        </section>
      )}
    </div>
  )
}

export default App
