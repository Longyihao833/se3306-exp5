export interface Movie {
  id: number
  title: string
  year: number
  rating: number
  watched: boolean
}

export type MovieDraft = Omit<Movie, 'id' | 'watched'>

export type MovieSummary = Pick<Movie, 'title' | 'year'>

export function filterWatched(list: Movie[]): Movie[] {
  return list.filter((movie) => movie.watched)
}

export function sortByRating(list: Movie[]): Movie[] {
  return [...list].sort((a, b) => b.rating - a.rating)
}
