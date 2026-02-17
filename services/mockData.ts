import { User, UserRole, Product, Order, OrderStatus, TrackingEvent } from '../types';

// --- SEED DATA ---

const USERS: User[] = [
  { id: 'u1', name: 'Admin General', email: 'admin@mail.com', role: UserRole.ADMIN },
  { id: 'u2', name: 'Jefe de Planta', email: 'planta@mail.com', role: UserRole.JEFE_PLANTA },
  { id: 'u3', name: 'Juan Despacho', email: 'desp1@mail.com', role: UserRole.DESPACHADOR },
  { id: 'u4', name: 'Carlos Chofer', email: 'chofer1@mail.com', role: UserRole.CHOFER },
  { id: 'u5', name: 'Hotel Grand Plaza', email: 'cliente1@mail.com', role: UserRole.CLIENTE },
  { id: 'u6', name: 'Restaurante Central', email: 'cliente2@mail.com', role: UserRole.CLIENTE },
  { id: 'u7', name: 'Casino Corporativo', email: 'cliente3@mail.com', role: UserRole.CLIENTE },
];

const PRODUCTS: Product[] = [
  { id: 'p1', name: 'Tomate Larga Vida', category: 'Verduras', unit: 'kg', price: 1200, stock: 500, minStock: 100, imageUrl: 'https://picsum.photos/200/200?random=1' },
  { id: 'p2', name: 'Lechuga Escarola', category: 'Hojas', unit: 'unidad', price: 800, stock: 40, minStock: 50, imageUrl: 'https://picsum.photos/200/200?random=2' },
  { id: 'p3', name: 'Papa Lavada', category: 'Verduras', unit: 'malla', price: 4500, stock: 200, minStock: 20, imageUrl: 'https://picsum.photos/200/200?random=3' },
  { id: 'p4', name: 'Zanahoria', category: 'Verduras', unit: 'kg', price: 900, stock: 300, minStock: 50, imageUrl: 'https://picsum.photos/200/200?random=4' },
  { id: 'p5', name: 'Manzana Fuji', category: 'Frutas', unit: 'kg', price: 1500, stock: 150, minStock: 30, imageUrl: 'https://picsum.photos/200/200?random=5' },
  { id: 'p6', name: 'Cebolla Morada', category: 'Verduras', unit: 'kg', price: 1100, stock: 80, minStock: 100, imageUrl: 'https://picsum.photos/200/200?random=6' },
];

const ORDERS: Order[] = [
  {
    id: 'ORD-001',
    clientId: 'u5',
    clientName: 'Hotel Grand Plaza',
    items: [
      { productId: 'p1', productName: 'Tomate Larga Vida', quantity: 20, picked: true },
      { productId: 'p2', productName: 'Lechuga Escarola', quantity: 15, picked: true }
    ],
    status: OrderStatus.IN_TRANSIT,
    total: 36000,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    deliveryDate: new Date().toISOString(),
    assignedDispatcherId: 'u3',
    assignedDriverId: 'u4'
  },
  {
    id: 'ORD-002',
    clientId: 'u5',
    clientName: 'Hotel Grand Plaza',
    items: [
      { productId: 'p3', productName: 'Papa Lavada', quantity: 5, picked: false },
      { productId: 'p5', productName: 'Manzana Fuji', quantity: 10, picked: false }
    ],
    status: OrderStatus.PROCESSING,
    total: 37500,
    createdAt: new Date().toISOString(),
    deliveryDate: new Date(Date.now() + 86400000).toISOString(),
    assignedDispatcherId: 'u3'
  },
  {
    id: 'ORD-003',
    clientId: 'u6',
    clientName: 'Restaurante Central',
    items: [
      { productId: 'p4', productName: 'Zanahoria', quantity: 10, picked: false }
    ],
    status: OrderStatus.PENDING,
    total: 9000,
    createdAt: new Date().toISOString(),
    deliveryDate: new Date(Date.now() + 86400000).toISOString(),
  },
  {
    id: 'ORD-004',
    clientId: 'u7',
    clientName: 'Casino Corporativo',
    items: [
      { productId: 'p1', productName: 'Tomate Larga Vida', quantity: 50, picked: true },
      { productId: 'p6', productName: 'Cebolla Morada', quantity: 30, picked: true }
    ],
    status: OrderStatus.DELIVERED,
    total: 93000,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    deliveryDate: new Date(Date.now() - 86400000).toISOString(),
    assignedDispatcherId: 'u3',
    assignedDriverId: 'u4'
  }
];

