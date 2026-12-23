<script setup>
// Settings, "Unités": how lengths are shown and how a bare number is read.
// Lengths are always stored in centimetres, so changing units loses nothing.
import { computed } from 'vue'
import { SHOE_SYSTEMS, showShoe } from '@/shoes'
import { setUnits, showLength, state } from '@/store'
import { UNITS } from '@/units'

const SAMPLE = 92.71 // 36 1/2 po

const unit = computed({ get: () => state.unit, set: (unit) => setUnits({ unit }) })
const alsoUnit = computed({ get: () => state.alsoUnit, set: (alsoUnit) => setUnits({ alsoUnit }) })
const shoeSystem = computed({ get: () => state.shoeSystem, set: (shoeSystem) => setUnits({ shoeSystem }) })
const inputUnit = computed({ get: () => state.inputUnit, set: (inputUnit) => setUnits({ inputUnit }) })
</script>

<template>
  <div class="units">
    <section class="card">
      <h2>Affichage</h2>
      <label for="unit">Unité principale</label>
      <select id="unit" v-model="unit">
        <option v-for="(u, key) in UNITS" :key="key" :value="key">{{ u.label }}</option>
      </select>

      <label for="also-unit">Afficher aussi</label>
      <select id="also-unit" v-model="alsoUnit">
        <option value="">Rien d’autre</option>
        <option v-for="(u, key) in UNITS" :key="key" :value="key" :disabled="key === unit">{{ u.label }}</option>
      </select>

      <p class="sample">Exemple : <strong>{{ showLength(SAMPLE) }}</strong></p>
    </section>

    <section class="card">
      <h2>Pointures</h2>
      <label for="shoe-system">Afficher d’abord les pointures</label>
      <select id="shoe-system" v-model="shoeSystem">
        <option v-for="(s, key) in SHOE_SYSTEMS" :key="key" :value="key">{{ s.label }}</option>
      </select>
      <p class="sample">Exemple (homme) : <strong>{{ showShoe(26.44, 'h', state.shoeSystem) }}</strong></p>
      <p class="hint">
        Une pointure tapée sans système est dans celui-ci (un nombre de 30 ou plus est européen). Les pointures
        américaines diffèrent pour femme et homme; l’équivalence entre systèmes est approximative, à une demi-pointure près.
      </p>
    </section>

    <section class="card">
      <h2>Saisie</h2>
      <label for="input-unit">Un nombre tapé sans unité est en</label>
      <select id="input-unit" v-model="inputUnit">
        <option v-for="(u, key) in UNITS" v-show="key !== 'pi'" :key="key" :value="key">{{ u.label }}</option>
      </select>
      <p class="hint">
        Vous pouvez toujours préciser l’unité : « 1,2 m », « 120 cm », « 47 1/2 po », « 47 ½" »,
        « 3 pi 11 po », « 3' 11" ». Les mesures sont gardées en centimètres.
      </p>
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
</style>
