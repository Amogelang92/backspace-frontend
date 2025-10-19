import {Component, OnInit} from '@angular/core';
import {ProductModel} from '../../../../shared/models/product.model';
import {ProductService} from '../../../../shared/services/product.service';
import {OrderService} from '../../../../shared/services/order.service';
import {OrderModel} from '../../../../shared/models/order.model';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {CustomerModel} from '../../../../shared/models/customer.model';

@Component({
  selector: 'app-products',
  imports: [FormsModule,
    ReactiveFormsModule,CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit{
  products: ProductModel[] = [];
  selectedProduct!: ProductModel;
  showModal = false;
  quantity: number = 1;
  orderModel: OrderModel = new OrderModel();

  constructor(
    private productService: ProductService,
    private orderService: OrderService
  ) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAllProducts().subscribe({
      next: (data) => this.products = data,
      error: (err) => console.error(err)
    });
  }

  openOrderModal(product: ProductModel) {
    this.selectedProduct = product;
    this.quantity = 1;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  confirmOrder(product: ProductModel) {
    if (!product) return;

    const customer: CustomerModel = JSON.parse(localStorage.getItem('loggedInUser')!);
    this.orderModel.product = product;
    this.orderModel.quantity = this.quantity;
    this.orderModel.customer = customer;
    this.orderService.createOrder(this.orderModel).subscribe({
      next: () => {
        alert('Order placed successfully!');
        this.closeModal();
      },
      error: (err) => console.error('Failed to create order', err)
    });
  }
}
