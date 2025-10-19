import { Component } from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {SidebarComponent} from '../../layout/sidebar/sidebar.component';
import {RouterModule} from '@angular/router';
import {CommonModule} from '@angular/common';
import {SidebarCustomerComponent} from '../../layout/sidebar-customer/sidebar-customer.component';

@Component({
  selector: 'app-customer-layout',
  imports: [FormsModule,SidebarCustomerComponent,RouterModule,
    ReactiveFormsModule,CommonModule],
  templateUrl: './customer-layout.component.html',
  styleUrl: './customer-layout.component.css'
})
export class CustomerLayoutComponent {
}
