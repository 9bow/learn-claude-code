# Claude Code 공개 기능 Deep Dive

Claude Code의 공개 문서와 CLI를 기준으로 도구 시스템, 에이전트 실행, 권한, 메모리, UI, MCP, Agent SDK를 구조적으로 학습하는 한국어 사이트입니다. 내부 구현으로 추정한 이름이나 문서화되지 않은 API는 사용법으로 다루지 않습니다.

## 대상

- Claude Code의 공개 기능과 안전한 작업 흐름을 이해하려는 개발자
- 도구 호출, 권한, 메모리, 컨텍스트, 확장 기능을 운영 관점에서 이해하려는 사용자
- 코딩 에이전트나 개발자 도구를 직접 설계하려는 엔지니어

## 구성

- 10개 섹션
- 59개 학습 챕터 + 홈 문서 1개
- 섹션별 복습 퀴즈 10개, 총 144문항
- Astro 7 + Starlight + React 기반

## 커리큘럼

1. 핵심 아키텍처: 공개 기능 경계, 설치·시작, 에이전트 루프, 스트리밍·예산, 대화·파일 상태
2. 도구 시스템: tool architecture, file tools, bash, search, web, extension
3. 에이전트 지능: subagent, multi-agent, 작업 조율, worktree isolation, prompts, 백그라운드 세션·동적 워크플로
4. 권한과 보안: permission architecture, rules, bash security, sandbox safety, 자동 모드 설정, 조직 정책·데이터 보존
5. 메모리와 컨텍스트: `CLAUDE.md`, context assembly, compaction, 파일 가져오기·규칙, auto memory
6. 인터페이스와 UI: 터미널 UI, interactive modes, commands, notifications, theme/keybindings
7. 인프라스트럭처: config, hooks, skills, sessions, plugins, error handling, 플러그인 제작·배포
8. 연결성과 확장: MCP overview/config, OAuth, Git integration, 원격 제어·세션 예약·클라우드 예약 작업, 코드 리뷰, 클라우드 세션
9. SDK와 프로그래매틱 사용: SDK 아키텍처, 승인과 세션 제어, TypeScript API, IDE/CI/CD, GitHub Actions·GitLab CI/CD, Python SDK·구조화된 출력
10. 공개 기능과 전체 조망: 모델 선택, agent teams, Plan mode, 공식 진입점, 비용·프롬프트 캐싱, 운영 원칙

## 로컬 개발

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

## 검증

변경 후에는 다음 명령으로 Starlight 콘텐츠, MDX, React 컴포넌트, 정적 자산 경로를 확인합니다.

```bash
pnpm build
```

## 콘텐츠 품질 기준

- 기능 설명은 Anthropic의 공개 문서와 현재 CLI 레퍼런스를 우선합니다.
- 실험 기능은 공개 상태와 알려진 제한을 함께 적고, 문서화되지 않은 이름·플래그·패키지를 사용법으로 제시하지 않습니다.
- 도구, 권한, MCP, skills, hooks, Agent SDK 설명은 최소 권한·검증·감사 원칙과 함께 정리합니다.

## 주요 경로

- 문서 본문: `src/content/docs/`
- 퀴즈 데이터: `public/data/quiz/`
- 공통 학습 컴포넌트: `src/components/learning/`
- 스타일: `src/styles/`
- 사이트 설정: `astro.config.mjs`

## 최신성 점검

2026년 12월 31일에 공식 문서의 목차와 비교해 빠져 있던 주제 9개 장을 추가하고, 훅·권한 규칙·샌드박스·MCP·명령 설명을 보완했습니다. 각 장의 참고 자료가 본문 아래에 표시되도록 했습니다.

[2026년 10월 5일 검토 기록](docs/content-audit-2026-10-05.md)에는 당시 공식 문서와 terms.kr 용어집을 기준으로 50개 챕터와 퀴즈 10개를 대조한 근거와 검증 결과가 있습니다.

## 라이선스

이 저장소의 문서와 코드는 [MIT 라이선스](LICENSE)를 따릅니다. 인용하거나 링크한 외부 자료의 권리는 각 저작권자에게 있습니다.
