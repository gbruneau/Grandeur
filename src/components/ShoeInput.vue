<script setup>
// A shoe size field: accepts "9", "9 ½", "US 10", "EU 42", "UK 8" or a foot
// length ("26,5 cm"), and shows below the size in every system.
import { computed } from 'vue'
import { state } from '@/store'
import { t } from '@/i18n'
import { SHOE_SYSTEMS, parseShoe, showShoe } from '@/shoes'

const text = defineModel({ type: String, default: '' })
const props = defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  sex: { type: String, default: '' },
})

const result = computed(() => parseShoe(text.value, props.sex, state.shoeSystem))
const invalid = computed(() => !!result.value?.error)
const example = computed(() =>
  state.shoeSystem === 'eu' ? t('shoe.placeholderEu') : t('shoe.placeholder', { sys: SHOE_SYSTEMS[state.shoeSystem].short }),
)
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
      :placeholder="example"
      :aria-invalid="invalid"
      :aria-describedby="id + '-hint'"
      :class="{ invalid }"
    />
    <p :id="id + '-hint'" class="hint" :class="{ error: invalid }">
      <template v-if="invalid">{{ t(result.error, { word: result.word }) }}</template>
      <template v-else-if="result">≈ {{ showShoe(result.foot, result.sex, state.shoeSystem) }}</template>
      <template v-else>{{ t('shoe.bare', { sys: SHOE_SYSTEMS[state.shoeSystem].short }) }}</template>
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
