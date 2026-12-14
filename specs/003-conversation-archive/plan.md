# 구현 계획: 대화 보관

**브랜치**: `sync/upstream-20261214` | **작성일**: 2026-12-14 | **명세**: [spec.md](spec.md)

## 요약

원본 커밋 `13c014ec`를 그대로 cherry-pick한다. 현재 브랜치에서 충돌 없이 적용되고, 커밋이 건드리는 57개 파일 중 포크가 수정한 파일은 없다. 포크 쪽에서 따로 맞출 코드는 없다.

## 기술 컨텍스트

**언어/버전**: Go 1.26, TypeScript/React

**저장소**: PostgreSQL 플러그인 DB

**테스트**: `go test`, Jest

**프로젝트 유형**: Mattermost 서버 플러그인

**제약**: `public/bridgeclient/` 공개 API를 바꾸지 않는다. 이 커밋도 바꾸지 않는다.

## Constitution Check

- **원칙 I(품질 게이트)**: 반영 직후 바뀐 Go 패키지와 웹앱 테스트, `make check-style`을 실행한다. 세션을 마감할 때 `make test` 결과를 기준선 실패 목록과 비교한다.
- **원칙 VI(작업 브랜치)**: `sync/upstream-20261214`에서 작업한다.
- **AGENTS.md 보안 규칙**: 새 상태 변경 경로(`POST /conversations/:id/archive`)에 감사 이벤트가 등록된다. 루트 포스트 조회 실패는 닫힌 쪽으로 처리된다. 대화는 ID로 참조된다.
- **conversations/AGENTS.md**: 재생성·후속 턴·조회 경로가 루트 포스트 확인을 다시 하므로 지침과 맞는다.

## 마이그레이션 000017

```sql
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_llm_conversations_thread_bot_user_all
    ON LLM_Conversations(RootPostID, BotID, UserID);
```

- 인덱스만 추가하고 데이터를 바꾸지 않는다.
- `CONCURRENTLY`로 만들어 쓰기를 막지 않는다. 파일 맨 앞에 `-- morph:nontransactional`이 있다.
- 이전 플러그인 버전도 이 스키마에서 동작한다.
- 원본의 검토 문서: `store/migrations/reviews/000017_conversations_thread_bot_user_index.md`

## 기존 데이터

- 지금 `DeleteAt > 0`인 대화는 루트 포스트를 지울 때 soft-delete된 것뿐이다(`MessageHasBeenDeleted` → `DeleteConversationsForDeletedPost`).
- 반영 뒤 이 행들은 "보관됨"으로 읽히지만, 루트 포스트가 없으므로 `conversation.CheckRootPost`가 "없음"으로 처리한다.
- 따라서 데이터 이전은 필요 없다.

## 적용 절차

```bash
git cherry-pick -x 13c014ecd3ed1498994db7fc3d0177918407df9d
git commit --amend --no-edit \
  --trailer "Upstream: https://github.com/mattermost/mattermost-plugin-agents/commit/13c014ecd3ed1498994db7fc3d0177918407df9d"
```

## 검증

```bash
go test ./conversation/... ./conversations/... ./store/... ./api/... ./threads/... ./channels/... ./server/... -count=1
cd webapp && npx jest src/hooks/use_agent_threads.test.tsx src/components/agents src/components/rhs
cd webapp && npm run check-types
make check-style
```

e2e(`e2e/tests/agents/agents-product-view.spec.ts`)는 기존 spec에 추가된 테스트이므로 shard 배정을 바꿀 필요가 없다. 실행은 CI에 맡긴다.

## 후속 작업

- `webapp/src/i18n/ko.json`에 새 키 4개를 번역한다: `6fey2zpq`, `IFnCCweY`, `hrgo+Ele`, `t278jpiN`.
