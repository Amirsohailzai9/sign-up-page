import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  username: string = 'User';
  userCount: number = 0;   // <-- this is what we bind in HTML
  loading: boolean = true;
  error: string = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    // Call API and assign directly to userCount
    this.userService.getUserCount().subscribe({
      next: (count: number) => {
        this.userCount = count;  // <-- used in HTML
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Failed to load user count';
        this.loading = false;
      }
    });
  }
}
