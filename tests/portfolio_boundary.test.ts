import { expect, it } from 'vitest';
import { binary, grayscale } from '../src/preprocess.js';

it('portfolio boundary', () => {
  const p = {width:1,height:1,data:new Uint8ClampedArray([18,41,80,57]),colorSpace:'srgb'} as ImageData;
  expect([grayscale(p).data[3],binary(p).data[3]], 'daily-regression').toEqual([57,57]);
});
