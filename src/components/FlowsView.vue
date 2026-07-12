<script setup>
import { ref, computed } from 'vue'
import { state, addLog, fillTemplate } from '../store/useAutomation'
import { sendRealEmail, buildWhatsAppLink } from '../store/email'

const selectedFlowId = ref(state.flows[0]?.id ?? null)
const selectedContactId = ref(state.contacts[0]?.id ?? null)
const running = ref(false)
const activeStepIndex = ref(-1)
const runNote = ref('')

const selectedFlow = computed(() => state.flows.find((f) => f.id === selectedFlowId.value))
const selectedContact = computed(() => state.contacts.find((c) => c.id === selectedContactId.value))

function templateFor(id) {
  return state.templates.find((t) => t.id === id)
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function runFlow() {
  if (!selectedFlow.value || !selectedContact.value || running.value) return
  running.value = true
  runNote.value = ''

  for (let i = 0; i < selectedFlow.value.steps.length; i++) {
    activeStepIndex.value = i
    const step = selectedFlow.value.steps[i]
    const template = templateFor(step.templateId)
    await wait(650)

    if (!template) continue
    const contact = selectedContact.value
    const body = fillTemplate(template.body, contact)

    if (step.channel === 'whatsapp') {
      const link = buildWhatsAppLink(contact.phone, body)
      window.open(link, '_blank', 'noopener')
      addLog({
        channel: 'whatsapp',
        contactName: contact.name,
        templateName: template.name,
        status: 'enviado',
        detail: 'Abierto en WhatsApp con el mensaje precargado',
      })
    } else if (step.channel === 'email') {
      const result = await sendRealEmail(state.emailjs, {
        to_email: contact.email,
        to_name: contact.name,
        subject: template.subject ? fillTemplate(template.subject, contact) : 'Novedades',
        message: body,
      })
      addLog({
        channel: 'email',
        contactName: contact.name,
        templateName: template.name,
        status: result.ok ? (result.simulated ? 'simulado' : 'enviado') : 'error',
        detail: result.simulated
          ? 'Simulado — configurá tus claves de EmailJS para enviar de verdad'
          : result.ok
          ? 'Enviado vía EmailJS'
          : result.error,
      })
    }

    await wait(450)
  }

  runNote.value = `Flujo "${selectedFlow.value.name}" ejecutado para ${selectedContact.value.name}.`
  activeStepIndex.value = -1
  running.value = false
}

function channelIcon(channel) {
  return channel === 'whatsapp' ? 'W' : '@'
}
</script>

<template>
  <div class="flows-view">
    <div class="flow-picker">
      <button
        v-for="flow in state.flows"
        :key="flow.id"
        class="flow-card"
        :class="{ active: flow.id === selectedFlowId }"
        @click="selectedFlowId = flow.id"
      >
        <div class="flow-card-top">
          <span class="flow-name">{{ flow.name }}</span>
          <span class="flow-badge" :class="{ inactive: !flow.active }">
            {{ flow.active ? 'Activo' : 'Pausado' }}
          </span>
        </div>
        <p class="flow-trigger">Disparador: {{ flow.trigger }}</p>
        <p class="flow-steps-count">{{ flow.steps.length }} paso(s)</p>
      </button>
    </div>

    <div class="pipeline-panel" v-if="selectedFlow">
      <div class="pipeline-header">
        <div>
          <h3>{{ selectedFlow.name }}</h3>
          <p class="pipeline-sub">Disparador: {{ selectedFlow.trigger }}</p>
        </div>

        <div class="run-controls">
          <select v-model="selectedContactId" class="select">
            <option v-for="c in state.contacts" :key="c.id" :value="c.id">{{ c.name }}</option>
          </select>
          <button class="run-btn" :disabled="running" @click="runFlow">
            {{ running ? 'Ejecutando…' : 'Ejecutar flujo' }}
          </button>
        </div>
      </div>

      <!-- Pieza central: el cauce por el que viaja la señal -->
      <div class="pipeline-track">
        <div class="track-line"></div>
        <div
          class="track-progress"
          :style="{ width: activeStepIndex >= 0 ? `${((activeStepIndex + 1) / selectedFlow.steps.length) * 100}%` : running ? '0%' : '0%' }"
        ></div>

        <div class="track-steps">
          <div
            v-for="(step, i) in selectedFlow.steps"
            :key="step.id"
            class="track-step"
            :class="{
              current: activeStepIndex === i,
              done: activeStepIndex > i || (!running && runNote),
            }"
          >
            <div class="step-node" :class="step.channel">
              <span>{{ channelIcon(step.channel) }}</span>
            </div>
            <p class="step-channel">{{ step.channel === 'whatsapp' ? 'WhatsApp' : 'Email' }}</p>
            <p class="step-template">{{ templateFor(step.templateId)?.name }}</p>
            <p class="step-delay">{{ step.delayLabel }}</p>
          </div>
        </div>
      </div>

      <p class="run-note" v-if="runNote">{{ runNote }}</p>
      <p class="run-hint" v-else>
        Seleccioná un contacto y ejecutá el flujo. El paso de WhatsApp abre una conversación real
        con el mensaje precargado; el paso de Email envía de verdad si configuraste EmailJS en
        <strong>Configuración</strong>, o queda simulado si no.
      </p>
    </div>
  </div>
