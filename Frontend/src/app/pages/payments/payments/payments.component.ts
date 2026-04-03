import { Component } from '@angular/core';

interface PaymentData {
  biller: string;
  consumerNumber: string;
  amount: number | null;
}

@Component({
  selector: 'app-payments',
  standalone: false,
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.scss'],
})
export class PaymentsComponent {
  // State variables
  success: boolean = false;
  selectedCategory: string = '';

  categories = [
  {
    key: 'electricity',
    label: 'Electricity',
    billers: [
      'APSPDCL (Andhra Pradesh)',
      'TSSPDCL (Telangana)',
      'BESCOM (Bangalore)'
    ]
  },
  {
    key: 'water',
    label: 'Water',
    billers: [
      'Municipal Water Board',
      'Urban Water Supply'
    ]
  },
  {
    key: 'gas',
    label: 'Gas',
    billers: [
      'Indane Gas',
      'HP Gas',
      'Bharat Gas'
    ]
  },
  {
    key: 'internet',
    label: 'Internet / Broadband',
    billers: [
      'Airtel Broadband',
      'JioFiber',
      'ACT Fibernet'
    ]
  },
  {
    key: 'mobile',
    label: 'Mobile Postpaid',
    billers: [
      'Airtel Postpaid',
      'Jio Postpaid',
      'VI Postpaid'
    ]
  },
  {
    key: 'dth',
    label: 'DTH / TV',
    billers: [
      'Tata Play',
      'Dish TV',
      'Airtel Digital TV'
    ]
  }
];

  // Form data object
  paymentData: PaymentData = {
    biller: '',
    consumerNumber: '',
    amount: null,
  };

  // Mock data for billers categorized by type
  // This matches your template: billers[selectedCategory]
  billers: Record<string, string[]> = {
    A: ['Electricity Board North', 'Electricity Board South', 'Rural Power'],
    B: ['FastStream Broadband', 'GigaFiber', 'Mobile Postpaid'],
  };

  constructor() {}

  /**
   * Handles the payment submission
   */
  makePayment(): void {
    // Perform final validation
    if (this.isFormValid()) {
      console.log('Processing payment for:', this.paymentData);

      // Simulate an API call
      setTimeout(() => {
        this.success = true;
        this.resetForm();
      }, 1000);
    }
  }

  /**
   * Helper to validate form state
   */
  private isFormValid(): boolean {
    return !!(
      this.selectedCategory &&
      this.paymentData.biller &&
      this.paymentData.consumerNumber &&
      this.paymentData.amount &&
      this.paymentData.amount > 0
    );
  }

  /**
   * Resets the form after a successful transaction or if needed
   */
  resetForm(): void {
    // Note: We don't necessarily reset 'success' here
    // so the user can see the success message.
    this.paymentData = {
      biller: '',
      consumerNumber: '',
      amount: null,
    };
    this.selectedCategory = '';
  }

  // Check if you accidentally added something like this:
  onCategoryChange() {
    debugger; // <-- This will trigger the debugger if you have dev tools open
    console.log('this.selectedCategory', this.selectedCategory);
  }

  logChange() {
    console.log('Selected:', this.selectedCategory);
  }
}
