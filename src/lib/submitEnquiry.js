import { studio } from '../content/site.js'

const LABELS = { name: 'Name', phone: 'Phone', company: 'Company', industry: 'Industry', service: 'Service', package: 'Package', budget: 'Budget', description: 'Project' }

export function enquiryUrl(values) {
  const lines = Object.entries(LABELS).filter(([k]) => values[k]?.trim()).map(([k, label]) => `${label}: ${values[k].trim()}`)
  const text = ['Hi 11 Studio Media, I’d like to discuss a project.', '', ...lines].join('\n')
  return `https://wa.me/${studio.phone.value.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
}

// Opens WhatsApp with the enquiry typed in; the visitor still presses send there.
export function submitEnquiry(values) {
  const url = enquiryUrl(values)
  const tab = window.open(url, '_blank')
  if (tab) tab.opener = null
  else window.location.href = url // pop-up blocked
}
