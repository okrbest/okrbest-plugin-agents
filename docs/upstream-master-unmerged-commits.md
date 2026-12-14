# upstream-master 미반영 커밋 목록

`master`에 반영되지 않은 `upstream-master`(mattermost/mattermost-plugin-agents) 커밋 목록 (오래된 순).
`/speckit-sync` 스킬이 이 목록을 갱신·소비한다. 반영 완료된 커밋은 목록에서 제거된다.

- 갱신일: 2026-12-14 14:53
- 기준: `git log master..upstream-master` − 처리 완료(cherry-pick/adapt 커밋 본문의 upstream 참조, 하단 부록의 제외·spec 전환)
- 남은 커밋: 70개

**마지막 반영 커밋:** `03440cc9` | [Recover LLM responses interrupted by plugin upgrades, restarts and node loss (#1105)](https://github.com/mattermost/mattermost-plugin-agents/commit/03440cc9be0b2eb1375005c59ec2dc1f468403d2) | 2026-11-13

| 커밋 해시 | 커밋 제목 | 커밋 일자 |
|---|---|---|
| ef40206c | [Show pinned skills in the agent empty state (#1195)](https://github.com/mattermost/mattermost-plugin-agents/commit/ef40206c66e89db9487974c433d29cec875ebcaa) | 2026-11-10 |
| a3ee7ba5 | [Route artifact messages through the server's isolated frame registry (#1169)](https://github.com/mattermost/mattermost-plugin-agents/commit/a3ee7ba56ef403d1a5e30e583596b3d4cd68d4f6) | 2026-11-13 |
| 3716b8e1 | [\[MM-63642\] Ship an SVG plugin icon (#1204)](https://github.com/mattermost/mattermost-plugin-agents/commit/3716b8e1c870d7dca8c4b645bb92b21955b9c0fa) | 2026-11-13 |
| da3ba3e9 | [bifrost: let Gemini/Vertex combine native web search with function tools (#1202)](https://github.com/mattermost/mattermost-plugin-agents/commit/da3ba3e99650d695fcecd254d8b26f57ff464908) | 2026-11-13 |
| ea7138b6 | [\[MM-71628\] Show only created or chatted agents in the sidebar's Your agents (#1189)](https://github.com/mattermost/mattermost-plugin-agents/commit/ea7138b6520da690eaabe2ce84d1073ba3d79bd7) | 2026-11-13 |
| c922dfa2 | [Keep completed tool rounds visible when reloading a streaming response (#1209)](https://github.com/mattermost/mattermost-plugin-agents/commit/c922dfa22da6fdaf0b8d3eb5afcc0be099449109) | 2026-11-13 |
| 2fae8211 | [prompts: read the channel when a person's search hits don't address the question (#1210)](https://github.com/mattermost/mattermost-plugin-agents/commit/2fae8211c7bc3db381ab14a9b17034246122598c) | 2026-11-13 |
| 133bc90f | [fix: keep credentials and query text out of websearch spans and logs (#1206)](https://github.com/mattermost/mattermost-plugin-agents/commit/133bc90fe4f393162a93257627bdab313eb3af4d) | 2026-11-13 |
| 2aa570f3 | [docs: rewrite the Agents docs by audience and task (#1170)](https://github.com/mattermost/mattermost-plugin-agents/commit/2aa570f3342beec06218be5ad59abd7a68897f2f) | 2026-11-13 |
| 75c0679e | [docs: fix stale githubSecurityAskTools comment in vetted_tools.go (#1205)](https://github.com/mattermost/mattermost-plugin-agents/commit/75c0679e4ba710d24f73c82f142daf576721ae8a) | 2026-11-13 |
| 5a5ef7d3 | [prompts: cite the answering post, not the question, in search bar answers (#1211)](https://github.com/mattermost/mattermost-plugin-agents/commit/5a5ef7d3c988d5cb9f6f8663894f604a21d73e3e) | 2026-11-13 |
| c3c841d9 | [ci: write release notes after the release is published (#1186)](https://github.com/mattermost/mattermost-plugin-agents/commit/c3c841d93369599efc3cc6d9aab8d70eba5fb883) | 2026-11-13 |
| 89782e61 | [e2e: wait for the first reply text before asserting its length in channel analysis integration spec (#1187)](https://github.com/mattermost/mattermost-plugin-agents/commit/89782e6190f68e2ac6fd3fc98819146b7f14e00d) | 2026-11-13 |
| 4f3f40bf | [webapp: list a new chat in the sidebar while its first reply streams (#1185)](https://github.com/mattermost/mattermost-plugin-agents/commit/4f3f40bf25870e57326605209bfbf2416dfa642a) | 2026-11-13 |
| 2adeef67 | [webapp: render opaque IDs in tool calls as human-readable names (#1176)](https://github.com/mattermost/mattermost-plugin-agents/commit/2adeef679975535b0f9dcdc4b21e0d502d935074) | 2026-11-13 |
| 742a8557 | [Fix startup races between the Agents plugin and plugin MCP servers (#1139)](https://github.com/mattermost/mattermost-plugin-agents/commit/742a855776041408c1a1907012a1498d6f30a802) | 2026-11-13 |
| a8814a75 | [\[MM-71894\] Let system admins see and assign MCP servers whose access policy denies them (#1213)](https://github.com/mattermost/mattermost-plugin-agents/commit/a8814a75343ae778e3b488d89cb6dcb94cf9085b) | 2026-11-16 |
| 0532c46c | [MM-71650: update meeting transcription handling (#1194)](https://github.com/mattermost/mattermost-plugin-agents/commit/0532c46c726988ac96e509cdab9d589fdb1bf95f) | 2026-11-16 |
| eb9ee6d7 | [fix: keep Gemini web-search answers from folding into tool activity (#1212)](https://github.com/mattermost/mattermost-plugin-agents/commit/eb9ee6d75709800dbd949dc12fc15a8c564defe9) | 2026-11-16 |
| c9b88be2 | [e2e: tolerate the tool result text rendering twice in the unsafe image test (#1217)](https://github.com/mattermost/mattermost-plugin-agents/commit/c9b88be2bed3a2878063adf45a1c50013a0c6d0a) | 2026-11-17 |
| 13c014ec | [Add conversation archive to the Agents product view (#1161)](https://github.com/mattermost/mattermost-plugin-agents/commit/13c014ecd3ed1498994db7fc3d0177918407df9d) | 2026-11-17 |
| 845585f9 | [Recover approved tool runs interrupted by restarts and crashes (#1138)](https://github.com/mattermost/mattermost-plugin-agents/commit/845585f900c1525ee0a367b2d86ad0dedce60145) | 2026-11-17 |
| 96ecd17c | [Mask stored credentials in the admin config API (#1009)](https://github.com/mattermost/mattermost-plugin-agents/commit/96ecd17ce4d4b6cbcec1abcd2a9173759b4e85e1) | 2026-11-17 |
| 545d87e5 | [fix: refetch a remounted post's streaming turn instead of waiting for the stale timer (#1221)](https://github.com/mattermost/mattermost-plugin-agents/commit/545d87e581e39fb5522dad5fd5dd31d3e04a935d) | 2026-11-18 |
| 269dba73 | [webapp: regenerate host editor contract snapshot (#1191)](https://github.com/mattermost/mattermost-plugin-agents/commit/269dba732ace84b42cb0ed7d2f36f8a81c23ea34) | 2026-11-17 |
| be33ec82 | [fix: don't render the answer twice while the end refetch is pending (#1222)](https://github.com/mattermost/mattermost-plugin-agents/commit/be33ec820e1aff77de89f5b3ba54c41e57d402d2) | 2026-11-18 |
| 6311e067 | [test: expect the one mount refetch in the heartbeating approved-call test (#1233)](https://github.com/mattermost/mattermost-plugin-agents/commit/6311e067b78349ce1ff302f97b9ee6da5b8c6cc9) | 2026-11-18 |
| eef37e89 | [Let HTML artifacts download files, and tell the model what artifacts can't do (#1218)](https://github.com/mattermost/mattermost-plugin-agents/commit/eef37e8926dd0e3b031f83e80cd75e0c1421b08e) | 2026-11-19 |
| 063eea37 | [Move the Agents settings into the Agents product and let system admins delegate access (#1166)](https://github.com/mattermost/mattermost-plugin-agents/commit/063eea37c9b093339b68458c9c29a46448ee34bc) | 2026-11-19 |
| ebc51ba5 | [test: wait for each follow-up request before the next approval in the out-of-order replay test (#1234)](https://github.com/mattermost/mattermost-plugin-agents/commit/ebc51ba5597e84b3de526eaadb08de80f9a428e0) | 2026-11-19 |
| 95b2a011 | [Use Compass Dropdown alpha.33 for the chat title (#1231)](https://github.com/mattermost/mattermost-plugin-agents/commit/95b2a011ab0727875bb7c47533d5bc7a71253bc4) | 2026-11-19 |
| c9649f0b | [Add All agent chats to the open RHS chat menu (#1225)](https://github.com/mattermost/mattermost-plugin-agents/commit/c9649f0b0668b229b75d73d13e7df0f67f9a6123) | 2026-11-19 |
| 219c7763 | [fix: keep the external MCP caller's protocol version off proxied plugin calls (#1228)](https://github.com/mattermost/mattermost-plugin-agents/commit/219c77635ce80516f32903a169f4d1889fb743ef) | 2026-11-19 |
| 1c495495 | [mcp: add create, update and delete custom group tools (#1193)](https://github.com/mattermost/mattermost-plugin-agents/commit/1c4954958477fa9e76d17519462afd7d6b4f1caf) | 2026-11-20 |
| c4b85f71 | [docs: refresh AGENTS.md files and add agent-derived tooling guards (#1243)](https://github.com/mattermost/mattermost-plugin-agents/commit/c4b85f714f4d6638ad3cd64f8ffc0d1254b4ff69) | 2026-11-20 |
| 2ccb6595 | [Remove Google Custom Search web search provider (#1241)](https://github.com/mattermost/mattermost-plugin-agents/commit/2ccb659577126bf4dd216166ae756d1ce6d45015) | 2026-11-20 |
| 917001c8 | [Replace small Go and webapp dependencies and remove unused webapp packages (#1246)](https://github.com/mattermost/mattermost-plugin-agents/commit/917001c84f6e98e4baf4afbd3b4201e84176d90d) | 2026-11-20 |
| 94f7218c | [fix: custom Gin recovery middleware and quiet 401/403 plugin MCP startup probes (#1253)](https://github.com/mattermost/mattermost-plugin-agents/commit/94f7218cf9cbc0378600600e1c58b19d12c9958a) | 2026-11-20 |
| 21ef14fb | [docs: fix stale settings paths, deduplicate guides, and refresh Skills image (#1245)](https://github.com/mattermost/mattermost-plugin-agents/commit/21ef14fb90b7957fe70a9d22324bc9bebfdc43f5) | 2026-11-20 |
| 679ed5fc | [webapp: make Agents settings help text more concise (#1239)](https://github.com/mattermost/mattermost-plugin-agents/commit/679ed5fc3f081c17c6899e5a953657d6a17451d9) | 2026-11-23 |
| a9554046 | [Cut LLM eval cost: label-gated PR evals, prompt caching, cheaper OpenAI models, flex tier (#1247)](https://github.com/mattermost/mattermost-plugin-agents/commit/a9554046541d0bb02b66000d22005a3305f76314) | 2026-11-23 |
| 6ce4df1c | [docs: streamline README and refresh hero screenshot (#1244)](https://github.com/mattermost/mattermost-plugin-agents/commit/6ce4df1cbc6364822fd39ab9ac734fda21da950c) | 2026-11-23 |
| 12001873 | [Unify global and per-agent MCP tools interfaces (#1248)](https://github.com/mattermost/mattermost-plugin-agents/commit/1200187301eeba55a6ff235d30918f1d1b01fab1) | 2026-11-23 |
| 1a3e031d | [Live dictation: server side (Phase 1, OpenAI) (#1237)](https://github.com/mattermost/mattermost-plugin-agents/commit/1a3e031de3cec23bd596d9c9fdab444aae3c2bab) | 2026-11-25 |
| 0821fa96 | [webapp: live dictation (Phase 1, OpenAI) (#1236)](https://github.com/mattermost/mattermost-plugin-agents/commit/0821fa968375a1b91317dbca334f99044969df23) | 2026-11-25 |
| 870b6d80 | [MCP: add per-server OAuth authorization parameters (#1232)](https://github.com/mattermost/mattermost-plugin-agents/commit/870b6d80d168fe4a3cc2a72c3131a20161455524) | 2026-11-26 |
| 4b3e855c | [Fix MCP OAuth discovery for query-carrying server URLs and preserve state across URL edits (#1261)](https://github.com/mattermost/mattermost-plugin-agents/commit/4b3e855ccc5edf8274122b8071409d7a19c02ed3) | 2026-11-27 |
| ff9c3af7 | [Enforce deleted-root checks at HTTP and conversation boundaries (#1219)](https://github.com/mattermost/mattermost-plugin-agents/commit/ff9c3af758d65db647a535e48b0fae002bd43190) | 2026-11-27 |
| 883df8f1 | [test: give the healthy plugin a realistic discovery deadline in the timed-out plugin test (#1235)](https://github.com/mattermost/mattermost-plugin-agents/commit/883df8f19cabb6406602c71e9be54d7ece6c4c3b) | 2026-11-27 |
| 650fab32 | [fix: wait for the earlier run to release the post before refusing a tool decision (#1257)](https://github.com/mattermost/mattermost-plugin-agents/commit/650fab320e658d30771d19f256bda8b0a0b41e5a) | 2026-11-27 |
| 44bc8f45 | [Show agent DMs as the agent chat in Channels (#1165)](https://github.com/mattermost/mattermost-plugin-agents/commit/44bc8f45d692219b58b2d62bb267607a1c885565) | 2026-12-01 |
| 2f68016b | [Dictation: channel context hints for transcription accuracy (#1249)](https://github.com/mattermost/mattermost-plugin-agents/commit/2f68016b3b9e2e0ba168164f4bda6a929bcaacb3) | 2026-12-01 |
| cee69325 | [webapp: strip markdown from chat history previews (#1227)](https://github.com/mattermost/mattermost-plugin-agents/commit/cee69325af739ecced5abb57e9854508e2e3e2f5) | 2026-12-01 |
| 83e3ac8a | [webapp: restore Agents chat header title truncation (MAU-21) (#1258)](https://github.com/mattermost/mattermost-plugin-agents/commit/83e3ac8a9fa8ba1c45ef1de891f7745d4fbbef52) | 2026-12-01 |
| 5c3d299a | [Tell agents to refer to users by @username (#1251)](https://github.com/mattermost/mattermost-plugin-agents/commit/5c3d299abe6fd0d31d6def698b22ab88fb00a929) | 2026-12-03 |
| f3e5655e | [MM-69443: Reconcile anchored post text for viewers and LLM requests (#1220)](https://github.com/mattermost/mattermost-plugin-agents/commit/f3e5655e194cc0a4f83bb61ccb6ecd4683fc6d0a) | 2026-12-03 |
| 18c48ecc | [fix: also drop the duplicate live answer when earlier live rounds exist (#1254)](https://github.com/mattermost/mattermost-plugin-agents/commit/18c48ecc372dc500f599b78b7b53f2bb1640834d) | 2026-12-03 |
| d5263f81 | [Auto-detect service and agent model token limits and default unknown output limits to 0 (#1263)](https://github.com/mattermost/mattermost-plugin-agents/commit/d5263f812ba779142c85766734f71bee2729727a) | 2026-12-03 |
| ba9ef92d | [Support plugin-declared MCP tool policy defaults, review flow, and reset to defaults (#1250)](https://github.com/mattermost/mattermost-plugin-agents/commit/ba9ef92d0202d0b294c3283fac7806064f0ce37d) | 2026-12-03 |
| bc0749c6 | [webapp: use Compass MenuItem and PopoverMenuDivider in Skills submenu (#1268)](https://github.com/mattermost/mattermost-plugin-agents/commit/bc0749c6919bf16bc27125a3371e74aa6b0b1b71) | 2026-12-04 |
| 4f3f60bf | [Turn on host agent mode and composer Stop for agent chat (#1230)](https://github.com/mattermost/mattermost-plugin-agents/commit/4f3f60bfa25844b3e3a8fda7a5dc79eda85904a7) | 2026-12-04 |
| 16a74feb | [Add in-progress reply awareness for threads and conversations (#1272)](https://github.com/mattermost/mattermost-plugin-agents/commit/16a74febe5442c2cf7dd8f9d9054db140098c27c) | 2026-12-08 |
| fd815845 | [Use host FileDropZone for agent chat drag-and-drop (#1267)](https://github.com/mattermost/mattermost-plugin-agents/commit/fd815845f3f078d2f9a92e1281c9ea871e6d2dbc) | 2026-12-08 |
| b4f5aa19 | [Add scoped session plumbing for channel agent runs (#1132)](https://github.com/mattermost/mattermost-plugin-agents/commit/b4f5aa193aaa2d6891f50ff69616c92368c1f0bc) | 2026-12-09 |
| 604dc249 | [Add scoped channel mode for agents (#1133)](https://github.com/mattermost/mattermost-plugin-agents/commit/604dc2496dfde2d26dd806d1040ced328758e936) | 2026-12-09 |
| b0652842 | [Forward caller session ID to plugin MCP servers and expose File IDs for chat attachments (#1260)](https://github.com/mattermost/mattermost-plugin-agents/commit/b065284266a1947f903d0cdada241cb1abf667f9) | 2026-12-09 |
| 68dd2b1e | [Pin GitHub Actions to full-length commit SHAs (#1274)](https://github.com/mattermost/mattermost-plugin-agents/commit/68dd2b1ea44d82dedb4762826c9d1fa08c577fd2) | 2026-12-10 |
| 4cb4ece3 | [MM-70158: Route Bedrock requests to the Custom Endpoint URL (#1279)](https://github.com/mattermost/mattermost-plugin-agents/commit/4cb4ece36fea3f7554b76a7f020b5554b474f977) | 2026-12-11 |
| 8aba6498 | [Dictation: support Azure OpenAI transcription services (#1273)](https://github.com/mattermost/mattermost-plugin-agents/commit/8aba6498b9f011983f8ff3e8036ad611d33b190b) | 2026-12-11 |
| f30bb005 | [webapp: match Agents search footer to the host; use compass Dropdown and Icon (#1269)](https://github.com/mattermost/mattermost-plugin-agents/commit/f30bb0050259035438c1c0fd251d43af77e66110) | 2026-12-11 |

## 제외된 커밋

| 커밋 해시 | 커밋 제목 | 사유 |
|---|---|---|

## spec 전환 커밋

| 커밋 해시 | 커밋 제목 | spec |
|---|---|---|

| 03440cc9 | [Recover LLM responses interrupted by plugin upgrades, restarts and node loss (#1105)](https://github.com/mattermost/mattermost-plugin-agents/commit/03440cc9be0b2eb1375005c59ec2dc1f468403d2) | specs/002-stream-recovery |

## Mattermost 비공개 사설 모듈 커밋

| 커밋 해시 | 커밋 제목 | 비공개 모듈 · 비고 |
|---|---|---|
