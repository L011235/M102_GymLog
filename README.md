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
| `*` | Not Found (예: `/abcd`처럼 없는 주소) | |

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

## 배포 동작 확인 (CRUD)

배포 주소 https://m102-gym-log.vercel.app 에서 등록, 수정, 삭제를 두 차례 시험했고 모두 성공했습니다.

### 1차: 요청 기록 (12번 기록, 2026-12-28)

| 기능 | 화면 흐름 | Supabase 요청 | 결과 |
|---|---|---|---|
| 등록 | `/workouts/new` 폼 저장 → 상세로 이동 | `POST /rest/v1/workouts` | 201 성공 (22:22:08) |
| 수정 | `/workouts/12/edit` 폼 저장 → 상세로 이동 | `PATCH /rest/v1/workouts?id=eq.12` | 200 성공 (22:22:20) |
| 삭제 | `/workouts/12` 삭제 확인 → 목록으로 이동 | `DELETE /rest/v1/workouts?id=eq.12` | 204 성공 (22:23:10) |
| 조회 | 목록 `/workouts`, 상세 `/workouts/:id` | `GET /rest/v1/workouts` | 200 성공 (22:23:11) |

![Supabase 요청 기록: POST 201, PATCH 200, DELETE 204](screenshots/supabase-log.png)

### 2차: 화면 캡처 (13번 기록)

12월 방문 횟수가 등록 전 7회 → 등록·수정 후 8회 → 삭제 후 7회로 바뀝니다.

| 1. 등록 전 홈 (방문 7회) | 2. 등록 직후 상세 (총 50분) |
|---|---|
| ![등록 전 홈 화면](screenshots/home.png) | ![배포 주소에서 등록한 뒤 상세 화면](screenshots/create.png) |

| 3. 수정 직후 상세 (총 60분) | 4. 수정 후 홈 (방문 8회) |
|---|---|
| ![배포 주소에서 수정한 뒤 상세 화면](screenshots/update.png) | ![배포 주소에서 수정한 뒤 홈 화면](screenshots/home_updated.png) |

| 5. 삭제 확인 | 6. 삭제 후 홈 (방문 7회) |
|---|---|
| ![배포 주소에서 삭제하기 직전 화면](screenshots/delete.png) | ![배포 주소에서 삭제한 뒤 홈 화면](screenshots/home_after_deletion.png) |

## 재사용 컴포넌트 (12개)

모두 1개 이상의 prop을 받아 표시나 동작이 달라집니다. 위치는 `src/components/`입니다.

| 번호 | 컴포넌트 | 주요 props | prop에 따라 달라지는 것 | 사용하는 곳 |
|---|---|---|---|---|
| 1 | `Button` | `variant`, `isLoading`, `to` | 색상, 스피너와 비활성화, 링크 여부 | 거의 모든 화면 |
| 2 | `Input` | `label`, `error`, `hint`, `multiline` | 에러 메시지, 한 줄/여러 줄 입력 | 로그인, 운동 폼 |
| 3 | `Card` | `title`, `action`, `children` | 제목과 내용 | 로그인, 홈, 상세, 등록, 수정 |
| 4 | `Loading` | `message` | 안내 문구 | `AsyncView`, 로그인, 보호 라우트 |
| 5 | `ErrorState` | `message`, `onRetry` | 문구, 다시 시도 버튼 | `AsyncView`, 설정 오류 화면 |
| 6 | `EmptyState` | `message`, `action` | 문구, 버튼 | `AsyncView`, 홈, 404 |
| 7 | `AsyncView` | `status`, `error`, `isEmpty`, `onRetry` | 로딩/에러/빈 상태/내용 중 하나 | 홈, 목록, 상세, 수정 |
| 8 | `FilterTabs` | `options`, `value`, `onChange` | 선택지와 선택 표시 | 목록 |
| 9 | `StatTile` | `label`, `value`, `unit` | 표시하는 숫자 | 홈, 상세 |
| 10 | `WorkoutForm` | `workout`, `submitLabel`, `onSubmit` | 등록/수정 | 등록, 수정 |
| 11 | `WorkoutList` | `workouts` | 목록 항목 | 목록 |
| 12 | `WorkoutChart` | `days` | 월별 막대 | 홈 |

