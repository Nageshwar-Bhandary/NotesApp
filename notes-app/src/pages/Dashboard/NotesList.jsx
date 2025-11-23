import { AnimatePresence, motion as Motion } from 'framer-motion'

import NoteItem from './NoteItem'

const NotesList = ({ notes, selectedNoteId, onSelect }) => (
  <div className="space-y-3 overflow-y-auto pr-2">
    <AnimatePresence>
      {notes.map((note) => (
        <Motion.div
          key={note.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
        >
          <NoteItem
            note={note}
            active={note.id === selectedNoteId}
            onClick={() => onSelect(note.id)}
          />
        </Motion.div>
      ))}
    </AnimatePresence>
    {!notes.length && (
      <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-700">
        No notes yet. Create one to get started!
      </div>
    )}
  </div>
)

export default NotesList

