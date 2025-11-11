import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
}

interface ProductContextType {
  products: Product[];
  loading: boolean;
  fetchProducts: () => Promise<void>;
  getProductById: (id: string) => Product | undefined;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

interface ProductProviderProps {
  children: ReactNode;
}

export const ProductProvider: React.FC<ProductProviderProps> = ({ children }) => {
  const [products] = useState<Product[]>([
    {
      _id: '1',
      name: 'iPhone 15 Pro',
      description: 'The most advanced iPhone yet',
      price: 999,
      image: 'https://via.placeholder.com/400x400?text=iPhone+15+Pro',
      category: 'Phones',
      stock: 50
    },
    {
      _id: '2',
      name: 'MacBook Pro 16"',
      description: 'Powerful laptop for professionals',
      price: 2499,
      image: 'https://via.placeholder.com/400x400?text=MacBook+Pro',
      category: 'Laptops',
      stock: 30
    }
  ]);
  const [loading] = useState(false);

  const fetchProducts = async () => {
    // Mock - replace with actual API call
  };

  const getProductById = (id: string) => {
    return products.find(product => product._id === id);
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        fetchProducts,
        getProductById
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
