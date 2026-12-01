'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert');
const Q = require('../queue');

describe('queue', () => {
  it('must not change order', () => {
    const testSize = 10000;
    const testInput = [];
    for (let i = 0; i < testSize; i++) {
      testInput.push(Math.round(Math.random() * 1e9));
    }
    const q = new Q();
    const output = [];

    let cur = 0;
    while(cur < testSize) {
      const segSize = Math.round(Math.random() * (testSize - cur));
      for (let i = 0; i < segSize; i++) {
        q.push(testInput[cur+i]);
        assert.strictEqual(q.length, i + 1);
      }
      for (let i = 0; i < segSize; i++) {
        output[cur+i] = q.shift();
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
    const testInput = [1, 5, 7, 10, 4, 9];
    for (let i = 0; i < testInput.length; i++) {
      q.push(testInput[i]);
    }
    assert.strictEqual(q.at(0), 1);
    assert.strictEqual(q.at(-1), 9);
    assert.strictEqual(q.shift(), 1);
    assert.strictEqual(q.at(0), 5);
    assert.strictEqual(q.at(-1), 9);
    q.push(2);
    assert.strictEqual(q.at(0), 5);
    assert.strictEqual(q.at(-1), 2);
    q.push(3);
    assert.strictEqual(q.at(0), 5);
    assert.strictEqual(q.at(-1), 3);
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
