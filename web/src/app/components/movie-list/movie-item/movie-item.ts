import { Component, InputSignal, input, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Movie } from '../../../models/Movie';

@Component({
  selector: 'app-movie-item',
  imports: [RouterLink],
  templateUrl: './movie-item.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './movie-item.css',
})
export class MovieItem {
  movie: InputSignal<Movie> = input.required<Movie>();
}
