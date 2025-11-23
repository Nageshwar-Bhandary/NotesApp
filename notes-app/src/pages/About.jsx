const About = () => (
  <div className="mx-auto max-w-4xl space-y-6 px-4 py-16">
    <div className="space-y-3">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">
        About
      </p>
      <h1 className="text-3xl font-semibold">Why another notes app?</h1>
      <p className="text-slate-600 dark:text-slate-300">
        Notes is a Firebase-powered, Google Keep-style workspace that focuses on fast
        capture, delightful interactions, and realtime sync. It is intentionally built
        without complex infrastructure so solo makers can ship faster. Every feature is
        implemented with modern React, Tailwind, and Framer Motion for polish.
      </p>
    </div>
    <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 md:grid-cols-2">
      <div>
        <h2 className="text-xl font-semibold">Tech stack</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <li>Vite + React 19 with Context + hooks</li>
          <li>Tailwind CSS, Framer Motion, and lucide-react icons</li>
          <li>Firebase Auth, Firestore, Storage</li>
          <li>Fuse.js for client-side fuzzy search</li>
        </ul>
      </div>
      <div>
        <h2 className="text-xl font-semibold">Capabilities</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <li>Autosave drafts with debounced Firestore writes</li>
          <li>Tag filtering, pinning, and archiving</li>
          <li>Markdown editor with sanitized preview</li>
          <li>Attachments stored in Firebase Storage</li>
        </ul>
      </div>
    </div>
  </div>
)

export default About

