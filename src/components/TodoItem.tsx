'use client'

import { useTransition } from 'react'
import { toggleTodo, deleteTodo, updateTodoPriority } from '@/app/actions'
import { Todo, Priority } from '@/types/todo'

const PRIORITY_BADGE: Record<Priority, { label: string; className: string }> = {
  low: { label: '낮음', className: 'bg-gray-100 text-gray-600' },
  medium: { label: '보통', className: 'bg-yellow-100 text-yellow-700' },
  high: { label: '높음', className: 'bg-red-100 text-red-700' },
}

export default function TodoItem({ todo }: { todo: Todo }) {
  const [isPending, startTransition] = useTransition()
  const badge = PRIORITY_BADGE[todo.priority]

  function handleToggle() {
    startTransition(() => toggleTodo(todo.id, todo.is_completed))
  }

  function handleDelete() {
    startTransition(() => deleteTodo(todo.id))
  }

  function handlePriority(e: React.ChangeEvent<HTMLSelectElement>) {
    startTransition(() => updateTodoPriority(todo.id, e.target.value as Priority))
  }

  return (
    <li
      className={`flex items-center gap-3 p-3 rounded-lg border transition-opacity ${
        isPending ? 'opacity-50' : 'opacity-100'
      } ${todo.is_completed ? 'bg-gray-50 border-gray-100' : 'bg-white border-gray-200'}`}
    >
      <button
        onClick={handleToggle}
        disabled={isPending}
        aria-label={todo.is_completed ? '완료 취소' : '완료 표시'}
        className={`w-5 h-5 flex-shrink-0 rounded-full border-2 flex items-center justify-center transition-colors ${
          todo.is_completed
            ? 'bg-blue-600 border-blue-600 text-white'
            : 'border-gray-300 hover:border-blue-500'
        }`}
      >
        {todo.is_completed && (
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      <span
        className={`flex-1 text-sm ${
          todo.is_completed ? 'line-through text-gray-400' : 'text-gray-800'
        }`}
      >
        {todo.title}
      </span>

      <select
        value={todo.priority}
        onChange={handlePriority}
        disabled={isPending}
        className={`text-xs px-2 py-0.5 rounded-full font-medium border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 ${badge.className}`}
      >
        <option value="low">낮음</option>
        <option value="medium">보통</option>
        <option value="high">높음</option>
      </select>

      <button
        onClick={handleDelete}
        disabled={isPending}
        aria-label="삭제"
        className="text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </li>
  )
}
