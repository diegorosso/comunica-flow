import { reactive, watch } from 'vue'

const STORAGE_KEY = 'cauce.v1'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {
    console.warn('No se pudo leer el estado guardado', e)
  }
  return null
}

const defaults = {
  emailjs: {
    serviceId: '',
    templateId: '',
    publicKey: '',
  },
  contacts: [
    { id: 'c1', name: 'Fundación La Santa Faz', phone: '5491100000001', email: 'contacto@santafaz.org.ar', tag: 'Cliente' },
    { id: 'c2', name: 'FPB Solar', phone: '5491100000002', email: 'hola@fpbsolar.com', tag: 'Cliente' },
    { id: 'c3', name: 'Distribuidora Insa', phone: '5491100000003', email: 'ventas@distribuidorainsa.com.ar', tag: 'Proveedor' },
    { id: 'c4', name: 'Village Polo Club', phone: '5491100000004', email: 'info@villagepoloclub.com.ar', tag: 'Cliente' },
  ],
  templates: [
    {
      id: 't1',
      channel: 'whatsapp',
      name: 'Confirmación de recepción',
      body: 'Hola {{nombre}}, recibimos tu solicitud y te contactamos a la brevedad. Gracias por escribirnos.',
    },
    {
      id: 't2',
      channel: 'email',
      name: 'Novedades mensuales',
      subject: 'Novedades del sitio — {{mes}}',
      body: 'Hola {{nombre}},\n\nTe compartimos las novedades de este mes en la plataforma.\n\nSaludos.',
    },
    {
      id: 't3',
      channel: 'whatsapp',
      name: 'Recordatorio de pago',
      body: 'Hola {{nombre}}, te recordamos que tenés un vencimiento próximo. Cualquier consulta, respondé este mensaje.',
    },
  ],
  flows: [
    {
      id: 'f1',
      name: 'Bienvenida a cliente nuevo',
      trigger: 'Alta de contacto',
      steps: [
        { id: 's1', channel: 'whatsapp', templateId: 't1', delayLabel: 'Inmediato' },
        { id: 's2', channel: 'email', templateId: 't2', delayLabel: '+1 día' },
      ],
      active: true,
    },
    {
      id: 'f2',
      name: 'Recordatorio recurrente',
      trigger: 'Vencimiento próximo',
      steps: [
        { id: 's3', channel: 'whatsapp', templateId: 't3', delayLabel: 'Inmediato' },
      ],
      active: true,
    },
  ],
  logs: [],
}

const persisted = load()
export const state = reactive({
  ...defaults,
  ...persisted,
  emailjs: { ...defaults.emailjs, ...(persisted?.emailjs || {}) },
})

watch(
  state,
  (val) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
    } catch (e) {
      console.warn('No se pudo guardar el estado', e)
    }
  },
  { deep: true }
)

export function addLog(entry) {
  state.logs.unshift({
    id: `l${Date.now()}${Math.random().toString(16).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    ...entry,
  })
  if (state.logs.length > 200) state.logs.length = 200
}

export function fillTemplate(body, contact, extra = {}) {
  const vars = {
    nombre: contact?.name || '',
    mes: new Date().toLocaleDateString('es-AR', { month: 'long', year: 'numeric' }),
    ...extra,
  }
  return body.replace(/{{\s*(\w+)\s*}}/g, (_, key) => vars[key] ?? `{{${key}}}`)
}

export function uid(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`
}
