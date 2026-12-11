import Header from './components/Header'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-white/10">
        <Header />
        <main className="grid gap-6 px-6 py-8 sm:px-10 md:grid-cols-2">
          <About />
          <Experience />
          <Education />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
