<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  searchQuery: {
    type: String,
    default: ''
  },
  serverMeta: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update:searchQuery', 'resetHome'])

const onSearchInput = (e) => {
  emit('update:searchQuery', e.target.value)
}
</script>

<template>
  <header class="site-header">
    <div class="header-content">
      <div class="brand-wrapper" @click="emit('resetHome')">
        <div class="brand-logo-badge">P</div>
        <div class="brand-text">
          <h1>Wiki Phoenix Crowland</h1>
          <span>Documentatie SA:MP & RPG</span>
        </div>
      </div>

      <div class="search-box-wrapper">
        <svg class="search-icon-static" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input 
          type="text" 
          class="search-input" 
          placeholder="Cauta articole, factiuni, joburi, comenzi..." 
          :value="searchQuery"
          @input="onSearchInput"
        />
      </div>

      <div class="server-quick-status">
        <div class="status-badge">
          <span class="status-indicator-dot"></span>
          <span>{{ serverMeta.sampIp }}</span>
        </div>
      </div>
    </div>
  </header>
</template>
