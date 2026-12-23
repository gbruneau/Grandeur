<script setup>
// A length field: accepts "1,2 m", "47 1/4 po", "3' 11\"", … and shows below
// what it understood, in the chosen units.
import { computed } from 'vue'
import { showLength, state } from '@/store'
import { t } from '@/i18n'
import { parseLength, unitShort } from '@/units'

const text = defineModel({ type: String, default: '' })
defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  body: { type: Boolean, default: false }, // a body measurement: inches, not feet
})

const cm = computed(() => parseLength(text.value, state.inputUnit))
const invalid = computed(() => Number.isNaN(cm.value))
</script>

<template>
  <div class="length">
    <label :for="id">{{ label }}</label>
    <input
      :id="id"
      :value="text"
      @input="text = $event.target.value"
      inputmode="text"
      autocomplete="off"
      :placeholder="t('len.placeholder')"
      :aria-invalid="invalid"
      :aria-describedby="id + '-hint'"
      :class="{ invalid }"
    />
    <p :id="id + '-hint'" class="hint" :class="{ error: invalid }">
      <template v-if="invalid">{{ t('len.error') }}</template>
      <template v-else-if="cm != null">= {{ showLength(cm, body) }}</template>
      <template v-else>{{ t('len.bare', { unit: unitShort(state.inputUnit) }) }}</template>
    </p>
  </div>
</template>

<style scoped>
label {
  display: block;
  margin-bottom: 0.2rem;
  font-weight: 600;
  font-size: 0.9rem;
}
input {
  width: 100%;
}
input.invalid {
  border-color: var(--danger);
}
.hint {
  margin: 0.2rem 0 0;
  min-height: 1.2rem;
  font-size: 0.8rem;
  color: var(--muted);
}
.hint.error {
  color: var(--danger);
}
</style>
