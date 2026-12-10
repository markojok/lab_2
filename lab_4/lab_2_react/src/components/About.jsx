function About() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg md:col-span-2">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-slate-900">
        <span className="h-2 w-2 rounded-full bg-blue-600" />
        Про мене
      </h2>
      <p className="text-slate-600">
        Студент, вчуся на спеціальності «Кібербезпека та захист інформації».
        Цікавлюся веброзробкою, версткою та безпекою вебзастосунків.
      </p>
    </section>
  )
}

export default About
