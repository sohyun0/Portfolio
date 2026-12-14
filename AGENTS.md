# 포트폴리오 코딩 에이전트 지침

[에이전트 작업 흐름](docs/agent-workflow.md)에서 해당 요청의 담당 문서를 찾는다. Figma 원본이 필요한 검토·재검토는 [Figwright 원본 확인과 재개](docs/conventions/screen-implementation.md#figwright-원본-확인과-재개)를 먼저 적용한다.

## 시작 순서

1. 현재 요청과 [프로젝트 범위](CONTEXT.md), 실제 브랜치·작업본을 대조한다. 대상이 명확하면 바로 진행한다. 이전 실행 결과를 현재 검증으로 간주하지 않는다.
2. 현재 요청에서 정한 범위를 따른다. 프로젝트 고유 설정은 아래 담당 문서, 공통 구현 기준은 [코드 작성 원칙](docs/conventions/coding-style.md#코드-작성-원칙)을 사용한다. AI-Workspace가 함께 있으면 [공통 운영 지침](../../AI-Workspace/AGENTS.md)을 확인한다. 독립 체크아웃에서도 이 저장소의 문서로 진행한다.
3. 이슈·브랜치·PR은 [Git과 CI](docs/conventions/git-workflow.md)를 따른다. 새 작업은 이슈를 먼저 확인하고 해당 번호로 분기한다. 기존 작업은 그 브랜치에서 계속한다.

## 화면 구현과 완료 조건

- 짧은 요청에도 [화면 구현 기준](docs/agent/implementation.md)과 [CSS](docs/conventions/css.md)를 적용한다. 확정 시안은 [Figwright 인계](docs/agent/tooling.md#figwright-인계-절차) 후 [구현 루프](docs/conventions/screen-implementation.md#확정-시안-구현-루프)를 따른다. 검토만 요청하면 코드를 바꾸지 않는다.
- 화면 변경은 [검증 명령](README.md#검증) 중 `npm run verify:browser`까지 실행한다. [자동 검사 범위](tests/browser/pages.spec.ts)에 없는 경로·상태는 직접 열어 확인한다. 공통 부품이 바뀌면 다른 사용처도 확인한다.
- 실제 캡처를 열어 시안과 비교한다. 브라우저 자동 검사, 시안 대조, 추정한 구간, 미검증 항목을 구분한다. 실패하면 같은 조건으로 수정과 재검증을 진행한다.
- 화면을 구현·수정하는 주 에이전트는 [독립 리뷰와 재검증](docs/conventions/screen-implementation.md#독립-리뷰와-재검증)을 별도 하위 에이전트에 위임한다. `frontend_reviewer`를 사용할 수 없으면 같은 역할의 일반 하위 에이전트를 호출한다. 리뷰어는 재위임하지 않는다.

## 작업별 원본

- 코드 변경 전 해당 기능 기록을 확인한다. [시작 흐름](docs/setup-flow.md)은 앱을 구성하거나 스택을 바꿀 때만 읽는다. 경로·파일은 [폴더 구조](docs/conventions/folder-structure.md)와 [네이밍](docs/conventions/naming.md), 토큰 동기화는 [디자인 토큰](docs/agent/design-tokens.md)을 참조한다.
- 기존 스택과 잠금 파일을 유지한다. Next.js API는 설치 버전의 `node_modules/next/dist/docs/`에서 확인한다. Server Component를 기본으로 두고 이벤트·브라우저 API가 필요한 경계에만 `"use client"`를 붙인다.
- API가 범위에 들어올 때만 [API와 데이터](docs/conventions/api-and-data.md)를 읽는다. 필요한 기능에서 서버 상태는 TanStack Query, 공유 UI 상태는 Zustand, 폼 검증은 React Hook Form과 Zod를 사용한다.

## 지침 변경

반복 요청은 [지침과 작업 기록](../../AI-Workspace/AGENTS.md#지침과-작업-기록)을 따른다. 공통 원본에 접근할 수 없는 경우에도 개별 작업 지시는 제외하고, 같은 작업 방식에 대한 요청을 두 번 이상 확인한 경우에만 현재 기준과 변경안을 한 줄로 제안한다. 사용자가 직접 요청하거나 승인한 지침 변경만 담당 문서 한 곳에 반영한다.

작업별 요구와 검증은 해당 이슈·PR 또는 기능 기록에서 관리한다. 재개 지점이 달라졌을 때만 [현재 범위](CONTEXT.md)의 해당 항목을 교체한다. 마감 전에 이번 변경분에 작업 일지나 중복 지침이 섞이지 않았는지 확인한다.
