'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert');
const Q = require('../queue');

const MAX32 = 0xffffffff + 1;
function splitmix32(a) {
  return () => {
    a |= 0;
    a = (a + 0x9e3779b9) | 0;
    let t = a ^ (a >>> 16);
    t = Math.imul(t, 0x21f0aaad);
    t = t ^ (t >>> 15);
    t = Math.imul(t, 0x735a2d97);
    t = t ^ (t >>> 15);
    return (t >>> 0) / MAX32;
  };
}

function createRandomInput(size = 10000, seed = undefined) {
  if (seed === undefined) {
    seed = (Math.random() * MAX32) >>> 0;
  }
  const rng = splitmix32(seed);
  return Array.from({ length: size }, () => rng() * MAX32);
}

describe('queue', () => {
  const testInput = createRandomInput(10000);
  Object.freeze(testInput);

  it('must not change order', () => {
    const q = new Q();
    const output = [];

    let cur = 0;
    const testSize = testInput.length;
    while (cur < testSize) {
      const segSize = Math.round(Math.random() * (testSize - cur));
      for (let i = 0; i < segSize; i++) {
        q.push(testInput[cur + i]);
        assert.strictEqual(q.length, i + 1);
      }
      for (let i = 0; i < segSize; i++) {
        output[cur + i] = q.shift();
        assert.strictEqual(q.length, segSize - i - 1);
      }
      cur += segSize;
    }
    assert.deepStrictEqual(output, testInput);
  });

  it('must return properly when empty', () => {
    const q = new Q();
    assert.strictEqual(q.length, 0);
    assert.strictEqual(q.shift(), undefined);
  });

  it('must provide proper head & tail values', () => {
    const q = new Q();
    assert.strictEqual(q.at(0), undefined);
    assert.strictEqual(q.at(-1), undefined);

    let head = 0;
    let tail = Math.floor(testInput.length / 2) - 1;
    for (let i = 0; i <= tail; i++) {
      q.push(testInput[i]);
    }
    assert.strictEqual(q.at(0), testInput[0]);
    assert.strictEqual(q.at(-1), testInput[tail]);

    while (q.length > 1) {
      assert.strictEqual(q.shift(), testInput[head++]);
      assert.strictEqual(q.at(0), testInput[head]);
      assert.strictEqual(q.at(-1), testInput[tail]);
    }

    assert.strictEqual(q.shift(), testInput[head++]);
    assert.strictEqual(q.at(0), undefined);
    assert.strictEqual(q.at(-1), undefined);

    while (tail < testInput.length - 1) {
      q.push(testInput[++tail]);
      assert.strictEqual(q.at(0), testInput[head]);
      assert.strictEqual(q.at(-1), testInput[tail]);
    }

    while (q.length > 0) {
      q.shift();
    }
    assert.strictEqual(q.at(0), undefined);
    assert.strictEqual(q.at(-1), undefined);
  });

  it('.at(idx) must return `undefined` when idx is neither 0 nor -1', () => {
    const q = new Q();
    assert.strictEqual(q.at(1), undefined);
    const testInput = [1, 5, 7, 10, 4, 9];
    for (let i = 0; i < testInput.length; i++) {
      q.push(testInput[i]);
    }
    for (let i = 1; i < testInput.length - 1; i++) {
      assert.strictEqual(q.at(i), undefined);
    }
  });
});
