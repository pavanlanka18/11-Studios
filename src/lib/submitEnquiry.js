// The form backend is not decided yet (CONTENT.md §10). Never fake success: this throws until a real endpoint
// is wired in, and the form shows its error message with the email fallback.
export async function submitEnquiry(_data) {
  throw new Error('Form backend not configured')
}
