import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Movie } from '../movie.interface';
import { MOVIES } from '../mock-movies';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',  
  styleUrl: './app.css'       
})


export class App {
  

movieList = signal<Movie[]>(MOVIES);

  toggleWatched(movieToToggle: Movie) {
    this.movieList.update(currentMovies => 
      currentMovies.map(m => {
        if (m.id === movieToToggle.id) {
          return { ...m, isWatched: !m.isWatched };
        }
        return m;
      })
    );
  }

  
}