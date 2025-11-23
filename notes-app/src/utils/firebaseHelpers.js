import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  startAfter,
  updateDoc,
  where,
} from 'firebase/firestore'
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage'

import { db, storage } from '../firebase'

export const NOTES_COLLECTION = 'notes'

const DEFAULT_NOTE = {
  title: '',
  content: '',
  tags: [],
  pinned: false,
  archived: false,
  attachments: [],
  reminderAt: null,
  version: 1,
}

export const createNote = async (userId, noteData = {}) => {
  const payload = {
    ...DEFAULT_NOTE,
    ...noteData,
    userId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }

  const docRef = await addDoc(collection(db, NOTES_COLLECTION), payload)
  return docRef
}

export const updateNote = async (noteId, updates) => {
  const noteRef = doc(db, NOTES_COLLECTION, noteId)
  await updateDoc(noteRef, {
    ...updates,
    updatedAt: serverTimestamp(),
  })
}

export const deleteNote = async (noteId) => {
  await deleteDoc(doc(db, NOTES_COLLECTION, noteId))
}

export const listNotes = async ({
  uid,
  filters = {},
  pageSize = 200,
  cursor = null,
}) => {
  const constraints = [
    where('userId', '==', uid),
    orderBy('updatedAt', 'desc'),
    limit(pageSize),
  ]

  if (filters.archived !== undefined) {
    constraints.push(where('archived', '==', filters.archived))
  }

  if (filters.pinned !== undefined) {
    constraints.push(where('pinned', '==', filters.pinned))
  }

  if (filters.tag) {
    constraints.push(where('tags', 'array-contains', filters.tag))
  }

  if (cursor) {
    constraints.push(startAfter(cursor))
  }

  const snapshot = await getDocs(query(collection(db, NOTES_COLLECTION), ...constraints))

  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
}

export const uploadAttachment = async (userId, noteId, file) => {
  const storageRef = ref(storage, `${userId}/notes/${noteId}/${file.name}`)
  await uploadBytes(storageRef, file)
  const url = await getDownloadURL(storageRef)
  return {
    url,
    filename: file.name,
    mimeType: file.type,
  }
}

export const getTagCounts = (notes = []) => {
  const counts = notes.reduce((acc, note) => {
    note.tags.forEach((tag) => {
      acc[tag] = (acc[tag] || 0) + 1
    })
    return acc
  }, {})

  return Object.entries(counts)
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
}

