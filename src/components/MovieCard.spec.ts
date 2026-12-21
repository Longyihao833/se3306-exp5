import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MovieCard from './MovieCard.vue'

const movie = { id: 1, title: '肖申克的救赎', year: 1994, rating: 9.7, watched: false }

describe('MovieCard', () => {
  it('把标题和年份渲染出来', () => {
    const wrapper = mount(MovieCard, { props: { movie } })
    expect(wrapper.get('[data-test="title"]').text()).toBe('肖申克的救赎')
    expect(wrapper.get('[data-test="year"]').text()).toContain('1994')
  })

  it('点击删除时 emit 出正确的 id', async () => {
    const wrapper = mount(MovieCard, { props: { movie } })
    await wrapper.get('[data-test="remove"]').trigger('click')
    expect(wrapper.emitted('remove')).toBeTruthy()
    expect(wrapper.emitted('remove')![0]).toEqual([1])
  })

  it('点击切换时 emit 出正确的 id', async () => {
    const wrapper = mount(MovieCard, { props: { movie } })
    await wrapper.get('[data-test="toggle"]').trigger('click')
    expect(wrapper.emitted('toggle')![0]).toEqual([1])
  })

  it('换一个 prop 后视图跟着变', async () => {
    const wrapper = mount(MovieCard, { props: { movie } })
    await wrapper.setProps({ movie: { id: 2, title: '霸王别姬', year: 1993, rating: 9.6, watched: true } })
    expect(wrapper.get('[data-test="title"]').text()).toBe('霸王别姬')
  })
})
