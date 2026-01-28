import { useState, useEffect } from 'react';
import { getData, setData } from '@/utils/storage';

const INIT_ORDERS = [
  {
    id: 'DH001',
    customerName: 'Nguyễn Văn A',
    phone: '0912345678',
    address: '123 Nguyễn Huệ, Q1, TP.HCM',
    products: [
      { productId: 1, productName: 'Laptop Dell XPS 13', quantity: 1, price: 25000000 }
    ],
    totalAmount: 25000000,
    status: 'Chờ xử lý',
    createdAt: '2024-01-15',
  },
];

export default () => {
  const [orders, setOrders] = useState(() =>
    getData('orders', INIT_ORDERS)
  );

  useEffect(() => {
    setData('orders', orders);
  }, [orders]);

  const addOrder = (order: any) => {
    setOrders(prev => [...prev, order]);
  };

  const updateOrderStatus = (id: string, status: string) => {
    setOrders(prev =>
      prev.map(o => (o.id === id ? { ...o, status } : o))
    );
  };

  return { orders, addOrder, updateOrderStatus };
};
