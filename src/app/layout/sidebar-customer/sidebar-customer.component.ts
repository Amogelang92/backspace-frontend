import { Component } from '@angular/core';
import {Router} from '@angular/router';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-sidebar-customer',
  imports: [FormsModule,
    ReactiveFormsModule],
  templateUrl: './sidebar-customer.component.html',
  styleUrl: './sidebar-customer.component.css'
})
export class SidebarCustomerComponent {

  constructor(private router: Router) {}

  logout() {
    localStorage.removeItem('loggedInUser');
    this.router.navigate(['/login']);
  }

  dashboard() {
    this.router.navigate(['dashboard/customer/dashboard/dashboard']);
  }

  myOrders() {
    this.router.navigate(['dashboard/customer/my-orders/my-orders']);
  }

  profile() {
    this.router.navigate(['dashboard/customer/profile/profile']);
  }

  products() {
    this.router.navigate(['dashboard/customer/products/products']);
  }
}
