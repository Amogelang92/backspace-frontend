import {Component, OnInit} from '@angular/core';
import {CustomerModel} from '../../../../shared/models/customer.model';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {CustomerService} from '../../../../shared/services/customer.service';

@Component({
  selector: 'app-profile',
  imports: [FormsModule,
    ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  profileForm!: FormGroup;
  customer!: CustomerModel;

  constructor(private fb: FormBuilder, private customerService: CustomerService) {}

  ngOnInit(): void {
    const userData = localStorage.getItem('loggedInUser');
    if (userData) {
      this.customer = JSON.parse(userData);
      this.profileForm = this.fb.group({
        name: [this.customer.name, Validators.required],
        surname: [this.customer.surname, Validators.required],
        email: [this.customer.email, [Validators.required, Validators.email]],
        phoneNr: [this.customer.phoneNr, Validators.required],
        password: [this.customer.password, [Validators.required, Validators.minLength(6)]]
      });
    }
  }

  onSave() {
    if (this.profileForm.invalid) return;

    const updatedCustomer: CustomerModel = new CustomerModel();

    updatedCustomer.customerId = this.customer.customerId;
    updatedCustomer.name = this.profileForm.value.name;
    updatedCustomer.surname = this.profileForm.value.surname;
    updatedCustomer.email = this.profileForm.value.email;
    updatedCustomer.phoneNr = this.profileForm.value.phoneNr;
    updatedCustomer.password = this.profileForm.value.password ? this.profileForm.value.password : this.customer.password;
    updatedCustomer.role = this.customer.role;

    this.customerService.updateCustomer(updatedCustomer).subscribe({
      next: (data) => {
        alert('Profile updated successfully!');
        this.customer = data;
        localStorage.setItem('loggedInUser', JSON.stringify(data));
      },
      error: (err) => console.error('Failed to update profile:', err)
    });
  }
}
