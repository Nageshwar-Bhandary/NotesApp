import { useEffect, useRef } from 'react'

import { Search } from '../../icons'

const SearchBar = ({ value, onChange }) => {
  const inputRef = useRef(null)

  useEffect(() => {
    const handler = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        inputRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 shadow-sm dark:border-slate-800">
      <Search size={18} className="text-slate-400" aria-hidden="true" />
      <input
        ref={inputRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search notes (⌘/Ctrl + K)"
        className="flex-1 border-none bg-transparent text-sm outline-none"
      />
    </div>
  )
}

export default SearchBar

