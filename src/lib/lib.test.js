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
  assert.deepEqual(Object.keys(validateEnquiry({})), ['name', 'phone', 'service'])
  assert.deepEqual(validateEnquiry({ name: 'A', phone: '+91 88863 11223', service: 'Branding' }), {})
  assert.deepEqual(validateEnquiry({ name: 'A', phone: '8886311223', service: 'Branding' }), {})
  for (const phone of ['12345', 'call me', '+91 88863 11223 4455 66', 'a8886311223'])
    assert.equal(validateEnquiry({ name: 'A', phone, service: 'x' }).phone, 'Please enter a valid phone number.')
})
