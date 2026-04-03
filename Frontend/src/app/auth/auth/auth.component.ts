import { Component } from '@angular/core';

@Component({
  selector: 'app-auth',
  standalone: false,
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.scss',
})
export class AuthComponent {
   isRegister = false;

  showRegister() {
    this.isRegister = true;
  }

  showLogin() {
    this.isRegister = false;
  }
}
