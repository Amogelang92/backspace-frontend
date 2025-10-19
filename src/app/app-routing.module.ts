import {RouterModule, Routes} from '@angular/router';
import {NgModule} from '@angular/core';
import {LoginComponent} from './login/login.component';
import {RegisterComponent} from './register/register.component';
import {AdminLayoutComponent} from './dashboard/admin/adminLayout.component';
import {CustomersListComponent} from './dashboard/admin/customers-list/customers-list.component';
import {ProductsListComponent} from './dashboard/admin/products-list/products-list.component';
import {OrdersListComponent} from './dashboard/admin/orders-list/orders-list.component';
import {AdminDashboardComponent} from './dashboard/admin/admin-dashboard/adminDashboard.component';
import {CustomerLayoutComponent} from './dashboard/customer/customer-layout.component';
import {DashboardComponent} from './dashboard/customer/dashboard/dashboard.component';
import {MyOrdersComponent} from './dashboard/customer/my-orders/my-orders.component';
import {ProductsComponent} from './dashboard/customer/products/products.component';
import {ProfileComponent} from './dashboard/customer/profile/profile.component';

export const routes: Routes = [
   { path: '', redirectTo: '/login', pathMatch: 'full' },
   { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard/admin', component: AdminLayoutComponent,
    children:[
       { path: 'admin-dashboard/adminDashboard', component: AdminDashboardComponent },
       { path: 'customers-list/customers-list', component: CustomersListComponent },
       { path: 'products-list/products-list', component: ProductsListComponent },
      { path: 'orders-list/orders-list', component: OrdersListComponent },
    ]
  },
  { path: 'dashboard/customer', component: CustomerLayoutComponent,
    children:[
      { path: 'dashboard/dashboard', component: DashboardComponent },
      { path: 'my-orders/my-orders', component: MyOrdersComponent },
      { path: 'products/products', component: ProductsComponent },
      { path: 'profile/profile', component: ProfileComponent },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
