import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
  ) {}

  userName: string = '';

  ngOnInit() {
  if (isPlatformBrowser(this.platformId)) {
    const userStr = localStorage.getItem('user');

    if (userStr) {
      const user = JSON.parse(userStr); // ✅ convert to object

      console.log('user in header', user);
      console.log('decoded', user);

      this.userName = user.username || user.email;

      console.log('this.userName in header', this.userName);
    }
  }
}

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    // redirect to login page
    this.router.navigate(['/login']);
  }
}
