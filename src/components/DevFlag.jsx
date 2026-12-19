import { isReady } from '../lib/pending.js'

// Tiny dev-only label explaining why an item is outlined. Renders nothing for ready content.
export default function DevFlag({ item, children }) {
  if (isReady(item)) return null
  return <span className="dev-flag">{children ?? (item?.status === 'draft' ? 'Draft · needs approval' : 'Pending content')}</span>
}
