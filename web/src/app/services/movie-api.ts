import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Movie } from '../models/Movie';
import { Observable } from 'rxjs/internal/Observable';
import { Channel } from '../models/channel';


@Injectable({
  providedIn: 'root',
})
export class MovieApi {
  private http: HttpClient = inject(HttpClient);
  BASE_API_URL = 'http://localhost:8000/api/v1';
  CHANNEL_API_URL = `${this.BASE_API_URL}/streaming-channels`;
  MOVIE_API_URL = `${this.BASE_API_URL}/movies`;

 constructor() { }

 getMovieById(id: number): Observable<Movie>{
    return this.http.get<Movie>(`${this.MOVIE_API_URL}/${id}`);
  }
  getChannelList(): Observable<Channel[]> {
    return this.http.get<Channel[]>(`${this.CHANNEL_API_URL}/`);
  }
  getMovieList(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${this.MOVIE_API_URL}/`);
  }
  deleteMovie(movieId: number): Observable<Movie> {
    return this.http.delete<Movie>(`${this.MOVIE_API_URL}/${movieId}/`);
  }
  createMovie(movie: Partial<Movie>): Observable<Movie> {
    return this.http.post<Movie>(`${this.MOVIE_API_URL}/`, movie);
  }
  updateMovie(movie: Movie): Observable<Movie> {
    return this.http.put<Movie>(`${this.BASE_API_URL}/movies/${movie.id}/`, movie);
  }

}
