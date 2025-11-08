import Link from 'next/link';
import { Product } from '@/lib/types';

async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/products`, {
      cache: 'no-store'
    });

    if (!res.ok) {
      throw new Error('Failed to fetch products');
    }

    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900">EMI Store</h1>
          <p className="text-sm text-gray-600">Buy Now, Pay Later with Mutual Fund Backed EMIs</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Products</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Link
              key={product._id || product.id}
              href={`/products/${product.slug}`}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
            >
              <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                {product.variants && product.variants.length > 0 && product.variants[0].imageUrl ? (
                  <img
                    src={product.variants[0].imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="text-gray-400 text-6xl">📱</div>
                )}
              </div>

              <div className="p-6">
                <div className="text-sm text-gray-500 mb-1">{product.brand}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>

                {product.variants && product.variants.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-gray-900">
                        ₹{product.variants[0].price.toLocaleString('en-IN')}
                      </span>
                      {product.variants[0].mrp > product.variants[0].price && (
                        <span className="text-sm text-gray-500 line-through">
                          ₹{product.variants[0].mrp.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-green-600 font-medium">
                      Starting at ₹{Math.round(product.variants[0].price / 3).toLocaleString('en-IN')}/month
                    </div>
                    <div className="text-xs text-gray-500">
                      {product.variants.length} variant{product.variants.length > 1 ? 's' : ''} available
                    </div>
                  </div>
                )}

                <button className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  View EMI Plans
                </button>
              </div>
            </Link>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products available at the moment.</p>
            <p className="text-gray-400 text-sm mt-2">Please check back later or contact support.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-600 text-sm">
            © 2025 EMI Store. All EMI plans are backed by mutual funds.
          </p>
        </div>
      </footer>
    </div>
  );
}
