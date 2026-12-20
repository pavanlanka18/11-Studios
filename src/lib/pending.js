// Draft and pending content (with its 'Draft'/'Pending' labels) shows everywhere, live site included, so the
// deployment matches local, as the owner asked on 20 Dec 2026. Set to import.meta.env.DEV to hide it from visitors again.
export const SHOW_PENDING = true

export const isReady = (item) => item?.status === 'ready'
export const isVisible = (item) => isReady(item) || SHOW_PENDING

// Class for an item that is visible only because we're in dev.
export const pendingClass = (item) => (isReady(item) ? '' : item?.status === 'draft' ? 'is-draft' : 'is-pending')
