import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { cert, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

const __dirname = resolve(fileURLToPath(import.meta.url), '..')

const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT
const seedUid = process.env.SEED_UID

if (!serviceAccountPath || !seedUid) {
  console.error('Missing FIREBASE_SERVICE_ACCOUNT or SEED_UID env variables.')
  process.exit(1)
}

const credentials = JSON.parse(readFileSync(resolve(serviceAccountPath)))

initializeApp({
  credential: cert(credentials),
})

const db = getFirestore()

const demoNotes = [
  {
    title: 'Quarterly Planning Retro',
    content: '- Update OKRs\n- Summarize wins\n- Share highlights with the team',
    tags: ['planning', 'retro'],
    color: '#bfdbfe',
    pinned: true,
    archived: false,
    attachments: [],
    reminderAt: null,
  },
  {
    title: 'Design inspirations for landing page',
    content: 'Collect references from Awwwards, Dribbble, and Lapa Ninja.',
    tags: ['design'],
    color: '#fbcfe8',
    pinned: false,
    archived: false,
    attachments: [],
    reminderAt: null,
  },
]

const run = async () => {
  console.log(`Seeding ${demoNotes.length} notes for user ${seedUid}...`)
  const batch = db.batch()
  demoNotes.forEach((note) => {
    const ref = db.collection('notes').doc()
    batch.set(ref, {
      userId: seedUid,
      createdAt: new Date(),
      updatedAt: new Date(),
      version: 1,
      ...note,
    })
  })
  await batch.commit()
  console.log('Seed complete.')
  process.exit(0)
}

run().catch((error) => {
  console.error(error)
  process.exit(1)
})

