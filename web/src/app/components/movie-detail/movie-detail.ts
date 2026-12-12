import {
  Component,
  OnDestroy,
  OnInit,
  signal,
  WritableSignal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { Movie } from '../../models/Movie';
import { MovieApi } from '../../services/movie-api';

@Component({
  selector: 'app-movie-detail',
  imports: [RouterLink],
  templateUrl: './movie-detail.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './movie-detail.css',
})
export class MovieDetail implements OnInit, OnDestroy {
  movie: WritableSignal<Movie | null> = signal<Movie | null>(null);
  private subscription: Subscription = new Subscription();
  constructor(
    private api: MovieApi,
    private route: ActivatedRoute,
  ) {}
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.subscription.add(
      this.api.getMovieById(id).subscribe({
        next: (movie: Movie): void => {
          this.movie.set(movie);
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
