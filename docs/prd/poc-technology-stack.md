# Academy Management Platform PoC 기술 스택 정의

## 1. 목적

본 문서는 확정된 1차 PoC 기능 5개를 구현하기 위한 백엔드/프론트엔드 기술 스택과 초기 아키텍처를 정의한다.

PoC 기능 범위:

1. 회원가입
2. 로그인
3. 연습실 대여
4. 보강, 음정, 발음 수업 예약
5. 회원 정보 수정

목표는 회원 self-service 예약 흐름을 빠르게 구현하면서, 예약 중복 방지와 인증/권한의 기본 구조를 검증하는 것이다.

## 2. Context7 조사 요약

### Next.js

Context7에서 확인한 Next.js 공식 문서는 App Router를 최신 React 기능 기반의 파일 시스템 라우터로 설명한다. App Router는 Server Components, Suspense, Server Functions를 활용하며, `app` 디렉터리의 Route Handlers는 표준 Web `Request`/`Response` API로 API 엔드포인트를 만들 수 있다. Server Component에서 직접 `async/await`로 데이터를 가져오는 패턴도 확인했다.

PoC 판단:

- 회원 화면은 Next.js App Router 기반으로 구성한다.
- 예약 가능 시간 조회처럼 서버 데이터 중심 화면은 Server Component를 우선 사용한다.
- 예약 생성 폼, 로그인 폼, 회원 정보 수정 폼은 Client Component로 분리한다.
- 핵심 도메인 API는 별도 NestJS 백엔드로 둔다.

### NestJS

Context7에서 확인한 NestJS 공식 문서는 `@Module()` 기반의 `imports`, `controllers`, `providers`, `exports` 구조와 REST Controller CRUD 패턴을 제시한다. 또한 `Test.createTestingModule()`을 통해 모듈 구성과 dependency injection을 테스트하는 흐름, OpenAPI 문서 생성을 위한 전용 모듈을 확인했다.

PoC 판단:

- 백엔드는 NestJS 기반 REST API로 구성한다.
- Auth, Member, PracticeRoom, Lesson, Reservation 모듈로 나눈다.
- DTO 검증, 전역 validation pipe, OpenAPI 문서 생성을 초기부터 포함한다.
- 예약 중복 방지 로직은 Reservation service에서 테스트 가능하게 구현한다.

### Prisma

Context7에서 확인한 Prisma 공식 문서는 PostgreSQL datasource, Prisma Client generator, schema 기반 모델/관계/enum 정의, `prisma migrate dev`, seed workflow, type-safe client 사용을 제시한다.

PoC 판단:

- 데이터베이스는 PostgreSQL, ORM은 Prisma로 시작한다.
- 회원, 휴대폰 연락처 기반 credential, 연습실, 수업 유형, 슬롯, 예약은 Prisma schema로 정의한다.
- seed data로 연습실과 보강/음정/발음 수업 슬롯을 만든다.
- 예약 중복 방지는 DB 제약과 service 검증을 함께 사용한다.

## 3. 권장 PoC 기술 스택

### Frontend

- Framework: Next.js App Router
- Language: TypeScript
- Styling: Tailwind CSS
- Component System: shadcn/ui 후보
- Form: React Hook Form + Zod 후보
- Data Fetching: Server Component fetch 우선, 예약 생성/수정은 Client Component 액션
- Table/List: 예약 가능 시간 리스트 중심, 필요 시 TanStack Table 후보
- Testing: Playwright 후보, 폼/예약 흐름 중심

### Backend

- Runtime: Node.js LTS
- Framework: NestJS
- Language: TypeScript
- API Style: REST
- Validation: class-validator/class-transformer 또는 Zod 기반 DTO 후보
- API Docs: OpenAPI/Swagger
- Auth: 쿠키 세션 또는 JWT 후보
- Authorization: 본인 리소스 접근 제한
- Unique Member Identifier: 휴대폰 연락처
- Testing: Nest testing utilities + reservation service unit/e2e 테스트

### Database & Infrastructure

- Database: PostgreSQL
- ORM: Prisma
- Migration: Prisma Migrate
- Seed: 연습실, 수업 유형, 예약 가능 슬롯 seed
- Local Dev: Docker Compose로 PostgreSQL 제공
- Package Manager: pnpm
- Monorepo: pnpm workspace 후보
- CI/Workflow: 현재 Codex harness `0.5.0` 흐름 유지

## 4. PoC 아키텍처

```text
apps/
  web/                 Next.js 회원용 UI
  api/                 NestJS REST API
packages/
  database/            Prisma schema, migrations, seed
  shared/              공용 타입, 예약 상태, 수업 유형
  config/              공용 lint/test/tsconfig 설정
docs/
  prd/                 제품/기술 의사결정 문서
```

런타임 흐름:

```text
Browser
  -> Next.js Web App
  -> NestJS REST API
  -> Prisma Client
  -> PostgreSQL
```

핵심 도메인 API는 NestJS에 둔다. Next.js Route Handler는 프론트 전용 health check 또는 제한적 proxy에만 사용한다.

## 5. 1차 도메인 모델 후보

- Member: 회원 계정과 프로필
- Credential: 휴대폰 연락처와 비밀번호 해시
- PracticeRoom: 대여 가능한 연습실
- LessonType: 보강, 음정, 발음
- AvailabilitySlot: 예약 가능한 날짜/시간 슬롯
- Reservation: 연습실 대여 또는 수업 예약
- ReservationType: `practice_room`, `lesson`
- ReservationStatus: `reserved`, `cancelled` 후보

