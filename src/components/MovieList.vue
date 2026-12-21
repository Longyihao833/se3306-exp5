<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import MovieCard from './MovieCard.vue'
import type { Movie } from '../types'

const props = defineProps<{
  movies: Movie[]
}>()

const emit = defineEmits<{
  toggle: [id: number]
  remove: [id: number]
}>()

const PAGE_SIZE = 3
const visibleCount = ref(PAGE_SIZE)

const visibleMovies = computed(() => props.movies.slice(0, visibleCount.value))
const hasMore = computed(() => visibleCount.value < props.movies.length)

watch(
  () => props.movies.length,
  (length) => {
    if (visibleCount.value > length) visibleCount.value = length
  },
)

function loadMore() {
  visibleCount.value = Math.min(visibleCount.value + PAGE_SIZE, props.movies.length)
}
</script>

<template>
  <section class="movie-list">
    <p data-test="progress">已显示 {{ visibleMovies.length }} / {{ movies.length }} 部</p>
    <div class="items">
      <MovieCard
        v-for="movie in visibleMovies"
        :key="movie.id"
        :movie="movie"
        data-test="item"
        @toggle="emit('toggle', $event)"
        @remove="emit('remove', $event)"
      />
    </div>
    <button v-if="hasMore" data-test="load-more" @click="loadMore">加载更多</button>
  </section>
</template>

<style scoped>
.movie-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.items {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

[data-test='progress'] {
  margin: 0;
  color: #6b7280;
}

[data-test='load-more'] {
  align-self: flex-start;
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  background: #2563eb;
  color: #fff;
}
</style>
