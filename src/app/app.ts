import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DashboardComponent],
  template: '<app-dashboard></app-dashboard>',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Task Viewer');
}
