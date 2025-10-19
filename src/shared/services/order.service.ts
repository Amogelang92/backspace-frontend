import {inject, Injectable} from "@angular/core";
import {HttpClient, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {Observable, of} from "rxjs";
import {CustomerModel} from '../models/customer.model';
import {environment} from '../../environments/environment.local';
import {ProductModel} from '../models/product.model';
import {OrderModel} from '../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  headers = new HttpHeaders({
    'Content-Type': 'application/json'
  });

  options = {headers: this.headers};
  constructor(private http: HttpClient) {
  }

  getAllOrders(): Observable<OrderModel[]> {
    return this.http.get<OrderModel[]>(`${environment.ORDER}/getAllOrders`);
  }

  deleteOrder(id: bigint): Observable<void> {
    return this.http.delete<void>(`${environment.ORDER}/${id}`, this.options);
  }

  createOrder(order: OrderModel): Observable<OrderModel> {
    return this.http.post<OrderModel>(`${environment.ORDER}/createOrder`, order);
  }

  updateOrder(orderModel: OrderModel): Observable<OrderModel> {
    return this.http.put<OrderModel>(`${environment.ORDER}/updateOrder/${orderModel.orderId}`, orderModel, this.options);
  }

  getOrdersByCustomer(customerId: number): Observable<OrderModel[]> {
    return this.http.get<OrderModel[]>(`${environment.ORDER}/getOrdersByCustomer/${customerId}`);
  }

}
