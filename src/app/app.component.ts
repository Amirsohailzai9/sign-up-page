// src/app/app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule], // <-- Add RouterModule here
  templateUrl: './app.html'
})
export class AppComponent {
  title = 'My Angular App';
}
