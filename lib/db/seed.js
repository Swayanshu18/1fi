const { MongoClient } = require('mongodb');

const MONGODB_URI = process.env.DATABASE_URL || 'mongodb://localhost:27017/emi_store';

const products = [
  {
    _id: 1,
    name: 'iPhone 17 Pro',
    slug: 'iphone-17-pro',
    brand: 'Apple',
    category: 'Smartphones',
    description: 'Latest iPhone with Pro features, A19 Pro chip, and advanced camera system',
    variants: [
      {
        id: 1,
        name: '256GB Silver',
        storage: '256GB',
        color: 'Silver',
        mrp: 134900,
        price: 129900,
        imageUrl: 'https://images.unsplash.com/photo-1592286927505-2fd1364c8060?w=800',
        stockQuantity: 15,
        emiPlans: [
          { id: 1, tenureMonths: 3, monthlyPayment: 43300, interestRate: 0, processingFee: 0, totalAmount: 129900, cashbackAmount: 2598, cashbackDescription: '2% cashback', planName: 'Backed by Mutual Funds', planDescription: '0% interest with 2% cashback' },
          { id: 2, tenureMonths: 6, monthlyPayment: 21650, interestRate: 0, processingFee: 0, totalAmount: 129900, cashbackAmount: 3897, cashbackDescription: '3% cashback', planName: 'Backed by Mutual Funds', planDescription: '0% interest with 3% cashback' },
          { id: 3, tenureMonths: 9, monthlyPayment: 15182, interestRate: 5, processingFee: 0, totalAmount: 136395, cashbackAmount: 3248, cashbackDescription: '2.5% cashback', planName: 'Backed by Mutual Funds', planDescription: '5% interest with 2.5% cashback' },
          { id: 4, tenureMonths: 12, monthlyPayment: 11692, interestRate: 8, processingFee: 0, totalAmount: 140292, cashbackAmount: 2598, cashbackDescription: '2% cashback', planName: 'Backed by Mutual Funds', planDescription: '8% interest with 2% cashback' },
          { id: 5, tenureMonths: 18, monthlyPayment: 8077, interestRate: 12, processingFee: 0, totalAmount: 145488, cashbackAmount: 1949, cashbackDescription: '1.5% cashback', planName: 'Backed by Mutual Funds', planDescription: '12% interest with 1.5% cashback' }
        ]
      },
      {
        id: 2,
        name: '512GB Space Black',
        storage: '512GB',
        color: 'Space Black',
        mrp: 154900,
        price: 149900,
        imageUrl: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800',
        stockQuantity: 10,
        emiPlans: [
          { id: 6, tenureMonths: 3, monthlyPayment: 49967, interestRate: 0, processingFee: 0, totalAmount: 149900, cashbackAmount: 2998, cashbackDescription: '2% cashback', planName: 'Backed by Mutual Funds', planDescription: '0% interest with 2% cashback' },
          { id: 7, tenureMonths: 6, monthlyPayment: 24983, interestRate: 0, processingFee: 0, totalAmount: 149900, cashbackAmount: 4497, cashbackDescription: '3% cashback', planName: 'Backed by Mutual Funds', planDescription: '0% interest with 3% cashback' },
          { id: 8, tenureMonths: 9, monthlyPayment: 17511, interestRate: 5, processingFee: 0, totalAmount: 157395, cashbackAmount: 3748, cashbackDescription: '2.5% cashback', planName: 'Backed by Mutual Funds', planDescription: '5% interest with 2.5% cashback' },
          { id: 9, tenureMonths: 12, monthlyPayment: 13492, interestRate: 8, processingFee: 0, totalAmount: 161892, cashbackAmount: 2998, cashbackDescription: '2% cashback', planName: 'Backed by Mutual Funds', planDescription: '8% interest with 2% cashback' },
          { id: 10, tenureMonths: 18, monthlyPayment: 9318, interestRate: 12, processingFee: 0, totalAmount: 167888, cashbackAmount: 2249, cashbackDescription: '1.5% cashback', planName: 'Backed by Mutual Funds', planDescription: '12% interest with 1.5% cashback' }
        ]
      },
      {
        id: 3,
        name: '1TB Gold',
        storage: '1TB',
        color: 'Gold',
        mrp: 174900,
        price: 169900,
        imageUrl: 'https://images.unsplash.com/photo-1603921326210-6edd2d60ca68?w=800',
        stockQuantity: 8,
        emiPlans: [
          { id: 11, tenureMonths: 3, monthlyPayment: 56633, interestRate: 0, processingFee: 0, totalAmount: 169900, cashbackAmount: 3398, cashbackDescription: '2% cashback', planName: 'Backed by Mutual Funds', planDescription: '0% interest with 2% cashback' },
          { id: 12, tenureMonths: 6, monthlyPayment: 28317, interestRate: 0, processingFee: 0, totalAmount: 169900, cashbackAmount: 5097, cashbackDescription: '3% cashback', planName: 'Backed by Mutual Funds', planDescription: '0% interest with 3% cashback' },
          { id: 13, tenureMonths: 9, monthlyPayment: 19844, interestRate: 5, processingFee: 0, totalAmount: 178395, cashbackAmount: 4248, cashbackDescription: '2.5% cashback', planName: 'Backed by Mutual Funds', planDescription: '5% interest with 2.5% cashback' },
          { id: 14, tenureMonths: 12, monthlyPayment: 15292, interestRate: 8, processingFee: 0, totalAmount: 183492, cashbackAmount: 3398, cashbackDescription: '2% cashback', planName: 'Backed by Mutual Funds', planDescription: '8% interest with 2% cashback' },
          { id: 15, tenureMonths: 18, monthlyPayment: 10560, interestRate: 12, processingFee: 0, totalAmount: 190288, cashbackAmount: 2549, cashbackDescription: '1.5% cashback', planName: 'Backed by Mutual Funds', planDescription: '12% interest with 1.5% cashback' }
        ]
      }
    ]
  },
  {
    _id: 2,
    name: 'Samsung Galaxy S24 Ultra',
    slug: 'samsung-galaxy-s24-ultra',
    brand: 'Samsung',
    category: 'Smartphones',
    description: 'Premium Android flagship with S Pen, 200MP camera, and powerful performance',
    variants: [
      {
        id: 4,
        name: '256GB Titanium Gray',
        storage: '256GB',
        color: 'Titanium Gray',
        mrp: 129999,
        price: 124999,
        imageUrl: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800',
        stockQuantity: 20,
        emiPlans: [
          { id: 16, tenureMonths: 3, monthlyPayment: 41666, interestRate: 0, processingFee: 0, totalAmount: 124999, cashbackAmount: 2500, cashbackDescription: '2% cashback', planName: 'Backed by Mutual Funds', planDescription: '0% interest with 2% cashback' },
          { id: 17, tenureMonths: 6, monthlyPayment: 20833, interestRate: 0, processingFee: 0, totalAmount: 124999, cashbackAmount: 3750, cashbackDescription: '3% cashback', planName: 'Backed by Mutual Funds', planDescription: '0% interest with 3% cashback' },
          { id: 18, tenureMonths: 9, monthlyPayment: 14583, interestRate: 5, processingFee: 0, totalAmount: 131249, cashbackAmount: 3125, cashbackDescription: '2.5% cashback', planName: 'Backed by Mutual Funds', planDescription: '5% interest with 2.5% cashback' },
          { id: 19, tenureMonths: 12, monthlyPayment: 11250, interestRate: 8, processingFee: 0, totalAmount: 134999, cashbackAmount: 2500, cashbackDescription: '2% cashback', planName: 'Backed by Mutual Funds', planDescription: '8% interest with 2% cashback' },
          { id: 20, tenureMonths: 18, monthlyPayment: 7778, interestRate: 12, processingFee: 0, totalAmount: 139999, cashbackAmount: 1875, cashbackDescription: '1.5% cashback', planName: 'Backed by Mutual Funds', planDescription: '12% interest with 1.5% cashback' }
        ]
      },
      {
        id: 5,
        name: '512GB Titanium Black',
        storage: '512GB',
        color: 'Titanium Black',
        mrp: 139999,
        price: 134999,
        imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
        stockQuantity: 12,
        emiPlans: [
          { id: 21, tenureMonths: 3, monthlyPayment: 44999, interestRate: 0, processingFee: 0, totalAmount: 134999, cashbackAmount: 2700, cashbackDescription: '2% cashback', planName: 'Backed by Mutual Funds', planDescription: '0% interest with 2% cashback' },
          { id: 22, tenureMonths: 6, monthlyPayment: 22500, interestRate: 0, processingFee: 0, totalAmount: 134999, cashbackAmount: 4050, cashbackDescription: '3% cashback', planName: 'Backed by Mutual Funds', planDescription: '0% interest with 3% cashback' },
          { id: 23, tenureMonths: 9, monthlyPayment: 15750, interestRate: 5, processingFee: 0, totalAmount: 141749, cashbackAmount: 3375, cashbackDescription: '2.5% cashback', planName: 'Backed by Mutual Funds', planDescription: '5% interest with 2.5% cashback' },
          { id: 24, tenureMonths: 12, monthlyPayment: 12150, interestRate: 8, processingFee: 0, totalAmount: 145799, cashbackAmount: 2700, cashbackDescription: '2% cashback', planName: 'Backed by Mutual Funds', planDescription: '8% interest with 2% cashback' },
          { id: 25, tenureMonths: 18, monthlyPayment: 8398, interestRate: 12, processingFee: 0, totalAmount: 151199, cashbackAmount: 2025, cashbackDescription: '1.5% cashback', planName: 'Backed by Mutual Funds', planDescription: '12% interest with 1.5% cashback' }
        ]
      },
      {
        id: 6,
        name: '1TB Titanium Violet',
        storage: '1TB',
        color: 'Titanium Violet',
        mrp: 159999,
        price: 154999,
        imageUrl: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=800',
        stockQuantity: 7,
        emiPlans: [
          { id: 26, tenureMonths: 3, monthlyPayment: 51666, interestRate: 0, processingFee: 0, totalAmount: 154999, cashbackAmount: 3100, cashbackDescription: '2% cashback', planName: 'Backed by Mutual Funds', planDescription: '0% interest with 2% cashback' },
          { id: 27, tenureMonths: 6, monthlyPayment: 25833, interestRate: 0, processingFee: 0, totalAmount: 154999, cashbackAmount: 4650, cashbackDescription: '3% cashback', planName: 'Backed by Mutual Funds', planDescription: '0% interest with 3% cashback' },
          { id: 28, tenureMonths: 9, monthlyPayment: 18083, interestRate: 5, processingFee: 0, totalAmount: 162749, cashbackAmount: 3875, cashbackDescription: '2.5% cashback', planName: 'Backed by Mutual Funds', planDescription: '5% interest with 2.5% cashback' },
          { id: 29, tenureMonths: 12, monthlyPayment: 13950, interestRate: 8, processingFee: 0, totalAmount: 167399, cashbackAmount: 3100, cashbackDescription: '2% cashback', planName: 'Backed by Mutual Funds', planDescription: '8% interest with 2% cashback' },
          { id: 30, tenureMonths: 18, monthlyPayment: 9638, interestRate: 12, processingFee: 0, totalAmount: 173599, cashbackAmount: 2325, cashbackDescription: '1.5% cashback', planName: 'Backed by Mutual Funds', planDescription: '12% interest with 1.5% cashback' }
        ]
      }
    ]
  },
  {
    _id: 3,
    name: 'MacBook Pro 16"',
    slug: 'macbook-pro-16',
    brand: 'Apple',
    category: 'Laptops',
    description: 'Professional laptop with M4 Pro chip, stunning display, and all-day battery life',
    variants: [
      {
        id: 7,
        name: 'M4 Pro 512GB Space Gray',
        storage: '512GB',
        color: 'Space Gray',
        mrp: 249900,
        price: 239900,
        imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
        stockQuantity: 10,
        emiPlans: [
          { id: 31, tenureMonths: 3, monthlyPayment: 79967, interestRate: 0, processingFee: 0, totalAmount: 239900, cashbackAmount: 4798, cashbackDescription: '2% cashback', planName: 'Backed by Mutual Funds', planDescription: '0% interest with 2% cashback' },
          { id: 32, tenureMonths: 6, monthlyPayment: 39983, interestRate: 0, processingFee: 0, totalAmount: 239900, cashbackAmount: 7197, cashbackDescription: '3% cashback', planName: 'Backed by Mutual Funds', planDescription: '0% interest with 3% cashback' },
          { id: 33, tenureMonths: 9, monthlyPayment: 27994, interestRate: 5, processingFee: 0, totalAmount: 251895, cashbackAmount: 5998, cashbackDescription: '2.5% cashback', planName: 'Backed by Mutual Funds', planDescription: '5% interest with 2.5% cashback' },
          { id: 34, tenureMonths: 12, monthlyPayment: 21592, interestRate: 8, processingFee: 0, totalAmount: 259092, cashbackAmount: 4798, cashbackDescription: '2% cashback', planName: 'Backed by Mutual Funds', planDescription: '8% interest with 2% cashback' },
          { id: 35, tenureMonths: 18, monthlyPayment: 14915, interestRate: 12, processingFee: 0, totalAmount: 268688, cashbackAmount: 3599, cashbackDescription: '1.5% cashback', planName: 'Backed by Mutual Funds', planDescription: '12% interest with 1.5% cashback' }
        ]
      },
      {
        id: 8,
        name: 'M4 Pro 1TB Silver',
        storage: '1TB',
        color: 'Silver',
        mrp: 279900,
        price: 269900,
        imageUrl: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800',
        stockQuantity: 8,
        emiPlans: [
          { id: 36, tenureMonths: 3, monthlyPayment: 89967, interestRate: 0, processingFee: 0, totalAmount: 269900, cashbackAmount: 5398, cashbackDescription: '2% cashback', planName: 'Backed by Mutual Funds', planDescription: '0% interest with 2% cashback' },
          { id: 37, tenureMonths: 6, monthlyPayment: 44983, interestRate: 0, processingFee: 0, totalAmount: 269900, cashbackAmount: 8097, cashbackDescription: '3% cashback', planName: 'Backed by Mutual Funds', planDescription: '0% interest with 3% cashback' },
          { id: 38, tenureMonths: 9, monthlyPayment: 31494, interestRate: 5, processingFee: 0, totalAmount: 283395, cashbackAmount: 6748, cashbackDescription: '2.5% cashback', planName: 'Backed by Mutual Funds', planDescription: '5% interest with 2.5% cashback' },
          { id: 39, tenureMonths: 12, monthlyPayment: 24292, interestRate: 8, processingFee: 0, totalAmount: 291492, cashbackAmount: 5398, cashbackDescription: '2% cashback', planName: 'Backed by Mutual Funds', planDescription: '8% interest with 2% cashback' },
          { id: 40, tenureMonths: 18, monthlyPayment: 16782, interestRate: 12, processingFee: 0, totalAmount: 302288, cashbackAmount: 4049, cashbackDescription: '1.5% cashback', planName: 'Backed by Mutual Funds', planDescription: '12% interest with 1.5% cashback' }
        ]
      }
    ]
  }
];

async function seedDatabase() {
  let client;

  try {
    console.log('Connecting to MongoDB...');
    client = await MongoClient.connect(MONGODB_URI);
    const db = client.db();

    console.log('Connected successfully!');
    console.log('Clearing existing data...');

    await db.collection('products').deleteMany({});

    console.log('Inserting products...');
    await db.collection('products').insertMany(products);

    console.log(`✓ Seeded ${products.length} products successfully!`);
    console.log('✓ Database seeded successfully!');

  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  } finally {
    if (client) {
      await client.close();
    }
    process.exit(0);
  }
}

seedDatabase();