PoC에서는 운영자 UI 없이 seed data로 `PracticeRoom`, `LessonType`, `AvailabilitySlot`을 제공한다.

회원 식별 기준:

- `Member.phoneNumber` 또는 `Credential.phoneNumber`는 unique constraint를 가진다.
- 로그인은 휴대폰 연락처와 비밀번호로 수행한다.
- 휴대폰 연락처 변경 시 동일 unique constraint를 적용한다.

## 6. 1차 구현 범위

### 필수

- 회원가입
- 로그인/로그아웃
- 로그인 상태 확인
- 연습실 목록 및 예약 가능 시간 조회
- 연습실 예약 생성
- 보강/음정/발음 수업 유형 조회
- 수업 유형별 예약 가능 시간 조회
- 수업 예약 생성
- 회원 정보 조회/수정
- 중복 예약 차단
- OpenAPI 문서 노출
- seed data 기반 데모 시나리오

### 선택

- 내 예약 목록
- 예약 취소
- 예약 완료 화면
- 간단한 관리자 seed 관리 스크립트

### 제외

- 결제/환불/정산
- 실제 알림 발송
- 운영자 승인/반려 UI
- 강사 배정 자동화
- 출결/성적/상담 관리
- 모바일 네이티브 앱

## 7. API 설계 초안

- `GET /health`
- `POST /auth/signup`
- `POST /auth/login`
- `POST /auth/logout`
- `GET /me`
- `PATCH /me`
- `PATCH /me/password`
- `GET /practice-rooms`
- `GET /practice-rooms/:id/availability`
- `POST /practice-room-reservations`
- `GET /lesson-types`
- `GET /lesson-types/:id/availability`
- `POST /lesson-reservations`
- `GET /reservations/me`

회원가입 요청은 1차 PoC 기준으로 다음 필드를 필수로 한다.

```json
{
  "name": "홍길동",
  "phoneNumber": "01012345678",
  "password": "password"
}
```

응답은 PoC 단계에서도 일관된 envelope를 사용한다.

```json
{
  "data": {},
  "meta": {},
  "error": null
}
```

## 8. 프론트 화면 구성 초안

- `/signup`: 회원가입
- `/login`: 로그인
- `/`: 로그인 후 예약 홈
- `/practice-rooms`: 연습실 목록
- `/practice-rooms/[id]/reserve`: 연습실 대여 예약
- `/lessons`: 보강/음정/발음 수업 선택
- `/lessons/[type]/reserve`: 수업 예약
- `/me`: 회원 정보 조회/수정
- `/me/reservations`: 내 예약 목록 후보

UI는 회원이 빠르게 예약 가능한 시간을 확인하고 신청하는 흐름을 우선한다.

## 9. 개발/검증 흐름

현재 하네스 기준을 유지한다.

- 작업 시작: `./scripts/start_task.sh`
- 검증: `./scripts/verify.sh`
- 상태 확인: `./scripts/harness_status.sh --check`
- 작업 완료: 상위 하네스 명령 사용
- 브랜치 기준: `main`

PoC 코드가 추가되면 `project.verify_command`에 다음 검증을 연결한다.

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm prisma migrate status
```

정확한 명령은 실제 workspace scaffold 이후 확정한다.

## 10. 대안과 보류 결정

### Backend 대안

- Next.js 단일 full-stack: 초기 속도는 빠르지만 예약 도메인과 인증 정책을 분리 검증하기 위해 보류한다.
- Fastify 단독: 가볍지만 모듈화, OpenAPI, 테스트 구조는 NestJS가 이번 PoC에 더 적합하다.

### Database 대안

- Supabase: 빠른 인증/DB 시작에는 유리하지만, 이번 PoC는 NestJS 인증/예약 도메인 로직 검증을 우선한다.
- Drizzle: SQL 친화적이지만 초기 schema/migration/seed 가시성은 Prisma를 우선한다.

## 11. Open Questions

- 회원가입 필수 정보는 이름, 휴대폰 연락처, 비밀번호로 충분한가?
- 휴대폰 연락처 본인 인증은 1차 PoC에 포함할 것인가, 중복 검증만 수행할 것인가?
- 인증 방식은 쿠키 세션인가 JWT인가?
- 연습실 예약 단위는 30분인가 1시간인가?
- 연습실 예약 취소는 PoC에 포함할 것인가?
- 보강/음정/발음 수업은 강사 지정이 필요한가?
- 수업 정원은 기본 1명인가?
- 회원 정보 수정에 비밀번호 변경을 포함할 것인가?

## 12. 1차 결론

PoC 권장 스택은 다음과 같다.

```text
Frontend: Next.js App Router + TypeScript + Tailwind CSS
Backend: NestJS REST API + TypeScript
Database: PostgreSQL + Prisma
Workspace: pnpm monorepo
Core Domain: Auth, Member, PracticeRoom, LessonType, Reservation
Validation: DTO validation, OpenAPI, reservation overlap tests, 하네스 verify
```

이 구성은 회원가입/로그인부터 연습실 대여와 수업 예약까지의 핵심 self-service 예약 흐름을 빠르게 검증하기 위한 1차 PoC 기준이다.
