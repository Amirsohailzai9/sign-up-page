import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';     // <-- Needed for *ngFor, *ngIf
import { FormsModule } from '@angular/forms';        // <-- Needed for ngModel
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-users',
  standalone: true,                                 // <-- Standalone component
  imports: [CommonModule, FormsModule],              // <-- FIXED
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent {

  users: any[] = [];

  newUser = {
    username: '',
    email: '',
    password: ''
  };

  loginUser = {
    email: '',
    password: ''
  };

  loggedInUser: any = null;

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.getUsers();
  }

  // GET ALL USERS
  getUsers() {
    this.userService.getUsers().subscribe((data) => {
      this.users = data;
    });
  }

  // SIGNUP
  signup() {
    this.userService.addUser(this.newUser).subscribe(() => {
      alert("Signup Successful!");
      this.getUsers();
      this.newUser = { username: '', email: '', password: '' };
    });
  }

  // LOGIN
  login() {
    this.userService.login(this.loginUser).subscribe((data) => {
      if (data) {
        this.loggedInUser = data;
      } else {
        alert("Invalid Email or Password!");
      }
    });
  }

  // DELETE USER
  deleteUser(id: number) {
    this.userService.deleteUser(id).subscribe(() => {
      this.getUsers();
    });
  }
}
