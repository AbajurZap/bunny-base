import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon'; 
@Component({
  imports: [MatCardModule, MatButtonModule, MatIconModule],
  selector: 'app-bunny-card',
  styleUrl: './bunny-card.scss',
  templateUrl: './bunny-card.html',
})
export class BunnyCard {}
