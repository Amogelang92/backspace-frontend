import { Component } from '@angular/core';
import {Router} from '@angular/router';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-sidebar',
  imports: [FormsModule,
    ReactiveFormsModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {

  userRole: string = '';

  constructor(private router: Router) {
    const user = localStorage.getItem('loggedInUser');
    if (user) {
      const parsedUser = JSON.parse(user);
      this.userRole = parsedUser.role?.name || '';
    }
  }

  logout() {
    localStorage.removeItem('loggedInUser');
    this.router.navigate(['/login']);
  }

  customers() {
      this.router.navigate(['dashboard/admin/customers-list/customers-list']);
  }

  products() {
    this.router.navigate(['dashboard/admin/products-list/products-list']);
  }

  dashboard() {
    this.router.navigate(['dashboard/admin/admin-dashboard/adminDashboard']);
  }

  orders() {
    this.router.navigate(['dashboard/admin/orders-list/orders-list']);
  }
}
