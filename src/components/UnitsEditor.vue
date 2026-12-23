<script setup>
// Settings, "Préférences": language, how lengths and shoe sizes are shown, and
// how a bare number is read. Lengths are always stored in centimetres, so
// changing units loses nothing.
import { computed } from 'vue'
import { LANGUAGES, detectedLang, langChoice, setLang, t } from '@/i18n'
import { SHOE_SYSTEMS, shoeSystemLabel, showShoe } from '@/shoes'
import { setUnits, showLength, state } from '@/store'
import { UNITS, unitLabel } from '@/units'

const SAMPLE = 92.71 // 36 1/2 in

const language = computed({ get: () => langChoice.value, set: (code) => setLang(code) })
const unit = computed({ get: () => state.unit, set: (unit) => setUnits({ unit }) })
const alsoUnit = computed({ get: () => state.alsoUnit, set: (alsoUnit) => setUnits({ alsoUnit }) })
const shoeSystem = computed({ get: () => state.shoeSystem, set: (shoeSystem) => setUnits({ shoeSystem }) })
const inputUnit = computed({ get: () => state.inputUnit, set: (inputUnit) => setUnits({ inputUnit }) })
</script>

<template>
  <div class="units">
    <section class="card">
      <h2>{{ t('prefs.language') }}</h2>
      <label for="language" class="visually-hidden">{{ t('prefs.language') }}</label>
      <select id="language" v-model="language">
        <option value="">{{ t('prefs.languageAuto', { name: LANGUAGES[detectedLang] }) }}</option>
        <option v-for="(name, code) in LANGUAGES" :key="code" :value="code" :lang="code">{{ name }}</option>
      </select>
      <p class="hint">{{ t('prefs.languageHint') }}</p>
    </section>

    <section class="card">
      <h2>{{ t('prefs.display') }}</h2>
      <label for="unit">{{ t('prefs.unit') }}</label>
      <select id="unit" v-model="unit">
        <option v-for="(_, key) in UNITS" :key="key" :value="key">{{ unitLabel(key) }}</option>
      </select>

      <label for="also-unit">{{ t('prefs.also') }}</label>
      <select id="also-unit" v-model="alsoUnit">
        <option value="">{{ t('prefs.none') }}</option>
        <option v-for="(_, key) in UNITS" :key="key" :value="key" :disabled="key === unit">{{ unitLabel(key) }}</option>
      </select>

      <p class="sample">{{ t('prefs.example') }} <strong>{{ showLength(SAMPLE) }}</strong></p>
    </section>

    <section class="card">
      <h2>{{ t('prefs.shoes') }}</h2>
      <label for="shoe-system">{{ t('prefs.shoesFirst') }}</label>
      <select id="shoe-system" v-model="shoeSystem">
        <option v-for="(_, key) in SHOE_SYSTEMS" :key="key" :value="key">{{ shoeSystemLabel(key) }}</option>
      </select>
      <p class="sample">{{ t('prefs.shoesExample') }} <strong>{{ showShoe(26.44, 'h', state.shoeSystem) }}</strong></p>
      <p class="hint">{{ t('prefs.shoesHint') }}</p>
    </section>

    <section class="card">
      <h2>{{ t('prefs.input') }}</h2>
      <label for="input-unit">{{ t('prefs.inputUnit') }}</label>
      <select id="input-unit" v-model="inputUnit">
        <option v-for="(_, key) in UNITS" v-show="key !== 'pi'" :key="key" :value="key">{{ unitLabel(key) }}</option>
      </select>
      <p class="hint">{{ t('prefs.inputHint') }}</p>
    </section>
  </div>
</template>

<style scoped>
.units {
  display: grid;
  gap: 1rem;
}
label {
  display: block;
  margin: 0.75rem 0 0.25rem;
  font-weight: 600;
  font-size: 0.9rem;
}
label:first-of-type {
  margin-top: 0;
}
select {
  width: 100%;
}
.sample {
  margin: 0.9rem 0 0;
}
.hint {
  margin: 0.75rem 0 0;
  font-size: 0.85rem;
  color: var(--muted);
}
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
</style>
