<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import MovieList from './components/MovieList.vue'
import { fetchMovies } from './api/movies'
import { filterWatched, sortByRating, type Movie } from './types'

const movies = ref<Movie[]>([])
const loading = ref(false)
const error = ref('')
const sortMode = ref<'default' | 'rating'>('default')

const displayedMovies = computed(() =>
  sortMode.value === 'rating' ? sortByRating(movies.value) : movies.value,
)
const watchedCount = computed(() => filterWatched(movies.value).length)

async function load() {
  loading.value = true
  error.value = ''
  try {
    movies.value = await fetchMovies()
  } catch {
    error.value = '加载失败，请稍后重试'
  } finally {
    loading.value = false
  }
}

function toggleWatched(id: number) {
  const movie = movies.value.find((item) => item.id === id)
  if (movie) movie.watched = !movie.watched
}

function removeMovie(id: number) {
  movies.value = movies.value.filter((movie) => movie.id !== id)
}

onMounted(load)
</script>

<template>
  <main class="page">
    <header class="header">
      <div>
        <h1>观影清单</h1>
        <p data-test="watched-count">已看 {{ watchedCount }} / {{ movies.length }} 部</p>
      </div>
      <button data-test="sort" @click="sortMode = sortMode === 'rating' ? 'default' : 'rating'">
        {{ sortMode === 'rating' ? '恢复默认顺序' : '按评分排序' }}
      </button>
    </header>

    <p v-if="loading" data-test="loading">加载中…</p>
    <p v-else-if="error" data-test="error" class="error">{{ error }}</p>
    <MovieList
      v-else
      :movies="displayedMovies"
      @toggle="toggleWatched"
      @remove="removeMovie"
    />
  </main>
</template>

<style scoped>
.page {
  max-width: 720px;
  margin: 40px auto;
  padding: 0 16px;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.header h1 {
  margin: 0;
  font-size: 24px;
}

.header p {
  margin: 6px 0 0;
  color: #6b7280;
}

.header button {
  padding: 8px 14px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: #fff;
}

.error {
  padding: 12px 16px;
  border-radius: 6px;
  background: #fef2f2;
  color: #b91c1c;
}
</style>
