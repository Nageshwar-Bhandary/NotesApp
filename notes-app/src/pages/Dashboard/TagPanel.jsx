import classNames from 'classnames'

const TagPanel = ({ tags, activeTag, onSelect }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
    <div className="flex items-center justify-between">
      <p className="text-sm font-semibold">Tags</p>
      <span className="text-xs text-slate-400">{tags.length} total</span>
    </div>
    <div className="mt-4 flex flex-wrap gap-2">
      {tags.map(({ tag, count }) => (
        <button
          key={tag}
          type="button"
          className={classNames(
            'rounded-full border px-3 py-1 text-xs font-medium transition',
            activeTag === tag
              ? 'border-accent bg-accent/10 text-accent'
              : 'border-slate-200 text-slate-500 hover:border-slate-300 dark:border-slate-700 dark:text-slate-300'
          )}
          onClick={() => onSelect(tag)}
        >
          #{tag} · {count}
        </button>
      ))}
      {!tags.length && <p className="text-xs text-slate-400">No tags yet.</p>}
    </div>
  </div>
)

export default TagPanel

