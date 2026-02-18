# Product Q&A Agent - Example 03

## Overview
This example demonstrates a **LangChain Agent integrated with MongoDB** that can answer questions about products by querying a database.

## What's Included

### Files Created
1. **Schema**: [`product.schema.ts`](../schemas/product.schema.ts) - MongoDB Product model
2. **Seeder**: [`03-product-qa.seeder.ts`](03-product-qa.seeder.ts) - Service to populate dummy data
3. **Service**: [`03-product-qa.service.ts`](03-product-qa.service.ts) - LangChain agent with 6 database query tools
4. **Controller**: [`03-product-qa.controller.ts`](03-product-qa.controller.ts) - API endpoints

### Agent Capabilities
The agent has 6 tools to query the product database:

1. **search_products** - Search by name, description, or keywords
2. **get_products_by_category** - Filter by category (Electronics, Audio, Gaming, etc.)
3. **get_products_by_brand** - Filter by brand (Apple, Samsung, Sony, etc.)
4. **get_products_by_price_range** - Filter by price range
5. **check_stock_availability** - Check in-stock or out-of-stock products
6. **get_product_statistics** - Get stats (most expensive, cheapest, categories, brands)

## How to Use

### 1. Start the Application
```bash
npm run start:dev
```

### 2. Seed the Database
First, populate the database with 15 dummy products:

```bash
curl -X POST http://localhost:3000/api/product-qa/seed
```

**Expected Response:**
```json
{
  "message": "Products seeded successfully",
  "count": 15
}
```

### 3. Ask Questions About Products
Now you can ask natural language questions:

```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What Apple products do you have?"}'
```

### Example Questions to Try

#### Search by Brand
```json
{"question": "What Apple products do you have?"}
{"question": "Show me Samsung products"}
{"question": "Do you have any Sony products?"}
```

#### Search by Category
```json
{"question": "What electronics are available?"}
{"question": "Show me the audio products"}
{"question": "What gaming products do you sell?"}
```

#### Search by Price
```json
{"question": "What products cost less than $500?"}
{"question": "Show me laptops under $1500"}
{"question": "What's the most expensive product?"}
{"question": "What's the cheapest product?"}
```

#### Search by Keywords
```json
{"question": "Do you have any headphones?"}
{"question": "Show me smartphones"}
{"question": "What tablets are available?"}
```

#### Stock Availability
```json
{"question": "Which products are in stock?"}
{"question": "What's out of stock?"}
{"question": "Do you have AirPods in stock?"}
```

#### Complex Queries
```json
{"question": "What Apple laptops under $1400 do you have?"}
{"question": "Show me wireless headphones"}
{"question": "What premium electronics are available?"}
```

### 4. Check Available Tools
```bash
curl http://localhost:3000/api/product-qa/tools
```

### 5. Get Product Statistics
```bash
curl http://localhost:3000/api/product-qa/stats
```

### 6. Clear Database (Optional)
```bash
curl -X POST http://localhost:3000/api/product-qa/clear
```

## API Endpoints

### POST /api/product-qa/ask
Ask questions about products - the agent will query the database automatically.

**Request:**
```json
{
  "question": "What Apple products do you have?"
}
```

**Response:**
```json
{
  "question": "What Apple products do you have?",
  "answer": "We have several Apple products available: iPhone 15 Pro ($999), MacBook Air M3 ($1299), AirPods Pro ($249), iPad Pro 12.9 ($1099), and Apple Watch Series 9 ($429). All are currently in stock.",
  "productsFound": 5,
  "products": [...],
  "toolsUsed": ["get_products_by_brand"],
  "timestamp": "2026-02-18T..."
}
```

### POST /api/product-qa/seed
Seed database with 15 dummy products.

### POST /api/product-qa/clear
Clear all products from database.

### GET /api/product-qa/stats
Get product statistics.

### GET /api/product-qa/tools
List all available tools the agent can use.

## How It Works

1. **User asks a question** in natural language
2. **LangChain agent analyzes** the question and decides which tool(s) to use
3. **Tools query MongoDB** based on the user's intent
4. **Agent synthesizes** the results into a natural language answer
5. **Response includes** the answer, matching products, and which tools were used

## Product Data Structure

Each product has:
- `name` - Product name
- `category` - Category (Electronics, Audio, Gaming, etc.)
- `price` - Price in dollars
- `stock` - Available quantity
- `description` - Product description
- `brand` - Brand name
- `tags` - Array of tags for searching
- `inStock` - Boolean availability flag
- `createdAt`, `updatedAt` - Auto-generated timestamps

## Sample Products Included

- **Electronics**: iPhone 15 Pro, Samsung Galaxy S24, MacBook Air M3, Dell XPS 15, iPad Pro, Samsung Galaxy Tab S9
- **Audio**: Sony WH-1000XM5, AirPods Pro, Bose SoundLink
- **Gaming**: Nintendo Switch OLED, PlayStation 5
- **Cameras**: Canon EOS R6
- **TVs**: LG OLED C3 55"
- **Wearables**: Apple Watch Series 9
- **Home Appliances**: Dyson V15 Vacuum (out of stock)

## Testing with REST Client (VS Code)

Create a file `test-product-qa.http`:

```http
### Seed Database
POST http://localhost:3000/api/product-qa/seed

### Ask Question - Apple Products
POST http://localhost:3000/api/product-qa/ask
Content-Type: application/json

{
  "question": "What Apple products do you have?"
}

### Ask Question - Price Range
POST http://localhost:3000/api/product-qa/ask
Content-Type: application/json

{
  "question": "Show me products under $500"
}

### Get Statistics
GET http://localhost:3000/api/product-qa/stats

### Get Available Tools
GET http://localhost:3000/api/product-qa/tools
```

## Key Learning Points

1. **Database Integration** - How to integrate MongoDB with LangChain agents
2. **Custom Tools** - Creating tools that perform database queries
3. **Natural Language Queries** - Converting user questions into database queries
4. **Multi-tool Usage** - Agent can use multiple tools to answer complex questions
5. **Structured Data** - Working with structured product data

## Troubleshooting

### MongoDB Connection Issues
Ensure MongoDB is running on Docker:
```bash
docker ps | grep mongo
```

### No Products Found
Make sure to seed the database first:
```bash
curl -X POST http://localhost:3000/api/product-qa/seed
```

### Agent Not Using Tools
Check the console logs to see which tools are being called. The agent might need a clearer question.

## Next Steps

- Add more sophisticated query tools (sorting, pagination)
- Implement product recommendations
- Add conversational memory to remember previous queries
- Create a frontend interface for the product Q&A
- Add authentication and user-specific queries
- Implement product reviews and ratings
