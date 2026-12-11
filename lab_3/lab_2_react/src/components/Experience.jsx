function Experience() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900">
        <span className="h-2 w-2 rounded-full bg-blue-600" />
        Досвід роботи
      </h2>
      <ul className="space-y-4">
        <li className="border-l-2 border-blue-200 pl-4">
          <h3 className="font-semibold text-slate-900">Фріланс-розробник</h3>
          <p className="mt-1 text-sm text-slate-600">
            Створення банерів та верстка простих статичних сторінок.
          </p>
        </li>
      </ul>
    </section>
  )
}

export default Experience