## useEffect와 데이터 요청

데이터 요청은 `src/hooks/useAsync.js`의 `useEffect` 한 곳에서 시작합니다.

```jsx
useEffect(() => {
  let ignore = false
  setState({ status: 'loading', data: null, error: null })

  request()
    .then((data) => { if (!ignore) setState({ status: 'success', data, error: null }) })
    .catch((error) => { if (!ignore) setState({ status: 'error', data: null, error }) })

  return () => { ignore = true }
}, [request, attempt]) // 의존성 배열
```

`useEffect`는 화면이 처음 그려진 뒤, 그리고 의존성 배열의 값이 바뀐 뒤에 실행됩니다.

| 실행 시점 | 바뀐 의존성 | 결과 |
|---|---|---|
| 화면에 처음 들어옴 | (첫 실행) | 데이터를 요청 |
| 상세 화면의 `:id`가 바뀜 | `request` | 새 id로 다시 요청 |
| "다시 시도" 클릭 | `attempt` | 같은 요청을 다시 보냄 |

- `useWorkoutDetail(id)`는 `useCallback(() => fetchWorkout(id), [id])`로 `request`를 만듭니다. 그래서 `id`가 바뀔 때만 `request`가 새로 만들어져 다시 요청합니다. `useCallback`이 없으면 렌더링할 때마다 새 함수가 되어 요청이 끝없이 반복됩니다.
- `useWorkouts()`는 조건이 없는 목록 조회라 항상 같은 함수 `fetchWorkouts`를 넘깁니다.
- 정리 함수의 `ignore = true`는 화면을 떠난 뒤 늦게 도착한 응답을 무시합니다.
- 그 밖에 `AuthContext`는 로그인 상태 구독과 해제에, `ToastContext`는 3초 뒤 알림을 지우는 타이머(의존성 `[toast]`)에 `useEffect`를 씁니다.

## 상태 변경이 렌더링으로 이어지는 지점 (5곳)

| 번호 | 화면 | 사용자 이벤트 | 바뀌는 state | 렌더링 변화 |
|---|---|---|---|---|
| 1 | 목록 `WorkoutsPage` | 유산소/근력 필터 클릭 | `filter` | 목록과 건수 변경 |
| 2 | 등록·수정 `WorkoutForm` | 운동 시간 입력 | `values` | 총 운동 시간 미리보기 변경 |
| 3 | 홈 `HomePage` | 이전 달/다음 달 클릭 | `month` | 요약 숫자와 그래프 변경 |
| 4 | 전체 `ToastContext` | 저장·수정·삭제 성공 | `toast` | 알림 표시 |
| 5 | 로그인 `AuthContext` | 로그인 성공 | `user` | 메뉴가 바뀌고 원래 가려던 화면으로 이동 |

props와 state의 흐름은 필터를 예로 들면 다음과 같습니다.

1. `WorkoutsPage`가 `filter` state를 가집니다. 탭과 목록이 함께 쓰기 때문에 공통 부모에 두었습니다.
2. 하향: `<FilterTabs value={filter} onChange={setFilter} />`로 값과 함수를 props로 내려 줍니다.
3. 상향: 탭을 클릭하면 `FilterTabs`가 `onChange('cardio')`를 호출해 부모의 state를 바꿉니다.
4. `WorkoutsPage`가 다시 렌더링되고, 걸러진 목록이 `<WorkoutList workouts={visible} />`로 내려갑니다. 이때 Supabase에 새로 요청하지 않습니다.

## Supabase를 선택한 이유와 연동에서 어려웠던 점

### Firebase와 비교

