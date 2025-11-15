import { type Product, products } from "@shared/schema";

export interface IStorage {
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
}

export class MemStorage implements IStorage {
  async getProducts(): Promise<Product[]> {
    return products;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return products.find((p) => p.id === id);
  }
}

export const storage = new MemStorage();
