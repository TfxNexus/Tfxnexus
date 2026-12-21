export const formatPostDate = (iso, lang = 'en') =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString(lang, { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
