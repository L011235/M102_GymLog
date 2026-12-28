# 과제 목표 설명 노트

## 1. 컴포넌트가 필요한 이유와 나눈 기준
같은 화면 조각을 여러 번 쓰고, 고칠 곳을 한 군데로 모으기 위해서다.

- **pages**: 주소 하나에 대응한다. 데이터를 가져오고 이동을 결정한다.
- **components**: 데이터가 어디서 왔는지 모른다. props로 받은 것만 그린다. (예외: `Layout`, `ProtectedRoute`는 전역 로그인 상태를 읽는다)
- 예: `WorkoutForm`은 등록과 수정이 함께 쓴다. 저장 방법만 `onSubmit`으로 다르게 받는다.

## 2. props와 state, 상태를 둔 위치
- **props**: 부모가 준 값. 받은 쪽에서 바꾸지 않는다.
- **state**: 컴포넌트가 기억하는 값. 바뀌면 다시 렌더링된다.

| 상태 | 위치 | 이유 |
|---|---|---|
| 필터 | `WorkoutsPage` | 탭과 목록이 함께 써서 공통 부모에 둔다 |
| 폼 입력값 | `WorkoutForm` | 폼 밖에서는 필요 없다 |
| 로그인 사용자 | `AuthContext` | 여러 화면에서 쓴다 |

- **하향**: `WorkoutsPage`가 `value={filter}`를 `FilterTabs`에 내려 준다.
- **상향**: `FilterTabs`가 클릭되면 `onChange`를 불러 부모의 state를 바꾼다.
- 총 운동 시간은 입력값으로 계산되므로 state로 만들지 않았다.

## 3. useEffect와 데이터 요청
화면이 그려진 뒤, 의존성 배열의 값이 바뀌었을 때 실행된다. `useAsync`의 의존성은 `[request, attempt]`이다.

- 처음 화면이 뜨면 요청한다.
- 상세 화면의 `id`가 바뀌면 `request`가 바뀌어 다시 요청한다.
- "다시 시도"를 누르면 `attempt`가 늘어 다시 요청한다.
- 정리 함수의 `ignore = true`는 화면을 떠난 뒤 늦게 온 응답을 버린다.
- 개발 모드에서는 StrictMode 때문에 요청이 두 번 보일 수 있다. 배포본에서는 한 번이다.

## 4. 로딩/성공/실패/빈 상태
`useAsync`가 `status`를 관리하고 `AsyncView`가 화면을 고른다.

`loading` → `Loading` / `error` → `ErrorState` / 데이터 없음 → `EmptyState` / 그 외 → 내용

모든 조회 화면이 `AsyncView`를 쓰므로 표시 방식이 같다.

## 5. 기능 하나의 전체 흐름: 기록 등록

```mermaid
flowchart TD
    A["/workouts/new 접속"] --> B["WorkoutForm 표시"]
    B --> C["분 입력 → values 변경<br/>→ 총 시간 다시 표시"]
    C --> D["저장 클릭"]
    D --> E{"validateWorkout<br/>통과?"}
    E -- 아니요 --> F["입력칸 아래 오류 표시"]
    F --> C
    E -- 예 --> G["isSubmitting = true<br/>버튼 비활성화"]
    G --> H["createWorkout<br/>Supabase에 POST"]
    H -- 실패 --> I["폼 상단에 오류 표시"]
    I --> C
    H -- 성공 --> J["저장 알림 표시"]
    J --> K["/workouts/:id 상세로 이동"]
```

1. **라우팅**: `/workouts/new` → `WorkoutNewPage`
2. **컴포넌트**: `WorkoutForm` 표시
3. **이벤트 → 상태 → 렌더링**: 분 입력 → `values` 변경 → 총 시간 갱신
4. **제출**: 검증 통과 → `isSubmitting = true` → 버튼 비활성화
5. **성공**: 알림 표시 → `/workouts/:id`로 이동 → 상세 조회
6. **실패**: `submitError` 변경 → 폼 상단에 메시지 표시

## 상태 변경이 렌더링으로 이어지는 지점
1. 필터 선택 → 목록과 건수 변경
2. 분 입력 → 총 운동 시간 변경
3. 이전/다음 달 → 요약과 그래프 변경
4. 저장 성공 → 알림 표시
5. 그래프 막대에 마우스를 올림 → 해당 날짜의 값 표시

## 보너스에서 나올 만한 질문
- **보호 라우트만으로 안전한가?** 아니다. 화면만 막는다. 실제 데이터는 Supabase의 RLS가 본인 기록만 허용해서 보호된다.
- **`useMemo`는 왜 썼나?** 기록·달·필터가 그대로인데 다른 이유로 다시 렌더링될 때 통계와 목록을 다시 계산하지 않기 위해서다. 기록이 적을 때 체감 차이는 거의 없다.
- **`React.memo`는 왜 썼나?** 필터를 바꿔도 남아 있는 항목은 props가 같으므로 다시 그리지 않는다.
- **publishable 키가 브라우저에 보여도 되나?** 된다. 공개용 키이고, 권한은 로그인 정보와 RLS로 결정된다.
- 컴포넌트를 어떤 기준으로 나눴나요?
- props와 state는 어떻게 다르고, 필터 상태는 왜 WorkoutsPage에 있나요?
- useEffect는 언제 실행되고, 데이터 요청과 어떤 관계인가요?
- 로딩, 성공, 실패, 빈 상태를 어떻게 화면에 표시했나요?
- 기록 하나를 등록할 때 처음부터 끝까지 어떤 일이 일어나나요?