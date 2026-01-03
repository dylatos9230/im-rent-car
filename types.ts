export enum Role {
  USER = 'USER',
  MERCHANT = 'MERCHANT',
  ADMIN = 'ADMIN'
}

export interface Car {
  id: string;
  brand: string;
  model: string;
  type: 'SUV' | '轿车' | '商务车' | '越野车';
  pricePerDay: number;
  seats: number;
  image: string;
  location: string;
  merchantName: string;
  rating: number;
  isAvailable: boolean;
  licensePlate: string;
}

export interface Order {
  id: string;
  carId: string;
  userId: string;
  status: 'PENDING' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
  pickupCity: string;
  returnCity: string;
  totalAmount: number;
  date: string;
}

export interface MerchantStats {
  revenue: { name: string; value: number }[];
  totalOrders: number;
  activeCars: number;
  rating: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}