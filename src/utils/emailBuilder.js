function formatDate(dateString) {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('en-US', {
    weekday: 'long',
    year:    'numeric',
    month:   'long',
    day:     'numeric',
  })
}

function buildVendorEmail(vendor, event) {
  const to = vendor.email ?? ''

  const subject = `${event.type} Inquiry — ${event.name}`

  const greeting = `Hi ${vendor.name},`

  const intro = `My name is [Your Name] and I am in the process of planning my ${event.type.toLowerCase()}${event.date ? ` on ${formatDate(event.date)}` : ''}.`

  const budget = event.budget
    ? `My budget for ${vendor.category.toLowerCase()} is approximately $${event.budget.toLocaleString()}.`
    : ''

  const vendorSpecific = `I came across ${vendor.name} and I love your work. I would love to learn more about your availability and pricing for my event.`

  const questions = `Could you please share:\n- Your availability for my event date\n- Your pricing and packages\n- Any next steps to move forward`

  const closing = `Thank you so much for your time.\nI look forward to hearing from you.\n\nWarm regards,\n[Your Name]\n[Your Phone Number]`

  const body = [
    greeting,
    '',
    intro,
    budget,
    '',
    vendorSpecific,
    '',
    questions,
    '',
    closing,
  ].filter(Boolean).join('\n')

  return { to, subject, body }
}

function openEmailDraft(vendor, event) {
  const { to, subject, body } = buildVendorEmail(vendor, event)

  const mailtoUrl = `mailto:${encodeURIComponent(to)}`
    + `?subject=${encodeURIComponent(subject)}`
    + `&body=${encodeURIComponent(body)}`

  window.location.href = mailtoUrl
}

export { buildVendorEmail, openEmailDraft }
