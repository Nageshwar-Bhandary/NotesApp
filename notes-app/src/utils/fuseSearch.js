import Fuse from 'fuse.js'

const options = {
  includeScore: true,
  threshold: 0.35,
  keys: [
    { name: 'title', weight: 0.4 },
    { name: 'content', weight: 0.4 },
    { name: 'tags', weight: 0.2 },
  ],
}

export const runFuseSearch = (notes = [], searchTerm = '') => {
  if (!searchTerm) return notes

  const fuse = new Fuse(notes, options)
  return fuse.search(searchTerm).map((item) => item.item)
}

