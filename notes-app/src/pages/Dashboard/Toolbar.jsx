import classNames from 'classnames'
import { Plus, Filter } from '../../icons'

const views = [
  { id: 'all', label: 'All' },
  { id: 'pinned', label: 'Pinned' },
  { id: 'archived', label: 'Archived' },
]

const Toolbar = ({ onNewNote, filters, setFilters, resetFilters }) => (
  <div className="flex flex-wrap items-center justify-between gap-4">
    <div className="flex items-center gap-2">
      <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
        Filters
      </span>
      <Filter size={14} className="text-slate-400" />
    </div>
    <div className="flex items-center gap-2">
      {views.map((view) => (
        <button
          key={view.id}
          type="button"
          onClick={() => setFilters((prev) => ({ ...prev, view: view.id }))}
          className={classNames(
            'rounded-full px-4 py-2 text-sm transition',
            filters.view === view.id
              ? 'bg-accent text-white'
              : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
          )}
        >
          {view.label}
        </button>
      ))}
      {filters.tag && (
        <button type="button" className="btn-secondary" onClick={resetFilters}>
          Clear tag
        </button>
      )}
      <button type="button" className="btn-primary" onClick={onNewNote}>
        <Plus size={16} className="mr-2" />
        New note (N)
      </button>
    </div>
  </div>
)

export default Toolbar

