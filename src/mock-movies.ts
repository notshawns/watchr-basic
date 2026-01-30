import { Movie } from './movie.interface';

export const MOVIES: Movie[] = [
   {
    id: 1,
    title: 'Inception',
    director: 'Christopher Nolan',
    year: 2010,
    isWatched: true,
    poster: 'https://placehold.co/150x220/000000/FFFFFF/png?text=Inception'
  },
  {
    id: 2,
    title: 'The Matrix',
    director: 'Wachowski Brothers',
    year: 1999,
    isWatched: true,
    poster: 'https://placehold.co/150x220/008000/FFFFFF/png?text=Matrix'
  },
  {
    id: 3,
    title: 'Dune: Part Two',
    director: 'Denis Villeneuve',
    year: 2024,
    isWatched: false,
    poster: 'https://placehold.co/150x220/C4A484/000000/png?text=Dune+2'
  },
  {
    id: 4,
    title: 'Spider-Man: Beyond the Spider-Verse',
    director: 'Joaquim Dos Santos',
    year: 2025,
    isWatched: false,
    poster: 'https://placehold.co/150x220/FF0000/FFFFFF/png?text=Spider-Verse'
  }
]

