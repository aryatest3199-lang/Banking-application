import { Component } from '@angular/core';

@Component({
  selector: 'app-transfer',
  standalone: false,
  templateUrl: './transfer.component.html',
  styleUrl: './transfer.component.scss',
})
export class TransferComponent {
   accounts = [
    { number: 'XXXX1234', balance: 245000 },
    { number: 'XXXX5678', balance: 420000 }
  ];

  beneficiaries = [
    { name: 'Rahul Sharma', account: 'XXXX9991', bank: 'SBI' },
    { name: 'Priya Verma', account: 'XXXX8882', bank: 'HDFC' }
  ];

  transferData = {
    fromAccount: '',
    beneficiary: '',
    type: 'IMPS',
    amount: null,
    remarks: ''
  };

  success = false;

  submitTransfer() {
    console.log('Transfer Data:', this.transferData);
    this.success = true;
  }

}
