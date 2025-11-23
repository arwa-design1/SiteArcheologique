import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PatrimoineList } from './components/public/patrimoine-list/patrimoine-list';
import { Public } from './components/public/public/public';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Public],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projet');
}
