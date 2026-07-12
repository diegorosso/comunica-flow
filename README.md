# Cauce — Automatización de comunicación

App de demostración construida en Vue 3 + Vite para mostrar un flujo de automatización
de mensajería (WhatsApp + Email) con panel de contactos, plantillas, ejecución de flujos
y registro de actividad.

## Qué es real y qué es simulado

- **WhatsApp**: real. Cada paso de WhatsApp abre un link `wa.me` con el mensaje ya
  redactado y personalizado. Vos confirmás el envío desde tu WhatsApp — es el mismo
  mecanismo real que usan muchas pymes hoy sin API de negocio.
- **Email**: real si configurás EmailJS (gratis, sin backend) en la pestaña
  **Configuración** con tus propias claves de servicio, plantilla y clave pública
  de [emailjs.com](https://www.emailjs.com). Si no las configurás, el envío queda
  en "modo simulación" y se registra igual en el historial, aclarando que es simulado.
- **Datos** (contactos, plantillas, flujos, historial): se guardan en el navegador
  (localStorage), así que persisten entre sesiones sin necesidad de un backend.

## Cómo correrla

```bash
npm install
npm run dev
```

Abrí la URL que te muestra la terminal (por defecto http://localhost:5173).

## Para producción / entrevista

Para mostrar un envío de WhatsApp real, cambiá los teléfonos de ejemplo en
**Contactos** por un número real tuyo (con código de país, sin espacios ni guiones).

Para mostrar un envío de email real, seguí estos pasos con EmailJS:
1. Creá una cuenta gratuita en emailjs.com.
2. Conectá tu casilla de Gmail/Outlook como "Email Service".
3. Creá un "Email Template" con las variables `to_name`, `to_email`, `subject`, `message`.
4. Copiá el Service ID, Template ID y Public Key a la pestaña Configuración de esta app.
