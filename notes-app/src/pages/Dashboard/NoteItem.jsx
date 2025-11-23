import classNames from 'classnames'
import { motion as Motion } from 'framer-motion'

import { Pin, Archive } from '../../icons'

const NoteItem = ({ note, active, onClick }) => (
  <Motion.button
    layout
    onClick={onClick}
    className={classNames(
      'w-full rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-slate-800 dark:bg-slate-900',
      active && 'ring-2 ring-accent'
    )}
  >
    <div className="flex items-start justify-between">
      <h3 className="line-clamp-1 text-sm font-semibold">{note.title || 'Untitled'}</h3>
      <div className="flex gap-1 text-slate-400">
        {note.pinned && <Pin size={16} />}
        {note.archived && <Archive size={16} />}
      </div>
    </div>
    <p className="mt-2 line-clamp-2 text-xs text-slate-500">{note.content || 'Empty'}</p>
    <div className="mt-3 flex flex-wrap gap-2">
      {note.tags?.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-300"
        >
          #{tag}
        </span>
      ))}
    </div>
  </Motion.button>
)

export default NoteItem

