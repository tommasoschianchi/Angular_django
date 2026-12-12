import {
  Component,
  OnDestroy,
  OnInit,
  signal,
  WritableSignal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Movie } from '../../models/Movie';
import { Channel } from '../../models/channel';
import { MovieApi } from '../../services/movie-api';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

import { MovieItem } from './movie-item/movie-item';
@Component({
  selector: 'app-movie-list',
  imports: [MovieItem, FormsModule],
  templateUrl: './movie-list.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit, OnDestroy {
  movieList: WritableSignal<Movie[]> = signal<Movie[]>([]);
  channels: WritableSignal<Channel[]> = signal<Channel[]>([]);
  newMovie = { title: '', description: '', streaming_channel: null as number | null };
  private subscription: Subscription = new Subscription();
  constructor(private api: MovieApi) {}
  ngOnInit(): void {
    this.onGetMovieList();
    this.subscription.add(
      this.api.getChannelList().subscribe({
        next: (channels: Channel[]) => this.channels.set(channels),
      }),
    );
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
  onCreateMovie(): void {
    this.subscription.add(
      this.api.createMovie(this.newMovie).subscribe({
        next: (movie: Movie) => {
          this.movieList.update(list => [...list, movie]);
          this.newMovie = { title: '', description: '', streaming_channel: null };
        },
        error: (e: HttpErrorResponse) => {
          throw Error(`Cannot create movie: Error: ${e.status} - ${e.message}`);
        },
      }),
    );
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
