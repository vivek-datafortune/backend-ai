/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ChatAnthropic } from '@langchain/anthropic';
import { DynamicStructuredTool } from '@langchain/core/tools';
import { z } from 'zod';
import { Product, ProductDocument } from '../schemas/product.schema';

/**
 * LEARNING: Product Q&A Agent with Database Integration
 *
 * Concepts covered:
 * - Creating tools that query databases
 * - Agent-powered Q&A over structured data
 * - Using MongoDB with LangChain agents
 * - Complex query handling with natural language
 */

export interface ProductQAResult {
  answer: string;
  products?: any[];
  toolsUsed: string[];
}

@Injectable()
export class ProductQAService {
  private llm: ChatAnthropic;
  private llmWithTools: any;
  private tools: DynamicStructuredTool[];

  constructor(
    @InjectModel(Product.name)
    private productModel: Model<ProductDocument>,
  ) {
    // Initialize LLM
    this.llm = new ChatAnthropic({
      modelName: 'claude-3-haiku-20240307',
      temperature: 0,
    });

    // Create product query tools
    this.tools = this.createProductTools();

    // Bind tools to LLM
    this.llmWithTools = this.llm.bindTools(this.tools);

    console.log(
      '✓ Product Q&A Agent initialized with',
      this.tools.length,
      'tools',
    );
  }

  /**
   * Create tools for querying products
   */
  private createProductTools(): DynamicStructuredTool[] {
    return [
      // Tool 1: Search products by name or description
      new DynamicStructuredTool({
        name: 'search_products',
        description:
          'Search for products by name, description, or keywords. Use this when user asks about specific products or product types.',
        schema: z.object({
          query: z
            .string()
            .describe('Search query (product name, keyword, or description)'),
        }),
        func: async ({ query }) => {
          const products = await this.productModel
            .find({
              $or: [
                { name: { $regex: query, $options: 'i' } },
                { description: { $regex: query, $options: 'i' } },
                { tags: { $in: [new RegExp(query, 'i')] } },
              ],
            })
            .lean();

          return JSON.stringify({
            count: products.length,
            products: products.map((p) => ({
              name: p.name,
              price: p.price,
              category: p.category,
              brand: p.brand,
              stock: p.stock,
              inStock: p.inStock,
              description: p.description,
            })),
          });
        },
      }),

      // Tool 2: Filter products by category
      new DynamicStructuredTool({
        name: 'get_products_by_category',
        description:
          'Get all products in a specific category (Electronics, Audio, Gaming, etc.)',
        schema: z.object({
          category: z
            .string()
            .describe('Product category to filter by (case-insensitive)'),
        }),
        func: async ({ category }) => {
          const products = await this.productModel
            .find({ category: { $regex: category, $options: 'i' } })
            .lean();

          return JSON.stringify({
            category,
            count: products.length,
            products: products.map((p) => ({
              name: p.name,
              price: p.price,
              brand: p.brand,
              stock: p.stock,
              inStock: p.inStock,
            })),
          });
        },
      }),

      // Tool 3: Filter products by brand
      new DynamicStructuredTool({
        name: 'get_products_by_brand',
        description:
          'Get all products from a specific brand (Apple, Samsung, Sony, etc.)',
        schema: z.object({
          brand: z.string().describe('Brand name to filter by'),
        }),
        func: async ({ brand }) => {
          const products = await this.productModel
            .find({ brand: { $regex: brand, $options: 'i' } })
            .lean();

          return JSON.stringify({
            brand,
            count: products.length,
            products: products.map((p) => ({
              name: p.name,
              price: p.price,
              category: p.category,
              stock: p.stock,
              inStock: p.inStock,
            })),
          });
        },
      }),

      // Tool 4: Filter products by price range
      new DynamicStructuredTool({
        name: 'get_products_by_price_range',
        description:
          'Get products within a specific price range. Use this for budget queries.',
        schema: z.object({
          minPrice: z.number().optional().describe('Minimum price'),
          maxPrice: z.number().optional().describe('Maximum price'),
        }),
        func: async ({ minPrice, maxPrice }) => {
          const query: any = {};
          if (minPrice !== undefined) query.price = { $gte: minPrice };
          if (maxPrice !== undefined)
            query.price = { ...query.price, $lte: maxPrice };

          const products = await this.productModel.find(query).lean();

          return JSON.stringify({
            priceRange: { min: minPrice, max: maxPrice },
            count: products.length,
            products: products.map((p) => ({
              name: p.name,
              price: p.price,
              category: p.category,
              brand: p.brand,
              stock: p.stock,
            })),
          });
        },
      }),

      // Tool 5: Get stock availability
      new DynamicStructuredTool({
        name: 'check_stock_availability',
        description: 'Check which products are in stock or out of stock',
        schema: z.object({
          inStock: z
            .boolean()
            .describe('true for in-stock products, false for out-of-stock'),
        }),
        func: async ({ inStock }) => {
          const products = await this.productModel.find({ inStock }).lean();

          return JSON.stringify({
            inStock,
            count: products.length,
            products: products.map((p) => ({
              name: p.name,
              price: p.price,
              category: p.category,
              stock: p.stock,
            })),
          });
        },
      }),

      // Tool 6: Get product statistics
      new DynamicStructuredTool({
        name: 'get_product_statistics',
        description:
          'Get overall statistics like most expensive, cheapest, categories, or brands',
        schema: z.object({
          type: z
            .enum(['most_expensive', 'cheapest', 'categories', 'brands', 'all'])
            .describe('Type of statistics to retrieve'),
        }),
        func: async ({ type }) => {
          switch (type) {
            case 'most_expensive': {
              const product = await this.productModel
                .findOne()
                .sort({ price: -1 })
                .lean();
              return JSON.stringify({
                type: 'Most Expensive',
                product: product
                  ? {
                      name: product.name,
                      price: product.price,
                      category: product.category,
                      brand: product.brand,
                    }
                  : null,
              });
            }

            case 'cheapest': {
              const product = await this.productModel
                .findOne()
                .sort({ price: 1 })
                .lean();
              return JSON.stringify({
                type: 'Cheapest',
                product: product
                  ? {
                      name: product.name,
                      price: product.price,
                      category: product.category,
                      brand: product.brand,
                    }
                  : null,
              });
            }

            case 'categories': {
              const categories = await this.productModel.distinct('category');
              const counts = await Promise.all(
                categories.map(async (cat) => ({
                  category: cat,
                  count: await this.productModel.countDocuments({
                    category: cat,
                  }),
                })),
              );
              return JSON.stringify({ categories: counts });
            }

            case 'brands': {
              const brands = await this.productModel.distinct('brand');
              const counts = await Promise.all(
                brands.map(async (brand) => ({
                  brand,
                  count: await this.productModel.countDocuments({ brand }),
                })),
              );
              return JSON.stringify({ brands: counts });
            }

            case 'all': {
              const total = await this.productModel.countDocuments();
              const inStock = await this.productModel.countDocuments({
                inStock: true,
              });
              const categories = await this.productModel.distinct('category');
              const brands = await this.productModel.distinct('brand');
              return JSON.stringify({
                total,
                inStock,
                outOfStock: total - inStock,
                categoriesCount: categories.length,
                brandsCount: brands.length,
              });
            }
          }
        },
      }),
    ];
  }

