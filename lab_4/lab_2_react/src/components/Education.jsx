function Education() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900">
        <span className="h-2 w-2 rounded-full bg-blue-600" />
        Освіта
      </h2>
      <ul className="space-y-4">
        <li className="border-l-2 border-blue-200 pl-4">
          <h3 className="font-semibold text-slate-900">
            Національний університет «Львівська політехніка»
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Спеціальність «Кібербезпека та захист інформації», 2025–2029
          </p>
        </li>
      </ul>
    </section>
  )
}

export default Education
