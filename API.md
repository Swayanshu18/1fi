# API Documentation

## Base URL

- **Development:** `http://localhost:3000`
- **Production:** `https://your-app.vercel.app`

## Endpoints

### 1. Get All Products

Retrieves a list of all products with their variants.

**Endpoint:** `GET /api/products`

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "iPhone 17 Pro",
      "slug": "iphone-17-pro",
      "brand": "Apple",
      "category": "Smartphones",
      "description": "Latest iPhone with Pro features, A19 Pro chip, and advanced camera system",
      "variants": [
        {
          "id": 1,
          "name": "256GB Silver",
          "storage": "256GB",
          "color": "Silver",
          "mrp": 134900,
          "price": 129900,
          "imageUrl": "https://images.unsplash.com/photo-1592286927505-2fd1364c8060?w=800",
          "stockQuantity": 15
        },
        {
          "id": 2,
          "name": "512GB Space Black",
          "storage": "512GB",
          "color": "Space Black",
          "mrp": 154900,
          "price": 149900,
          "imageUrl": "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800",
          "stockQuantity": 10
        }
      ]
    }
  ]
}
```

**Status Codes:**
- `200 OK` - Success
- `500 Internal Server Error` - Database error

**Example Usage:**

```javascript
// JavaScript/TypeScript
const response = await fetch('http://localhost:3000/api/products');
const data = await response.json();
console.log(data.data); // Array of products
```

```bash
# cURL
curl http://localhost:3000/api/products
```

---

### 2. Get Single Product

Retrieves detailed information about a specific product including all variants and EMI plans.

**Endpoint:** `GET /api/products/:slug`

**Parameters:**
- `slug` (string, required) - URL-friendly product identifier

**Examples:**
- `/api/products/iphone-17-pro`
- `/api/products/samsung-galaxy-s24-ultra`
- `/api/products/macbook-pro-16`

**Response:**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "iPhone 17 Pro",
    "slug": "iphone-17-pro",
    "brand": "Apple",
    "category": "Smartphones",
    "description": "Latest iPhone with Pro features, A19 Pro chip, and advanced camera system",
    "variants": [
      {
        "id": 1,
        "name": "256GB Silver",
        "storage": "256GB",
        "color": "Silver",
        "mrp": 134900,
        "price": 129900,
        "imageUrl": "https://images.unsplash.com/photo-1592286927505-2fd1364c8060?w=800",
        "stockQuantity": 15
      }
    ],
    "emiPlans": [
      {
        "id": 1,
        "variantId": 1,
        "tenureMonths": 3,
        "monthlyPayment": 43300,
        "interestRate": 0,
        "processingFee": 0,
        "totalAmount": 129900,
        "cashbackAmount": 2598,
        "cashbackDescription": "2% cashback",
        "planName": "Backed by Mutual Funds",
        "planDescription": "0% interest with 2% cashback"
      },
      {
        "id": 2,
        "variantId": 1,
        "tenureMonths": 6,
        "monthlyPayment": 21650,
        "interestRate": 0,
        "processingFee": 0,
        "totalAmount": 129900,
        "cashbackAmount": 3897,
        "cashbackDescription": "3% cashback",
        "planName": "Backed by Mutual Funds",
        "planDescription": "0% interest with 3% cashback"
      }
    ]
  }
}
```

**Status Codes:**
- `200 OK` - Success
- `404 Not Found` - Product not found
- `500 Internal Server Error` - Database error

**Error Response (404):**

```json
{
  "success": false,
  "error": "Product not found"
}
```

**Example Usage:**

```javascript
// JavaScript/TypeScript
const slug = 'iphone-17-pro';
const response = await fetch(`http://localhost:3000/api/products/${slug}`);
const data = await response.json();

