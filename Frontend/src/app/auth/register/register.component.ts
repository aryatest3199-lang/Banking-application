import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  @Output() goToLogin = new EventEmitter<void>();
  registerForm: FormGroup;

  step = 1;
  totalSteps = 6;

  generatedAccountNumber = '';

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
  ) {
    this.generatedAccountNumber = this.generateAccountNumber();

    this.registerForm = this.fb.group({
      // ================= PERSONAL =================
      firstName: [''],
      middleName: [''],
      lastName: [''],
      dob: [''],
      gender: [''],
      maritalStatus: [''],
      profilePic: [''],
      fatherName: [''],
      motherName: [''],

      // ================= CONTACT =================
      email: [''],
      phone: [''],
      alternatePhone: [''],

      // ================= ADDRESS =================
      currentAddress: this.fb.group({
        street: [''],
        city: [''],
        state: [''],
        zip: [''],
        country: [''],
      }),

      permanentAddress: this.fb.group({
        street: [''],
        city: [''],
        state: [''],
        zip: [''],
        country: [''],
      }),

      // ================= KYC =================
      aadhaarNumber: [''],
      panNumber: [''],
      passportNumber: [''],
      voterId: [''],
      drivingLicense: [''],

      // ================= EMPLOYMENT =================
      employment: this.fb.group({
        type: [''],
        companyName: [''],
        designation: [''],
        salary: [''],
        experience: [''],
      }),

      // ================= NOMINEE =================
      nominee: this.fb.group({
        name: [''],
        relation: [''],
        phone: [''],
        aadhaarNumber: [''],
      }),

      // ================= BANK =================
      bankDetails: this.fb.group({
        ifscCode: [''],
        bankName: [''],
        branch: [''],
        accountType: [''],
      }),

      // ================= AUTH =================
      username: [''],
      password: [''],
      securityQuestion: [''],
      securityAnswer: [''],

      // ================= DOCUMENTS =================
      documents: this.fb.group({
        aadhaarFile: [''],
        panFile: [''],
        profilePic: [''],
        signature: [''],
        addressProof: [''],
      }),

      // ================= SYSTEM =================
      role: ['user'],
      isActive: [true],
    });
  }

  generateAccountNumber(): string {
    return 'MUK' + Math.floor(1000000000 + Math.random() * 9000000000);
  }

  // ================= STEP CONTROL =================
  next() {
    if (this.step < 10) {
      this.step++;
    }

    // Generate account number when reaching bank step
    if (this.step === 5 && !this.generatedAccountNumber) {
      this.generatedAccountNumber = this.generateAccountNumber();
    }
  }

  back() {
    this.step--;
  }

  isStepValid(): boolean {
    return this.getStepGroup().valid;
  }

  getStepGroup(): FormGroup {
    switch (this.step) {
      case 1:
        return this.fb.group({
          firstName: this.registerForm.get('firstName'),
          lastName: this.registerForm.get('lastName'),
          dob: this.registerForm.get('dob'),
        });
      default:
        return this.registerForm;
    }
  }

  markStepTouched() {
    this.registerForm.markAllAsTouched();
  }

  files: any = {
    profilePic: null,
    aadhaarFile: null,
    panFile: null,
    signature: null,
    addressProof: null,
  };

  onFileChange(event: any, field: string) {
    const file = event.target.files[0];
    if (file) {
      this.files[field] = file;
      console.log(field, file);
    }
  }

  submit() {
  this.userService.createUser(
    this.registerForm.value,
    this.files
  ).subscribe(res => {
    console.log(res);
  });
}

  register() {
    if (this.registerForm.valid) {
      console.log('Register Data:', this.registerForm.value);
    } else {
      this.registerForm.markAllAsTouched();
    }
  }

  openLogin() {
    this.goToLogin.emit();
  }
}
