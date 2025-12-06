<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  activeCategory: {
    type: String,
    required: true
  },
  activeView: {
    type: String,
    required: true
  },
  categoryCounts: {
    type: Object,
    required: true
  },
  commandsCount: {
    type: Number,
    required: true
  },
  faqCount: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['selectCategory', 'selectView'])

const categories = [
  { id: "all", label: "Toate Categoriile" },
  { id: "despre", label: "Despre & Conexiune" },
  { id: "factiuni", label: "Factiuni & Mafii" },
  { id: "joburi", label: "Joburi & Abilitati" },
  { id: "sisteme", label: "Sisteme & Scripturi" },
  { id: "economie", label: "Economie & Tranzactii" },
  { id: "regulament", label: "Regulament & Sanctiuni" },
  { id: "ghiduri", label: "Ghid Incepatori" },
  { id: "staff", label: "Staff & Ierarhie" }
]
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-section">
      <h3>Documentatie Wiki</h3>
      <ul class="nav-links-list">
        <li v-for="cat in categories" :key="cat.id">
          <button 
            class="nav-item-btn" 
            :class="{ active: activeView === 'articles' && activeCategory === cat.id }"
            @click="emit('selectCategory', cat.id)"
          >
            <span>{{ cat.label }}</span>
            <span class="count-pill" v-if="cat.id === 'all'">{{ categoryCounts.all || 0 }}</span>
            <span class="count-pill" v-else>{{ categoryCounts[cat.id] || 0 }}</span>
          </button>
        </li>
      </ul>
    </div>

    <div class="sidebar-section">
      <h3>Referinte Rapide</h3>
      <ul class="nav-links-list">
        <li>
          <button 
            class="nav-item-btn"
            :class="{ active: activeView === 'commands' }"
            @click="emit('selectView', 'commands')"
          >
            <span>Index Comenzi</span>
            <span class="count-pill">{{ commandsCount }}</span>
          </button>
        </li>
        <li>
          <button 
            class="nav-item-btn"
            :class="{ active: activeView === 'faq' }"
            @click="emit('selectView', 'faq')"
          >
            <span>Intrebari Frecvente (FAQ)</span>
            <span class="count-pill">{{ faqCount }}</span>
          </button>
        </li>
      </ul>
    </div>
  </aside>
</template>
