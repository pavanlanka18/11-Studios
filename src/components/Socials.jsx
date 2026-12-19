import { studio } from '../content/site.js'

const ICONS = {
  Instagram: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.3" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.6" cy="6.4" r="1.3" />
    </>
  ),
  Facebook: <path d="M14 8h3V4.2h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v3.8h2.5V22h4v-7.2h3l.5-3.8h-3.5V9c0-.6.4-1 1-1z" />,
  LinkedIn: <path d="M3.5 9h3.8v12H3.5zM5.4 2.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM9.6 9h3.6v1.7c.5-1 1.8-2 3.8-2 3.8 0 4.5 2.5 4.5 5.7V21h-3.8v-5.8c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V21H9.6z" />,
}

export default function Socials({ className }) {
  return (
    <nav aria-label="Social media" className={`socials ${className ?? ''}`}>
      {studio.socials.items.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} title={l.label}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">{ICONS[l.label]}</svg>
        </a>
      ))}
    </nav>
  )
}
