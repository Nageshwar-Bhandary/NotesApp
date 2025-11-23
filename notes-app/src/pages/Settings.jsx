import { useState } from 'react'

import { useAuth } from './Auth/AuthProvider'
import useTheme from '../hooks/useTheme'
import ConfirmDialog from '../components/ConfirmDialog'
import { useToast } from '../components/Toast'

const Settings = () => {
  const { logout, deleteAccount } = useAuth()
  const { theme, setTheme, toggleTheme } = useTheme()
  const { pushToast } = useToast()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    pushToast({ title: 'Signed out' })
  }

  const handleDelete = async () => {
    await deleteAccount()
    pushToast({ title: 'Account deleted' })
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-16">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold">Settings</h1>
        <p className="text-slate-500">Manage your workspace, theme, and account.</p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-xl font-semibold">Appearance</h2>
        <p className="text-sm text-slate-500">Switch between light and dark mode.</p>
        <div className="mt-4 flex gap-4">
          {['light', 'dark'].map((mode) => (
            <button
              key={mode}
              onClick={() => setTheme(mode)}
              className={`flex-1 rounded-2xl border px-4 py-3 text-sm capitalize transition ${
                theme === mode
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-slate-200 text-slate-500 dark:border-slate-700'
              }`}
            >
              {mode} mode
            </button>
          ))}
          <button onClick={toggleTheme} className="btn-secondary">
            Toggle
          </button>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-xl font-semibold">Account</h2>
        <p className="text-sm text-slate-500">Sign out or delete your account.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button onClick={handleLogout} className="btn-secondary">
            Sign out
          </button>
          <button
            onClick={() => setConfirmOpen(true)}
            className="btn-primary bg-red-600 hover:bg-red-500 focus-visible:outline-red-500"
          >
            Delete account
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        destructive
        title="Delete your account?"
        description="This permanently deletes your user and notes in Firebase."
        confirmLabel="Delete"
      />
    </div>
  )
}

export default Settings

