import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MovieList from './MovieList.vue'
import type { Movie } from '../types'

const movies: Movie[] = [
  { id: 1, title: '哪吒之魔童闹海', year: 2025, rating: 8.9, watched: true },
  { id: 2, title: '肖申克的救赎', year: 1994, rating: 9.7, watched: false },
  { id: 3, title: '霸王别姬', year: 1993, rating: 9.6, watched: true },
  { id: 4, title: '无间道', year: 2002, rating: 9.3, watched: false },
]

describe('MovieList', () => {
  it('首次只显示 3 条', () => {
    const wrapper = mount(MovieList, { props: { movies } })
    expect(wrapper.findAll('[data-test="item"]')).toHaveLength(3)
    expect(wrapper.get('[data-test="progress"]').text()).toBe('已显示 3 / 4 部')
  })

  it('点加载更多每次加 3 条，且不超过总数', async () => {
    const wrapper = mount(MovieList, { props: { movies } })
    await wrapper.get('[data-test="load-more"]').trigger('click')
    expect(wrapper.findAll('[data-test="item"]')).toHaveLength(4)
    expect(wrapper.find('[data-test="load-more"]').exists()).toBe(false)
  })

  it('把卡片的 toggle 事件带上 id 传给父组件', async () => {
    const wrapper = mount(MovieList, { props: { movies } })
    await wrapper.get('[data-test="toggle"]').trigger('click')
    expect(wrapper.emitted('toggle')![0]).toEqual([1])
  })
})
