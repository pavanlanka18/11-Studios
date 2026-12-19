// Dev builds show draft and pending content (outlined) so the owner sees what's missing; production shows only 'ready'.
export const SHOW_PENDING = import.meta.env?.DEV ?? false

export const isReady = (item) => item?.status === 'ready'
export const isVisible = (item) => isReady(item) || SHOW_PENDING

// Class for an item that is visible only because we're in dev.
export const pendingClass = (item) => (isReady(item) ? '' : item?.status === 'draft' ? 'is-draft' : 'is-pending')
