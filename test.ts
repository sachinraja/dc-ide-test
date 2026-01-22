import { test } from 'node:test'
import { divide } from './index.ts'
import assert from 'node:assert'

test('positive integers', () => {
  assert.strictEqual(divide(6, 2), 3)
})

test('negative integers', () => {
  assert.strictEqual(divide(-6, -2), 3)
})

test('mixed sign integers', () => {
  assert.strictEqual(divide(-6, 2), -3)
})