  /**
   * Answer product-related questions using the agent
   */
  async answerProductQuestion(question: string): Promise<ProductQAResult> {
    const toolsUsed: string[] = [];
    let allProducts: any[] = [];

    try {
      // First, invoke the LLM with tools
      const response = await this.llmWithTools.invoke([
        {
          role: 'system',
          content: `You are a helpful product assistant. You have access to tools to query a product database.
When a user asks about products:
1. Use the appropriate tools to search the database
2. Provide a clear, helpful answer based on the results
3. If multiple products match, summarize them clearly
4. If no products match, say so politely

Always be concise but informative.`,
        },
        { role: 'user', content: question },
      ]);

      // Check if tools were called
      if (response.tool_calls && response.tool_calls.length > 0) {
        // Process each tool call
        for (const toolCall of response.tool_calls) {
          toolsUsed.push(toolCall.name);

          // Find and execute the tool
          const tool = this.tools.find((t) => t.name === toolCall.name);
          if (tool) {
            const result = await tool.func(toolCall.args);
            const parsedResult = JSON.parse(result);

            // Collect products
            if (parsedResult.products) {
              allProducts = [...allProducts, ...parsedResult.products];
            } else if (parsedResult.product) {
              allProducts.push(parsedResult.product);
            }
          }
        }

        // Generate final answer with tool results
        const finalResponse = await this.llm.invoke([
          {
            role: 'user',
            content: `Based on the following product data, answer this question: "${question}"

Product data:
${JSON.stringify(allProducts, null, 2)}

Provide a helpful, concise answer about these products.`,
          },
        ]);

        return {
          answer: finalResponse.content as string,
          products: allProducts,
          toolsUsed,
        };
      } else {
        // No tools called, just return the response
        return {
          answer: response.content as string,
          toolsUsed: [],
        };
      }
    } catch (error) {
      console.error('Error in product Q&A:', error);
      return {
        answer: `Sorry, I encountered an error: ${error.message}`,
        toolsUsed,
      };
    }
  }

  /**
   * Get list of available tools
   */
  getAvailableTools() {
    return this.tools.map((tool) => ({
      name: tool.name,
      description: tool.description,
    }));
  }
}
