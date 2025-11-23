const Footer = () => (
  <footer className="border-t border-slate-200 bg-white py-8 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center md:flex-row md:text-left">
      <p>© {new Date().getFullYear()} Notes. Built with Firebase & React.</p>
      <div className="space-x-4">
        <a
          href="https://firebase.google.com/docs"
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent"
        >
          Firebase Docs
        </a>
        <a
          href="https://vercel.com/docs"
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent"
        >
          Deploy
        </a>
        <a
          href="mailto:hello@example.com"
          className="hover:text-accent"
        >
          Contact
        </a>
      </div>
    </div>
  </footer>
)

export default Footer