if (data.success) {
  const product = data.data;
  console.log(product.name); // "iPhone 17 Pro"
  console.log(product.variants); // Array of variants
  console.log(product.emiPlans); // Array of EMI plans
} else {
  console.error(data.error);
}
```

```bash
# cURL
curl http://localhost:3000/api/products/iphone-17-pro
```

---

## Data Models

### Product

```typescript
interface Product {
  id: number;
  name: string;
  slug: string;
  brand: string;
  category: string;
  description: string;
  variants: ProductVariant[];
}
```

### ProductVariant

```typescript
interface ProductVariant {
  id: number;
  name: string;
  storage: string;
  color: string;
  mrp: number;          // Maximum Retail Price
  price: number;        // Selling Price
  imageUrl: string;
  stockQuantity: number;
}
```

### EMIPlan

```typescript
interface EMIPlan {
  id: number;
  variantId: number;
  tenureMonths: number;
  monthlyPayment: number;
  interestRate: number;
  processingFee: number;
  totalAmount: number;
  cashbackAmount: number;
  cashbackDescription: string;
  planName: string;
  planDescription: string;
}
```

### ProductWithEMI

```typescript
interface ProductWithEMI extends Product {
  emiPlans: EMIPlan[];
}
```

---

## Common Use Cases

### 1. Display Product List

```javascript
async function getProducts() {
  const response = await fetch('/api/products');
  const { data } = await response.json();
  return data;
}

// Usage
const products = await getProducts();
products.forEach(product => {
  console.log(`${product.name} - Starting at ₹${product.variants[0].price}`);
});
```

### 2. Display Product Detail Page

```javascript
async function getProductDetails(slug) {
  const response = await fetch(`/api/products/${slug}`);
  const { data } = await response.json();
  return data;
}

// Usage
const product = await getProductDetails('iphone-17-pro');
console.log(`${product.name} has ${product.variants.length} variants`);
console.log(`${product.emiPlans.length} EMI plans available`);
```

### 3. Filter EMI Plans by Variant

```javascript
function getEMIPlansForVariant(product, variantId) {
  return product.emiPlans.filter(plan => plan.variantId === variantId);
}

// Usage
const product = await getProductDetails('iphone-17-pro');
const selectedVariant = product.variants[0];
const availablePlans = getEMIPlansForVariant(product, selectedVariant.id);

console.log(`${availablePlans.length} EMI plans for ${selectedVariant.name}`);
```

### 4. Calculate Savings

```javascript
function calculateSavings(variant) {
  const discount = variant.mrp - variant.price;
  const percentage = ((discount / variant.mrp) * 100).toFixed(2);
  return { discount, percentage };
}

// Usage
const variant = product.variants[0];
const savings = calculateSavings(variant);
console.log(`Save ₹${savings.discount} (${savings.percentage}%)`);
```

---

## Rate Limiting

Currently, there are no rate limits implemented. For production use, consider implementing:

- Rate limiting middleware
- API key authentication
- Request throttling

---

## Error Handling

All endpoints return a consistent error format:

```json
{
  "success": false,
  "error": "Error message here"
}
```

**Common Errors:**

| Status Code | Error | Solution |
|-------------|-------|----------|
| 404 | Product not found | Check if slug is correct |
| 500 | Failed to fetch products | Check database connection |
| 500 | Database error | Verify database is running |

---

## Testing the API

### Using Browser
Simply visit:
- `http://localhost:3000/api/products`
- `http://localhost:3000/api/products/iphone-17-pro`

### Using Postman
1. Create new GET request
2. Enter URL: `http://localhost:3000/api/products`
3. Send request
4. View JSON response

### Using cURL
```bash
# Get all products
curl http://localhost:3000/api/products | json_pp

# Get specific product
curl http://localhost:3000/api/products/iphone-17-pro | json_pp
```

### Using JavaScript Fetch
```javascript
// In browser console or Node.js
fetch('http://localhost:3000/api/products')
  .then(res => res.json())
  .then(data => console.log(data));
```

---

## Performance Considerations

1. **Caching:** Consider implementing Redis or in-memory caching for frequently accessed products
2. **Pagination:** For large product catalogs, implement pagination
3. **Query Optimization:** Database indexes are already in place for optimal performance
4. **Connection Pooling:** PostgreSQL connection pooling is enabled by default

---

## Future Enhancements

Potential API improvements:

1. **Filtering & Sorting:**
   - `GET /api/products?category=Smartphones`
   - `GET /api/products?sort=price&order=asc`

2. **Search:**
   - `GET /api/products/search?q=iphone`

3. **Pagination:**
   - `GET /api/products?page=1&limit=10`

4. **Authentication:**
   - User-specific data
   - Protected endpoints

5. **Additional Endpoints:**
   - `POST /api/orders` - Create order
   - `GET /api/orders/:id` - Get order details
   - `GET /api/categories` - Get all categories

---

## Support

For issues or questions:
1. Check database connection
2. Verify environment variables
3. Review server logs
4. Test with sample data

## Version

Current API Version: 1.0.0

Last Updated: 2025-11-08