| 기준 | Supabase | Firebase (Firestore) |
|---|---|---|
| 데이터 구조 | 표(PostgreSQL) | 문서(NoSQL) |
| 이 앱의 기록 | 날짜, 유산소, 근력, 메모가 항상 같아 표에 잘 맞음 | 가능하지만 표 형태의 장점이 적음 |
| 데이터 규칙 | DB 제약조건으로 하루 1건, 0~600분을 강제 | 보안 규칙이나 앱 코드로 처리 |
| 본인 기록 보호 | RLS 정책(SQL) | Security Rules |
| 단점 | 무료 프로젝트는 일주일간 활동이 적으면 정지될 수 있음 | 표 형태의 조회와 집계가 상대적으로 불편함 |

기록의 형태가 일정하고, "한 사람은 하루에 1건" 같은 규칙을 데이터베이스에서 보장할 수 있어 Supabase를 선택했습니다. 정지될 수 있다는 단점은 평가 기간에 접속 상태를 확인하는 것으로 감수했습니다.

### 연동에서 주의가 필요했던 점과 처리 방법

| 어려운 점 | 처리 방법 |
|---|---|
| 보호 라우트는 화면만 막을 뿐, 데이터 요청까지 막지는 못함 | RLS 정책 4개(조회·등록·수정·삭제)로 본인 기록만 허용 |
| RLS 정책만으로는 부족하고 테이블 접근 권한도 따로 필요함 | `schema.sql`에서 로그인 사용자(`authenticated`)에게만 `grant` |
| 이메일 인증 전에는 로그인되지 않음 | 테스트 계정은 Auto Confirm으로 생성하고, 앱에는 인증 안내 메시지를 표시 |
| 공개 가능한 키와 비밀 키를 구분해야 함 | publishable 키만 사용하고 `.env`는 `.gitignore`로 제외, Vercel에는 환경변수로 등록 |
| 새로고침하면 로그인 확인 전에 로그인 화면으로 튕길 수 있음 | `AuthContext`의 `isLoading` 동안 `ProtectedRoute`가 로딩을 표시 |

## 상태별 UI 기준

모든 조회 화면은 `AsyncView`가 아래 순서로 판단하고, 로딩·에러·빈 상태는 같은 가운데 정렬 레이아웃을 씁니다.

| 상태 | 담당 | 기본 문구 | 함께 표시 |
|---|---|---|---|
| 로딩 | `Loading` | 불러오는 중입니다. | 스피너 |
| 실패 | `ErrorState` | 요청에 실패했습니다. 다시 시도하세요. | 다시 시도 버튼 |
| 빈 상태 | `EmptyState` | 표시할 데이터가 없습니다. | 필요하면 이동 버튼 |
| 성공 | `AsyncView`의 `children` | (각 화면의 내용) | |

## 주요 이벤트 흐름

- **로그인**: 폼 제출 → `signIn` → `user` 변경 → 원래 가려던 화면으로 이동
- **수정**: 폼 제출 → `updateWorkout` → 알림 → 상세로 이동해 다시 조회
- **삭제**: 삭제 클릭 → `isConfirming` 변경으로 확인 질문 표시 → `deleteWorkout` → 알림 → 목록으로 이동해 다시 조회

## 폼 검증

등록과 수정은 같은 `WorkoutForm`과 `lib/validateWorkout.js`를 함께 씁니다. 로그인은 검사할 항목이 달라 `LoginPage`에서 따로 검증합니다. 두 폼 모두 입력칸은 `Input`, 제출 중 표시는 `Button`의 `isLoading`을 씁니다.

## 보너스 과제

| 항목 | 위치 |
|---|---|
| 전역 상태 | `contexts/AuthContext.jsx`, `contexts/ToastContext.jsx` |
| 성능 최적화 | `HomePage`·`WorkoutsPage`의 `useMemo`, `WorkoutList`의 `React.memo` |
| 인증, 보호 라우트 | `pages/LoginPage.jsx`, `components/ProtectedRoute.jsx` |

과제 목표에 대한 설명은 [docs/study-notes.md](docs/study-notes.md)에 있습니다.
