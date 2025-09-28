export interface Address {
  text: string;
  isDefault: boolean;
}

export interface Customer {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  adresses: Address[];
  createdAt: string;
  updatedAt: string;
}
