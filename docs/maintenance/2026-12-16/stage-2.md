# 2026-12-16 점검 2

기준 커밋 `afff69fcd82914a9879f1d442810850e28315cb2`

검증 대상 · 회색조·이진 변환에서 투명 픽셀이 불투명해지는 오류

오류 수정 0건. 지정한 회귀 조건과 전체 검사를 통과했습니다.

GitHub에서 열린 이슈의 오류 관련 제목·라벨과 main 푸시의 최근 완료 CI 최대 100건을 조회했습니다. 이 범위의 미해결 신호는 0건입니다.

- `npm ci --offline --no-audit --no-fund` · 종료 0 · 2.3초
- `npm test -- tests/portfolio_boundary.test.ts` · 종료 0 · 0.9초 · 1 passed, 1 passed
- `npm test -- tests/portfolio_flow.test.ts` · 종료 0 · 0.8초 · 1 passed, 1 passed
- `npm test` · 종료 0 · 1.1초 · 4 passed, 5 passed
- `npm run build` · 종료 0 · 2.0초

## 독립 경계 조건

```typescript
import { expect, it } from 'vitest';
import { binary, grayscale } from '../src/preprocess.js';

it('portfolio boundary', () => {
  const data = new Uint8ClampedArray([0,0,0,0,255,255,255,255]);
  const p = {width:2,height:1,data,colorSpace:'srgb'} as ImageData;
  expect([...binary(p,128).data]).toEqual([0,0,0,0,255,255,255,255]);
  expect([...p.data]).toEqual([0,0,0,0,255,255,255,255]);
});
```
