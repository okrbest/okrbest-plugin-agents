# 데이터 모델: 스트림 복구

**작성일**: 2026-12-14

## LLM_Turns 테이블 변경

| 컬럼 | 타입 | DEFAULT | 설명 |
|---|---|---|---|
| `Status` | TEXT NOT NULL | `'complete'` | 스트림 상태. `'streaming'` 또는 `'complete'` |
| `UpdatedAt` | BIGINT NOT NULL | `0` | 복구 스위퍼용 마지막 갱신 타임스탬프 (Unix ms) |
| `RunPostID` | TEXT | NULL | 현재 실행 중인 포스트 ID. 복구 클레임 잠금에 사용 |

인덱스:
```sql
CREATE INDEX IF NOT EXISTS idx_llm_turns_streaming_updatedat
    ON LLM_Turns(UpdatedAt) WHERE Status = 'streaming';
```

복구 스위퍼는 `Status = 'streaming' AND UpdatedAt < (now - timeout)`으로 조회한다. partial index로 완료된 턴을 스캔에서 제외한다.

## 상태 전이

```
[생성] → Status='streaming'
         ↓ 스트림 정상 완료
      Status='complete'

[생성] → Status='streaming'
         ↓ 플러그인 재시작·노드 손실
      Status='streaming', UpdatedAt 타임아웃
         ↓ 복구 스위퍼 처리
      Status='complete' (포스트에 중단 알림 추가)
```

## LLM_Conversations 보장

이전에는 일부 흐름이 `LLM_Conversations` 행 없이 포스트를 생성했다. 이번 변경 후:

- 채팅 DM, 채널 @멘션: 기존과 동일하게 보장됨
- **회의 요약** (신규): `meeting_summary` operation으로 `LLM_Conversations` 행 생성
- **채널 분석** (신규): `analyzed_channel_id` prop에 채널 ID 저장, `LLM_Conversations` 행 보장
- 모든 포스트에 `conversation_id` prop 첨부

## conversation_id 없는 기존 포스트 처리

| 흐름 | 이전 동작 | 이후 동작 |
|---|---|---|
| regenerate | 충돌 또는 `GetPost("")` 오류로 실패 | 명확한 오류 반환 |
| requester 확인 | `llm_requester_user_id` prop 조회 | `conversation_id` → `LLM_Conversations` 조회. prop 없으면 거부 |
| 회의 요약 접근 | 항상 트랜스크립트 포함 | 파일 접근 권한 없으면 트랜스크립트 턴 제외 |
