<script setup>
import { reactive } from 'vue'
import { state, uid } from '../store/useAutomation'

const draft = reactive({ name: '', phone: '', email: '', tag: '' })

function addContact() {
  if (!draft.name.trim()) return
  state.contacts.push({ id: uid('c'), ...draft })
  draft.name = ''
  draft.phone = ''
  draft.email = ''
  draft.tag = ''
}

function removeContact(id) {
  const idx = state.contacts.findIndex((c) => c.id === id)
  if (idx !== -1) state.contacts.splice(idx, 1)
}
</script>

<template>
  <div class="contacts-view">
    <div class="panel">
      <h3>Nuevo contacto</h3>
      <form class="form-row" @submit.prevent="addContact">
        <input v-model="draft.name" placeholder="Nombre" required />
        <input v-model="draft.phone" placeholder="Teléfono (con cód. país)" />
        <input v-model="draft.email" placeholder="Email" type="email" />
        <input v-model="draft.tag" placeholder="Etiqueta" />
        <button type="submit">Agregar</button>
      </form>
    </div>

    <div class="panel">
      <h3>Base de contactos</h3>
      <table class="table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Teléfono</th>
            <th>Email</th>
            <th>Etiqueta</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in state.contacts" :key="c.id">
            <td>{{ c.name }}</td>
            <td class="mono">{{ c.phone || '—' }}</td>
            <td class="mono">{{ c.email || '—' }}</td>
            <td><span class="tag">{{ c.tag || 'Sin etiqueta' }}</span></td>
            <td>
              <button class="link-btn" @click="removeContact(c.id)">Quitar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.contacts-view {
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

.panel h3 {
  font-size: 15px;
  margin-bottom: 16px;
}

.form-row {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1.4fr 1fr auto;
  gap: 10px;
}

input {
  background: var(--color-surface-raised);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  border-radius: var(--radius-sm);
  padding: 9px 12px;
  font-size: 13px;
  font-family: var(--font-body);
}
input:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 1px;
}

.form-row button {
  background: var(--color-accent);
  color: #221B0F;
  border: none;
  font-weight: 600;
  border-radius: var(--radius-sm);
  padding: 9px 16px;
  font-size: 13px;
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
  font-size: 13px;
  border-bottom: 1px solid var(--color-border-soft);
}

.mono { font-family: var(--font-mono); font-size: 12px; color: var(--color-text-muted); }

.tag {
  background: var(--color-surface-raised);
  border: 1px solid var(--color-border);
  border-radius: 999px;
  padding: 2px 10px;
  font-size: 11.5px;
  color: var(--color-text-muted);
}

.link-btn {
  background: none;
  border: none;
  color: var(--color-danger);
  font-size: 12.5px;
}

@media (max-width: 800px) {
  .form-row { grid-template-columns: 1fr; }
  .table { font-size: 12px; }
}
</style>
