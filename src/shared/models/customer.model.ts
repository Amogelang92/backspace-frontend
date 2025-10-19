import {RoleModel} from './role.model';

export class CustomerModel{
  customerId!: bigint;
  name!: string;
  surname!: string;
  phoneNr!: string;
  email!: string;
  password!: string;
  role!: RoleModel;
}
