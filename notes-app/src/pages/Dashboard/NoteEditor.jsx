import { useEffect, useMemo, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import rehypeSanitize from 'rehype-sanitize'

import TagInput from '../../components/TagInput'
import ConfirmDialog from '../../components/ConfirmDialog'
import useDebounce from '../../utils/useDebounce'
import { Archive, ImageUp, Loader2, Pin, PinOff, Trash2 } from '../../icons'

const NoteEditor = ({
  note,
  saving,
  persistNote,
  removeNote,
  togglePinned,
  toggleArchive,
}) => {
  const [draft, setDraft] = useState(note)
  const [showPreview, setShowPreview] = useState(true)
  const [confirmOpen, setConfirmOpen] = useState(false)

  useEffect(() => {
    setDraft(note)
  }, [note])

  const safeDraft = useMemo(
    () =>
      draft || {
        title: '',
        content: '',
        tags: [],
        attachments: [],
      },
    [draft]
  )

  const hasChanges = useMemo(() => {
    if (!note) return false
    return (
      note.title !== safeDraft.title ||
      note.content !== safeDraft.content ||
      JSON.stringify(note.tags || []) !== JSON.stringify(safeDraft.tags || [])
    )
  }, [note, safeDraft])

  useDebounce(
    () => {
      if (note?.id && hasChanges) {
        persistNote(note.id, {
          title: safeDraft.title,
          content: safeDraft.content,
          tags: safeDraft.tags,
        })
      }
    },
    1500,
    [
      safeDraft.title,
      safeDraft.content,
      JSON.stringify(safeDraft.tags || []),
      note?.id,
      hasChanges,
    ]
  )

  useEffect(() => {
    const handler = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's') {
        event.preventDefault()
        if (note?.id) {
          persistNote(note.id, {
            title: safeDraft.title,
            content: safeDraft.content,
            tags: safeDraft.tags,
            color: safeDraft.color,
          })
        }
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [note?.id, persistNote, safeDraft])

  if (!note) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
        Select a note to begin editing.
      </div>
    )
  }

  return (
      <div className="flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-widest text-slate-500">Editor</p>
          <p className="text-sm text-slate-500">
            {saving ? 'Saving changes…' : hasChanges ? 'Draft saved' : 'Synced'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => togglePinned(note.id, note.pinned)}
          >
            {note.pinned ? <PinOff size={16} /> : <Pin size={16} />}
            {note.pinned ? 'Unpin' : 'Pin'}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => toggleArchive(note.id, note.archived)}
          >
            <Archive size={16} />
            {note.archived ? 'Unarchive' : 'Archive'}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setShowPreview((prev) => !prev)}
          >
            {showPreview ? 'Hide preview' : 'Show preview'}
          </button>
          <button
            type="button"
            className="btn-secondary bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-200"
            onClick={() => setConfirmOpen(true)}
          >
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      </div>

      <input
        value={safeDraft.title}
        onChange={(e) => setDraft((prev) => ({ ...prev, title: e.target.value }))}
        placeholder="Note title"
        className="w-full border-none bg-transparent text-2xl font-semibold outline-none placeholder:text-slate-400"
      />
      <textarea
        value={safeDraft.content}
        onChange={(e) => setDraft((prev) => ({ ...prev, content: e.target.value }))}
        placeholder="Write in Markdown..."
        className="min-h-[200px] flex-1 rounded-2xl border border-slate-200 bg-white/70 p-4 text-sm outline-none focus:border-accent dark:border-slate-800 dark:bg-slate-900/80"
      />

      <TagInput
        value={safeDraft.tags || []}
        onChange={(tags) => setDraft((prev) => ({ ...prev, tags }))}
      />

      <div className="space-y-2">
        <p className="text-sm font-medium text-slate-600">Attachments</p>
        <div className="flex flex-wrap gap-2">
          {note.attachments?.map((file) => (
            <a
              key={file.url}
              href={file.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600 transition hover:border-accent hover:text-accent dark:border-slate-700 dark:text-slate-200"
            >
              <ImageUp size={14} />
              {file.filename}
            </a>
          ))}
          {!note.attachments?.length && (
            <span className="text-xs text-slate-500">No attachments yet.</span>
          )}
        </div>
      </div>

      {showPreview && (
        <div className="rounded-2xl border border-slate-200 bg-white/60 p-4 text-sm dark:border-slate-800 dark:bg-slate-900/80">
          <p className="mb-2 text-xs uppercase tracking-widest text-slate-500">
            Live preview
          </p>
          <ReactMarkdown rehypePlugins={[rehypeSanitize]}>
            {safeDraft.content || '_Nothing to preview yet_'}
          </ReactMarkdown>
        </div>
      )}

      {saving && (
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Loader2 size={16} className="animate-spin" />
          Syncing with Firestore…
        </div>
      )}

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => removeNote(note.id)}
        destructive
        title="Delete note?"
        description="This removes the note from Firestore."
        confirmLabel="Delete"
      />
    </div>
  )
}

export default NoteEditor

