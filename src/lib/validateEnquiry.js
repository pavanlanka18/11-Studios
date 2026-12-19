// Messages from CONTENT.md §10. Returns { field: message } for each invalid required field.
export function validateEnquiry(v) {
  const errors = {}
  if (!v.name?.trim()) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email?.trim() ?? '')) errors.email = 'Please enter a valid email address.'
  if (!v.service) errors.service = 'Please choose a service.'
  if (!v.description?.trim()) errors.description = 'Please tell us a little about the project.'
  return errors
}
