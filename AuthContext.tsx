import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
  isAdmin?: boolean;
}

export interface Order {
  id: string;
  userId: string;
  items: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    image: string;
  }[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed';
  paymentMethod: string;
  shippingAddress: {
    name: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
  createdAt: string;
  updatedAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  getAllOrders: () => Order[];
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('sattvic_user');
    const savedOrders = localStorage.getItem('sattvic_orders');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // Initialize with some demo orders
      const demoOrders: Order[] = [
        {
          id: 'ORD001',
          userId: 'demo',
          items: [
            { productId: '1', productName: 'Premium Kashmiri Red Chilli Powder', quantity: 2, price: 299, image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80' },
            { productId: '2', productName: 'Organic Turmeric Powder', quantity: 1, price: 249, image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=600&q=80' },
          ],
          total: 847,
          status: 'delivered',
          paymentStatus: 'paid',
          paymentMethod: 'UPI',
          shippingAddress: { name: 'Demo User', phone: '9876543210', street: '123 Main Street', city: 'Mumbai', state: 'Maharashtra', pincode: '400001' },
          createdAt: '2024-01-15T10:30:00Z',
          updatedAt: '2024-01-18T14:00:00Z',
        },
        {
          id: 'ORD002',
          userId: 'demo',
          items: [
            { productId: '8', productName: 'Organic Ashwagandha Powder', quantity: 1, price: 399, image: 'https://images.unsplash.com/photo-1611241893603-3c359704e0ee?w=600&q=80' },
          ],
          total: 399,
          status: 'shipped',
          paymentStatus: 'paid',
          paymentMethod: 'Card',
          shippingAddress: { name: 'Demo User', phone: '9876543210', street: '123 Main Street', city: 'Mumbai', state: 'Maharashtra', pincode: '400001' },
          createdAt: '2024-01-20T08:15:00Z',
          updatedAt: '2024-01-21T10:00:00Z',
        },
      ];
      setOrders(demoOrders);
      localStorage.setItem('sattvic_orders', JSON.stringify(demoOrders));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    // Demo admin account
    if (email === 'admin@sattvic.com' && password === 'admin123') {
      const adminUser: User = {
        id: 'admin',
        name: 'Admin',
        email: 'admin@sattvic.com',
        isAdmin: true,
      };
      setUser(adminUser);
      localStorage.setItem('sattvic_user', JSON.stringify(adminUser));
      return true;
    }
    
    // Regular user login (demo)
    if (email && password.length >= 6) {
      const newUser: User = {
        id: Date.now().toString(),
        name: email.split('@')[0],
        email,
      };
      setUser(newUser);
      localStorage.setItem('sattvic_user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (name && email && password.length >= 6) {
      const newUser: User = {
        id: Date.now().toString(),
        name,
        email,
      };
      setUser(newUser);
      localStorage.setItem('sattvic_user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sattvic_user');
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('sattvic_user', JSON.stringify(updatedUser));
    }
  };

  const addOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Order => {
    const newOrder: Order = {
      ...orderData,
      id: 'ORD' + Date.now().toString().slice(-6),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('sattvic_orders', JSON.stringify(updatedOrders));
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    const updatedOrders = orders.map((order) =>
      order.id === orderId ? { ...order, status, updatedAt: new Date().toISOString() } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem('sattvic_orders', JSON.stringify(updatedOrders));
  };

  const getAllOrders = (): Order[] => {
    return orders;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateProfile,
        orders: orders.filter((o) => o.userId === user?.id || user?.isAdmin),
        addOrder,
        updateOrderStatus,
        getAllOrders,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
