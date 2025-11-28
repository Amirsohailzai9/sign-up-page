import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Match backend property names exactly
export interface SignupDto {
  FullName: string;
  Email: string;
  Password: string;
}

export interface LoginDto {
  Email: string;
  Password: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'https://localhost:7251/api/auth'; // Your API base URL

  constructor(private http: HttpClient) {}

  // Signup method
  signup(user: SignupDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/signup`, user);
  }

  // Login method - some backends respond with plain text 'Login successful.' instead of JSON.
  // Use responseType: 'text' so the client handles responses without JSON parsing errors.
  login(credentials: LoginDto): Observable<string> {
    return this.http.post(`${this.apiUrl}/login`, credentials, { responseType: 'text' });
  }
    // Get user count
  getUserCount(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/count`);
  }
}
