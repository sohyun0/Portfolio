# 포트폴리오 에이전트 작업 흐름

[시작 지침](../AGENTS.md) · [원본 연결과 재개](conventions/screen-implementation.md#figwright-원본-확인과-재개) · [리뷰어 설정](../.codex/agents/frontend_reviewer.toml)

[현재 작업 범위](../CONTEXT.md)와 실제 브랜치를 대조한다. 공통 워크스페이스가 연결돼 있으면 루트 지침도 읽는다. 예를 들어 “상세 페이지를 시안에 맞춰줘”는 아래의 **기존 화면 변경** 경로를 따른다.

## 요청에 따라 읽는 파일

```mermaid
flowchart TD
    A["요청·AGENTS.md·현재 작업본"] --> B{"어떤 작업인가?"}
    B -->|초기 구성 또는 스택 변경| C["setup-flow.md"]
    B -->|기존 화면 변경| D["기능 기록과 코드 작성 원칙"]
    B -->|검토만| E["검토 기준과 현재 결과"]
    B -->|하네스 조정| F["해당 판단을 담당하는 원본"]
    D --> G["기존 컴포넌트·토큰·사용처 조사"]
    G --> H{"Figma 원본이 필요한가?"}
    E --> H
    H -->|예| I["원본 확인과 재개 절차"]
    I -->|전체 확인| J{"변경 요청인가?"}
    H -->|아니요| J
    J -->|예| K["구현·실행·독립 리뷰"]
    J -->|아니요| L["근거와 관찰 결과 전달"]
    F --> M["변경 전후의 동일 사례 검증"]
```

| 확인할 대상         | 담당 문서                                                                                                                           | 여기서 판단하는 것                                   |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| 초기 설정           | [시작 흐름](setup-flow.md)                                                                                                          | 스택 선택과 설치                                     |
| 코드 변경           | [코드 작성 원칙](conventions/coding-style.md) · [폴더 구조](conventions/folder-structure.md) · [네이밍](conventions/naming.md)      | 재사용 범위와 구현 위치                              |
| 현재 화면·공통 부품 | [메인](development/main-page.md) · [상세](development/project-detail-pages.md) · [공통](development/portfolio-common-components.md) | 대상 프레임과 사용처, 기능별 검증 근거               |
| 시안 인계와 토큰    | [Figwright 인계](agent/tooling.md#figwright-인계-절차) · [디자인 토큰](agent/design-tokens.md)                                      | 파일·노드·상태와 토큰 출처                           |
| 화면 구현           | [프로젝트 기준](agent/implementation.md) · [CSS](conventions/css.md)                                                                | 컨테이너, 분기점, 에셋과 컴포넌트 위치               |
| 브라우저 검사       | [실행 방법](../README.md#검증) · [검사 범위](development/browser-check.md) · [검사 코드](../tests/browser/pages.spec.ts)            | 실제 검사한 경로·폭·상태와 수동 검토 범위            |
| 이슈·브랜치·PR      | [Git과 CI](conventions/git-workflow.md)                                                                                             | 기존 작업을 이어갈지, 새 이슈로 분기할지와 병합 조건 |

## 구현자와 리뷰어가 판단하는 순서

```mermaid
flowchart TD
    A["구현자 · 원본과 기존 정상값 확인"] --> B["구현과 실제 브라우저 검증"]
    B --> C{"자체 검사 결과"}
    C -->|결함| D["원인 수정과 사용처 재검사"]
    D --> B
    C -->|통과| E["주 에이전트 · 대상과 근거 인계"]
    E --> F{"리뷰어가 필수 원본을 읽을 수 있는가?"}
    F -->|아니요| G["판정 중지 · 주 에이전트가 연결 요청"]
    G -->|사용자 답변 후 재확인| E
    F -->|확인 또는 원본 불필요| H["별도 리뷰어 · 요청 범위 독립 검토"]
    H -->|접근 중단| G
    H -->|검토 완료| I{"구현자가 지적을 재현한 결과"}
    I -->|결함| D
    I -->|검사 공백| B
    I -->|근거 부족 또는 진행 불가| J["미결 사항과 재개 조건 전달"]
    I -->|결함 해소와 검증 완료| K["다음 적용 대상 또는 최종 보고"]
```

- **원본 확인** — [연결 실패와 재개 절차](conventions/screen-implementation.md#figwright-원본-확인과-재개)에서 사용자가 개입하는 시점과 재개 조건을 확인한다. 처음부터 특정 폭의 시안이 없으면 [한쪽 시안 보완](conventions/screen-implementation.md#시안이-한쪽만-있을-때)으로 간다.
- **구현자** — [공통화와 실제 화면 판정](conventions/screen-implementation.md#공통화와-실제-화면-판정)과 [확정 시안 구현 루프](conventions/screen-implementation.md#확정-시안-구현-루프)에서 어느 화면을 다시 검사할지 추적한다.
- **리뷰어** — [독립 리뷰와 재검증](conventions/screen-implementation.md#독립-리뷰와-재검증)에서 위임·기각·재검토·종료 조건을 확인한다. 공통 구조는 첫 화면 검토를 마치고 확장한다. 독립 리뷰가 불가능하면 그 사실을 밝힌다.
- **지침 관리** — [앱 지침](../AGENTS.md)에서 반복 요청의 제안 조건을 확인한다. 특정 화면의 결함과 검증 결과는 해당 작업의 기록에 둔다.
