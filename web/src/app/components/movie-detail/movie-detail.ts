import {
  Component,
  OnDestroy,
  OnInit,
  signal,
  WritableSignal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { Movie } from '../../models/Movie';
import { Channel } from '../../models/channel';
import { MovieApi } from '../../services/movie-api';

@Component({
  selector: 'app-movie-detail',
  imports: [RouterLink, FormsModule],
  templateUrl: './movie-detail.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './movie-detail.css',
})
export class MovieDetail implements OnInit, OnDestroy {
  movie: WritableSignal<Movie | null> = signal<Movie | null>(null);
  channel: WritableSignal<Channel | null> = signal<Channel | null>(null);
  channels: WritableSignal<Channel[]> = signal<Channel[]>([]);
  editing = signal(false);
  editData: Movie = { id: 0, title: '', description: '', streaming_channel: null };
  private subscription: Subscription = new Subscription();
  constructor(
    private api: MovieApi,
    private route: ActivatedRoute,
    private router: Router,
  ) {}
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.subscription.add(
      this.api.getMovieById(id).subscribe({
        next: (movie: Movie): void => {
          this.movie.set(movie);
          this.loadChannels(movie.streaming_channel);
        },
        error: (e: HttpErrorResponse) => {
          throw Error(`Cannot connect to API: Error: ${e.status} - ${e.message}`);
        },
      }),
    );
  }
  private loadChannels(channelId: number | null): void {
    this.subscription.add(
      this.api.getChannelList().subscribe({
        next: (channels: Channel[]) => {
          this.channels.set(channels);
          this.channel.set(channels.find(c => c.id === channelId) ?? null);
        },
      }),
    );
  }
  startEdit(): void {
    const movie = this.movie();
    if (!movie) return;
    this.editData = { ...movie };
    this.editing.set(true);
  }
  cancelEdit(): void {
    this.editing.set(false);
  }
  saveMovie(): void {
    this.subscription.add(
      this.api.updateMovie(this.editData).subscribe({
        next: (movie: Movie) => {
          this.movie.set(movie);
          this.channel.set(this.channels().find(c => c.id === movie.streaming_channel) ?? null);
          this.editing.set(false);
        },
        error: (e: HttpErrorResponse) => {
          throw Error(`Cannot update movie: Error: ${e.status} - ${e.message}`);
        },
      }),
    );
  }
  deleteMovie(): void {
    const movie = this.movie();
    if (!movie) return;
    this.subscription.add(
      this.api.deleteMovie(movie.id).subscribe({
        next: () => this.router.navigate(['/movies']),
        error: (e: HttpErrorResponse) => {
          throw Error(`Cannot delete movie: Error: ${e.status} - ${e.message}`);
        },
      }),
    );
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
