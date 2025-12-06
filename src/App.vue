<script setup>
import { ref, computed } from 'vue'
import { serverMeta, wikiArticles, serverCommands, faqList } from './data/wikiData.js'
import HeaderNav from './components/HeaderNav.vue'
import SidebarNav from './components/SidebarNav.vue'
import ArticleCard from './components/ArticleCard.vue'
import ArticleFullView from './components/ArticleFullView.vue'
import CommandsView from './components/CommandsView.vue'
import FaqView from './components/FaqView.vue'

const searchQuery = ref('')
const activeCategory = ref('all')
const activeView = ref('articles') // 'articles' | 'commands' | 'faq'
const activeArticleId = ref(null)

const categoryCounts = computed(() => {
  const counts = { all: wikiArticles.length }
  wikiArticles.forEach(art => {
    counts[art.category] = (counts[art.category] || 0) + 1
  })
  return counts
})

const filteredArticles = computed(() => {
  return wikiArticles.filter(art => {
    const matchesCat = activeCategory.value === 'all' || art.category === activeCategory.value
    const query = searchQuery.value.toLowerCase().trim()
    if (!query) return matchesCat

    const inTitle = art.title.toLowerCase().includes(query)
    const inSummary = art.summary.toLowerCase().includes(query)
    const inContent = art.content.toLowerCase().includes(query)
    const inCategory = art.category.toLowerCase().includes(query)

    return matchesCat && (inTitle || inSummary || inContent || inCategory)
  })
})

const currentArticle = computed(() => {
  if (!activeArticleId.value) return null
  return wikiArticles.find(art => art.id === activeArticleId.value)
})

const selectCategory = (catId) => {
  activeCategory.value = catId
  activeView.value = 'articles'
  activeArticleId.value = null
}

const selectView = (viewName) => {
  activeView.value = viewName
  activeArticleId.value = null
}

const openArticle = (id) => {
  activeArticleId.value = id
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const goBackToArticles = () => {
  activeArticleId.value = null
}

const resetHome = () => {
  activeCategory.value = 'all'
  activeView.value = 'articles'
  activeArticleId.value = null
  searchQuery.value = ''
}
</script>

<template>
  <div class="app-container">
    <HeaderNav 
      :serverMeta="serverMeta"
      v-model:searchQuery="searchQuery"
      @resetHome="resetHome"
    />

    <div class="main-wrapper">
      <SidebarNav 
        :activeCategory="activeCategory"
        :activeView="activeView"
        :categoryCounts="categoryCounts"
        :commandsCount="serverCommands.length"
        :faqCount="faqList.length"
        @selectCategory="selectCategory"
        @selectView="selectView"
      />

      <main class="content-area">
        <!-- Hero banner shown when on articles list and no article opened -->
        <section v-if="activeView === 'articles' && !activeArticleId && activeCategory === 'all' && !searchQuery" class="hero-banner">
          <h1 class="hero-title">Documentatia Oficiala {{ serverMeta.name }}</h1>
          <p class="hero-subtitle">
            Ghidul complet si baza de cunostinte pentru comunitatea de San Andreas Multiplayer si Roleplay. Exploreaza informatii despre factiuni, joburi, economie, sisteme unice si regulamentul serverului.
          </p>
          <div class="quick-connect-grid">
            <div class="connect-card">
              <div class="connect-card-label">Server SA:MP DNS</div>
              <div class="connect-card-value">{{ serverMeta.sampIp }}</div>
            </div>
            <div class="connect-card">
              <div class="connect-card-label">Panel Jucatori</div>
              <div class="connect-card-value">{{ serverMeta.domain }}/panel</div>
            </div>
            <div class="connect-card">
              <div class="connect-card-label">Versiune Client</div>
              <div class="connect-card-value">{{ serverMeta.version }}</div>
            </div>
            <div class="connect-card">
              <div class="connect-card-label">Arhitectura Gamemode</div>
              <div class="connect-card-value">Phoenix Modular RPG</div>
            </div>
          </div>
        </section>

        <!-- View 1: Full Article -->
        <section v-if="activeView === 'articles' && currentArticle">
          <ArticleFullView 
            :article="currentArticle" 
            @goBack="goBackToArticles"
          />
        </section>

        <!-- View 2: Articles List Grid -->
        <section v-else-if="activeView === 'articles'">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
            <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main);">
              <span v-if="searchQuery">Rezultate pentru "{{ searchQuery }}" ({{ filteredArticles.length }})</span>
              <span v-else-if="activeCategory === 'all'">Toate Articolele ({{ filteredArticles.length }})</span>
              <span v-else>Articole din categoria: {{ activeCategory }} ({{ filteredArticles.length }})</span>
            </h2>
          </div>

          <div v-if="filteredArticles.length > 0" class="cards-grid">
            <ArticleCard 
              v-for="art in filteredArticles" 
              :key="art.id" 
              :article="art" 
              @openArticle="openArticle"
            />
          </div>
          <div v-else style="background: var(--bg-surface); padding: 3rem; text-align: center; border-radius: var(--radius-lg); border: 1px solid var(--border-color); color: var(--text-dim);">
            Nu au fost gasite articole corespunzatoare cautarii tale.
          </div>
        </section>

        <!-- View 3: Commands Reference -->
        <section v-else-if="activeView === 'commands'">
          <CommandsView :commands="serverCommands" />
        </section>

        <!-- View 4: FAQ View -->
        <section v-else-if="activeView === 'faq'">
          <FaqView :faqList="faqList" />
        </section>
      </main>
    </div>

    <footer class="site-footer">
      <div class="footer-links">
        <a :href="serverMeta.panelUrl" target="_blank" rel="noopener">Panel Oficial</a>
        <span>&bull;</span>
        <a :href="serverMeta.forumUrl" target="_blank" rel="noopener">Forum Comunitate</a>
        <span>&bull;</span>
        <a :href="serverMeta.discordUrl" target="_blank" rel="noopener">Discord</a>
      </div>
      <p>Wiki Phoenix Crowland - Ghid si documentatie pentru jucatori. Toate drepturile rezervate comunitatii.</p>
    </footer>
  </div>
</template>
