import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  where,
} from 'firebase/firestore'

import { db } from '../firebase'
import { createNote, deleteNote, getTagCounts, updateNote } from '../utils/firebaseHelpers'
import { runFuseSearch } from '../utils/fuseSearch'
import { useAuth } from '../pages/Auth/AuthProvider'

const DEFAULT_FILTERS = {
  view: 'all', // all | pinned | archived
  tag: null,
}

const NOTES_LIMIT = 200

const useNotes = () => {
  const { user } = useAuth()
  const [notes, setNotes] = useState([])
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedNoteId, setSelectedNoteId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) return

    setLoading(true)
    setError(null)

    const constraints = [
      where('userId', '==', user.uid),
      orderBy('updatedAt', 'desc'),
      limit(NOTES_LIMIT),
    ]

    if (filters.view === 'archived') {
      constraints.push(where('archived', '==', true))
    } else {
      constraints.push(where('archived', '==', false))
    }

    if (filters.view === 'pinned') {
      constraints.push(where('pinned', '==', true))
    }

    if (filters.tag) {
      constraints.push(where('tags', 'array-contains', filters.tag))
    }

    const q = query(collection(db, 'notes'), ...constraints)
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }))
        setNotes(docs)
        setLoading(false)
      },
      (err) => {
        console.error(err)
        setError('Unable to load notes right now.')
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [user, filters])

  useEffect(() => {
    if (!selectedNoteId && notes.length) {
      setSelectedNoteId(notes[0].id)
    }
  }, [notes, selectedNoteId])

  const selectedNote = useMemo(
    () => notes.find((note) => note.id === selectedNoteId) || null,
    [notes, selectedNoteId]
  )

  const filteredNotes = useMemo(
    () => runFuseSearch(notes, searchTerm),
    [notes, searchTerm]
  )

  const tagCounts = useMemo(() => getTagCounts(notes), [notes])

  const resetFilters = () => setFilters(DEFAULT_FILTERS)

  const createNewNote = useCallback(
    async (overrides = {}) => {
      if (!user) return null
      const docRef = await createNote(user.uid, overrides)
      setSelectedNoteId(docRef.id)
      return docRef.id
    },
    [user]
  )

  const persistNote = useCallback(async (noteId, updates) => {
    if (!noteId) return
    setSaving(true)
    try {
      await updateNote(noteId, updates)
    } finally {
      setSaving(false)
    }
  }, [])

  const removeNote = useCallback(async (noteId) => {
    if (!noteId) return
    await deleteNote(noteId)
    if (noteId === selectedNoteId) {
      setSelectedNoteId(null)
    }
  }, [selectedNoteId])

  const togglePinned = useCallback(
    async (noteId, currentValue) => {
      await persistNote(noteId, { pinned: !currentValue })
    },
    [persistNote]
  )

  const toggleArchive = useCallback(
    async (noteId, currentValue) => {
      await persistNote(noteId, { archived: !currentValue })
    },
    [persistNote]
  )

  return {
    notes: filteredNotes,
    rawNotes: notes,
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
  }
}

export default useNotes

