import { Component } from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {CustomerModel} from '../../shared/models/customer.model';
import {CustomerService} from '../../shared/services/customer.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule,
    ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router,private customerService:CustomerService) {

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) return;

    const { email, password } = this.loginForm.value;

    this.customerService.login(email, password).subscribe({
      next: (user: CustomerModel) => {

        localStorage.setItem('loggedInUser', JSON.stringify(user));

        if (user.role.name === 'ADMIN') {
          this.router.navigate(['/dashboard/admin/admin-dashboard/adminDashboard']);
        } else {
          this.router.navigate(['/dashboard/customer/dashboard/dashboard']);
        }
      },
      error: (err) => {
        console.error(err);
        alert('Invalid email or password');
      },
    });
  }

  btnClick() {
    this.router.navigateByUrl('/register');
  };
}
