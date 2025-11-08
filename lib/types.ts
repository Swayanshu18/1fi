export interface EMIPlan {
  id: number;
  tenureMonths: number;
  monthlyPayment: number;
  interestRate: number;
  processingFee: number;
  totalAmount: number;
  cashbackAmount: number;
  cashbackDescription: string;
  planName: string;
  planDescription: string;
}

export interface ProductVariant {
  id: number;
  name: string;
  storage: string;
  color: string;
  mrp: number;
  price: number;
  imageUrl: string;
  stockQuantity: number;
  emiPlans: EMIPlan[];
}

export interface Product {
  _id?: number;
  id?: number;
  name: string;
  slug: string;
  brand: string;
  category: string;
  description: string;
  variants: ProductVariant[];
}

export interface ProductWithEMI extends Product {
  emiPlans?: EMIPlan[];
}
