-- Supabase 대시보드 > SQL Editor 에 전체를 붙여 넣고 한 번 실행하세요.

create table public.workouts (
  id               bigint generated always as identity primary key,
  user_id          uuid not null default auth.uid() references auth.users (id) on delete cascade,
  workout_date     date not null,
  cardio_minutes   integer not null default 0 check (cardio_minutes between 0 and 600),
  strength_minutes integer not null default 0 check (strength_minutes between 0 and 600),
  memo             text not null default '' check (char_length(memo) <= 200),
  created_at       timestamptz not null default now(),
  -- 유산소와 근력이 모두 0분인 기록은 막는다
  constraint workouts_some_minutes check (cardio_minutes + strength_minutes > 0),
  -- 한 사람은 하루에 기록 1건 (방문 횟수 = 기록 수)
  constraint workouts_one_per_day unique (user_id, workout_date)
);

-- 1) 테이블 접근 권한: 로그인한 사용자에게만 준다
revoke all on public.workouts from anon, authenticated;
grant select, insert, update, delete on public.workouts to authenticated;

-- 2) 행 단위 보안(RLS): 그중에서도 본인 기록만 다룰 수 있다
alter table public.workouts enable row level security;

create policy "본인 기록 조회" on public.workouts
  for select to authenticated using ((select auth.uid()) = user_id);

create policy "본인 기록 등록" on public.workouts
  for insert to authenticated with check ((select auth.uid()) = user_id);

create policy "본인 기록 수정" on public.workouts
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "본인 기록 삭제" on public.workouts
  for delete to authenticated using ((select auth.uid()) = user_id);
