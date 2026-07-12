import emailjs from '@emailjs/browser'

/**
 * Envía un email real usando EmailJS (emailjs.com, plan gratuito).
 * Si no hay claves configuradas, devuelve { simulated: true } sin llamar a la API.
 */
export async function sendRealEmail({ serviceId, templateId, publicKey }, params) {
  if (!serviceId || !templateId || !publicKey) {
    return { ok: true, simulated: true }
  }

  try {
    await emailjs.send(serviceId, templateId, params, { publicKey })
    return { ok: true, simulated: false }
  } catch (err) {
    return { ok: false, simulated: false, error: err?.text || err?.message || 'Error desconocido' }
  }
}

/** Arma el link real de WhatsApp (wa.me) con el mensaje precargado. */
export function buildWhatsAppLink(phone, message) {
  const digits = String(phone).replace(/[^\d]/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}
