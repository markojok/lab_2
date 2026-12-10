import { useEffect, useState } from 'react'

const FORMSPREE_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/ВАШ_ЕНДПОЙНТ'
const CONTACT_FORM_DELAY_MS = 60000

function ContactModal({ onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-form-title"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 sm:p-8">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 id="contact-form-title" className="text-xl font-bold">
            Форма зворотного зв'язку
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-3 py-1 text-sm font-medium transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            Закрити
          </button>
        </div>

        <form action={FORMSPREE_ENDPOINT} method="POST" className="grid gap-4">
          <label className="grid gap-1 text-sm font-medium">
            Ім’я
            <input
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-950 outline-none focus-visible:ring-2 focus-visible:ring-blue-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              type="text"
              name="name"
              autoComplete="name"
              required
            />
          </label>

          <label className="grid gap-1 text-sm font-medium">
            Email
            <input
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-950 outline-none focus-visible:ring-2 focus-visible:ring-blue-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              type="email"
              name="email"
              autoComplete="email"
              required
            />
          </label>

          <label className="grid gap-1 text-sm font-medium">
            Номер телефону
            <input
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-950 outline-none focus-visible:ring-2 focus-visible:ring-blue-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              type="tel"
              name="phone"
              autoComplete="tel"
              required
            />
          </label>

          <label className="grid gap-1 text-sm font-medium">
            Повідомлення
            <textarea
              className="min-h-32 rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-950 outline-none focus-visible:ring-2 focus-visible:ring-blue-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              name="message"
              required
            />
          </label>

          <button
            type="submit"
            className="rounded-xl bg-blue-600 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
          >
            Надіслати
          </button>
        </form>
      </div>
    </div>
  )
}

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false)
  const [hasBeenClosed, setHasBeenClosed] = useState(false)

  useEffect(() => {
    if (hasBeenClosed) return undefined

    const timer = window.setTimeout(() => {
      setIsOpen(true)
    }, CONTACT_FORM_DELAY_MS)

    return () => window.clearTimeout(timer)
  }, [hasBeenClosed])

  function closeForm() {
    setIsOpen(false)
    setHasBeenClosed(true)
  }

  return <>{isOpen && <ContactModal onClose={closeForm} />}</>
}

export default ContactForm
