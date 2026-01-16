import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products = [
    { id: 1, name: 'Bag', price: 600, description: 'PUMA' },
    { id: 2, name: 'Milk', price: 30, description: 'Milma' },
    { id: 3, name: 'Orange', price: 150, description: 'Fresh Fruit' }
  ];

  getAllProducts() {
    return this.products;
  }

  getProductById(id: number) {
    return this.products.find(p => p.id === id);
  }
}
