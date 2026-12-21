import { describe, it, expect } from 'vitest'
import { formatYear, topN } from './lab1'
import { filterWatched, sortByRating, type Movie } from '../types'

const movies: Movie[] = [
  { id: 1, title: '肖申克的救赎', year: 1994, rating: 9.7, watched: false },
  { id: 2, title: '霸王别姬', year: 1993, rating: 9.6, watched: true },
  { id: 3, title: '无间道', year: 2002, rating: 9.3, watched: true },
]

describe('Lab 1 基础函数', () => {
  it('formatYear 返回带“年”的字符串', () => {
    expect(formatYear(2025)).toBe('2025 年')
  })

  it('topN 默认取前 3 个，也可以指定数量', () => {
    expect(topN([1, 2, 3, 4, 5])).toEqual([1, 2, 3])
    expect(topN(['a', 'b', 'c'], 2)).toEqual(['a', 'b'])
  })
})

describe('Lab 2 数据模型工具', () => {
  it('filterWatched 只返回已看的影片', () => {
    expect(filterWatched(movies).map((movie) => movie.title)).toEqual(['霸王别姬', '无间道'])
  })

  it('sortByRating 按评分从高到低排序，且不改原数组', () => {
    const sorted = sortByRating(movies)
    expect(sorted.map((movie) => movie.title)).toEqual(['肖申克的救赎', '霸王别姬', '无间道'])
    expect(movies.map((movie) => movie.title)).toEqual(['肖申克的救赎', '霸王别姬', '无间道'])
    expect(sorted).not.toBe(movies)
  })
})
