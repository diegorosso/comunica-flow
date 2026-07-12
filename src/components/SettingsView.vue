<script setup>
import { state } from '../store/useAutomation'
</script>

<template>
  <div class="settings-view">
    <div class="panel">
      <h3>Integración de Email — EmailJS</h3>
      <p class="explain">
        Cauce envía emails reales usando <strong>EmailJS</strong> (plan gratuito, sin backend).
        Creá una cuenta en <a href="https://www.emailjs.com" target="_blank" rel="noopener">emailjs.com</a>,
        conectá tu casilla, y pegá acá tus tres claves. Mientras no las completes, los envíos de
        email quedan en modo simulación — se registran en <strong>Actividad</strong> igual, pero
        no salen de verdad.
      </p>

      <div class="form-grid">
        <label>
          <span>Service ID</span>
          <input v-model="state.emailjs.serviceId" placeholder="service_xxxxxxx" />
        </label>
        <label>
          <span>Template ID</span>
          <input v-model="state.emailjs.templateId" placeholder="template_xxxxxxx" />
        </label>
        <label>
          <span>Public Key</span>
          <input v-model="state.emailjs.publicKey" placeholder="XXXXXXXXXXXXXXXX" />
        </label>
      </div>

      <p class="status" :class="{ ok: state.emailjs.serviceId }">
        {{ state.emailjs.serviceId ? 'Envío real de email activado.' : 'Modo simulación activo.' }}
      </p>
    </div>

    <div class="panel">
      <h3>Integración de WhatsApp</h3>
      <p class="explain">
        El paso de WhatsApp usa enlaces <span class="mono">wa.me</span> con el mensaje precargado:
        es un envío real, vos confirmás el disparo desde tu WhatsApp. Para automatizar el envío
        sin intervención manual hace falta la <strong>WhatsApp Business API</strong>, que requiere
        una cuenta de negocio verificada y un proveedor autorizado (Twilio, 360dialog, etc.) —
        el paso natural de este mismo panel si el proyecto avanza a producción.
      </p>
    </div>
  </div>
</template>

<style scoped>
.settings-view {
  display: grid;
  gap: 20px;
}

.panel {
  background: var(--color-surface);
  border: 1px solid var(--color-border-soft);
  border-radius: var(--radius-lg);
  padding: 22px 24px;
  box-shadow: var(--shadow-panel);
}

.panel h3 { font-size: 15px; margin-bottom: 12px; }

.explain {
  font-size: 13px;
  color: var(--color-text-muted);
  line-height: 1.65;
  max-width: 72ch;
  margin-bottom: 18px;
}

.mono { font-family: var(--font-mono); color: var(--color-text); }

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}

label {
  display: grid;
  gap: 6px;
  font-size: 12px;
  color: var(--color-text-faint);
  font-family: var(--font-mono);
}

input {
  background: var(--color-surface-raised);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  border-radius: var(--radius-sm);
  padding: 9px 12px;
  font-size: 13px;
  font-family: var(--font-mono);
}

.status {
  margin-top: 16px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--color-accent);
}
.status.ok {
  color: var(--color-channel-whatsapp);
}
</style>
