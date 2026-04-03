import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  @Output() goToRegister = new EventEmitter<void>();
  loginForm: FormGroup;
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private userService: UserService,
  ) {
    this.loginForm = this.fb.group({
      email: [''],
      password: [''],
    });
  }

  login() {
    if (this.loginForm.valid) {
      console.log('Login Data:', this.loginForm.value);
    } else {
      this.loginForm.markAllAsTouched();
    }

    this.userService.login(this.loginForm.value).subscribe((res: any) => {
      console.log(res);

      // store token
      localStorage.setItem('token', res?.token);
      localStorage.setItem('user', JSON.stringify(res.user));

      if (res?.token) {
        // redirect to dashboard
        this.router.navigateByUrl('/dashboard');
      }
    });

  }

  openRegister() {
    this.goToRegister.emit();
  }
}
