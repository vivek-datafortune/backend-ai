# Product Q&A Agent - Test Scenarios

This guide contains ready-to-use commands to test the Product Q&A Agent with various scenarios.

## PowerShell Commands (Windows)

### 1. Setup: Seed Database
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/seed" -Method POST
```

### 2. Brand-Based Queries

**Apple Products:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "What Apple products do you have?"}'
```

**Samsung Products:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "Show me Samsung products"}'
```

**Sony Products:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "Do you have any Sony products?"}'
```

### 3. Category-Based Queries

**Electronics:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "What electronics are available?"}'
```

**Audio Products:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "Show me audio products"}'
```

**Gaming Products:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "What gaming products do you have?"}'
```

### 4. Price-Based Queries

**Products Under $500:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "What products cost less than 500 dollars?"}'
```

**Laptops Under $1500:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "Show me laptops under 1500 dollars"}'
```

**Most Expensive Product:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "What is the most expensive product?"}'
```

**Cheapest Product:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "What is the cheapest product?"}'
```

### 5. Keyword/Product Type Queries

**Headphones:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "Do you have any headphones?"}'
```

**Smartphones:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "Show me smartphones"}'
```

**Tablets:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "What tablets are available?"}'
```

**Wireless Products:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "Show me wireless products"}'
```

### 6. Stock Availability Queries

**In Stock Products:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "Which products are in stock?"}'
```

**Out of Stock Products:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "What products are out of stock?"}'
```

**Specific Product Stock:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "Do you have AirPods in stock?"}'
```

### 7. Complex/Combined Queries

**Brand + Price:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "What Apple products are under 1000 dollars?"}'
```

**Category + Feature:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "Show me noise cancelling headphones"}'
```

**Premium Products:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "What premium electronics do you have?"}'
```

### 8. Statistics Queries

**All Categories:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "What categories of products do you have?"}'
```

**All Brands:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "What brands do you carry?"}'
```

**Overall Statistics:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/ask" -Method POST -ContentType "application/json" -Body '{"question": "How many products do you have in total?"}'
```

### 9. Utility Endpoints

**Get Product Stats:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/stats" -Method GET
```

**Get Available Tools:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/tools" -Method GET
```

**Clear Database:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/clear" -Method POST
```

---

## cURL Commands (Linux/Mac/Git Bash)

### 1. Setup: Seed Database
```bash
curl -X POST http://localhost:3000/api/product-qa/seed
```

### 2. Brand-Based Queries

**Apple Products:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What Apple products do you have?"}'
```

**Samsung Products:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "Show me Samsung products"}'
```

**Sony Products:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "Do you have any Sony products?"}'
```

### 3. Category-Based Queries

**Electronics:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What electronics are available?"}'
```

**Audio Products:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "Show me audio products"}'
```

**Gaming Products:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What gaming products do you have?"}'
```

### 4. Price-Based Queries

**Products Under $500:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What products cost less than 500 dollars?"}'
```

**Laptops Under $1500:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "Show me laptops under 1500 dollars"}'
```

**Most Expensive Product:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What is the most expensive product?"}'
```

**Cheapest Product:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What is the cheapest product?"}'
```

### 5. Keyword/Product Type Queries

**Headphones:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "Do you have any headphones?"}'
```

**Smartphones:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "Show me smartphones"}'
```

**Tablets:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What tablets are available?"}'
```

**Wireless Products:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "Show me wireless products"}'
```

### 6. Stock Availability Queries

**In Stock Products:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "Which products are in stock?"}'
```

**Out of Stock Products:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What products are out of stock?"}'
```

**Specific Product Stock:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "Do you have AirPods in stock?"}'
```

### 7. Complex/Combined Queries

**Brand + Price:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What Apple products are under 1000 dollars?"}'
```

**Category + Feature:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "Show me noise cancelling headphones"}'
```

**Premium Products:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What premium electronics do you have?"}'
```

### 8. Statistics Queries

**All Categories:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What categories of products do you have?"}'
```

**All Brands:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What brands do you carry?"}'
```

**Overall Statistics:**
```bash
curl -X POST http://localhost:3000/api/product-qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "How many products do you have in total?"}'
```

### 9. Utility Endpoints

**Get Product Stats:**
```bash
curl http://localhost:3000/api/product-qa/stats
```

**Get Available Tools:**
```bash
curl http://localhost:3000/api/product-qa/tools
```

**Clear Database:**
```bash
curl -X POST http://localhost:3000/api/product-qa/clear
```

---

## Test Scenarios Summary

### ✅ Agent Capabilities Tested:
1. **Brand Filtering** - Apple, Samsung, Sony
2. **Category Filtering** - Electronics, Audio, Gaming
3. **Price Filtering** - Under certain amounts, most/least expensive
4. **Keyword Search** - Headphones, smartphones, tablets, wireless
5. **Stock Checking** - In stock, out of stock, specific products
6. **Complex Queries** - Combining multiple filters
7. **Statistics** - Categories, brands, counts

### 📊 Expected Tool Usage:
- `search_products` - Keyword searches (headphones, smartphones)
- `get_products_by_brand` - Brand queries (Apple, Samsung, Sony)
- `get_products_by_category` - Category queries (Electronics, Audio)
- `get_products_by_price_range` - Price queries
- `check_stock_availability` - Stock queries
- `get_product_statistics` - Statistics queries

### 🎯 Tips for Testing:
1. Always seed the database first
2. Check the `toolsUsed` field to see which tools were called
3. Verify `productsFound` matches expected results
4. Read the `answer` to see how the agent synthesized the response
5. Experiment with natural language variations

### 🔄 Reset and Re-test:
```powershell
# Clear and re-seed
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/clear" -Method POST
Invoke-RestMethod -Uri "http://localhost:3000/api/product-qa/seed" -Method POST
```

```bash
# Clear and re-seed (curl)
curl -X POST http://localhost:3000/api/product-qa/clear
curl -X POST http://localhost:3000/api/product-qa/seed
```
