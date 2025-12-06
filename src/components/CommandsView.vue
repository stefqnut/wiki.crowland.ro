<script setup>
import { ref, computed, defineProps } from 'vue'

const props = defineProps({
  commands: {
    type: Array,
    required: true
  }
})

const selectedCat = ref('Toate')
const searchQuery = ref('')
const copiedCommand = ref('')

const categories = computed(() => {
  const cats = new Set(props.commands.map(c => c.category))
  return ['Toate', ...Array.from(cats)]
})

const filteredCommands = computed(() => {
  return props.commands.filter(cmd => {
    const matchesCat = selectedCat.value === 'Toate' || cmd.category === selectedCat.value
    const matchesSearch = cmd.name.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
                          cmd.desc.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                          cmd.category.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchesCat && matchesSearch
  })
})

const copyCommand = (name) => {
  navigator.clipboard.writeText(name)
  copiedCommand.value = name
  setTimeout(() => {
    copiedCommand.value = ''
  }, 1500)
}
</script>

<template>
  <div class="commands-container">
    <div class="article-full-header">
      <h1 class="article-full-title">Index Comenzi Server SA:MP</h1>
      <p class="article-summary">
        Ghidul complet al tuturor comenzilor disponibile pe serverul Phoenix Crowland, clasificate pe categorii si roluri.
      </p>
    </div>

    <div class="commands-filter-bar">
      <div class="search-box-wrapper" style="max-width: 320px;">
        <input 
          type="text" 
          class="search-input" 
          placeholder="Filtreaza comenzi..." 
          v-model="searchQuery"
        />
      </div>

      <div class="filter-tabs">
        <button 
          v-for="cat in categories" 
          :key="cat"
          class="tab-btn"
          :class="{ active: selectedCat === cat }"
          @click="selectedCat = cat"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <div class="command-grid-layout">
      <div 
        v-for="cmd in filteredCommands" 
        :key="cmd.name"
        class="command-card-item"
        @click="copyCommand(cmd.name)"
        style="cursor: pointer;"
        :title="'Click pentru a copia ' + cmd.name"
      >
        <div style="display: flex; justify-content: space-between; align-items: baseline;">
          <div class="command-name">{{ cmd.name }}</div>
          <span v-if="copiedCommand === cmd.name" style="font-size: 0.7rem; color: var(--success); font-family: var(--font-mono);">COPIAT</span>
        </div>
        <p class="command-desc">{{ cmd.desc }}</p>
        <span class="command-cat-tag">{{ cmd.category }}</span>
      </div>
    </div>

    <div v-if="filteredCommands.length === 0" style="text-align: center; padding: 2rem; color: var(--text-dim);">
      Nicio comanda gasita pentru criteriile specificate.
    </div>
  </div>
</template>
