import { useEffect, useState } from 'react'
import Header from './components/Header'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Reviews from './components/Reviews'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

export function preferredThemeForNow(now = new Date()) {
  const hour = now.getHours()
  return hour >= 7 && hour < 21 ? 'light' : 'dark'
}

function App() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    setTheme(preferredThemeForNow())
  }, [])

  useEffect(() => {
    const isDark = theme === 'dark'
    document.body.classList.toggle('dark-mode', isDark)
    document.body.classList.toggle('dark', isDark)
    document.documentElement.classList.toggle('dark', isDark)
  }, [theme])

  function toggleTheme() {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div
      className={`min-h-screen px-4 py-10 transition-colors sm:px-6 lg:py-16 ${
        theme === 'dark' ? 'dark-mode bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-950'
      }`}
    >
      <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-white/10 transition-colors dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-800">
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <main className="grid gap-6 px-6 py-8 sm:px-10 md:grid-cols-2">
          <About />
          <Experience />
          <Education />
          <Reviews />
        </main>
        <Footer />
      </div>
      <ContactForm />
    </div>
  )
}

export default App
