import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from '../schemas/product.schema';

@Injectable()
export class ProductSeederService {
  constructor(
    @InjectModel(Product.name)
    private productModel: Model<ProductDocument>,
  ) {}

  async seedProducts(): Promise<{ message: string; count: number }> {
    // Check if products already exist
    const count = await this.productModel.countDocuments();
    if (count > 0) {
      return {
        message: 'Products already seeded',
        count,
      };
    }

    // Dummy product data
    const products = [
      {
        name: 'iPhone 15 Pro',
        category: 'Electronics',
        price: 999,
        stock: 50,
        description: 'Latest iPhone with A17 Pro chip and titanium design',
        brand: 'Apple',
        tags: ['smartphone', 'premium', '5G'],
        inStock: true,
      },
      {
        name: 'Samsung Galaxy S24',
        category: 'Electronics',
        price: 899,
        stock: 45,
        description: 'Flagship Samsung phone with AI features',
        brand: 'Samsung',
        tags: ['smartphone', 'android', 'AI'],
        inStock: true,
      },
      {
        name: 'MacBook Air M3',
        category: 'Electronics',
        price: 1299,
        stock: 30,
        description: '13-inch laptop with M3 chip and all-day battery',
        brand: 'Apple',
        tags: ['laptop', 'premium', 'lightweight'],
        inStock: true,
      },
      {
        name: 'Dell XPS 15',
        category: 'Electronics',
        price: 1499,
        stock: 25,
        description: 'Professional laptop with 4K display',
        brand: 'Dell',
        tags: ['laptop', 'professional', '4K'],
        inStock: true,
      },
      {
        name: 'Sony WH-1000XM5',
        category: 'Audio',
        price: 399,
        stock: 100,
        description: 'Premium noise-cancelling headphones',
        brand: 'Sony',
        tags: ['headphones', 'noise-cancelling', 'wireless'],
        inStock: true,
      },
      {
        name: 'AirPods Pro',
        category: 'Audio',
        price: 249,
        stock: 150,
        description: 'Apple wireless earbuds with active noise cancellation',
        brand: 'Apple',
        tags: ['earbuds', 'wireless', 'noise-cancelling'],
        inStock: true,
      },
      {
        name: 'iPad Pro 12.9',
        category: 'Electronics',
        price: 1099,
        stock: 40,
        description: 'Professional tablet with M2 chip',
        brand: 'Apple',
        tags: ['tablet', 'premium', 'creative'],
        inStock: true,
      },
      {
        name: 'Samsung Galaxy Tab S9',
        category: 'Electronics',
        price: 799,
        stock: 35,
        description: 'Premium Android tablet with S Pen',
        brand: 'Samsung',
        tags: ['tablet', 'android', 'stylus'],
        inStock: true,
      },
      {
        name: 'Apple Watch Series 9',
        category: 'Wearables',
        price: 429,
        stock: 80,
        description: 'Advanced smartwatch with health tracking',
        brand: 'Apple',
        tags: ['smartwatch', 'fitness', 'health'],
        inStock: true,
      },
      {
        name: 'Canon EOS R6',
        category: 'Cameras',
        price: 2499,
        stock: 15,
        description: 'Professional mirrorless camera',
        brand: 'Canon',
        tags: ['camera', 'professional', 'mirrorless'],
        inStock: true,
      },
      {
        name: 'Nintendo Switch OLED',
        category: 'Gaming',
        price: 349,
        stock: 60,
        description: 'Gaming console with vibrant OLED screen',
        brand: 'Nintendo',
        tags: ['gaming', 'console', 'portable'],
        inStock: true,
      },
      {
        name: 'PlayStation 5',
        category: 'Gaming',
        price: 499,
        stock: 20,
        description: 'Next-gen gaming console with 4K gaming',
        brand: 'Sony',
        tags: ['gaming', 'console', '4K'],
        inStock: true,
      },
      {
        name: 'LG OLED C3 55"',
        category: 'TVs',
        price: 1799,
        stock: 12,
        description: '55-inch OLED TV with perfect blacks',
        brand: 'LG',
        tags: ['TV', 'OLED', '4K'],
        inStock: true,
      },
      {
        name: 'Bose SoundLink',
        category: 'Audio',
        price: 149,
        stock: 75,
        description: 'Portable Bluetooth speaker',
        brand: 'Bose',
        tags: ['speaker', 'bluetooth', 'portable'],
        inStock: true,
      },
      {
        name: 'Dyson V15 Vacuum',
        category: 'Home Appliances',
        price: 649,
        stock: 0,
        description: 'Cordless vacuum with laser detection',
        brand: 'Dyson',
        tags: ['vacuum', 'cordless', 'cleaning'],
        inStock: false,
      },
    ];

    // Insert all products
    await this.productModel.insertMany(products);

    return {
      message: 'Products seeded successfully',
      count: products.length,
    };
  }

  async clearProducts(): Promise<{ message: string; deletedCount: number }> {
    const result = await this.productModel.deleteMany({});
    return {
      message: 'All products cleared',
      deletedCount: result.deletedCount,
    };
  }

  async getProductStats(): Promise<any> {
    const total = await this.productModel.countDocuments();
    const inStock = await this.productModel.countDocuments({ inStock: true });
    const categories = await this.productModel.distinct('category');
    const brands = await this.productModel.distinct('brand');

    return {
      total,
      inStock,
      outOfStock: total - inStock,
      categories,
      brands,
    };
  }
}
