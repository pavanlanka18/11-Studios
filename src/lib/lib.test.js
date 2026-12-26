import { test } from 'node:test'
import assert from 'node:assert/strict'
import { enquiryUrl } from './submitEnquiry.js'
import { validateEnquiry } from './validateEnquiry.js'

test('validateEnquiry', () => {
  assert.deepEqual(Object.keys(validateEnquiry({})), ['name', 'phone', 'service'])
  assert.deepEqual(validateEnquiry({ name: 'A', phone: '+91 88863 11223', service: 'Branding' }), {})
  assert.deepEqual(validateEnquiry({ name: 'A', phone: '8886311223', service: 'Branding' }), {})
  for (const phone of ['12345', 'call me', '+91 88863 11223 4455 66', 'a8886311223'])
    assert.equal(validateEnquiry({ name: 'A', phone, service: 'x' }).phone, 'Please enter a valid phone number.')
})

test('enquiryUrl', () => {
  const url = new URL(enquiryUrl({ name: ' Asha & Co ', phone: '8886311223', company: '', service: 'Branding', description: 'Logo #1\n50% off?' }))
  assert.equal(url.origin + url.pathname, 'https://wa.me/918886311223')
  assert.equal(url.searchParams.get('text'), 'Hi 11 Studio Media, I’d like to discuss a project.\n\nName: Asha & Co\nPhone: 8886311223\nService: Branding\nProject: Logo #1\n50% off?')
})
