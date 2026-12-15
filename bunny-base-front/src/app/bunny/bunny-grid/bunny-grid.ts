import { Component } from '@angular/core';
import { BunnyCard } from '../bunny-card/bunny-card';

@Component({
  imports: [BunnyCard],
  selector: 'app-bunny-grid',
  styleUrl: './bunny-grid.scss',
  templateUrl: './bunny-grid.html',
})
export class BunnyGrid {}
