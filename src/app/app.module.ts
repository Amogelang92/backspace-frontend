import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import {CommonModule, NgOptimizedImage} from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import {RegisterComponent} from './register/register.component';
import {RouterModule} from '@angular/router';
import {HttpClientModule} from '@angular/common/http';
import {AdminLayoutComponent} from './dashboard/admin/adminLayout.component';
import {SidebarComponent} from './layout/sidebar/sidebar.component';
import {CustomersListComponent} from './dashboard/admin/customers-list/customers-list.component';
import {ProductsListComponent} from './dashboard/admin/products-list/products-list.component';
import {OrdersListComponent} from './dashboard/admin/orders-list/orders-list.component';
import {AdminDashboardComponent} from './dashboard/admin/admin-dashboard/adminDashboard.component';
import {CustomerLayoutComponent} from './dashboard/customer/customer-layout.component';
import {DashboardComponent} from './dashboard/customer/dashboard/dashboard.component';
import {SidebarCustomerComponent} from './layout/sidebar-customer/sidebar-customer.component';
import {MyOrdersComponent} from './dashboard/customer/my-orders/my-orders.component';
import {ProductsComponent} from './dashboard/customer/products/products.component';
import {ProfileComponent} from './dashboard/customer/profile/profile.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    AdminLayoutComponent,
    AdminDashboardComponent,
    SidebarComponent,
    CustomersListComponent,
    ProductsListComponent,
    OrdersListComponent,
    CustomerLayoutComponent,
    DashboardComponent,
    SidebarCustomerComponent,
    MyOrdersComponent,
    ProductsComponent,
    ProfileComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonModule,
    RouterModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    NgOptimizedImage
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
