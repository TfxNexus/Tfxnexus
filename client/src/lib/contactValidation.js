// Mirrors validateContact in server/routes/contact.js. The server is the authority;
// this only gives instant feedback. Keep the limits in step with the server.
// Returns error codes, which the contact page turns into translated text.
export const LIMITS = { name: 100, email: 254, messageMin: 10, messageMax: 4000 }
const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/

export function validateContact({ name = '', email = '', message = '' }) {
  const errors = {}
  const n = name.trim()
  const e = email.trim()
  const m = message.trim()
  if (!n) errors.name = 'nameRequired'
  else if (n.length > LIMITS.name) errors.name = 'nameLong'
  if (!e) errors.email = 'emailRequired'
  else if (e.length > LIMITS.email || !EMAIL.test(e)) errors.email = 'emailInvalid'
  if (m.length < LIMITS.messageMin) errors.message = 'messageShort'
  else if (m.length > LIMITS.messageMax) errors.message = 'messageLong'
  return errors
}

// The number each error message mentions.
export const ERROR_LIMITS = { nameLong: LIMITS.name, messageShort: LIMITS.messageMin, messageLong: LIMITS.messageMax }
