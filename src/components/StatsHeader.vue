<script setup>
import { computed } from 'vue'
import { state } from '../store/useAutomation'

const props = defineProps({ today: Array })

const successRate = computed(() => {
  if (!state.logs.length) return null
  const ok = state.logs.filter((l) => l.status !== 'error').length
  return Math.round((ok / state.logs.length) * 100)
})

const activeFlows = computed(() => state.flows.filter((f) => f.active).length)

const stats = computed(() => [
  { label: 'Enviados hoy', value: props.today.length, unit: '' },
  { label: 'Tasa de éxito', value: successRate.value ?? '—', unit: successRate.value !== null ? '%' : '' },
  { label: 'Flujos activos', value: activeFlows.value, unit: `/ ${state.flows.length}` },
  { label: 'Contactos', value: state.contacts.length, unit: '' },
])
</script>

<template>
  <div class="stats-row">
    <div class="stat-card" v-for="s in stats" :key="s.label">
      <p class="stat-label">{{ s.label }}</p>
      <p class="stat-value">
        {{ s.value }}<span class="stat-unit">{{ s.unit }}</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}

.stat-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border-soft);
  border-radius: var(--radius-lg);
  padding: 18px 20px;
  box-shadow: var(--shadow-panel);
}

.stat-label {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--color-text-faint);
  margin-bottom: 10px;
}

.stat-value {
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 700;
  color: var(--color-text);
}

.stat-unit {
  font-size: 16px;
  color: var(--color-text-muted);
  margin-left: 2px;
}

@media (max-width: 700px) {
  .stats-row {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
