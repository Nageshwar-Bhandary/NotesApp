import { useCallback, useEffect } from 'react'

import SearchBar from './SearchBar'
import NotesList from './NotesList'
import NoteEditor from './NoteEditor'
import TagPanel from './TagPanel'
import Toolbar from './Toolbar'
import useNotes from '../../hooks/useNotes'
import { useToast } from '../../components/Toast'

const Dashboard = () => {
  const {
    notes,
    selectedNote,
    selectedNoteId,
    setSelectedNoteId,
    filters,
    setFilters,
    resetFilters,
    searchTerm,
    setSearchTerm,
    loading,
    saving,
    error,
    createNewNote,
    persistNote,
    removeNote,
    togglePinned,
    toggleArchive,
    tagCounts,
  } = useNotes()
  const { pushToast } = useToast()

  const startNewNote = useCallback(async () => {
    const id = await createNewNote({
      title: 'New note',
      content: '',
    })
    if (id) {
      pushToast({ title: 'Note created', description: 'Start typing to edit.' })
    }
  }, [createNewNote, pushToast])

  useEffect(() => {
    const handler = (event) => {
      if (event.key.toLowerCase() === 'n' && !['INPUT', 'TEXTAREA'].includes(event.target.tagName)) {
        event.preventDefault()
        startNewNote()
      }

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's') {
        event.preventDefault()
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [startNewNote])

  useEffect(() => {
    if (error) {
      pushToast({ title: 'Sync issue', description: error, type: 'error' })
    }
  }, [error, pushToast])

  return (
    <div className="mx-auto max-w-6xl gap-6 px-4 py-10">
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold">Dashboard</h1>
          <p className="text-slate-500">Capture, search, and organize every note.</p>
        </div>
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <Toolbar
          onNewNote={startNewNote}
          filters={filters}
          setFilters={setFilters}
          resetFilters={resetFilters}
        />
        <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)_360px]">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="mb-3 text-sm font-semibold">Notes</p>
            {loading ? (
              <p className="text-sm text-slate-500">Loading...</p>
            ) : (
              <NotesList
                notes={notes}
                selectedNoteId={selectedNoteId}
                onSelect={setSelectedNoteId}
              />
            )}
          </div>

          <NoteEditor
            note={selectedNote}
            saving={saving}
            persistNote={persistNote}
            removeNote={removeNote}
            togglePinned={togglePinned}
            toggleArchive={toggleArchive}
          />

          <div className="space-y-4">
            <TagPanel
              tags={tagCounts}
              activeTag={filters.tag}
              onSelect={(tag) => setFilters((prev) => ({ ...prev, tag }))}
            />
            <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
              <p className="font-semibold text-slate-700 dark:text-slate-200">
                Shortcuts
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <code className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800">
                    N
                  </code>{' '}
                  - New note
                </li>
                <li>
                  <code className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800">
                    ⌘/Ctrl + S
                  </code>{' '}
                  - Save now
                </li>
                <li>
                  <code className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800">
                    ⌘/Ctrl + K
                  </code>{' '}
                  - Focus search
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

