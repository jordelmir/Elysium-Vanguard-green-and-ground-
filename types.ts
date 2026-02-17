export enum UserRole {
  ADMIN = 'ADMIN',
  JEFE_PLANTA = 'JEFE_PLANTA',
  DESPACHADOR = 'DESPACHADOR',
  CHOFER = 'CHOFER',
  CLIENTE = 'CLIENTE'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  unit: 'kg' | 'unidad' | 'malla';
  price: number;
  stock: number;
  minStock: number;
  imageUrl: string;
}

export enum OrderStatus {
  PENDING = 'PENDIENTE',
  PROCESSING = 'EN_PROCESO',
  CONSOLIDATED = 'CONSOLIDADO',
  IN_TRANSIT = 'EN_RUTA',
  DELIVERED = 'ENTREGADO'
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  picked: boolean;
}

export interface Order {
  id: string;
  clientId: string;
  clientName: string;
  items: OrderItem[];
  status: OrderStatus;
  total: number;
  createdAt: string;
  deliveryDate: string;
  assignedDispatcherId?: string;
  assignedDriverId?: string;
  signature?: string; // base64
  deliveryPhoto?: string; // base64 url
}

export interface TrackingEvent {
  id: string;
  orderId: string;
  event: 'CREADO' | 'ASIGNADO' | 'PREPARADO' | 'CONSOLIDADO' | 'CARGADO' | 'EN_RUTA' | 'ENTREGADO';
  timestamp: string;
  userId: string;
  userName: string;
  location?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
}