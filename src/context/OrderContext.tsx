import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface OrderItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  subtotal: number;
}

interface OrderContextType {
  currentOrder: OrderItem[];
  addToOrder: (item: OrderItem) => void;
  removeFromOrder: (menuItemId: string) => void;
  updateQuantity: (menuItemId: string, quantity: number) => void;
  clearOrder: () => void;
  getTotalAmount: () => number;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider = ({ children }: { children: ReactNode }) => {
  const [currentOrder, setCurrentOrder] = useState<OrderItem[]>([]);

  const addToOrder = (item: OrderItem) => {
    setCurrentOrder((prev) => {
      const existing = prev.find((i) => i.menuItemId === item.menuItemId);
      if (existing) {
        return prev.map((i) =>
          i.menuItemId === item.menuItemId
            ? { ...i, quantity: i.quantity + item.quantity, subtotal: (i.quantity + item.quantity) * i.price }
            : i
        );
      }
      return [...prev, item];
    });
  };

  const removeFromOrder = (menuItemId: string) => {
    setCurrentOrder((prev) => prev.filter((i) => i.menuItemId !== menuItemId));
  };

  const updateQuantity = (menuItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromOrder(menuItemId);
      return;
    }
    setCurrentOrder((prev) =>
      prev.map((i) =>
        i.menuItemId === menuItemId
          ? { ...i, quantity, subtotal: quantity * i.price }
          : i
      )
    );
  };

  const clearOrder = () => {
    setCurrentOrder([]);
  };

  const getTotalAmount = () => {
    return currentOrder.reduce((sum, item) => sum + item.subtotal, 0);
  };

  return (
    <OrderContext.Provider
      value={{
        currentOrder,
        addToOrder,
        removeFromOrder,
        updateQuantity,
        clearOrder,
        getTotalAmount,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrderContext = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrderContext must be used within OrderProvider');
  }
  return context;
};
