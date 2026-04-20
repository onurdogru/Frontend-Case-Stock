import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import { mockStocks } from "../data/mock-data";
import type { Stock } from "../data/mock-data";
import type { StockFormData } from "../schemas/stock";

interface StockContextType {
  stocks: Stock[];
  addStock: (data: StockFormData) => void;
  updateStock: (id: number, data: StockFormData) => void;
  deleteStock: (id: number) => void;
}

const StockContext = createContext<StockContextType | undefined>(undefined);

export function StockProvider({ children }: { children: ReactNode }) {
  const [stocks, setStocks] = useState<Stock[]>(() => {
    const saved = localStorage.getItem('stocks');
    return saved ? JSON.parse(saved) : mockStocks;
  });

  useEffect(() => {
    localStorage.setItem('stocks', JSON.stringify(stocks));
  }, [stocks]);

  const addStock = (data: StockFormData) => {
    const newStock: Stock = {
      ...data,
      id: Math.max(0, ...stocks.map(s => s.id)) + 1,
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
    };
    setStocks(prev => [newStock, ...prev]);
  };

  const updateStock = (id: number, data: StockFormData) => {
    setStocks(prev => prev.map(stock => 
      stock.id === id 
        ? { ...stock, ...data, lastUpdated: new Date().toISOString() } 
        : stock
    ));
  };

  const deleteStock = (id: number) => {
    setStocks(prev => prev.filter(stock => stock.id !== id));
  };

  return (
    <StockContext.Provider value={{ stocks, addStock, updateStock, deleteStock }}>
      {children}
    </StockContext.Provider>
  );
}

export function useStocks() {
  const context = useContext(StockContext);
  if (context === undefined) {
    throw new Error("useStocks must be used within a StockProvider");
  }
  return context;
}
