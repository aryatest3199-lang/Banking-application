import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  totalBalance = 665000;

  accounts = [
    { name: 'Savings Account', number: 'XXXX1234', balance: 125000 },
    { name: 'Current Account', number: 'XXXX5678', balance: 540000 }
  ];

  transactions = [
    { date: '2026-03-30', desc: 'UPI Payment', amount: -1200 },
    { date: '2026-03-29', desc: 'Salary Credit', amount: 50000 },
    { date: '2026-03-28', desc: 'ATM Withdrawal', amount: -2000 }
  ];
}
