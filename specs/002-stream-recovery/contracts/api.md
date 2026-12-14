# API 계약 변경: 스트림 복구

**작성일**: 2026-12-14

## GET /conversations/{id} — 턴 상태 노출

기존 응답에 `turn_status` 필드가 추가된다. 웹앱이 이 값으로 중단 알림 표시 여부를 결정한다.

```json
{
  "id": "...",
  "turns": [
    {
      "id": "...",
      "role": "assistant",
      "content": "...",
      "status": "streaming" // 신규: "streaming" | "complete"
    }
  ]
}
```

**변경 사항:**
- `status = "streaming"`이면 웹앱이 대화 API를 한 번 더 조회한 뒤 중단 알림을 표시한다.
- 회의 요약의 경우, 호출자가 녹화 파일 접근 권한이 없으면 트랜스크립트 턴이 응답에서 제외된다.

## 제거된 post prop

| prop | 제거 이유 |
|---|---|
| `llm_requester_user_id` | `conversation_id` → `LLM_Conversations` 조회로 대체 |

## 추가된 post prop

| prop | 설명 |
|---|---|
| `conversation_id` | 모든 스트리밍 흐름에서 필수. `LLM_Conversations.ID` 참조 |
| `analyzed_channel_id` | 채널 분석 포스트 전용. 분석 대상 채널 ID |
