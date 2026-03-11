import { faker } from '@faker-js/faker';

import type { Product } from '../models/product.model.js';
import type { CreateProductDto, UpdateProductDto } from '../dtos/product.dto.js';
import type { ProductService } from '../models/product-service.model.js';


export class ProductMemoryService implements ProductService {
  private products: Product[] = [];

  getAll() {
    return this.products;
  }

  create(data: CreateProductDto): Product {
    const newProduct = {
      ...data,
      id: faker.number.int(),
      category: {
        id: data.categoryId,
        name: faker.commerce.department(),
        image: faker.image.url(),
      }
    }
    return this.add(newProduct);
  }

  add(product: Product) {
    this.products.push(product);
    return product;
  }

  update(id: Product['id'], changes: UpdateProductDto): Product {
    const index = this.products.findIndex(item => item.id === id);
    if (index === -1) throw new Error(`Product with id ${id} not found`);
    const prevData = this.products[index] as Product;
    this.products[index] = {
      ...prevData,
      ...changes
    };
    return this.products[index] as Product;
  }

  findOne(id: Product['id']) {
    return this.products.find(item => item.id === id);
  }

}
