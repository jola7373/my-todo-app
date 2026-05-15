'use server'

import { revalidatePath } from 'next/cache'
import { supabase } from '@/lib/supabase'
import { CreateTodoInput, Priority } from '@/types/todo'

export async function createTodo(input: CreateTodoInput) {
  const { error } = await supabase.from('todos').insert({
    title: input.title.trim(),
    priority: input.priority ?? 'medium',
  })

  if (error) throw new Error(error.message)
  revalidatePath('/')
}

export async function toggleTodo(id: string, isCompleted: boolean) {
  const { error } = await supabase
    .from('todos')
    .update({ is_completed: !isCompleted })
    .eq('id', id)

  if (error) throw new Error(error.message)
  revalidatePath('/')
}

export async function updateTodoPriority(id: string, priority: Priority) {
  const { error } = await supabase
    .from('todos')
    .update({ priority })
    .eq('id', id)

  if (error) throw new Error(error.message)
  revalidatePath('/')
}

export async function deleteTodo(id: string) {
  const { error } = await supabase.from('todos').delete().eq('id', id)

  if (error) throw new Error(error.message)
  revalidatePath('/')
}
