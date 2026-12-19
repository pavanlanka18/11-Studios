import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatTimecode } from './timecode.js'
import { validateEnquiry } from './validateEnquiry.js'

test('formatTimecode', () => {
  assert.equal(formatTimecode(0), '00:00:00:00')
  assert.equal(formatTimecode(209), '00:03:29:00')
  assert.equal(formatTimecode(3661.5), '01:01:01:13')
  assert.equal(formatTimecode(-4), '00:00:00:00')
})

test('validateEnquiry', () => {
  assert.deepEqual(Object.keys(validateEnquiry({})), ['name', 'email', 'service', 'description'])
  assert.deepEqual(validateEnquiry({ name: 'A', email: 'a@b.co', service: 'Motion Graphics', description: 'x' }), {})
  assert.equal(validateEnquiry({ name: ' ', email: 'not-an-email', service: 'x', description: 'x' }).email, 'Please enter a valid email address.')
})
