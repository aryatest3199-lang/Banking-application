import { Component } from '@angular/core';

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
})
export class LayoutComponent {
   menuItems = [
    { label: 'Dashboard', path: '/' },
    { label: 'Accounts', path: '/accounts' },
    { label: 'Transfer', path: '/transfer' },
    { label: 'Payments', path: '/payments' }
  ];
}
