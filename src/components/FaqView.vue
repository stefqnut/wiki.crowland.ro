<script setup>
import { ref, defineProps } from 'vue'

const props = defineProps({
  faqList: {
    type: Array,
    required: true
  }
})

const openIndex = ref(0)

const toggleFaq = (index) => {
  if (openIndex.value === index) {
    openIndex.value = -1
  } else {
    openIndex.value = index
  }
}
</script>

<template>
  <div class="commands-container">
    <div class="article-full-header">
      <h1 class="article-full-title">Intrebari Frecvente (FAQ)</h1>
      <p class="article-summary">
        Raspunsuri oficiale la cele mai comune intrebari despre conectare, conturi, economie si regulile serverului.
      </p>
    </div>

    <div class="faq-list">
      <div 
        v-for="(item, idx) in faqList" 
        :key="idx" 
        class="faq-item"
      >
        <button class="faq-question" @click="toggleFaq(idx)">
          <span>{{ item.q }}</span>
          <span style="font-family: var(--font-mono); font-size: 1.1rem; color: var(--primary);">
            {{ openIndex === idx ? '−' : '+' }}
          </span>
        </button>
        <div v-show="openIndex === idx" class="faq-answer">
          <p>{{ item.a }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
