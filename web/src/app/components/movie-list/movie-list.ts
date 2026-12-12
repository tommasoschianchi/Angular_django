import {
  Component,
  OnDestroy,
  OnInit,
  signal,
  WritableSignal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { Movie } from '../../models/Movie';
import { MovieApi } from '../../services/movie-api';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

import { MovieItem } from './movie-item/movie-item';
@Component({
  selector: 'app-movie-list',
  imports: [MovieItem],
  templateUrl: './movie-list.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit, OnDestroy {
  movieList: WritableSignal<Movie[]> = signal<Movie[]>([]);
  private subscription: Subscription = new Subscription();
  constructor(private api: MovieApi) {}
  ngOnInit(): void {
    this.onGetMovieList();
  }
  onGetMovieList(): void {
    this.subscription.add(
      this.api.getMovieList().subscribe({
        next: (movieList: Movie[]): void => {
          this.movieList.set(movieList);
        },
        error: (e: HttpErrorResponse) => {
          throw Error(`Cannot connect to API: Error: ${e.status} - ${e.message}`);
        },
      }),
    );
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
