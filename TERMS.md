# 추가 용어

[terms.kr](https://terms.kr/llms.txt)에 있는 에이전트, 모델 컨텍스트 프로토콜 등은 해당 표기를 따릅니다. 아래는 공식 문서를 토대로 정리한 Claude Code 관련 추가 용어입니다.

| 용어 | 한국어 표기 | 정의 | 공식 근거 |
| --- | --- | --- | --- |
| Agent SDK | 에이전트 SDK | 애플리케이션 안에서 Claude Code의 도구 사용, 세션, 권한을 갖춘 에이전트 루프를 실행하기 위한 TypeScript·Python SDK입니다. | [Agent SDK 개요](https://code.claude.com/docs/en/agent-sdk/overview) |
| agent team | 에이전트 팀 | 리드 세션과 여러 팀원 세션이 공유 작업 목록과 메시지로 협업하는 Claude Code의 실험 기능입니다. | [Agent teams](https://code.claude.com/docs/en/agent-teams) |
| subagent | 서브에이전트 | 주 에이전트가 독립 하위 작업을 위임하고 결과를 받는 작업 단위입니다. | [Agents](https://code.claude.com/docs/en/sub-agents) |
| Remote Control | 원격 제어 | 다른 기기에서 로컬 컴퓨터의 Claude Code 세션을 이어서 제어하는 기능입니다. | [Remote Control](https://code.claude.com/docs/en/remote-control) |
| Plan mode | 계획 모드 | 파일 변경 전에 계획을 세우고 검토하도록 제한하는 Claude Code 권한 모드입니다. | [Permission modes](https://code.claude.com/docs/en/permission-modes) |
| hook | 훅 | Claude Code 생명주기 이벤트에 연결해 명령·HTTP·모델 기반 검증 또는 자동화를 수행하는 핸들러입니다. | [Hooks](https://code.claude.com/docs/en/hooks) |
| skill | 스킬 | Claude가 필요할 때 불러 재사용하는 지침과 워크플로 묶음입니다. | [Skills](https://code.claude.com/docs/en/skills) |
| plugin | 플러그인 | skills, agents, hooks, MCP 설정 등을 묶어 배포·공유하는 확장 패키지입니다. | [Plugins](https://code.claude.com/docs/en/plugins/overview) |
| prompt injection | 프롬프트 인젝션 | 웹 문서나 외부 도구 결과에 섞인 지시가 모델의 원래 작업 또는 보안 경계를 바꾸도록 유도하는 공격·위험입니다. | [Security](https://code.claude.com/docs/en/security) |
| worktree | 워크트리 | 하나의 Git 저장소에서 별도 작업 디렉터리와 브랜치를 함께 사용해 변경을 격리하는 Git 기능입니다. | [Agent teams와 worktrees](https://code.claude.com/docs/en/agent-teams) |
| Fast mode | 빠른 모드 | 지원 모델에서 같은 품질로 응답 지연을 낮추는 유료 실행 설정입니다. | [공식 문서](https://code.claude.com/docs/en/fast-mode) |
| effort | 추론 노력 | 지원 모델의 추론 노력 수준을 조절하는 설정입니다. | [공식 문서](https://code.claude.com/docs/en/model-config) |
| cloud scheduled task | 클라우드 예약 작업 | 이전 이름은 루틴(Routines)입니다. 클라우드에서 일정·API·GitHub 이벤트에 따라 실행되는 저장된 작업 구성으로 연구 미리보기입니다. | [공식 문서](https://code.claude.com/docs/en/routines) |
| model alias | 모델 별칭 | opus·sonnet처럼 제공자와 버전에 따라 구체 모델로 해석되는 이름입니다. | [공식 문서](https://code.claude.com/docs/en/model-config) |
| JSONL | 줄별 JSON | 한 줄에 하나씩 JSON 메시지를 기록하는 스트리밍 데이터 형식입니다. | [공식 문서](https://code.claude.com/docs/en/headless) |
| Auto mode | 자동 모드 | 안전 분류기가 도구 호출을 검토하는 Claude Code 권한 모드입니다. | [공식 문서](https://code.claude.com/docs/en/permission-modes) |
| mod | 모드 확장 | Claude Code 내부에서 이벤트 처리 함수를 실행해 화면이나 도구 호출 동작을 바꾸는 플러그인입니다. 권한 모드(mode)와 구분합니다. | [Mods](https://code.claude.com/docs/en/plugins/mods/overview) |
| agent view | 에이전트 보기 | 여러 백그라운드 세션의 상태를 한 화면에서 확인하고 지시하는 연구 미리보기 기능입니다. | [Agent view](https://code.claude.com/docs/en/agent-view) |
| dynamic workflow | 동적 워크플로 | Claude가 작성한 스크립트로 많은 서브에이전트의 실행 순서와 중간 결과를 관리하는 기능입니다. | [Workflows](https://code.claude.com/docs/en/workflows) |
| managed settings | 관리 설정 | 조직이 배포하며 사용자나 프로젝트 설정으로 완화할 수 없는 Claude Code 설정입니다. | [Managed settings](https://code.claude.com/docs/en/managed-settings) |
| cloud session | 클라우드 세션 | 저장소를 격리된 원격 가상 머신에 복제해 작업하는 Claude Code 세션입니다. | [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web) |
| network secret | 네트워크 비밀 | 가상 머신 밖에 보관하고 지정한 호스트로 가는 요청에만 추가하는 자격 증명입니다. | [Cloud environments](https://code.claude.com/docs/en/cloud-environments) |
| structured output | 구조화된 출력 | 에이전트의 최종 결과를 JSON Schema로 검증해 데이터로 받는 기능입니다. | [Structured outputs](https://code.claude.com/docs/en/agent-sdk/structured-outputs) |
| prompt cache | 프롬프트 캐시 | 이전 요청과 똑같은 앞부분을 낮은 요금으로 다시 읽는 저장 영역입니다. | [Prompt caching](https://code.claude.com/docs/en/prompt-caching) |
