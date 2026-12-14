# 조사 결과: 스트림 복구

**작성일**: 2026-12-14

## cherry-pick 가능성

| 항목 | 결과 |
|---|---|
| 텍스트 충돌 (HEAD 기준) | CLEAN |
| 마이그레이션 번호 | 현재 최고 000014, 추가 000015·000016 — 충돌 없음 |
| 포크 겹침 | 없음 (해당 경로에 포크 자체 커밋 없음) |
| 보호 경로 | 없음 |

**결정:** cherry-pick 직접 적용.

## DB 스키마 변경

```sql
-- migration 000015
ALTER TABLE LLM_Turns
    ADD COLUMN IF NOT EXISTS Status TEXT NOT NULL DEFAULT 'complete';
ALTER TABLE LLM_Turns
    ADD COLUMN IF NOT EXISTS UpdatedAt BIGINT NOT NULL DEFAULT 0;
CREATE INDEX IF NOT EXISTS idx_llm_turns_streaming_updatedat
    ON LLM_Turns(UpdatedAt) WHERE Status = 'streaming';

-- migration 000016
ALTER TABLE LLM_Turns
    ADD COLUMN IF NOT EXISTS RunPostID TEXT;
```

`ADD COLUMN IF NOT EXISTS` 구문이므로 재실행에 안전하다.
기존 행의 `Status`는 DEFAULT `'complete'`로 채워지므로 복구 스위퍼가 오래된 행을 잘못 복구 대상으로 삼지 않는다.

## Breaking Change 범위

- `llm_requester_user_id` post prop 제거 → `conversation_id` 기반 소유권 확인으로 대체.
- 이전 버전에서 생성된 포스트(`conversation_id` 없는 회의 요약, 채널 분석 포스트)는 regenerate·requester-only 기능을 잃는다. 오류 없이 실패한다.
- `public/bridgeclient/` 공개 API 영향 없음.

## conversations/AGENTS.md 지침 반영 사항

1. 권한 재확인 — regenerate·follow-up·fetch 경로마다 채널·파일 접근 권한을 재확인해야 한다. 커밋이 `GET /conversations/{id}`에서 녹화 파일 접근 불가 시 트랜스크립트 턴을 제외하는 것은 이 지침을 준수한다.
2. stop과 regenerate는 전체 실행을 종료한다 — 커밋이 "스트리밍 중 regenerate 거부" 로직을 추가하므로 이 지침과 일치한다.

## 적용 후 검증 대상

```bash
go test ./conversations/... ./streaming/... ./meetings/... ./store/...
make check-style
make test
```
