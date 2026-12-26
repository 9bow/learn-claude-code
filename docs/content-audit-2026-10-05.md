# Claude Code 콘텐츠 감사 — 2026-10-05

> 이 문서는 2026년 10월 5일 원고의 검토 기록입니다. 당시의 기능, 장과 문항 수, 검증 결과 및 배포 상태는 이후에 변경되었을 수 있습니다. 현재 구성은 [README](../README.md)와 [학습 자료](../src/content/docs/)를 참고하세요.

## 범위와 판단 기준

README, Astro 사이드바, 홈, 50개 챕터의 본문·학습 목표·예제·참고 링크, 10개 퀴즈의 모든 문항·선택지·정답·해설을 읽고 점검했습니다. 내부 함수·파일 개수·비공개 클래스 설명을 공개 계약으로 제시하던 내용을 현재 문서의 관찰 가능한 동작으로 교정했습니다. 경로는 기존 링크를 보존합니다. 아래에서 유지란 핵심 설명을 유지하고 출처 날짜 또는 링크만 갱신한 경우도 포함합니다.

## 목차 판단

10개 섹션과 50개 학습 경로는 유지합니다. 설치 → 도구 → 위임 → 권한 → 메모리 → UI → 설정·확장 → 연결 → SDK → 전체 운영 흐름은 선행 지식 순서가 적절합니다. 부팅·쿼리·Ink·코디네이터·브릿지 등 구현을 암시하는 제목과 홈 설명은 공개 사용법에 맞게 수정했습니다. 예약 실행은 기존 원격 장에 /loop·클라우드 Routines·Desktop 예약의 실행 위치와 지속 조건을 추가했습니다. 모델 장은 별칭·effort·Fast mode를 구분합니다. 홈의 섹션 시간은 실제 estimated_minutes 합계로 수정했습니다. 기존 섹션 1·5의 누락된 퀴즈 마운트를 추가했습니다.

## 주요 교정

- managed > CLI > local > project > user, deny > ask > allow를 구분했습니다. allowedTools는 독점 목록이 아니므로 읽기 예제에 tools·dontAsk를 명시했습니다.
- Manual 표기, v2.1.283 이후 대화형 터미널·VS Code의 Auto 기본과 정책·모델 예외, acceptEdits의 일부 파일 명령 자동 승인, Plan의 읽기·분류기 승인 셸과 bypass 예외를 반영했습니다.
- 현재 도구 이름 Agent, 플랫폼별 검색 도구 차이, 훅 stdin JSON, 이벤트별 차단·출력 스키마, 스킬 인자·동적 명령·플러그인 이름 공간을 바로잡았습니다.
- 대화 재개와 파일 복구, 새 워크트리의 기본 분기 기준, 로컬 실행과 모델 데이터 전송을 구분했습니다.
- 2026-10-05 공식 model-config 본문에 Opus 5.5, Sonnet 5.5·5, Fable 5.1 등이 기재되어 있음을 확인했습니다. 제공자와 버전별 별칭 매핑 차이가 있으므로 고정된 모든 계정 지원 주장으로 사용하지 않습니다.
- Remote Control의 현재 문서는 연구 미리보기로 표시하지 않습니다. Routines는 연구 미리보기, agent teams는 실험 상태로 구분했습니다. /loop의 7일 만료와 실행 중 프로세스 요구를 반영했습니다.

## 챕터별 점검

