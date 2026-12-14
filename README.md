# 포트폴리오

[에이전트 작업 흐름](docs/agent-workflow.md)에서 요청별로 읽는 파일, 리뷰를 멈추는 조건과 재검증 경로를 확인한다.

`AI/Project/portfolio`에서 작업하는 Next.js 포트폴리오다. [AGENTS.md](AGENTS.md)에서 에이전트 지침을, [CONTEXT.md](CONTEXT.md)에서 현재 작업 단계를 확인할 수 있다.

## 실행

Node.js 24와 npm을 사용한다. `nvm`을 쓰는 환경에서는 설치된 버전에 `nvm use`로 전환한다.

```sh
npm ci
npm run dev
```

앱의 기본 주소는 [localhost:3000](http://localhost:3000)이다. 컴포넌트를 열려면 `npm run storybook`을 실행하고 [localhost:6006](http://localhost:6006)에 접속한다.

## 검증

```sh
npm run lint
npm run typecheck
npm run format:check
npx playwright install chromium
npm test
npm run verify:browser
npm run build-storybook
```

`npm test`는 단위 테스트와 Storybook 스토리를 검사한다. **실제 페이지**는 `npm run verify:browser`로 현재 소스를 빌드한 뒤 Playwright가 로컬 서버를 시작하고 종료한다. 3173 포트를 비워 둔다. 이미 빌드한 같은 버전을 다시 검사할 때는 `npm run test:browser`를 사용한다.

[검사 코드](tests/browser/pages.spec.ts)는 홈과 대표 상세 페이지에서 가로 넘침, 에셋, 메뉴와 키보드 탐색을 확인한다. 실행별 캡처는 `test-results/`에 생성된다. 새 검사 전 필요한 결과를 따로 보존한다. [시안 대조](docs/conventions/screen-implementation.md#확정-시안-구현-루프)는 캡처를 열어 별도로 수행한다.

### 브라우저가 시작되지 않을 때

- 의존성 설치 후 저장소 루트에서 `npx playwright install chromium`을 실행한다. Linux에서 시스템 라이브러리가 누락된 환경은 `npx playwright install --with-deps chromium`을 사용한다.
- 다운로드가 제한되면 `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`에 실행 가능한 호환 Chromium의 절대 경로를 지정한다. Storybook과 페이지 검사에 함께 적용된다. 실행 경로를 저장소에 고정하지 않는다.
- SUIT CDN에 접근할 수 없을 때만 `SUIT_FONT_DIR`에 [등록된 원본 폰트](src/shared/styles/fonts.css)를 동일한 파일명으로 준비한 폴더의 절대 경로를 지정한다. 페이지 검사에서만 해당 파일을 사용한다. 이 경우 CDN 연결은 별도 확인이 필요하다.

## Git과 배포

`npm run prepare`로 템플릿의 Husky 훅을 설치할 수 있다. GitHub에서 `develop` 또는 `main`을 대상으로 PR을 열면 [템플릿 CI](.github/workflows/ci.yml)가 적용된다.

배포 대상은 Vercel이다. 배포 단계에서 이 저장소를 연결하고 프로젝트 루트에 Next.js 프리셋과 Node.js 24를 사용한다. 기본 빌드 명령은 `npm run build`다. [Vercel Next.js 가이드](https://vercel.com/docs/frameworks/full-stack/nextjs)
