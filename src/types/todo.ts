export type Priority = 'low' | 'medium' | 'high'

export interface Todo {
  id: string
  title: string
  is_completed: boolean
  priority: Priority
  created_at: string
  updated_at: string
}

export interface CreateTodoInput {
  title: string
  priority?: Priority
}
