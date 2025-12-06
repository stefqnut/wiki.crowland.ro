<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  article: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['openArticle'])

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
  <div class="article-card" @click="emit('openArticle', article.id)">
    <div>
      <div class="article-card-header">
        <span class="badge" :class="getCategoryBadgeClass(article.category)">
          {{ article.category }}
        </span>
        <span class="read-time">{{ article.readTime }}</span>
      </div>
      <h3 class="article-title">{{ article.title }}</h3>
      <p class="article-summary">{{ article.summary }}</p>
    </div>
    <div class="article-footer">
      <span class="read-more-link">Citeste articolul -></span>
    </div>
  </div>
</template>
