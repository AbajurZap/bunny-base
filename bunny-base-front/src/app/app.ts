import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import {BunnyGrid} from './bunny/bunny-grid/bunny-grid';
import {BunnyCard} from './bunny/bunny-card/bunny-card';
@Component({
  imports: [RouterOutlet, Header, BunnyGrid, BunnyCard],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('bunny-base-front');
}