| 경로 | 제목 | 판단 | 근거·조치 |
| --- | --- | --- | --- |
| `src/content/docs/01-core-architecture/01-overview.mdx` | Claude Code 개요와 공개 기능 경계 | 유지 | 기존 핵심 설명 유지; 확인 날짜·공식 링크 점검; [overview](https://code.claude.com/docs/en/overview), [features-overview](https://code.claude.com/docs/en/features-overview) |
| `src/content/docs/01-core-architecture/02-boot-sequence.mdx` | 설치와 세션 시작 | 수정 | 설치와 세션 시작; [setup](https://code.claude.com/docs/en/setup), [settings](https://code.claude.com/docs/en/settings), [hooks](https://code.claude.com/docs/en/hooks), [mcp](https://code.claude.com/docs/en/mcp) |
| `src/content/docs/01-core-architecture/03-agentic-loop.mdx` | 에이전트 루프와 검증 | 수정 | 에이전트 루프와 검증; [how-claude-code-works](https://code.claude.com/docs/en/how-claude-code-works), [permissions](https://code.claude.com/docs/en/permissions), [headless](https://code.claude.com/docs/en/headless) |
| `src/content/docs/01-core-architecture/04-query-engine.mdx` | 스트리밍 출력과 실행 예산 | 수정 | 스트리밍 출력과 실행 예산; [headless](https://code.claude.com/docs/en/headless), [cli-reference](https://code.claude.com/docs/en/cli-reference), [model-config](https://code.claude.com/docs/en/model-config) |
| `src/content/docs/01-core-architecture/05-state-management.mdx` | 대화 상태와 파일 상태 | 수정 | 대화 상태와 파일 상태; [how-claude-code-works](https://code.claude.com/docs/en/how-claude-code-works), [sessions](https://code.claude.com/docs/en/sessions), [settings](https://code.claude.com/docs/en/settings) |
| `src/content/docs/02-tool-system/01-tool-architecture.mdx` | 공개 도구와 권한 경계 | 수정 | 공개 도구와 권한 경계; [tools-reference](https://code.claude.com/docs/en/tools-reference), [permissions](https://code.claude.com/docs/en/permissions), [cli-reference](https://code.claude.com/docs/en/cli-reference) |
| `src/content/docs/02-tool-system/02-file-tools.mdx` | 파일 읽기와 편집 | 수정 | 파일 읽기와 편집; [tools-reference](https://code.claude.com/docs/en/tools-reference), [permissions](https://code.claude.com/docs/en/permissions) |
| `src/content/docs/02-tool-system/03-bash-tool.mdx` | Bash 실행과 작업 상태 | 수정 | Bash 실행과 작업 상태; [tools-reference](https://code.claude.com/docs/en/tools-reference), [permissions](https://code.claude.com/docs/en/permissions), [sandboxing](https://code.claude.com/docs/en/sandboxing) |
| `src/content/docs/02-tool-system/04-search-tools.mdx` | 파일·내용·심볼 검색 | 수정 | 파일·내용·심볼 검색; [tools-reference](https://code.claude.com/docs/en/tools-reference), [permissions](https://code.claude.com/docs/en/permissions) |
| `src/content/docs/02-tool-system/05-web-tools.mdx` | 웹 검색·조회·출처 확인 | 수정 | 웹 검색·조회·출처 확인; [tools-reference](https://code.claude.com/docs/en/tools-reference), [permissions](https://code.claude.com/docs/en/permissions), [security](https://code.claude.com/docs/en/security) |
| `src/content/docs/02-tool-system/06-tool-extension.mdx` | MCP와 SDK로 도구 확장하기 | 수정 | MCP와 SDK로 도구 확장하기; [mcp](https://code.claude.com/docs/en/mcp), [agent-sdk/custom-tools](https://code.claude.com/docs/en/agent-sdk/custom-tools), [plugins](https://code.claude.com/docs/en/plugins), [tools-reference](https://code.claude.com/docs/en/tools-reference) |
| `src/content/docs/03-agent-intelligence/01-agent-overview.mdx` | 서브에이전트 정의와 위임 | 수정 | 서브에이전트 정의와 위임; [sub-agents](https://code.claude.com/docs/en/sub-agents), [tools-reference](https://code.claude.com/docs/en/tools-reference) |
| `src/content/docs/03-agent-intelligence/02-multi-agent.mdx` | 서브에이전트와 agent teams | 유지 | 기존 핵심 설명 유지; 확인 날짜·공식 링크 점검; [sub-agents](https://code.claude.com/docs/en/sub-agents), [agent-teams](https://code.claude.com/docs/en/agent-teams) |
| `src/content/docs/03-agent-intelligence/03-coordinator-mode.mdx` | 작업 조율과 결과 통합 | 수정 | 작업 조율과 결과 통합; [sub-agents](https://code.claude.com/docs/en/sub-agents), [agent-teams](https://code.claude.com/docs/en/agent-teams) |
| `src/content/docs/03-agent-intelligence/04-worktree-isolation.mdx` | 워크트리 격리와 통합 | 수정 | 워크트리 격리와 통합; [sub-agents](https://code.claude.com/docs/en/sub-agents), [worktrees](https://code.claude.com/docs/en/worktrees), [hooks](https://code.claude.com/docs/en/hooks) |
| `src/content/docs/03-agent-intelligence/05-agent-prompts.mdx` | 위임 프롬프트와 에이전트 메모리 | 수정 | 위임 프롬프트와 에이전트 메모리; [sub-agents](https://code.claude.com/docs/en/sub-agents), [memory](https://code.claude.com/docs/en/memory) |
| `src/content/docs/04-permissions-security/01-permission-architecture.mdx` | 권한 시스템 아키텍처 | 수정 | 공개 동작·예제·퀴즈 정합성 교정; [permissions](https://code.claude.com/docs/en/permissions) |
| `src/content/docs/04-permissions-security/02-permission-rules.mdx` | 권한 규칙과 매칭 | 수정 | 권한 규칙과 매칭; [permissions](https://code.claude.com/docs/en/permissions), [settings](https://code.claude.com/docs/en/settings) |
| `src/content/docs/04-permissions-security/03-bash-security.mdx` | 셸 명령 보안과 제한의 한계 | 수정 | 셸 명령 보안과 제한의 한계; [permissions](https://code.claude.com/docs/en/permissions), [sandboxing](https://code.claude.com/docs/en/sandboxing), [security](https://code.claude.com/docs/en/security) |
| `src/content/docs/04-permissions-security/04-sandbox-safety.mdx` | 샌드박스·데이터 전송·복구 | 수정 | 샌드박스·데이터 전송·복구; [sandboxing](https://code.claude.com/docs/en/sandboxing), [security](https://code.claude.com/docs/en/security), [how-claude-code-works](https://code.claude.com/docs/en/how-claude-code-works) |
| `src/content/docs/05-memory-context/01-claude-md.mdx` | CLAUDE.md와 프로젝트 지시 | 수정 | CLAUDE.md와 프로젝트 지시; [memory](https://code.claude.com/docs/en/memory), [permissions](https://code.claude.com/docs/en/permissions) |
| `src/content/docs/05-memory-context/02-context-assembly.mdx` | 컨텍스트 구성과 관찰 | 수정 | 컨텍스트 구성과 관찰; [how-claude-code-works](https://code.claude.com/docs/en/how-claude-code-works), [memory](https://code.claude.com/docs/en/memory), [skills](https://code.claude.com/docs/en/skills), [mcp](https://code.claude.com/docs/en/mcp) |
| `src/content/docs/05-memory-context/03-context-compaction.mdx` | 컨텍스트 요약과 훅 | 수정 | 컨텍스트 요약과 훅; [how-claude-code-works](https://code.claude.com/docs/en/how-claude-code-works), [hooks](https://code.claude.com/docs/en/hooks), [model-config](https://code.claude.com/docs/en/model-config) |
| `src/content/docs/05-memory-context/04-include-rules.mdx` | 파일 가져오기와 규칙 파일 | 수정 | 공개 동작·예제·퀴즈 정합성 교정; [memory](https://code.claude.com/docs/en/memory) |
| `src/content/docs/05-memory-context/05-auto-memory.mdx` | 자동 메모리 | 유지 | 기존 핵심 설명 유지; 확인 날짜·공식 링크 점검; [memory](https://code.claude.com/docs/en/memory) |
| `src/content/docs/06-interface-ui/01-ink-renderer.mdx` | 터미널 UI와 작업 관찰 | 수정 | 터미널 UI와 작업 관찰; [interactive-mode](https://code.claude.com/docs/en/interactive-mode), [how-claude-code-works](https://code.claude.com/docs/en/how-claude-code-works), [keybindings](https://code.claude.com/docs/en/keybindings) |
| `src/content/docs/06-interface-ui/02-interactive-modes.mdx` | 대화형·비대화형 실행 | 수정 | 대화형·비대화형 실행; [headless](https://code.claude.com/docs/en/headless), [cli-reference](https://code.claude.com/docs/en/cli-reference), [permissions](https://code.claude.com/docs/en/permissions) |
| `src/content/docs/06-interface-ui/03-commands.mdx` | 공개 명령과 CLI 플래그 | 수정 | 공개 명령과 CLI 플래그; [interactive-mode](https://code.claude.com/docs/en/interactive-mode), [cli-reference](https://code.claude.com/docs/en/cli-reference), [skills](https://code.claude.com/docs/en/skills), [scheduled-tasks](https://code.claude.com/docs/en/scheduled-tasks) |
| `src/content/docs/06-interface-ui/04-notifications.mdx` | 승인·알림·훅 입력 | 수정 | 승인·알림·훅 입력; [permissions](https://code.claude.com/docs/en/permissions), [hooks](https://code.claude.com/docs/en/hooks) |
| `src/content/docs/06-interface-ui/05-theme-keybindings.mdx` | 테마와 키바인딩 | 수정 | 테마와 키바인딩; [interactive-mode](https://code.claude.com/docs/en/interactive-mode), [keybindings](https://code.claude.com/docs/en/keybindings), [settings](https://code.claude.com/docs/en/settings) |
| `src/content/docs/07-infrastructure/01-settings.mdx` | 설정 범위와 관리 정책 | 수정 | 설정 범위와 관리 정책; [settings](https://code.claude.com/docs/en/settings), [permissions](https://code.claude.com/docs/en/permissions), [hooks](https://code.claude.com/docs/en/hooks) |
| `src/content/docs/07-infrastructure/02-hooks-system.mdx` | 훅 이벤트와 검증 | 수정 | 훅 이벤트와 검증; [hooks](https://code.claude.com/docs/en/hooks), [hooks-guide](https://code.claude.com/docs/en/hooks-guide) |
| `src/content/docs/07-infrastructure/03-skills-system.mdx` | 스킬 정의와 호출 | 수정 | 스킬 정의와 호출; [skills](https://code.claude.com/docs/en/skills), [sub-agents](https://code.claude.com/docs/en/sub-agents) |
| `src/content/docs/07-infrastructure/04-session-management.mdx` | 세션 재개와 SDK 세션 | 수정 | 세션 재개와 SDK 세션; [sessions](https://code.claude.com/docs/en/sessions), [agent-sdk/sessions](https://code.claude.com/docs/en/agent-sdk/sessions), [agent-sdk/typescript](https://code.claude.com/docs/en/agent-sdk/typescript) |
| `src/content/docs/07-infrastructure/05-plugin-migration.mdx` | 플러그인 구성과 갱신 | 수정 | 플러그인 구성과 갱신; [plugins](https://code.claude.com/docs/en/plugins), [plugins-reference](https://code.claude.com/docs/en/plugins-reference), [mcp](https://code.claude.com/docs/en/mcp), [hooks](https://code.claude.com/docs/en/hooks) |
| `src/content/docs/07-infrastructure/06-error-analytics.mdx` | 에러 처리와 관측 | 수정 | 공개 동작·예제·퀴즈 정합성 교정; [hooks](https://code.claude.com/docs/en/hooks), [agent-sdk/cost-tracking](https://code.claude.com/docs/en/agent-sdk/cost-tracking), [agent-sdk/observability](https://code.claude.com/docs/en/agent-sdk/observability) |
| `src/content/docs/08-connectivity/01-mcp-overview.mdx` | MCP 통합 | 수정 | 공식 MCP 안내의 stdio·HTTP·SSE로 전송 표를 한정; [mcp](https://code.claude.com/docs/en/mcp) |
| `src/content/docs/08-connectivity/02-mcp-config.mdx` | MCP 서버 설정 | 유지 | 기존 핵심 설명 유지; 확인 날짜·공식 링크 점검; [mcp](https://code.claude.com/docs/en/mcp) |
| `src/content/docs/08-connectivity/03-oauth-auth.mdx` | 로그인·API·클라우드 인증 | 수정 | 로그인·API·클라우드 인증; [authentication](https://code.claude.com/docs/en/authentication), [amazon-bedrock](https://code.claude.com/docs/en/amazon-bedrock), [google-vertex-ai](https://code.claude.com/docs/en/google-vertex-ai), [microsoft-foundry](https://code.claude.com/docs/en/microsoft-foundry), [mcp](https://code.claude.com/docs/en/mcp) |
| `src/content/docs/08-connectivity/04-git-integration.mdx` | Git 변경 검토와 워크트리 | 수정 | Git 변경 검토와 워크트리; [common-workflows](https://code.claude.com/docs/en/common-workflows), [permissions](https://code.claude.com/docs/en/permissions), [worktrees](https://code.claude.com/docs/en/worktrees), [security](https://code.claude.com/docs/en/security) |
| `src/content/docs/08-connectivity/05-bridge-remote.mdx` | 원격 제어와 예약 실행 | 수정 | 원격 제어와 예약 실행; [remote-control](https://code.claude.com/docs/en/remote-control), [scheduled-tasks](https://code.claude.com/docs/en/scheduled-tasks), [routines](https://code.claude.com/docs/en/routines), [desktop-scheduled-tasks](https://code.claude.com/docs/en/desktop-scheduled-tasks) |
| `src/content/docs/09-sdk-programmatic/01-sdk-architecture.mdx` | Agent SDK 아키텍처 | 수정 | 공개 동작·예제·퀴즈 정합성 교정; [agent-sdk/overview](https://code.claude.com/docs/en/agent-sdk/overview) |
| `src/content/docs/09-sdk-programmatic/02-control-protocol.mdx` | Agent SDK의 승인과 세션 제어 | 수정 | 공개 동작·예제·퀴즈 정합성 교정; [agent-sdk/sessions](https://code.claude.com/docs/en/agent-sdk/sessions), [agent-sdk/permissions](https://code.claude.com/docs/en/agent-sdk/permissions) |
| `src/content/docs/09-sdk-programmatic/03-typescript-api.mdx` | TypeScript Agent SDK API | 수정 | 공개 동작·예제·퀴즈 정합성 교정; [agent-sdk/typescript](https://code.claude.com/docs/en/agent-sdk/typescript), [agent-sdk/claude-code-features](https://code.claude.com/docs/en/agent-sdk/claude-code-features) |
| `src/content/docs/09-sdk-programmatic/04-ide-cicd.mdx` | IDE 통합과 CI/CD 경계 | 수정 | 공개 동작·예제·퀴즈 정합성 교정; [vs-code](https://code.claude.com/docs/en/vs-code), [headless](https://code.claude.com/docs/en/headless), [agent-sdk/secure-deployment](https://code.claude.com/docs/en/agent-sdk/secure-deployment) |
| `src/content/docs/10-unreleased-bigpicture/01-model-system.mdx` | 모델 선택·추론 노력·비용 | 수정 | 모델 선택·추론 노력·비용; [model-config](https://code.claude.com/docs/en/model-config), [fast-mode](https://code.claude.com/docs/en/fast-mode), [cli-reference](https://code.claude.com/docs/en/cli-reference), [agent-sdk/cost-tracking](https://code.claude.com/docs/en/agent-sdk/cost-tracking) |
| `src/content/docs/10-unreleased-bigpicture/02-buddy-kairos.mdx` | Agent teams와 병렬 세션 | 유지 | 기존 핵심 설명 유지; 확인 날짜·공식 링크 점검; [agent-teams](https://code.claude.com/docs/en/agent-teams), [sub-agents](https://code.claude.com/docs/en/sub-agents) |
| `src/content/docs/10-unreleased-bigpicture/03-ultraplan-cost.mdx` | Plan mode와 계획 검토 | 수정 | 공개 동작·예제·퀴즈 정합성 교정; [permission-modes](https://code.claude.com/docs/en/permission-modes), [common-workflows](https://code.claude.com/docs/en/common-workflows), [agent-sdk/cost-tracking](https://code.claude.com/docs/en/agent-sdk/cost-tracking) |
| `src/content/docs/10-unreleased-bigpicture/04-desktop-entrypoints.mdx` | 공식 진입점과 작업 환경 | 수정 | 공개 동작·예제·퀴즈 정합성 교정; [overview](https://code.claude.com/docs/en/overview), [remote-control](https://code.claude.com/docs/en/remote-control), [agent-sdk/overview](https://code.claude.com/docs/en/agent-sdk/overview) |
| `src/content/docs/10-unreleased-bigpicture/05-architecture-synthesis.mdx` | 공개 기능 중심의 전체 조망 | 수정 | 공개 동작·예제·퀴즈 정합성 교정; [features-overview](https://code.claude.com/docs/en/features-overview), [agent-sdk/claude-code-features](https://code.claude.com/docs/en/agent-sdk/claude-code-features), [security](https://code.claude.com/docs/en/security) |

## 퀴즈 점검

| 데이터 경로 | 문항 수 | 판단 |
| --- | --- | --- |
| `public/data/quiz/01-core-architecture.json` | 12 | 전체 선택지·정답·해설 검토; 본문과 정합성 확인 |
| `public/data/quiz/02-tool-system.json` | 12 | 전체 선택지·정답·해설 검토; 본문과 정합성 확인 |
| `public/data/quiz/03-agent-intelligence.json` | 10 | 전체 선택지·정답·해설 검토; 본문과 정합성 확인 |
| `public/data/quiz/04-permissions-security.json` | 12 | 전체 선택지·정답·해설 검토; 본문과 정합성 확인 |
| `public/data/quiz/05-memory-context.json` | 12 | 전체 선택지·정답·해설 검토; 본문과 정합성 확인 |
| `public/data/quiz/06-interface-ui.json` | 10 | 전체 선택지·정답·해설 검토; 본문과 정합성 확인 |
| `public/data/quiz/07-infrastructure.json` | 12 | 전체 선택지·정답·해설 검토; 본문과 정합성 확인 |
| `public/data/quiz/08-connectivity.json` | 10 | 전체 선택지·정답·해설 검토; 본문과 정합성 확인 |
| `public/data/quiz/09-sdk-programmatic.json` | 10 | 전체 선택지·정답·해설 검토; 본문과 정합성 확인 |
| `public/data/quiz/10-unreleased-bigpicture.json` | 10 | 전체 선택지·정답·해설 검토; 본문과 정합성 확인 |

총 37개 문항을 새 질문·선택지·정답·해설로 교체하고, 추가 해설에서 비밀 저장·스트림 래퍼·모델 기반 훅 보장을 교정했습니다. 버전별로 바뀌는 내부 개수와 구현 이름을 암기하는 문제는 공개 옵션·실패·검증 판단 문제로 변경했습니다.

## 실제 확인한 출처

모든 아래 출처의 확인 날짜는 **2026-10-05**입니다. 공식 문서 원문 전체를 Jina Reader로 읽거나 공식 웹 페이지 본문을 조회했습니다. 검색 요약만으로 새 기능을 확정하지 않았습니다. 직접 .md 요청의 403과 중간 Jina 429 이후 성공한 응답으로 재확인했습니다.

| 공식 URL | 조회 방식 | 결과 |
| --- | --- | --- |
| [agent-sdk/claude-code-features](https://code.claude.com/docs/en/agent-sdk/claude-code-features) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [agent-sdk/cost-tracking](https://code.claude.com/docs/en/agent-sdk/cost-tracking) | 공식 웹 본문 조회 | 본문 조회 성공 |
| [agent-sdk/custom-tools](https://code.claude.com/docs/en/agent-sdk/custom-tools) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [agent-sdk/observability](https://code.claude.com/docs/en/agent-sdk/observability) | 공식 웹 본문 조회 | 본문 조회 성공 |
| [agent-sdk/overview](https://code.claude.com/docs/en/agent-sdk/overview) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [agent-sdk/permissions](https://code.claude.com/docs/en/agent-sdk/permissions) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [agent-sdk/secure-deployment](https://code.claude.com/docs/en/agent-sdk/secure-deployment) | 공식 웹 본문 조회 | 본문 조회 성공 |
| [agent-sdk/sessions](https://code.claude.com/docs/en/agent-sdk/sessions) | 공식 웹 본문 조회 | 본문 조회 성공 |
| [agent-sdk/typescript](https://code.claude.com/docs/en/agent-sdk/typescript) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [agent-teams](https://code.claude.com/docs/en/agent-teams) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [amazon-bedrock](https://code.claude.com/docs/en/amazon-bedrock) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [authentication](https://code.claude.com/docs/en/authentication) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [cli-reference](https://code.claude.com/docs/en/cli-reference) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [common-workflows](https://code.claude.com/docs/en/common-workflows) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [desktop-scheduled-tasks](https://code.claude.com/docs/en/desktop-scheduled-tasks) | 공식 웹 본문 조회 | 본문 조회 성공 |
| [fast-mode](https://code.claude.com/docs/en/fast-mode) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [features-overview](https://code.claude.com/docs/en/features-overview) | 공식 웹 본문 조회 | 본문 조회 성공 |
| [google-vertex-ai](https://code.claude.com/docs/en/google-vertex-ai) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [headless](https://code.claude.com/docs/en/headless) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [hooks](https://code.claude.com/docs/en/hooks) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [hooks-guide](https://code.claude.com/docs/en/hooks-guide) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [how-claude-code-works](https://code.claude.com/docs/en/how-claude-code-works) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [interactive-mode](https://code.claude.com/docs/en/interactive-mode) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [keybindings](https://code.claude.com/docs/en/keybindings) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [mcp](https://code.claude.com/docs/en/mcp) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [memory](https://code.claude.com/docs/en/memory) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [microsoft-foundry](https://code.claude.com/docs/en/microsoft-foundry) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [model-config](https://code.claude.com/docs/en/model-config) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [overview](https://code.claude.com/docs/en/overview) | 공식 웹 본문 조회 | 본문 조회 성공 |
| [permission-modes](https://code.claude.com/docs/en/permission-modes) | 공식 웹 본문 조회 | 본문 조회 성공 |
| [permissions](https://code.claude.com/docs/en/permissions) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [plugins](https://code.claude.com/docs/en/plugins) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [plugins-reference](https://code.claude.com/docs/en/plugins-reference) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [remote-control](https://code.claude.com/docs/en/remote-control) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [routines](https://code.claude.com/docs/en/routines) | 공식 웹 본문 조회 | 본문 조회 성공 |
| [sandboxing](https://code.claude.com/docs/en/sandboxing) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [scheduled-tasks](https://code.claude.com/docs/en/scheduled-tasks) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [security](https://code.claude.com/docs/en/security) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [sessions](https://code.claude.com/docs/en/sessions) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [settings](https://code.claude.com/docs/en/settings) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [setup](https://code.claude.com/docs/en/setup) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [skills](https://code.claude.com/docs/en/skills) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [sub-agents](https://code.claude.com/docs/en/sub-agents) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [tools-reference](https://code.claude.com/docs/en/tools-reference) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [vs-code](https://code.claude.com/docs/en/vs-code) | 공식 웹 본문 조회 | 본문 조회 성공 |
| [worktrees](https://code.claude.com/docs/en/worktrees) | Jina Reader of official page | HTTP 200 / 본문 확인 |
| [agent-sdk/user-input](https://code.claude.com/docs/en/agent-sdk/user-input) | 공식 웹 본문 조회 | 본문 조회 성공 |
| [agent-sdk/migration-guide](https://code.claude.com/docs/en/agent-sdk/migration-guide) | 공식 웹 본문 조회; platform 주소의 공식 리다이렉트 확인 | 본문 조회 성공 |

## 용어집

요청한 `https://poc.terms.kr/llms.txt`의 HTTP 404와 공식 현재 `https://terms.kr/llms.txt`의 HTTP 200은 상위 작업에서 확인했습니다. 공식 저장소 연결을 확인한 색인의 23개 JSON, 263개 용어를 제공받아 영문 표기·약어 확장을 대조했습니다. MCP는 기존 모델 컨텍스트 프로토콜 항목과 중복되어 추가 용어 표에서 제거했습니다. 신규 제품 용어의 정의와 공식 링크는 TERMS.md에 기록했습니다.

## 검증과 한계

- `pnpm build`: 첫 실행에서 Aside import 누락을 발견해 수정했습니다. 최종 실행 성공: 정적 52페이지(50개 챕터·홈·404), Pagefind 색인, sitemap 생성.
- 정적 검증 성공: JSON 퀴즈 스키마, 고유 ID, 선택지 중복·정답 인덱스, 총 110문항, 50개 챕터·10개 마운트, 각 본문 1,500자 이상.
- `git diff --check`: EOF 빈 줄을 제거한 뒤 성공.
- 실제 Claude 로그인·과금 호출·MCP 서버·클라우드 예약은 실행하지 않았습니다. 문서와 SDK 공개 타입 기준의 예제이며 실제 인증 환경의 통합 실행을 통과했다는 뜻은 아닙니다.
- 모델·플랜·Auto·실험 기능은 버전·계정·조직 정책에 따라 달라질 수 있어 각 장의 현재 레퍼런스와 설치 도움말을 다시 확인하도록 안내했습니다.
- GitHub topics 및 브라우저 렌더·내부 링크 검사는 상위 작업에서 수행합니다. Astro GFM 표 렌더 설정은 상위 작업에서 명시했습니다.

빌드에는 기존 Astro markdown 처리 옵션 및 Node module.register 사용에 대한 deprecation 경고가 있습니다. 출력 생성에는 실패하지 않았으며, 플랫폼·의존성 갱신은 이번 콘텐츠 수정 범위에 포함하지 않았습니다.

## 총괄 렌더링 검증

최종 빌드가 성공했으며 HTML 52개와 내부 링크 3,694개를 검사했다. 누락된 경로·앵커, Markdown 표의 텍스트 출력, KaTeX 오류는 없었다. Astro 6의 MDX 표 처리에 필요한 `markdown.gfm: true`를 명시했다. 이 호환 설정은 현재 버전에서 동작하며 향후 Astro 주요 버전 업그레이드 때 재검토한다.

실제 브라우저에서 1장 마지막 퀴즈를 검증했다. 기존 퀴즈 JSON 요청에 base 경로와 `data` 사이의 슬래시가 없어 로딩이 끝나지 않는 오류를 수정했다. 수정 후 12문항 중 첫 문항의 선택·정답 확인·해설·다음 문제 버튼이 표시되는 것을 확인했다. 대표 본문의 표도 HTML table로 표시됐다.

GitHub topics에는 기존 항목을 보존하면서 `agent-skills`, `hooks`를 추가하고 원격 조회로 반영을 확인했다. 본문 변경은 로컬 작업 트리에 있다.
