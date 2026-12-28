# 헬스장 기록 (Gym Log)

헬스장에 간 날짜와 유산소·근력 운동 시간(분)을 기록하고, 월별 그래프로 확인하는 React SPA입니다.

- 배포 URL: https://m102-gym-log.vercel.app
- 저장소 URL: https://github.com/L011235/M102_GymLog

## 기술 스택

| 구분 | 사용 기술 |
|---|---|
| UI | React 19, JavaScript |
| 라우팅 | React Router 8 |
| 백엔드 | Supabase (PostgreSQL, Auth) |
| 빌드 | Vite 8 |
| 스타일 | 순수 CSS |
| 배포 | Vercel |

## 로컬 실행

Node.js 22.12 이상이 필요합니다.

```bash
npm install
cp .env.example .env     # Windows 명령 프롬프트: copy .env.example .env
npm run dev
```

`.env`에 아래 두 값을 채운 뒤 http://localhost:5173 에 접속합니다.

| 변수 | 값 |
|---|---|
| `VITE_SUPABASE_URL` | Supabase 프로젝트 URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | publishable 키 (`sb_publishable_...`) |

`VITE_`로 시작하는 값은 브라우저에 공개됩니다. publishable 키는 공개되어도 되는 키이며, 데이터는 RLS가 보호합니다. **secret 키(`sb_secret_...`)는 절대 넣지 마세요.**

## Supabase 설정

1. Supabase에서 새 프로젝트를 만듭니다.
2. SQL Editor에 `supabase/schema.sql` 전체를 붙여 넣고 한 번 실행합니다.
3. Authentication의 사용자 화면에서 테스트 계정을 만듭니다. 이때 이메일 자동 확인(Auto Confirm)을 켭니다.
4. 프로젝트 URL과 publishable 키를 `.env`에 넣습니다.

## 배포 (Vercel)

1. GitHub 저장소를 Vercel에 가져옵니다. (Framework Preset: Vite)
2. Environment Variables에 위 변수 2개를 등록하고 배포합니다. 나중에 등록했다면 다시 배포해야 반영됩니다.
3. Supabase의 Authentication URL 설정에서 Site URL을 배포 주소로 바꿉니다. (회원가입 인증 메일의 링크에 사용)

`vercel.json`은 `/workouts/3` 같은 주소로 바로 접속하거나 새로고침해도 404가 나지 않게 합니다.

## 프로그램 흐름

```mermaid
flowchart TD
    A["주소 접속"] --> B["Vercel이 index.html 전달<br/>React 앱 시작"]
    B --> C{"등록된 주소인가?"}
    C -- 아니요 --> N["404 화면"]
    C -- 예 --> D{"로그인했나?<br/>(ProtectedRoute)"}
    D -- 아니요 --> L["/login 로그인"]
    L -- 성공 --> D
    D -- 예 --> P["화면 표시<br/>홈 / 목록 / 상세 / 등록 / 수정"]
    P -- "조회·등록·수정·삭제" --> S[("Supabase<br/>RLS: 본인 기록만 허용")]
    S -- 결과 --> R["상태(state) 변경"]
    R -- 다시 렌더링 --> P
```

## 라우트

| 경로 | 화면 | 로그인 |
|---|---|---|
| `/` | 월별 요약과 그래프 | 필요 |
| `/workouts` | 목록, 유산소/근력 필터 | 필요 |
| `/workouts/new` | 등록 | 필요 |
| `/workouts/:id` | 상세, 삭제 | 필요 |
| `/workouts/:id/edit` | 수정 | 필요 |
| `/login` | 로그인, 회원가입 | |
| `*` | Not Found | |

## 폴더 구조

```
src/
  pages/       라우트 단위 화면
  components/  재사용 UI 컴포넌트
  hooks/       useAsync, useWorkouts, useWorkoutDetail
  contexts/    전역 상태 (로그인 사용자, 알림)
  lib/         Supabase 통신, 검증, 날짜·통계 계산
supabase/
  schema.sql   테이블, 권한, RLS 정책
```

## 보너스 과제

| 항목 | 위치 |
|---|---|
| 전역 상태 | `contexts/AuthContext.jsx`, `contexts/ToastContext.jsx` |
| 성능 최적화 | `HomePage`·`WorkoutsPage`의 `useMemo`, `WorkoutList`의 `React.memo` |
| 인증, 보호 라우트 | `pages/LoginPage.jsx`, `components/ProtectedRoute.jsx` |

과제 목표에 대한 설명은 [docs/study-notes.md](docs/study-notes.md)에 있습니다.
