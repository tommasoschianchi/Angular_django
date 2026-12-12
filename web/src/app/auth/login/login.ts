import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { Auth } from '../auth';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { LoginResponse } from '../../models/login-response';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule, ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './login.html',
})
export class Login {
  private api: Auth = inject(Auth);
  private router: Router = inject(Router);
  private subs: Subscription = new Subscription();

  loginForm: FormGroup;
  constructor(private formBuilder: FormBuilder) {
    this.loginForm = this.formBuilder.group({
      username: [''],
      password: [''],
    });
  }

  onLogin() {
    this.subs.add(
      this.api.login(this.loginForm.value.username, this.loginForm.value.password).subscribe({
        next: (res: LoginResponse) => {
          localStorage.setItem('token', res.key);
          this.router.navigateByUrl('');
        },
        error: (err: HttpErrorResponse): never => {
          throw Error(`Cannot connect to API: Error: ${err.status} - ${err.message}`);
        },
      }),
    );
  }

  ngOnDestroy() {
    this.subs.unsubscribe();
  }
}
