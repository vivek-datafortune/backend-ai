/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Controller, Post, Body, Get } from '@nestjs/common';
import { ProductQAService } from './03-product-qa.service';
import { ProductSeederService } from './03-product-qa.seeder';

@Controller('api/product-qa')
export class ProductQAController {
  constructor(
    private readonly productQAService: ProductQAService,
    private readonly seederService: ProductSeederService,
  ) {}

  /**
   * POST /api/product-qa/ask
   * Ask questions about products - the agent will query the database
   *
   * Example questions:
   * - "What Apple products do you have?"
   * - "Show me laptops under $1500"
   * - "Which headphones are in stock?"
   * - "What's the most expensive product?"
   */
  @Post('ask')
  async askQuestion(@Body('question') question: string) {
    const result = await this.productQAService.answerProductQuestion(question);
    return {
      question,
      answer: result.answer,
      productsFound: result.products?.length || 0,
      products: result.products,
      toolsUsed: result.toolsUsed,
      timestamp: new Date(),
    };
  }

  /**
   * POST /api/product-qa/seed
   * Seed the database with dummy product data
   */
  @Post('seed')
  async seedProducts() {
    return this.seederService.seedProducts();
  }

  /**
   * POST /api/product-qa/clear
   * Clear all products from database
   */
  @Post('clear')
  async clearProducts() {
    return this.seederService.clearProducts();
  }

  /**
   * GET /api/product-qa/stats
   * Get product statistics
   */
  @Get('stats')
  async getStats() {
    return this.seederService.getProductStats();
  }

  /**
   * GET /api/product-qa/tools
   * List all available tools the agent can use
   */
  @Get('tools')
  getAvailableTools() {
    return {
      tools: this.productQAService.getAvailableTools(),
    };
  }
}
