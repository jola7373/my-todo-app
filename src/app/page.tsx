import { Suspense } from 'react'
import AddTodo from '@/components/AddTodo'
import TodoList from '@/components/TodoList'

export const dynamic = 'force-dynamic'

function TodoListSkeleton() {
  return (
    <div className="space-y-2 animate-pulse">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="h-12 bg-gray-100 rounded-lg" />
      ))}
    </div>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-lg mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">내 할 일 목록</h1>
          <p className="text-sm text-gray-500 mt-1">오늘의 할 일을 관리하세요</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <AddTodo />
          <Suspense fallback={<TodoListSkeleton />}>
            <TodoList />
          </Suspense>
        </div>
      </div>
    </main>
  )
}
