# 검증 가이드: 스트림 복구

**작성일**: 2026-12-14

## 사전 조건

```bash
# sync/upstream-20261214 브랜치에서 작업 중
git branch --show-current  # sync/upstream-20261214

# 작업 트리 클린
git status --porcelain
```

## 적용 명령

```bash
# cherry-pick 적용
git cherry-pick -x 03440cc9be0b2eb1375005c59ec2dc1f468403d2

# Upstream trailer 추가
git commit --amend --no-edit \
  --trailer "Upstream: https://github.com/mattermost/mattermost-plugin-agents/commit/03440cc9be0b2eb1375005c59ec2dc1f468403d2"
```

## 커밋 직후 검증

### 1. 영역별 Go 테스트

```bash
go test ./conversations/... -count=1
go test ./streaming/... -count=1
go test ./meetings/... -count=1
go test ./store/... -count=1
go test ./toolrunner/... -count=1
```

### 2. 스타일 게이트

```bash
make check-style
```

### 3. 전체 테스트 (머지 전 필수)

```bash
make test
make check
```

## 예상 결과

| 검사 | 예상 결과 |
|---|---|
| `go test ./conversations/...` | 통과 (regeneration, tool_approval, wakeup 포함) |
| `go test ./streaming/...` | 통과 (stream_recovery, turn_persistence 포함) |
| `go test ./store/...` | 통과 (turns_stream_status 포함) |
| `make check-style` | 통과 |
| `make test` | 통과 |

## DB 마이그레이션 확인

플러그인 활성화 시 migration 000015·000016이 자동 적용된다. `ADD COLUMN IF NOT EXISTS`이므로 재시도에 안전하다.

```sql
-- 적용 확인 (Mattermost 플러그인 DB 직접 접근 가능한 경우)
SELECT column_name FROM information_schema.columns
WHERE table_name = 'llm_turns'
  AND column_name IN ('status', 'updatedat', 'runpostid');
```

## 회귀 판정 기준

기준선: cherry-pick 전 `make test` 실패 목록.  
머지 전: cherry-pick 후 `make test` 실패 목록과 비교해 신규 실패가 없어야 한다.
