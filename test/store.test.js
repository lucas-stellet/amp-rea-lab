import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TodoStore } from '../src/store.js';

test('add and list', () => {
  const s = new TodoStore();
  s.add('write tests');
  assert.equal(s.list().length, 1);
});
