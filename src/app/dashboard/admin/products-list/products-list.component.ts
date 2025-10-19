import {Component, OnInit} from '@angular/core';
import {ProductModel} from '../../../../shared/models/product.model';
import {ProductService} from '../../../../shared/services/product.service';
import {CommonModule} from '@angular/common';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-products-list',
  imports: [FormsModule,
    ReactiveFormsModule,CommonModule],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.css'
})
export class ProductsListComponent implements OnInit {
  products: ProductModel[] = [];
  loading = true;
  errorMessage = '';
  selectedProduct: ProductModel | null = null;
  showModal = false;

  formMode: 'add' | 'edit' = 'add';
  productForm!: FormGroup;
  selectedProductId: number | null = null;

  constructor(private productService: ProductService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.loadProducts();
    this.initForm();
  }

  initForm() {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]]
    });
  }

  loadProducts() {
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load products.';
        this.loading = false;
      }
    });
  }

  saveProduct() {
    if (this.productForm.invalid) return;

    const formValue = this.productForm.value as ProductModel;

    if (this.formMode === 'add') {
      this.productService.createProduct(formValue).subscribe({
        next: (newProduct) => {
          this.products.push(newProduct);
          this.showModal = false;
        },
        error: () => alert('Failed to create product.')
      });
    } else if (this.formMode === 'edit' && this.selectedProductId) {
      this.productService.updateProduct(this.selectedProductId, formValue).subscribe({
        next: (updated) => {
          const index = this.products.findIndex(p => p.productId === this.selectedProductId);
          if (index !== -1) this.products[index] = updated;
          this.showModal = false;
        },
        error: () => alert('Failed to update product.')
      });
    }
  }

  deleteProduct(id: number) {
    if (confirm('Delete this product?')) {
      this.productService.deleteProduct(id).subscribe(() => {
        this.products = this.products.filter(p => p.productId !== id);
        alert('Product deleted successfully.');
      });
    }
  }

  closeModal() {
    this.showModal = false;
    this.selectedProduct = null;
  }

  openAddModal() {
    this.formMode = 'add';
    this.productForm.reset({ price: 0, stock: 0 });
    this.selectedProductId = null;
    this.showModal = true;
  }

  openEditModal(product: ProductModel) {
    this.formMode = 'edit';
    this.selectedProductId = product.productId;
    this.productForm.patchValue(product);
    this.showModal = true;
  }
}
