import {Component, inject} from '@angular/core';
import {CustomerModel} from '../../shared/models/customer.model';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {CustomerService} from '../../shared/services/customer.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule,
    ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm: FormGroup;
  customerModel!: CustomerModel;

  constructor(private fb: FormBuilder, private router: Router, private customerService:CustomerService ) {
    //this.customerModel = this.customerService.customerModel;
    this.customerModel =new CustomerModel();
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      surname: ['', Validators.required],
      phoneNr: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    });
  }

  onSubmit() {

    if (this.registerForm.value.password !== this.registerForm.value.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    this.customerModel.name = this.registerForm.value.name;
    this.customerModel.surname = this.registerForm.value.surname;
    this.customerModel.phoneNr = this.registerForm.value.phoneNr;
    this.customerModel.email = this.registerForm.value.email;
    this.customerModel.password = this.registerForm.value.password;
    console.log(this.customerModel);
    this.customerService.registerCustomer(this.customerModel).subscribe(
      data => {
        alert('Registration successful! You can now log in.');
        this.router.navigate(['/login']);
      }, error => {
        alert(error.error.message);
      });

  }
}
