<script setup>
import { reactive } from 'vue'
import { state, uid } from '../store/useAutomation'

const draft = reactive({ channel: 'whatsapp', name: '', subject: '', body: '' })

function addTemplate() {
  if (!draft.name.trim() || !draft.body.trim()) return
  state.templates.push({ id: uid('t'), ...draft })
  draft.name = ''
  draft.subject = ''
  draft.body = ''
}

function removeTemplate(id) {
  const idx = state.templates.findIndex((t) => t.id === id)
  if (idx !== -1) state.templates.splice(idx, 1)
}
</script>

<template>
  <div class="templates-view">
    <div class="panel">
      <h3>Nueva plantilla</h3>
      <form class="form" @submit.prevent="addTemplate">
        <div class="form-grid">
          <select v-model="draft.channel">
            <option value="whatsapp">WhatsApp</option>
            <option value="email">Email</option>
          </select>
          <input v-model="draft.name" placeholder="Nombre de la plantilla" required />
          <input
            v-if="draft.channel === 'email'"
            v-model="draft.subject"
            placeholder="Asunto"
          />
        </div>
        <textarea
          v-model="draft.body"
          placeholder="Cuerpo del mensaje. Usá {{nombre}} para personalizar."
          rows="3"
        ></textarea>
        <button type="submit">Guardar plantilla</button>
      </form>
    </div>

    <div class="grid-list">
      <div class="template-card" v-for="t in state.templates" :key="t.id">
        <div class="card-top">
          <span class="channel-badge" :class="t.channel">
            {{ t.channel === 'whatsapp' ? 'WhatsApp' : 'Email' }}
          </span>
          <button class="link-btn" @click="removeTemplate(t.id)">Quitar</button>
        </div>
        <h4>{{ t.name }}</h4>
        <p v-if="t.subject" class="subject">Asunto: {{ t.subject }}</p>
        <p class="body">{{ t.body }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.templates-view {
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

.panel h3 { font-size: 15px; margin-bottom: 16px; }

.form { display: grid; gap: 10px; }

.form-grid {
  display: grid;
  grid-template-columns: 140px 1fr 1fr;
  gap: 10px;
}

select, input, textarea {
  background: var(--color-surface-raised);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  border-radius: var(--radius-sm);
  padding: 9px 12px;
  font-size: 13px;
  font-family: var(--font-body);
  resize: vertical;
}

.form button {
  justify-self: start;
  background: var(--color-accent);
  color: #221B0F;
  border: none;
  font-weight: 600;
  border-radius: var(--radius-sm);
  padding: 9px 18px;
  font-size: 13px;
}

.grid-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 14px;
}

.template-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border-soft);
  border-radius: var(--radius-lg);
  padding: 18px 20px;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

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

.template-card h4 {
  font-size: 14.5px;
  margin-bottom: 6px;
}

.subject {
  font-size: 12px;
  color: var(--color-text-muted);
  margin-bottom: 6px;
}

.body {
  font-size: 12.5px;
  color: var(--color-text-muted);
  line-height: 1.5;
  white-space: pre-line;
}

.link-btn {
  background: none;
  border: none;
  color: var(--color-danger);
  font-size: 12px;
}

@media (max-width: 700px) {
  .form-grid { grid-template-columns: 1fr; }
}
</style>
