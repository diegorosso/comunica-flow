<script setup>
import { ref, computed } from 'vue'
import { state } from './store/useAutomation'
import AppSidebar from './components/AppSidebar.vue'
import StatsHeader from './components/StatsHeader.vue'
import FlowsView from './components/FlowsView.vue'
import ContactsView from './components/ContactsView.vue'
import TemplatesView from './components/TemplatesView.vue'
import ActivityView from './components/ActivityView.vue'
import SettingsView from './components/SettingsView.vue'

const view = ref('flujos')

const viewLabels = {
  flujos: 'Flujos de automatización',
  contactos: 'Contactos',
  plantillas: 'Plantillas de mensaje',
  actividad: 'Actividad',
  configuracion: 'Configuración',
}

const today = computed(() => {
  const now = new Date()
  const cutoff = new Date()
  cutoff.setHours(0, 0, 0, 0)
  return state.logs.filter((l) => new Date(l.timestamp) >= cutoff)
})
</script>

<template>
  <div class="shell">
    <AppSidebar v-model:view="view" />

    <div class="main">
      <header class="topbar">
        <div>
          <p class="eyebrow">Cauce · panel de operaciones</p>
          <h1 class="view-title">{{ viewLabels[view] }}</h1>
        </div>
        <div class="topbar-status">
          <span class="dot" :class="{ on: state.emailjs.serviceId }"></span>
          <span class="status-label">
            {{ state.emailjs.serviceId ? 'Email conectado' : 'Email en modo simulación' }}
          </span>
        </div>
      </header>

      <StatsHeader :today="today" />

      <div class="view-body">
        <FlowsView v-if="view === 'flujos'" />
        <ContactsView v-else-if="view === 'contactos'" />
        <TemplatesView v-else-if="view === 'plantillas'" />
        <ActivityView v-else-if="view === 'actividad'" />
        <SettingsView v-else-if="view === 'configuracion'" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.shell {
  display: grid;
  grid-template-columns: 260px 1fr;
  min-height: 100vh;
}

.main {
  padding: 32px 40px 60px;
  max-width: 1180px;
}

.topbar {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 28px;
  flex-wrap: wrap;
  gap: 16px;
}

.eyebrow {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: 8px;
}

.view-title {
  font-size: 28px;
  font-weight: 600;
  color: var(--color-text);
}

.topbar-status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--color-text-muted);
  padding: 8px 14px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-surface);
}

.dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-text-faint);
}
.dot.on {
  background: var(--color-channel-whatsapp);
  box-shadow: 0 0 0 3px rgba(127, 166, 135, 0.18);
}

.view-body {
  margin-top: 28px;
}

@media (max-width: 900px) {
  .shell {
    grid-template-columns: 1fr;
  }
  .main {
    padding: 24px 20px 60px;
  }
}
</style>
