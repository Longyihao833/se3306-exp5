import type { Movie } from '../types'

// Lab 4 的假数据接口：延迟 300ms 返回，用于演示加载态
const MOCK_MOVIES: Movie[] = [
  { id: 1, title: '哪吒之魔童闹海', year: 2025, rating: 8.9, watched: true },
  { id: 2, title: '肖申克的救赎', year: 1994, rating: 9.7, watched: false },
  { id: 3, title: '霸王别姬', year: 1993, rating: 9.6, watched: true },
  { id: 4, title: '无间道', year: 2002, rating: 9.3, watched: false },
  { id: 5, title: '大话西游', year: 1995, rating: 9.2, watched: false },
  { id: 6, title: '让子弹飞', year: 2010, rating: 9.1, watched: true },
]

export async function fetchMovies(): Promise<Movie[]> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return MOCK_MOVIES.map((movie) => ({ ...movie }))
}
