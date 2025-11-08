'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ProductWithEMI, ProductVariant, EMIPlan } from '@/lib/types';

interface ProductPageClientProps {
  product: ProductWithEMI;
}

export default function ProductPageClient({ product }: ProductPageClientProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);
  const [selectedEMIPlan, setSelectedEMIPlan] = useState<EMIPlan | null>(null);

  // Get EMI plans from the selected variant
  const variantEMIPlans = selectedVariant.emiPlans || [];

  // Set default EMI plan when variant changes
  const handleVariantChange = (variant: ProductVariant) => {
    setSelectedVariant(variant);
    const defaultPlan = variant.emiPlans?.[0];
    setSelectedEMIPlan(defaultPlan || null);
  };

  // Initialize selected EMI plan if not set
  if (!selectedEMIPlan && variantEMIPlans.length > 0) {
    setSelectedEMIPlan(variantEMIPlans[0]);
  }

  const handleProceed = () => {
    if (selectedEMIPlan) {
      alert(`Proceeding with:\n\nProduct: ${product.name}\nVariant: ${selectedVariant.name}\nEMI Plan: ${selectedEMIPlan.tenureMonths} months @ ₹${selectedEMIPlan.monthlyPayment.toLocaleString('en-IN')}/month`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
            ← Back to Products
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Product Image and Details */}
          <div>
            <div className="bg-white rounded-lg shadow-md p-8 mb-6">
              <div className="aspect-square bg-gray-100 rounded-lg mb-6 flex items-center justify-center overflow-hidden">
                {selectedVariant.imageUrl ? (
                  <img
                    src={selectedVariant.imageUrl}
                    alt={selectedVariant.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-gray-400 text-9xl">📱</div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
                  <p className="text-gray-600 mt-1">{product.brand}</p>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Select Variant:</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {product.variants.map((variant) => (
                      <button
                        key={variant.id}
                        onClick={() => handleVariantChange(variant)}
                        className={`p-4 rounded-lg border-2 text-left transition-all ${
                          selectedVariant.id === variant.id
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="font-medium text-gray-900">{variant.name}</div>
                            <div className="text-sm text-gray-600 mt-1">
                              {variant.storage} • {variant.color}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-gray-900">
                              ₹{variant.price.toLocaleString('en-IN')}
                            </div>
                            {variant.mrp > variant.price && (
                              <div className="text-sm text-gray-500 line-through">
                                ₹{variant.mrp.toLocaleString('en-IN')}
                              </div>
                            )}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Description:</h3>
                  <p className="text-gray-600 text-sm">{product.description}</p>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm text-gray-600">MRP:</span>
                    <span className="text-lg text-gray-500 line-through">
                      ₹{selectedVariant.mrp.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-3 mt-2">
                    <span className="text-sm text-gray-600">Price:</span>
                    <span className="text-3xl font-bold text-gray-900">
                      ₹{selectedVariant.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {selectedVariant.mrp > selectedVariant.price && (
                    <div className="text-sm text-green-600 font-medium mt-1">
                      Save ₹{(selectedVariant.mrp - selectedVariant.price).toLocaleString('en-IN')}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - EMI Plans */}
          <div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose EMI Plan</h2>
              <p className="text-sm text-gray-600 mb-6">
                All plans are backed by mutual funds • Zero paperwork • Instant approval
              </p>

              <div className="space-y-3">
                {variantEMIPlans.map((plan) => (
                  <button
                    key={plan.id}
                    onClick={() => setSelectedEMIPlan(plan)}
                    className={`w-full p-5 rounded-lg border-2 text-left transition-all ${
                      selectedEMIPlan?.id === plan.id
                        ? 'border-blue-600 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="text-2xl font-bold text-gray-900">
                          ₹{plan.monthlyPayment.toLocaleString('en-IN')}
                          <span className="text-lg font-normal text-gray-600">/month</span>
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          {plan.tenureMonths} months tenure
                        </div>
                      </div>
                      <div className="text-right">
                        {plan.interestRate === 0 ? (
                          <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                            0% Interest
                          </span>
                        ) : (
                          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                            {plan.interestRate}% Interest
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-3 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Total Amount:</span>
                        <span className="font-medium text-gray-900">
                          ₹{plan.totalAmount.toLocaleString('en-IN')}
                        </span>
                      </div>

                      {plan.cashbackAmount > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Cashback:</span>
                          <span className="font-medium text-green-600">
                            ₹{plan.cashbackAmount.toLocaleString('en-IN')} {plan.cashbackDescription}
                          </span>
                        </div>
                      )}

                      {plan.planName && (
                        <div className="mt-2 pt-2 border-t border-gray-100">
                          <div className="text-xs text-gray-500 flex items-center gap-1">
                            <span>🛡️</span>
                            <span>{plan.planName}</span>
                          </div>
                          {plan.planDescription && (
                            <div className="text-xs text-gray-500 mt-1">
                              {plan.planDescription}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {selectedEMIPlan?.id === plan.id && (
                      <div className="mt-3 pt-3 border-t border-blue-200">
                        <div className="flex items-center gap-2 text-sm text-blue-600 font-medium">
                          <svg
                            className="w-5 h-5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span>Selected Plan</span>
                        </div>
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <button
                onClick={handleProceed}
                disabled={!selectedEMIPlan}
                className={`w-full mt-6 py-4 px-6 rounded-lg font-semibold text-lg transition-all ${
                  selectedEMIPlan
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {selectedEMIPlan
                  ? `Proceed with ₹${selectedEMIPlan.monthlyPayment.toLocaleString('en-IN')}/month`
                  : 'Select an EMI Plan'}
              </button>

              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Why choose our EMI?</h3>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>✓ No credit card required</li>
                  <li>✓ Backed by mutual funds</li>
                  <li>✓ Instant approval in minutes</li>
                  <li>✓ Flexible payment options</li>
                  <li>✓ No hidden charges</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
