import {Component, OnInit} from '@angular/core';
import {OrderService} from '../../../../shared/services/order.service';
import {CustomerModel} from '../../../../shared/models/customer.model';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  orderCount = 0;
  customer!: CustomerModel;
  constructor(private orderService: OrderService) {}

  ngOnInit() {
    const userData = localStorage.getItem('loggedInUser');
    if (userData) {
      this.customer = JSON.parse(userData);
      this.orderService.getOrdersByCustomer(Number(this.customer.customerId)).subscribe({
        next: (orders) => {
          this.orderCount = orders.length;
        },
        error: (err) => console.error('Failed to load orders', err)
      });
    }
  }
}
