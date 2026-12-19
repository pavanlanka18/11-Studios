// Messages from CONTENT.md §10. Returns { field: message } for each invalid required field.
export function validateEnquiry(v) {
  const errors = {}
  if (!v.name?.trim()) errors.name = 'Please enter your name.'
  const phone = v.phone?.trim() ?? ''
  const digits = phone.replace(/\D/g, '').length
  if (!/^\+?[\d\s()-]+$/.test(phone) || digits < 10 || digits > 15) errors.phone = 'Please enter a valid phone number.'
  if (!v.service) errors.service = 'Please choose a service.'
  return errors
}
