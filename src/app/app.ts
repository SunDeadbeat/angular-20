import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { JsonipService } from './services';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-20');

  constructor(
    private jsonipService: JsonipService
  ) { }

  ngOnInit() {
    this.jsonipService.getIP().subscribe({
      next: response => {
        console.log(response);
      },
      error: error => {
        console.error(error);
      }
    });
  }
}
