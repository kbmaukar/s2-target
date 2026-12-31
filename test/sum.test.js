const test = require('node:test');
const assert = require('node:assert');
const { sum } = require('../src/sum');
test('adds two numbers', () => assert.strictEqual(sum(2, 3), 5));
test('adds a negative first argument', () => assert.strictEqual(sum(-1, 1), 0));
test('returns a when b is zero', () => assert.strictEqual(sum(7, 0), 7));
test('returns zero for sum(0, 0)', () => assert.strictEqual(sum(0, 0), 0));