const EVENTS: TrackingEvent[] = [
  { id: 'e1', orderId: 'ORD-001', event: 'CREADO', timestamp: new Date(Date.now() - 86400000).toISOString(), userId: 'u5', userName: 'Hotel Grand Plaza' },
  { id: 'e2', orderId: 'ORD-001', event: 'ASIGNADO', timestamp: new Date(Date.now() - 82000000).toISOString(), userId: 'u2', userName: 'Jefe de Planta' },
  { id: 'e3', orderId: 'ORD-001', event: 'PREPARADO', timestamp: new Date(Date.now() - 72000000).toISOString(), userId: 'u3', userName: 'Juan Despacho' },
  { id: 'e4', orderId: 'ORD-001', event: 'CARGADO', timestamp: new Date(Date.now() - 3600000).toISOString(), userId: 'u4', userName: 'Carlos Chofer' },
];

// --- SERVICE LAYER ---

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

class MockService {
  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem('verdurapro_users')) {
      localStorage.setItem('verdurapro_users', JSON.stringify(USERS));
    }
    if (!localStorage.getItem('verdurapro_products')) {
      localStorage.setItem('verdurapro_products', JSON.stringify(PRODUCTS));
    }
    if (!localStorage.getItem('verdurapro_orders')) {
      localStorage.setItem('verdurapro_orders', JSON.stringify(ORDERS));
    }
    if (!localStorage.getItem('verdurapro_events')) {
      localStorage.setItem('verdurapro_events', JSON.stringify(EVENTS));
    }
  }

  private get<T>(key: string): T {
    return JSON.parse(localStorage.getItem(key) || '[]');
  }

  private set(key: string, data: any) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  // --- AUTH & USERS ---

  async login(email: string): Promise<User | null> {
    await delay(500);
    const users = this.get<User[]>('verdurapro_users');
    return users.find(u => u.email === email) || null;
  }

  async getUsers(): Promise<User[]> {
    await delay(200);
    return this.get<User[]>('verdurapro_users');
  }

  async saveUser(user: User): Promise<User> {
    await delay(300);
    const users = this.get<User[]>('verdurapro_users');
    if (user.id) {
        const idx = users.findIndex(u => u.id === user.id);
        if (idx !== -1) users[idx] = user;
    } else {
        user.id = 'u' + Date.now();
        users.push(user);
    }
    this.set('verdurapro_users', users);
    return user;
  }

  async deleteUser(id: string): Promise<void> {
      await delay(300);
      const users = this.get<User[]>('verdurapro_users');
      this.set('verdurapro_users', users.filter(u => u.id !== id));
  }

  // --- ORDERS ---

  async getOrders(): Promise<Order[]> {
    await delay(300);
    return this.get<Order[]>('verdurapro_orders');
  }

  async updateOrder(order: Order): Promise<void> {
    const orders = this.get<Order[]>('verdurapro_orders');
    const index = orders.findIndex(o => o.id === order.id);
    if (index !== -1) {
      orders[index] = order;
      this.set('verdurapro_orders', orders);
    }
  }

  // --- PRODUCTS ---

  async getProducts(): Promise<Product[]> {
    await delay(200);
    return this.get<Product[]>('verdurapro_products');
  }

  async saveProduct(product: Product): Promise<Product> {
    await delay(300);
    const products = this.get<Product[]>('verdurapro_products');
    if (product.id) {
        const idx = products.findIndex(p => p.id === product.id);
        if (idx !== -1) products[idx] = product;
    } else {
        product.id = 'p' + Date.now();
        products.push(product);
    }
    this.set('verdurapro_products', products);
    return product;
  }

  async deleteProduct(id: string): Promise<void> {
      await delay(300);
      const products = this.get<Product[]>('verdurapro_products');
      this.set('verdurapro_products', products.filter(p => p.id !== id));
  }

  // --- EVENTS ---

  async getEvents(orderId?: string): Promise<TrackingEvent[]> {
    const events = this.get<TrackingEvent[]>('verdurapro_events');
    if (orderId) return events.filter(e => e.orderId === orderId);
    return events;
  }

  async addEvent(event: Omit<TrackingEvent, 'id' | 'timestamp'>): Promise<void> {
    const events = this.get<TrackingEvent[]>('verdurapro_events');
    const newEvent: TrackingEvent = {
      ...event,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString()
    };
    events.push(newEvent);
    this.set('verdurapro_events', events);
  }
}

export const api = new MockService();