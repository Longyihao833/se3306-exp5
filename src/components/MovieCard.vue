<script setup lang="ts">
import type { Movie } from '../types'

withDefaults(
  defineProps<{
    movie: Movie
    size?: 'sm' | 'md' | 'lg'
  }>(),
  { size: 'md' },
)

const emit = defineEmits<{
  toggle: [id: number]
  remove: [id: number]
}>()
</script>

<template>
  <article class="card" :class="size">
    <div class="info">
      <h3 data-test="title">{{ movie.title }}</h3>
      <p data-test="year">{{ movie.year }} 年 · 评分 {{ movie.rating }}</p>
      <p class="state">{{ movie.watched ? '已看' : '未看' }}</p>
    </div>
    <div class="actions">
      <button data-test="toggle" @click="emit('toggle', movie.id)">
        {{ movie.watched ? '标记未看' : '标记已看' }}
      </button>
      <button data-test="remove" @click="emit('remove', movie.id)">删除</button>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #fff;
}

.card.sm {
  font-size: 13px;
  padding: 8px 12px;
}

.card.md {
  font-size: 15px;
}

.card.lg {
  font-size: 17px;
  padding: 16px 20px;
}

.info h3 {
  margin: 0 0 4px;
}

.info p {
  margin: 2px 0;
  color: #6b7280;
}

.actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
