import { Component } from '@angular/core';

@Component({
  selector: 'app-accounts',
  standalone: false,
  templateUrl: './accounts.component.html',
  styleUrl: './accounts.component.scss',
})
export class AccountsComponent {
  accounts = [
    {
      type: 'Savings Account',
      number: 'XXXX1234',
      ifsc: 'SBIN000123',
      branch: 'Hyderabad Main Branch',
      availableBalance: 245000,
      ledgerBalance: 250000,
      currency: 'INR',
      status: 'Active',
      lastUpdated: '01 Apr 2026, 10:30 AM',
      nominee: 'John Doe',
      kycStatus: 'Completed'
    },
    {
      type: 'Current Account',
      number: 'XXXX5678',
      ifsc: 'HDFC000456',
      branch: 'Bangalore City Branch',
      availableBalance: 420000,
      ledgerBalance: 425500,
      currency: 'INR',
      status: 'Active',
      lastUpdated: '01 Apr 2026, 09:15 AM',
      nominee: 'Jane Doe',
      kycStatus: 'Completed'
    },
    {
      type: 'Fixed Deposit',
      number: 'FD90876',
      ifsc: null,
      branch: 'Mumbai Branch',
      availableBalance: 150000,
      ledgerBalance: 150000,
      currency: 'INR',
      status: 'Active',
      lastUpdated: '31 Mar 2026',
      nominee: 'Father Name',
      kycStatus: 'Completed'
    }
  ];
}
