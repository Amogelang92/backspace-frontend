import {inject, Injectable} from "@angular/core";
import {HttpClient, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {Observable, of} from "rxjs";
import {CustomerModel} from '../models/customer.model';
import {environment} from '../../environments/environment.local';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  headers = new HttpHeaders({
    'Content-Type': 'application/json'
  });

  options = {headers: this.headers};
  constructor(private http: HttpClient) {
  }

  registerCustomer(customerModel1: CustomerModel): Observable<CustomerModel> {
    console.log(customerModel1);
    return this.http.post<CustomerModel>(`${environment.CUSTOMER}/register`, customerModel1, this.options);
  }

  login(email: string, password: string): Observable<CustomerModel> {
    const body = { email, password };
    return this.http.post<CustomerModel>(`${environment.CUSTOMER}/login`, body, this.options);
  }

  getAllCustomers(): Observable<CustomerModel[]> {
    return this.http.get<CustomerModel[]>(`${environment.CUSTOMER}/getAllCustomers`);
  }

  updateCustomer(customer: CustomerModel): Observable<CustomerModel> {
    return this.http.put<CustomerModel>(`${environment.CUSTOMER}/updateCustomer/${customer.customerId}`, customer, this.options);
  }


  deleteCustomer(id: bigint): Observable<void> {
    return this.http.delete<void>(`${environment.CUSTOMER}/deleteCustomer/${id}`);
  }

}
