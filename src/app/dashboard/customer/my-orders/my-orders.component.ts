import {Component, OnInit} from '@angular/core';
import {OrderService} from '../../../../shared/services/order.service';
import {OrderModel} from '../../../../shared/models/order.model';
import {CustomerModel} from '../../../../shared/models/customer.model';
import {CommonModule} from '@angular/common';
import {ProductModel} from '../../../../shared/models/product.model';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-my-orders',
  imports: [CommonModule,FormsModule,
    ReactiveFormsModule],
  templateUrl: './my-orders.component.html',
  styleUrl: './my-orders.component.css'
})
export class MyOrdersComponent implements OnInit {
  orders: OrderModel[] = [];
  customer!: CustomerModel;
  selectedOrder!: OrderModel;
  orderModel!: OrderModel;

  showModal = false;
  quantity: number = 1;

  constructor(private orderService: OrderService) {}

  ngOnInit() {
    const userData = localStorage.getItem('loggedInUser');
    if (userData) {
      this.customer = JSON.parse(userData);
      this.orderService.getOrdersByCustomer(Number(this.customer.customerId)).subscribe({
        next: (data) =>
          this.orders = data
        , error: (err) => console.error(err)
      });
    }
  }

  deleteOrder(order: OrderModel) {
    if (confirm('Are you sure you want to delete this order?')) {
      this.orderService.deleteOrder(order.orderId).subscribe(() => {
        this.orders = this.orders.filter(o => o.orderId !== order.orderId);
      });
    }
  }

  updateOrder(order: OrderModel) {
    this.selectedOrder = order;
    this.quantity = order.quantity;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  updateConfirmOrder(order: OrderModel) {
    order.quantity = this.quantity;
    this.orderService.updateOrder(order).subscribe({
      next: () => {
        alert('Order updated successfully!');
        this.closeModal();
      },
      error: (err) => console.error('Failed to update order', err)
    });
  }
}
