import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../mockData';
import { ProductGallery } from '../components/ProductGallery';
import { ColorSwatchPicker, type ColorOption } from '../components/ColorSwatchPicker';
import { ProductGrid } from '../components/ProductGrid';
import { Button } from '../../../components/ui/Button';

const SWATCH_OPTIONS: ColorOption[] = [
  { id: 'swatch-1', name: 'Raw Metal Sinter', colorHex: '#94a3b8', materialName: 'Titanium Grade 5' },
  { id: 'swatch-2', name: 'Matte Onyx Black', colorHex: '#1e293b', materialName: 'Carbon Polymer' },
  { id: 'swatch-3', name: 'Optical Clear Resin', colorHex: '#e2e8f0', materialName: 'Clear SLA' },
  { id: 'swatch-4', name: 'Anodized Electric Blue', colorHex: '#2563eb', materialName: 'Aluminum' },
];

export default function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();

  // Find product by id or fallback
  const product = useMemo(() => {
    return MOCK_PRODUCTS.find((p) => p.id === productId) || MOCK_PRODUCTS[0];
  }, [productId]);

  // Interactive states
  const [quantity, setQuantity] = useState(1);
  const [selectedSwatch, setSelectedSwatch] = useState(SWATCH_OPTIONS[0].id);
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'reviews'>('overview');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Related products (excluding current)
  const relatedProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
  }, [product.id]);

  const handleAddToCart = () => {
    setToastMessage(`Added ${quantity} × "${product.title}" to cart.`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#f7f9fb] pb-24">
      {/* Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-gray-900 text-white px-4 py-3 rounded-xl shadow-2xl animate-fade-in text-sm font-medium">
          <span className="material-symbols-outlined text-green-400">check_circle</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container */}
      <div className="mx-auto max-w-[1280px] px-6 py-8 space-y-12">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-gray-500">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-blue-600 transition-colors">Products</Link>
          <span>/</span>
          <span className="text-gray-400">{product.category}</span>
          <span>/</span>
          <span className="text-gray-900 font-semibold truncate max-w-xs">{product.title}</span>
        </nav>

        {/* Product Details Hero Section (2 Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7">
            <ProductGallery
              images={product.images}
              title={product.title}
              badge={product.technology}
            />
          </div>

          {/* Right Column: Information & Actions */}
          <div className="lg:col-span-5 bg-white p-8 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-6">
            {/* Category & Ratings */}
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold uppercase tracking-wider bg-blue-50 text-blue-700">
                {product.category}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-amber-500 font-semibold">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[16px]">
                      {i < Math.floor(product.rating) ? 'star' : 'star_half'}
                    </span>
                  ))}
                </div>
                <span className="text-gray-900">{product.rating}</span>
                <span className="text-gray-400">({product.reviewCount} reviews)</span>
              </div>
            </div>

            {/* Title & Subtitle */}
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight">
                {product.title}
              </h1>
              <p className="text-sm text-gray-500 font-medium">
                {product.subtitle} &bull; <span className="text-gray-700">{product.material}</span>
              </p>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 pt-2 border-t border-gray-100">
              <span className="text-3xl font-extrabold text-gray-900">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-gray-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              {product.inStock ? (
                <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  In Stock
                </span>
              ) : (
                <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-red-600 bg-red-50 px-2.5 py-1 rounded-md">
                  Out of Stock
                </span>
              )}
            </div>

            {/* Description Summary */}
            <p className="text-sm text-gray-600 leading-relaxed font-normal">
              {product.description}
            </p>

            {/* Material Swatch Picker */}
            <div className="pt-2 border-t border-gray-100">
              <ColorSwatchPicker
                options={SWATCH_OPTIONS}
                selectedId={selectedSwatch}
                onSelect={(opt) => setSelectedSwatch(opt.id)}
              />
            </div>

            {/* Quantity Counter & CTA Buttons */}
            <div className="pt-4 border-t border-gray-100 space-y-4">
              <div className="flex items-center gap-4">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Quantity:
                </label>
                <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50 p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-white rounded-md transition-all cursor-pointer font-bold"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-bold text-sm text-gray-900">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-white rounded-md transition-all cursor-pointer font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  icon="add_shopping_cart"
                  disabled={!product.inStock}
                  onClick={handleAddToCart}
                  className="flex-1 text-base shadow-sm"
                >
                  Add to Cart
                </Button>

                <button
                  type="button"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`w-12 h-12 rounded-lg border flex items-center justify-center transition-all cursor-pointer ${
                    isWishlisted
                      ? 'border-red-200 bg-red-50 text-red-500'
                      : 'border-gray-200 hover:border-gray-300 text-gray-600'
                  }`}
                  aria-label="Wishlist"
                >
                  <span className="material-symbols-outlined text-[1.25rem]">
                    {isWishlisted ? 'favorite' : 'favorite'}
                  </span>
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs text-gray-500">
              <div className="p-3 bg-gray-50 rounded-xl space-y-1">
                <span className="material-symbols-outlined text-blue-600 text-[1.25rem]">local_shipping</span>
                <p className="font-semibold text-gray-900">Free Express</p>
                <p className="text-[10px]">On orders over $150</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl space-y-1">
                <span className="material-symbols-outlined text-blue-600 text-[1.25rem]">verified</span>
                <p className="font-semibold text-gray-900">Micron Precision</p>
                <p className="text-[10px]">±0.05mm tolerance</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl space-y-1">
                <span className="material-symbols-outlined text-blue-600 text-[1.25rem]">lock</span>
                <p className="font-semibold text-gray-900">Encrypted</p>
                <p className="text-[10px]">256-bit SSL</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Specs / Overview / Reviews Section */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] overflow-hidden">
          {/* Tab Header Navigation */}
          <div className="flex border-b border-gray-100 bg-gray-50/50">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`px-8 py-4 text-sm font-semibold transition-all cursor-pointer border-b-2 ${
                activeTab === 'overview'
                  ? 'border-blue-600 text-blue-600 bg-white'
                  : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              Overview & Process
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('specs')}
              className={`px-8 py-4 text-sm font-semibold transition-all cursor-pointer border-b-2 ${
                activeTab === 'specs'
                  ? 'border-blue-600 text-blue-600 bg-white'
                  : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              Technical Specifications
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('reviews')}
              className={`px-8 py-4 text-sm font-semibold transition-all cursor-pointer border-b-2 ${
                activeTab === 'reviews'
                  ? 'border-blue-600 text-blue-600 bg-white'
                  : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              Reviews ({product.reviewCount})
            </button>
          </div>

          {/* Tab Content Body */}
          <div className="p-8">
            {activeTab === 'overview' && (
              <div className="space-y-6 max-w-3xl text-sm text-gray-600 leading-relaxed">
                <h3 className="text-lg font-bold text-gray-900">Engineering Philosophy</h3>
                <p>
                  Each piece in our {product.category} collection is designed using generative algorithms that optimize internal structural density while removing unneeded mass. Using high-powered lasers during the {product.technology} process, atomic particles of {product.material} are bonded layer-by-layer.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider">Additive Layering</h4>
                    <p className="mt-1 text-xs text-gray-500">Built in 30-micron vertical increments to eliminate visible stair-stepping.</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider">Post-Processing</h4>
                    <p className="mt-1 text-xs text-gray-500">Hand-finished with glass bead blasting and anti-UV protective sealants.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="max-w-2xl">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Product Metrics</h3>
                <div className="divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden text-sm">
                  <div className="grid grid-cols-2 p-3 bg-gray-50 font-semibold text-gray-700 text-xs uppercase">
                    <span>Attribute</span>
                    <span>Specification</span>
                  </div>
                  <div className="grid grid-cols-2 p-3 text-gray-700">
                    <span className="text-gray-500">Manufacturing Tech</span>
                    <span className="font-medium">{product.technology}</span>
                  </div>
                  <div className="grid grid-cols-2 p-3 text-gray-700">
                    <span className="text-gray-500">Primary Material</span>
                    <span className="font-medium">{product.material}</span>
                  </div>
                  {product.specs &&
                    Object.entries(product.specs).map(([key, val]) => (
                      <div key={key} className="grid grid-cols-2 p-3 text-gray-700">
                        <span className="text-gray-500">{key}</span>
                        <span className="font-medium">{val}</span>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6 max-w-3xl">
                <div className="flex items-center gap-6 p-6 bg-blue-50/50 rounded-xl">
                  <div className="text-center">
                    <div className="text-4xl font-extrabold text-gray-900">{product.rating}</div>
                    <div className="text-xs text-gray-500 mt-1">out of 5.0</div>
                  </div>
                  <div className="border-l border-gray-200 pl-6 space-y-1 text-xs">
                    <p className="font-semibold text-gray-900">Verified Precision Feedback</p>
                    <p className="text-gray-500">100% of reviewers recommend this 3D-printed model for structural integrity.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Grid */}
        <section className="space-y-6 pt-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">You Might Also Like</h2>
            <Link to="/products" className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View All <span className="material-symbols-outlined text-[1rem]">arrow_forward</span>
            </Link>
          </div>

          <ProductGrid products={relatedProducts} />
        </section>
      </div>
    </div>
  );
}
