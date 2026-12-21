// Lab 1：给变量、数组、联合类型、函数补上显式类型标注

export let movieTitle: string = '哪吒之魔童闹海'
export let year: number = 2025
export let watched: boolean = false

export const tags: string[] = ['动画', '神话', '合家欢']

export type Status = 'idle' | 'loading' | 'done'
export let status: Status = 'idle'
status = 'done'
// @ts-expect-error 状态只允许 idle | loading | done，赋 finish 应当报错
status = 'finish'

export function formatYear(y: number): string {
  return y + ' 年'
}

export function topN<T>(list: T[], n: number = 3): T[] {
  return list.slice(0, n)
}
