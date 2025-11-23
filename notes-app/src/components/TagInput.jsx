import { useState } from 'react'
import classNames from 'classnames'

import { Tag, X } from '../icons'

const TagInput = ({ value = [], onChange, placeholder = 'Add tag' }) => {
  const [input, setInput] = useState('')

  const addTag = (tag) => {
    const normalized = tag.trim().toLowerCase()
    if (!normalized || value.includes(normalized)) return
    onChange([...value, normalized])
    setInput('')
  }

  const removeTag = (tag) => {
    onChange(value.filter((t) => t !== tag))
  }

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
        Tags
      </label>
      <div
        className={classNames(
          'flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 focus-within:border-accent dark:border-slate-700'
        )}
      >
        <Tag size={16} className="text-slate-400" aria-hidden="true" />
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault()
              addTag(input)
            }
            if (e.key === 'Backspace' && !input && value.length) {
              removeTag(value[value.length - 1])
            }
          }}
          placeholder={placeholder}
          className="flex-1 border-none bg-transparent text-sm outline-none"
        />
        {value.map((tag) => (
          <button
            key={tag}
            type="button"
            className="group inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
            onClick={() => removeTag(tag)}
          >
            #{tag}
            <X size={12} className="text-slate-400 group-hover:text-slate-600" />
          </button>
        ))}
      </div>
    </div>
  )
}

export default TagInput

