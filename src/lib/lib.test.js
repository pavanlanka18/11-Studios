import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validateEnquiry } from './validateEnquiry.js'

test('validateEnquiry', () => {
  assert.deepEqual(Object.keys(validateEnquiry({})), ['name', 'phone', 'service'])
  assert.deepEqual(validateEnquiry({ name: 'A', phone: '+91 88863 11223', service: 'Branding' }), {})
  assert.deepEqual(validateEnquiry({ name: 'A', phone: '8886311223', service: 'Branding' }), {})
  for (const phone of ['12345', 'call me', '+91 88863 11223 4455 66', 'a8886311223'])
    assert.equal(validateEnquiry({ name: 'A', phone, service: 'x' }).phone, 'Please enter a valid phone number.')
})
