import {Component, OnInit} from '@angular/core';
import {CustomerModel} from '../../../../shared/models/customer.model';
import {CustomerService} from '../../../../shared/services/customer.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-customers-list',
  imports: [CommonModule],
  templateUrl: './customers-list.component.html',
  styleUrl: './customers-list.component.css'
})
export class CustomersListComponent implements OnInit {

  customers: CustomerModel[] = [];
  loading = true;
  errorMessage = '';
  selectedCustomer: CustomerModel | null = null;
  showModal = false;
  showEditModal = false;

  constructor(private customerService: CustomerService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers() {
    this.customerService.getAllCustomers().subscribe({
      next: (data) => {
        this.customers = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load customers.';
        this.loading = false;
      }
    });
  }

  viewCustomer(customer: CustomerModel) {
    this.selectedCustomer = customer;
    this.showModal = true;
  }

  editCustomer(customer: CustomerModel) {
    this.selectedCustomer = customer;
    this.showEditModal = true;
  }

  deleteCustomer(id: bigint) {
    if (confirm('Are you sure you want to delete this customer?')) {
      this.customerService.deleteCustomer(id).subscribe({
        next: () => {
          this.customers = this.customers.filter(c => c.customerId !== id);
          alert('Customer deleted successfully!');
        },
        error: (err) => {
          console.error('Error deleting customer:', err);
          alert('Failed to delete customer.');
        }
      });
    }
  }

  closeModal() {
    this.showModal = false;
    this.selectedCustomer = null;
  }

  closeEditModal() {
    this.showEditModal = false;
    this.selectedCustomer = null;
  }
}
