<script setup>
defineProps({ view: String })
const emit = defineEmits(['update:view'])

const items = [
  { id: 'flujos', label: 'Flujos', hint: 'Pipelines activos' },
  { id: 'contactos', label: 'Contactos', hint: 'Base de envío' },
  { id: 'plantillas', label: 'Plantillas', hint: 'Mensajes' },
  { id: 'actividad', label: 'Actividad', hint: 'Historial' },
  { id: 'configuracion', label: 'Configuración', hint: 'Integraciones' },
]
</script>

<template>
  <aside class="sidebar">
    <div class="brand">
      <svg class="brand-mark" viewBox="0 0 32 32" width="26" height="26">
        <path d="M4 16 H11 L14.5 6 L19 26 L22.5 16 H28" stroke="#D4A24C" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <div>
        <p class="brand-name">Cauce</p>
        <p class="brand-tag">Automatización de comunicación</p>
      </div>
    </div>

    <nav class="nav">
      <button
        v-for="item in items"
        :key="item.id"
        class="nav-item"
        :class="{ active: view === item.id }"
        @click="emit('update:view', item.id)"
      >
        <span class="nav-label">{{ item.label }}</span>
        <span class="nav-hint">{{ item.hint }}</span>
      </button>
    </nav>

    <div class="sidebar-footer">
      <p class="footer-name">Diego Rosso</p>
      <p class="footer-role">Demo · panel de operaciones digitales</p>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  background: var(--color-surface);
  border-right: 1px solid var(--color-border-soft);
  padding: 28px 20px;
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 26px;
  margin-bottom: 22px;
  border-bottom: 1px solid var(--color-border-soft);
}

.brand-name {
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.1;
}

.brand-tag {
  font-size: 11px;
  color: var(--color-text-faint);
  margin-top: 3px;
}

.nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  padding: 10px 14px;
  text-align: left;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.nav-item:hover {
  background: var(--color-surface-raised);
}

.nav-item.active {
  background: var(--color-accent-soft);
  border-color: rgba(212, 162, 76, 0.3);
}

.nav-label {
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 14px;
  color: var(--color-text);
}

.nav-item.active .nav-label {
  color: var(--color-accent);
}

.nav-hint {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--color-text-faint);
}

.sidebar-footer {
  padding-top: 18px;
  border-top: 1px solid var(--color-border-soft);
}

.footer-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
}

.footer-role {
  font-size: 11px;
  color: var(--color-text-faint);
  margin-top: 2px;
}
</style>
