import classNames from 'classnames'
import { useMemo } from 'react'

import { ColorPalette } from '../icons'

const NOTE_COLORS = [
  '#fef08a',
  '#fde68a',
  '#fbcfe8',
  '#bfdbfe',
  '#ddd6fe',
  '#bbf7d0',
  '#fecdd3',
  '#e2e8f0',
]

const ColorPicker = ({ value, onChange }) => {
  const palette = useMemo(() => new Set(NOTE_COLORS), [])

  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
        <ColorPalette size={16} /> Color
      </label>
      <div className="flex flex-wrap gap-2">
        {Array.from(palette).map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => onChange(color)}
            aria-label={`Select ${color}`}
            className={classNames(
              'h-9 w-9 rounded-full border-2 transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
              value === color ? 'border-slate-900 dark:border-white' : 'border-transparent'
            )}
            style={{ backgroundColor: color }}
          />
        ))}
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 w-16 cursor-pointer rounded-md border border-slate-200 bg-transparent p-1 dark:border-slate-700"
        />
      </div>
    </div>
  )
}

export default ColorPicker

