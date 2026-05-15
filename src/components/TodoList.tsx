import { getTodos } from '@/lib/todos'
import TodoItem from './TodoItem'

export default async function TodoList() {
  const todos = await getTodos()

  if (todos.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <svg className="mx-auto w-12 h-12 mb-3 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <p className="text-sm">할 일이 없습니다. 추가해보세요!</p>
      </div>
    )
  }

  const pending = todos.filter((t) => !t.is_completed)
  const completed = todos.filter((t) => t.is_completed)

  return (
    <div className="space-y-4">
      {pending.length > 0 && (
        <section>
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            진행 중 ({pending.length})
          </h2>
          <ul className="space-y-2">
            {pending.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </ul>
        </section>
      )}

      {completed.length > 0 && (
        <section>
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            완료 ({completed.length})
          </h2>
          <ul className="space-y-2">
            {completed.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
