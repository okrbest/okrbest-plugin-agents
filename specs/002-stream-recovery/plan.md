# 구현 계획: 스트림 복구

**브랜치**: `sync/upstream-20261214` | **작성일**: 2026-12-14 | **명세**: [spec.md](spec.md)

## 요약

플러그인 재시작·HA 노드 손실로 끊긴 LLM 스트림을 자동 복구한다. 모든 스트리밍 흐름에 `LLM_Conversations` 행과 `conversation_id` prop을 보장하고, 복구 스위퍼가 타임아웃된 스트림을 감지해 처리한다. `llm_requester_user_id` prop을 제거하고 `conversation_id` 기반 소유권 확인으로 전환한다.

upstream commit `03440cc9`이 CLEAN cherry-pick 가능하고 포크 겹침이 없으므로 그대로 적용한다.

## 기술 컨텍스트

**언어/버전**: Go 1.26 (백엔드), TypeScript/React (webapp)  
**주요 의존성**: Mattermost Plugin API, `mattermost-plugin-agents` 내부 패키지  
**저장소**: PostgreSQL (플러그인 DB, `golang-migrate` 운용)  
**테스트**: `gotestsum` (Go), `jest` (webapp)  
**대상 플랫폼**: Linux 서버 (HA 환경 포함)  
**프로젝트 유형**: Mattermost 서버 플러그인  
**제약**: 기존 `public/bridgeclient/` API 변경 금지

## Constitution Check

**원칙 I (품질 게이트):**
- cherry-pick 직후: `go test ./conversations/... ./streaming/... ./store/... ./meetings/... ./toolrunner/...`
- 스타일: `make check-style`
- 머지 전: `make check`
- 기준선 diff로 회귀 판정

**원칙 VI (작업 브랜치):**
- 현재 `sync/upstream-20261214` 브랜치에서 작업 중 — 조건 충족

**conversations/AGENTS.md:**
- 커밋이 regenerate·follow-up·fetch 경로마다 채널·파일 접근 권한을 재확인하는 로직을 포함하므로 지침 준수
- 스트리밍 중 regenerate 거부 로직 포함 — 지침 준수

## 프로젝트 구조

### 명세 산출물

```text
specs/002-stream-recovery/
├── plan.md         ← 이 파일
├── spec.md
├── research.md     ← cherry-pick 가능성 확인
├── data-model.md   ← DB 스키마 변경
├── quickstart.md   ← 적용·검증 명령
└── contracts/
    └── api.md      ← API 계약 변경
```

### 소스 코드 (cherry-pick으로 적용)

```text
store/migrations/
├── 000015_llm_turns_stream_status.{up,down}.sql  (신규)
└── 000016_llm_turns_run_post_id.{up,down}.sql    (신규)

streaming/
├── recovery.go              (신규)
├── stream_recovery_test.go  (신규)
├── streaming.go             (수정)
└── post_modifier.go         (수정)

conversations/
├── conversations.go         (수정)
├── handle_messages.go       (수정)
├── regeneration.go          (수정)
└── ...

lifecycle/lifecycle.go       (신규)
server/stream_recovery.go    (신규)
server/main.go               (수정)
meetings/meeting_summarization.go (수정)
webapp/src/                  (여러 파일 수정)
```

## 적용 절차

### 1단계: 기준선 확보

```bash
make test 2>&1 | grep -E "^(FAIL|ok)" > /tmp/baseline-test.txt
```

### 2단계: cherry-pick 적용

```bash
git cherry-pick -x 03440cc9be0b2eb1375005c59ec2dc1f468403d2
git commit --amend --no-edit \
  --trailer "Upstream: https://github.com/mattermost/mattermost-plugin-agents/commit/03440cc9be0b2eb1375005c59ec2dc1f468403d2"
```

### 3단계: 커밋 직후 검증

```bash
go test ./conversations/... ./streaming/... ./store/... ./meetings/... ./toolrunner/... -count=1
make check-style
```

### 4단계: 머지 전 전체 게이트

```bash
make test 2>&1 | grep -E "^(FAIL|ok)" > /tmp/post-test.txt
diff /tmp/baseline-test.txt /tmp/post-test.txt  # 신규 실패 없어야 함
make check
```

## 프로젝트 검토

- **시작 브랜치와 기준 커밋**: `sync/upstream-20261214`, HEAD = `e97d460f` (커밋 #2 cherry-pick 직후)
- **관련 지침**: `AGENTS.md` 전체, `conversations/AGENTS.md`
- **영역 분리**: 단일 cherry-pick 커밋으로 전체 반영. 추가 분리 불필요
- **worktree**: 현재 `sync/upstream-20261214` 브랜치 재사용
- **실행 방식**: cherry-pick 단일 명령
- **리뷰**: cherry-pick 완료 후 `requesting-code-review` 적용
- **원본 충돌 가능성**: 없음 (CLEAN 확인)
- **기준선·게이트**: 위 1단계~4단계 참조
- **재현성**: `git cherry-pick 03440cc9` 명령 하나로 재현 가능