</template>

<style scoped>
.flows-view {
  display: grid;
  gap: 24px;
}

.flow-picker {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
}

.flow-card {
  text-align: left;
  background: var(--color-surface);
  border: 1px solid var(--color-border-soft);
  border-radius: var(--radius-lg);
  padding: 16px 18px;
  transition: border-color 0.15s ease, transform 0.15s ease;
}

.flow-card:hover {
  border-color: var(--color-border);
}

.flow-card.active {
  border-color: var(--color-accent);
  background: var(--color-accent-soft);
}

.flow-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.flow-name {
  font-weight: 600;
  font-size: 14.5px;
}

.flow-badge {
  font-family: var(--font-mono);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(127, 166, 135, 0.15);
  color: var(--color-channel-whatsapp);
}
.flow-badge.inactive {
  background: rgba(163, 156, 144, 0.15);
  color: var(--color-text-faint);
}

.flow-trigger,
.flow-steps-count {
  font-size: 12.5px;
  color: var(--color-text-muted);
}

.pipeline-panel {
  background: var(--color-surface);
  border: 1px solid var(--color-border-soft);
  border-radius: var(--radius-lg);
  padding: 26px 28px 30px;
  box-shadow: var(--shadow-panel);
}

.pipeline-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 30px;
}

.pipeline-sub {
  font-size: 12.5px;
  color: var(--color-text-muted);
  margin-top: 4px;
}

.run-controls {
  display: flex;
  gap: 10px;
}

.select {
  background: var(--color-surface-raised);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  border-radius: var(--radius-sm);
  padding: 8px 12px;
  font-size: 13px;
  font-family: var(--font-body);
}

.run-btn {
  background: var(--color-accent);
  color: #221B0F;
  border: none;
  font-weight: 600;
  font-size: 13px;
  border-radius: var(--radius-sm);
  padding: 8px 18px;
  transition: filter 0.15s ease, transform 0.15s ease;
}
.run-btn:hover:not(:disabled) { filter: brightness(1.08); }
.run-btn:disabled { opacity: 0.6; cursor: default; }

/* --- El cauce --- */
.pipeline-track {
  position: relative;
  padding-top: 6px;
}

.track-line {
  position: absolute;
  top: 22px;
  left: 22px;
  right: 22px;
  height: 2px;
  background: var(--color-border);
}

.track-progress {
  position: absolute;
  top: 22px;
  left: 22px;
  height: 2px;
  background: var(--color-accent);
  transition: width 0.5s ease;
  max-width: calc(100% - 44px);
}

.track-steps {
  position: relative;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
}

.step-node {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-family: var(--font-mono);
  font-weight: 600;
  font-size: 15px;
  background: var(--color-surface-raised);
  border: 2px solid var(--color-border);
  color: var(--color-text-muted);
  margin-bottom: 12px;
  transition: border-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
}

.step-node.whatsapp { color: var(--color-channel-whatsapp); }
.step-node.email { color: var(--color-channel-email); }

.track-step.current .step-node {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 6px var(--color-accent-soft);
  animation: pulse 0.9s ease-in-out infinite;
}

.track-step.done .step-node {
  border-color: var(--color-accent-dim);
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.08); }
}

.step-channel {
  font-weight: 600;
  font-size: 13px;
}

.step-template {
  font-size: 12px;
  color: var(--color-text-muted);
  margin-top: 2px;
}

.step-delay {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--color-text-faint);
  margin-top: 6px;
}

.run-note {
  margin-top: 26px;
  font-size: 13px;
  color: var(--color-channel-whatsapp);
  font-family: var(--font-mono);
}

.run-hint {
  margin-top: 26px;
  font-size: 12.5px;
  color: var(--color-text-faint);
  line-height: 1.6;
  max-width: 62ch;
}
</style>
