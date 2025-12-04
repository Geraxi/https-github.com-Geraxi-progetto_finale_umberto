export enum Category {
  Electronics = 'Electronics',
  Vehicles = 'Vehicles',
  RealEstate = 'Real Estate',
  Fashion = 'Fashion',
  HomeGarden = 'Home & Garden',
  Sports = 'Sports',
  Jobs = 'Jobs',
  Services = 'Services',
  BooksMovies = 'Books & Movies'
}

export type Role = 'buyer' | 'seller' | 'revisor';
export type AdStatus = 'pending' | 'approved' | 'rejected';

export interface Ad {
  id: string;
  title: string;
  price: number;
  description: string;
  category: Category;
  imageUrl: string;
  createdAt: string;
  sellerName: string;
  sellerId: string;
  location: string;
  status: AdStatus;
}

export type AdFormData = Omit<Ad, 'id' | 'createdAt' | 'sellerName' | 'sellerId' | 'status'>;

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  wallet: number; // For Revisor earnings
}