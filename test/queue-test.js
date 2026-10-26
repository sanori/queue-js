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
});
