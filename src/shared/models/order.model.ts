import {ProductModel} from './product.model';
import {CustomerModel} from './customer.model';

export class OrderModel{
  orderId!: bigint;
  orderReferenceNumber!: string;
  customer!: CustomerModel;
  product!: ProductModel;
  quantity!: number;
}
