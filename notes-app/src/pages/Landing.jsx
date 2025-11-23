import { motion as Motion } from 'framer-motion'
import { Link } from 'react-router-dom'

import { Sparkles, Shield, Clock, ImageUp } from '../icons'

const features = [
  {
    title: 'Fast capture',
    description: 'Create and organize notes instantly with keyboard-first flows.',
    icon: Sparkles,
  },
  {
    title: 'Secure sync',
    description: 'Firebase Auth + Firestore keep your data available and protected.',
    icon: Shield,
  },
  {
    title: 'Smart reminders',
    description: 'Tag, pin, archive, and search every note with Fuse.js.',
    icon: Clock,
  },
  {
    title: 'Rich media',
    description: 'Upload attachments, preview Markdown, and stay in flow.',
    icon: ImageUp,
  },
]

const Landing = () => (
  <div className="space-y-24 bg-gradient-to-b from-white via-surface to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
    <section className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pt-16 lg:flex-row lg:items-center">
      <div className="space-y-6 lg:w-1/2">
        <p className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1 text-sm font-semibold text-accent">
          <Sparkles size={16} /> Productive teams ship notes faster
        </p>
        <Motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-semibold leading-tight text-slate-900 dark:text-white md:text-5xl"
        >
          Keep every idea, project, and reminder in one delightful workspace.
        </Motion.h1>
        <p className="text-lg text-slate-600 dark:text-slate-300">
          A Google Keep-inspired experience powered by Firebase. Capture thoughts,
          collaborate with yourself, and never lose the spark again.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link to="/register" className="btn-primary">
            Get started — Free
          </Link>
          <Link to="/dashboard" className="btn-secondary">
            Launch dashboard
          </Link>
        </div>
        <p className="text-sm text-slate-500">
          Email and Google sign-in • Markdown • Autosave • Realtime sync
        </p>
      </div>
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative lg:w-1/2"
      >
        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-2xl shadow-accent/30 dark:border-slate-800 dark:bg-slate-900">
          <div className="rounded-3xl bg-gradient-to-br from-accent/20 via-pink-100 to-purple-100 p-6 dark:from-slate-800 dark:via-slate-900">
            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-100">
              <p className="font-semibold">Today</p>
              <div className="rounded-2xl bg-white/80 p-4 shadow-card dark:bg-slate-900/70">
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  Product Ideas
                </p>
                <p className="mt-2 text-lg font-semibold">
                  Voice to note capture with AI titles
                </p>
                <p className="text-sm text-slate-500">
                  Sync across devices, transcribe audio, summarize, and tag automatically.
                </p>
              </div>
              <div className="rounded-2xl bg-white/80 p-4 shadow-card dark:bg-slate-900/70">
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  Reminders
                </p>
                <ul className="mt-3 space-y-2">
                  <li className="flex items-center gap-2 text-slate-500">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    Ship landing page copy
                  </li>
                  <li className="flex items-center gap-2 text-slate-500">
                    <span className="h-2 w-2 rounded-full bg-pink-400" />
                    Prep onboarding checklist
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Motion.div>
    </section>

    <section className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-2">
      {features.map((feature) => (
        <Motion.div
          key={feature.title}
          whileHover={{ translateY: -4 }}
          className="card"
        >
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-accent/10 p-3 text-accent">
              <feature.icon size={20} />
            </span>
            <h3 className="text-lg font-semibold">{feature.title}</h3>
          </div>
          <p className="mt-3 text-sm text-slate-500">{feature.description}</p>
        </Motion.div>
      ))}
    </section>
  </div>
)

export default Landing

