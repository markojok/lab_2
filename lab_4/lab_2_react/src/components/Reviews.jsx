import { useEffect, useState } from 'react'

const VARIANT_NUMBER = 20
const COMMENTS_URL = `https://jsonplaceholder.typicode.com/posts/${VARIANT_NUMBER}/comments`

function Reviews() {
  const [comments, setComments] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadComments() {
      try {
        const response = await fetch(COMMENTS_URL)
        if (!response.ok) {
          throw new Error(`Сервер повернув статус ${response.status}`)
        }
        const data = await response.json()
        if (!cancelled) {
          setComments(Array.isArray(data) ? data : [])
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError instanceof Error ? loadError.message : 'Не вдалося завантажити відгуки')
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    loadComments()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8 md:col-span-2"
      aria-labelledby="reviews-title"
    >
      <h2 id="reviews-title" className="text-lg font-bold text-slate-900 dark:text-slate-100">
        Відгуки попередніх роботодавців
      </h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Коментарі для варіанта {VARIANT_NUMBER}. Джерело: JSONPlaceholder.
      </p>

      {isLoading ? (
        <p className="mt-4">Завантаження…</p>
      ) : error ? (
        <p className="mt-4 text-red-600 dark:text-red-300" role="alert">
          Не вдалося отримати коментарі: {error}
        </p>
      ) : comments.length === 0 ? (
        <p className="mt-4">Коментарів не знайдено.</p>
      ) : (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {comments.map((comment) => (
            <li
              key={comment.id ?? `${comment.email}-${comment.name}`}
              className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
            >
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                {comment.name || 'Без назви'}
              </h3>
              <p className="mt-1 break-words text-xs text-slate-500 dark:text-slate-400">
                {comment.email || 'Немає email'}
              </p>
              <p className="mt-3 leading-relaxed text-slate-700 dark:text-slate-300">
                {comment.body || ''}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Reviews
