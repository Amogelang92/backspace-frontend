import {inject, Injectable} from "@angular/core";
import {HttpClient, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {Observable, of} from "rxjs";
import {CustomerModel} from '../models/customer.model';
import {environment} from '../../environments/environment.local';
import {ProductModel} from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  headers = new HttpHeaders({
    'Content-Type': 'application/json'
  });

  options = {headers: this.headers};
  constructor(private http: HttpClient) {
  }

  getAllProducts(): Observable<ProductModel[]> {
    return this.http.get<ProductModel[]>(`${environment.PRODUCT}`);
  }

  createProduct(product: ProductModel): Observable<ProductModel> {
    return this.http.post<ProductModel>(`${environment.PRODUCT}/create-product`, product, this.options);
  }

  updateProduct(id: number, product: ProductModel): Observable<ProductModel> {
    return this.http.put<ProductModel>(`${environment.PRODUCT}/${id}`, product, this.options);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.PRODUCT}/${id}`, this.options);
  }

}
