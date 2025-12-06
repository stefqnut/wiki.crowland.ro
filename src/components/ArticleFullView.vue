<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  article: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['goBack'])

const getCategoryBadgeClass = (category) => {
  switch (category) {
    case 'factiuni':
      return 'badge-primary'
    case 'joburi':
      return 'badge-success'
    case 'sisteme':
      return 'badge-warning'
    case 'regulament':
      return 'badge-danger'
    default:
      return 'badge-muted'
  }
}
</script>

<template>
  <article class="article-full-view">
    <div class="article-full-header">
      <button class="back-btn" @click="emit('goBack')">
        &larr; Inapoi la lista de articole
      </button>
      <div class="article-full-meta">
        <span class="badge" :class="getCategoryBadgeClass(article.category)">
          {{ article.category }}
        </span>
        <span>Timp de lectura: {{ article.readTime }}</span>
      </div>
      <h1 class="article-full-title">{{ article.title }}</h1>
    </div>

    <!-- Article HTML Content -->
    <div class="article-body" v-html="article.content"></div>
  </article>
</template>
