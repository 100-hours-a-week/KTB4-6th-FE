<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## 협업 및 답변 방식

- 사용자의 질문에는 한국어로 핵심부터 간결하게 답한다. 설명만 요청한 경우 코드를 수정하지 않는다.
- 코드 변경 내용을 설명할 때는 이번 요청에서 실제로 변경한 파일만 `#### 파일 경로` 제목과 짧은 글머리 기호로 요약한다.
- 검증 결과는 통과한 항목과 실행하지 못했거나 실패한 항목을 구분해 알린다.
- 커밋·푸시·PR 생성은 사용자가 각각 명시적으로 요청했을 때만 수행한다.

## Next.js 버전 업그레이드

- `next` 버전을 올릴 때는 페이지별 `unstable_dynamicStaleTime`이 그대로 지원되는지 `node_modules/next` 코드와 릴리스 노트로 확인한다. 이름이 바뀌거나 없어지면 빌드는 통과하고 클라이언트 라우터 캐시 효과만 조용히 사라질 수 있다.
- `pnpm build`는 `scripts/check-next-unstable-config.mjs`로 지원 여부를 먼저 검사하고, 찾지 못하면 빌드를 중단한다.
- 검사를 통과해도 실제 동작은 production 빌드에서 확인한다. 설정한 페이지에 다시 들어갈 때 해당 페이지의 `_rsc` 요청이 나가지 않아야 한다.
