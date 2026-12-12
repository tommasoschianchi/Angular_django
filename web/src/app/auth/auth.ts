import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginResponse } from '../models/login-response';

@Service()
export class Auth {
  readonly AUTH_URL: string = 'http://localhost:8000/api/v1/dj-rest-auth';
  private http: HttpClient = inject(HttpClient);
  constructor() {}

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.AUTH_URL}/login/`, {
      username: username,
      password: password,
    });
  }
  logout(): Observable<object> {
    return this.http.post(`${this.AUTH_URL}/logout/`, {});
  }
}
