import {inject, Injectable} from "@angular/core";
import {HttpClient, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {Observable, of} from "rxjs";
import {CustomerModel} from '../models/customer.model';
import {environment} from '../../environments/environment.local';
import {ProductModel} from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(private http: HttpClient) {
  }

  getCounts(): Observable<any> {
    return this.http.get<any>(`${environment.ADMIN_DASH}/counts`);
  }

}
