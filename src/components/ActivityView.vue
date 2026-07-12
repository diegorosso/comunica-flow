<script setup>
import { state } from '../store/useAutomation'

function formatTime(iso) {
  const d = new Date(iso)
  return d.toLocaleString('es-AR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
}
</script>

<template>
  <div class="panel">
    <h3>Historial de envíos</h3>

    <div v-if="!state.logs.length" class="empty">
      Todavía no ejecutaste ningún flujo. Andá a <strong>Flujos</strong> y ejecutá uno para ver el
      registro acá.
    </div>

    <table v-else class="table">
      <thead>
        <tr>
          <th>Hora</th>
          <th>Canal</th>
          <th>Contacto</th>
          <th>Plantilla</th>
          <th>Estado</th>
          <th>Detalle</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="log in state.logs" :key="log.id">
          <td class="mono">{{ formatTime(log.timestamp) }}</td>
          <td>
            <span class="channel-badge" :class="log.channel">
              {{ log.channel === 'whatsapp' ? 'WhatsApp' : 'Email' }}
            </span>
          </td>
          <td>{{ log.contactName }}</td>
          <td>{{ log.templateName }}</td>
          <td>
            <span class="status-badge" :class="log.status">{{ log.status }}</span>
          </td>
          <td class="detail">{{ log.detail }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.panel {
  background: var(--color-surface);
  border: 1px solid var(--color-border-soft);
  border-radius: var(--radius-lg);
  padding: 22px 24px;
  box-shadow: var(--shadow-panel);
}

.panel h3 { font-size: 15px; margin-bottom: 16px; }

.empty {
  font-size: 13px;
  color: var(--color-text-muted);
  line-height: 1.6;
  padding: 20px 0;
}

.table {
  width: 100%;
  border-collapse: collapse;
}

.table th {
  text-align: left;
  font-family: var(--font-mono);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-faint);
  padding: 8px 10px;
  border-bottom: 1px solid var(--color-border-soft);
}

.table td {
  padding: 10px;
  font-size: 12.5px;
  border-bottom: 1px solid var(--color-border-soft);
  vertical-align: top;
}

.mono { font-family: var(--font-mono); color: var(--color-text-muted); }

.channel-badge {
  font-family: var(--font-mono);
  font-size: 10.5px;
  text-transform: uppercase;
  padding: 3px 9px;
  border-radius: 999px;
}
.channel-badge.whatsapp {
  background: rgba(127, 166, 135, 0.15);
  color: var(--color-channel-whatsapp);
}
.channel-badge.email {
  background: rgba(107, 140, 174, 0.15);
  color: var(--color-channel-email);
}

.status-badge {
  font-size: 11.5px;
  padding: 3px 9px;
  border-radius: 999px;
  text-transform: capitalize;
}
.status-badge.enviado {
  background: rgba(127, 166, 135, 0.15);
  color: var(--color-channel-whatsapp);
}
.status-badge.simulado {
  background: var(--color-accent-soft);
  color: var(--color-accent);
}
.status-badge.error {
  background: var(--color-danger-soft);
  color: var(--color-danger);
}

.detail {
  color: var(--color-text-faint);
  max-width: 32ch;
}
</style>
