import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import App from './App.vue'
import { fetchMovies } from './api/movies'

vi.mock('./api/movies')

// Lab 4 中 MovieList 只负责展示，真正调接口的是父组件 App，
// 所以 T3 的接口 mock 用例挂载 App 来验证成功态与失败态。
describe('App 接口 mock', () => {
  beforeEach(() => vi.resetAllMocks())

  it('成功时渲染列表', async () => {
    vi.mocked(fetchMovies).mockResolvedValue([
      { id: 1, title: '无间道', year: 2002, rating: 9.3, watched: false },
    ])
    const wrapper = mount(App)
    await flushPromises()
    expect(wrapper.findAll('[data-test="item"]')).toHaveLength(1)
    expect(wrapper.text()).toContain('无间道')
  })

  it('失败时显示错误提示', async () => {
    vi.mocked(fetchMovies).mockRejectedValue(new Error('boom'))
    const wrapper = mount(App)
    await flushPromises()
    expect(wrapper.get('[data-test="error"]').text()).toContain('加载失败')
  })
})
