-- todos 테이블 생성
create table if not exists public.todos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  is_completed boolean not null default false,
  priority text not null default 'medium' check (priority in ('low', 'medium', 'high')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- updated_at 자동 갱신 트리거
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger on_todos_updated
  before update on public.todos
  for each row execute procedure public.handle_updated_at();

-- RLS 활성화
alter table public.todos enable row level security;

-- 모든 사용자가 읽기/쓰기 가능한 정책 (인증 추가 시 수정)
create policy "todos_select" on public.todos for select using (true);
create policy "todos_insert" on public.todos for insert with check (true);
create policy "todos_update" on public.todos for update using (true);
create policy "todos_delete" on public.todos for delete using (true);
