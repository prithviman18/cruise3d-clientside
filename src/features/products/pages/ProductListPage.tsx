import { useState, useMemo } from 'react';
import type { Product, ProductFilterState } from '../types';
import { MOCK_PRODUCTS } from '../mockData';
import { ProductGrid } from '../components/ProductGrid';
import { ProductFilters } from '../components/ProductFilters';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import { Pagination } from '../../../components/ui/Pagination';

export default function ProductListPage() {
  // Filter state
  const [filters, setFilters] = useState<ProductFilterState>({
    search: '',
    category: 'All',
    materials: [],
    technologies: [],
    minPrice: 0,
    maxPrice: 10000,
    sortBy: 'featured',
    inStockOnly: false,
  });

  // UI state
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [cartSuccessMessage, setCartSuccessMessage] = useState<string | null>(null);

  const ITEMS_PER_PAGE = 6;

  const handleResetFilters = () => {
    setFilters({
      search: '',
      category: 'All',
      materials: [],
      technologies: [],
      minPrice: 0,
      maxPrice: 10000,
      sortBy: 'featured',
      inStockOnly: false,
    });
    setCurrentPage(1);
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((prod) => {
      // Search
      if (
        filters.search &&
        !prod.title.toLowerCase().includes(filters.search.toLowerCase()) &&
        !prod.subtitle.toLowerCase().includes(filters.search.toLowerCase()) &&
        !prod.material.toLowerCase().includes(filters.search.toLowerCase())
      ) {
        return false;
      }

      // Category
      if (filters.category !== 'All' && prod.category !== filters.category) {
        return false;
      }

      // Materials
      if (
        filters.materials.length > 0 &&
        !filters.materials.includes(prod.material)
      ) {
        return false;
      }

      // Technologies
      if (
        filters.technologies.length > 0 &&
        !filters.technologies.includes(prod.technology)
      ) {
        return false;
      }

      // Price range
      if (prod.price < filters.minPrice || prod.price > filters.maxPrice) {
        return false;
      }

      // In stock
      if (filters.inStockOnly && !prod.inStock) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-low') return a.price - b.price;
      if (filters.sortBy === 'price-high') return b.price - a.price;
      if (filters.sortBy === 'rating') return b.rating - a.rating;
      if (filters.sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [filters]);

  // Paginated subset
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const displayedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handleAddToCart = (product: Product) => {
    setCartSuccessMessage(`Added "${product.title}" to your cart.`);
    setTimeout(() => setCartSuccessMessage(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#f7f9fb]">
      {/* Toast Notification */}
      {cartSuccessMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-gray-900 text-white px-4 py-3 rounded-xl shadow-2xl animate-fade-in text-sm">
          <span className="material-symbols-outlined text-green-400 text-base">check_circle</span>
          <span>{cartSuccessMessage}</span>
        </div>
      )}

      {/* Kinetic Precision Hero Banner Section */}
      <section className="relative overflow-hidden bg-white border-b border-gray-100 py-20 px-6">
        <div className="hero-gradient absolute inset-0 opacity-80 pointer-events-none" />
        <div className="relative mx-auto max-w-[1280px] text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-blue-700">
            <span className="material-symbols-outlined text-sm">precision_manufacturing</span>
            Additive Catalog
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 max-w-4xl mx-auto leading-tight">
            Precision Products, <span className="text-blue-600 block sm:inline">Micron Resolution</span>
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-600 font-normal leading-relaxed">
            Explore our curated catalog of titanium components, carbon lattice structures, and optical resin artifacts engineered for surgical performance.
          </p>
        </div>
      </section>

      {/* Main Catalog Container */}
      <section className="mx-auto max-w-[1280px] px-6 py-12 space-y-8">
        {/* Top Control Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
          {/* Search Input */}
          <div className="w-full md:max-w-xs">
            <Input
              placeholder="Search by title, material..."
              icon="search"
              value={filters.search}
              onChange={(e) => {
                setFilters({ ...filters, search: e.target.value });
                setCurrentPage(1);
              }}
            />
          </div>

          {/* Controls Right */}
          <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 w-full md:w-auto">
            {/* Mobile Filter Trigger */}
            <Button
              variant="outline"
              size="sm"
              icon="tune"
              onClick={() => setIsFilterModalOpen(true)}
              className="md:hidden"
            >
              Filter
            </Button>

            <span className="text-xs text-gray-500 font-medium">
              Showing <span className="font-bold text-gray-900">{filteredProducts.length}</span> items
            </span>

            {/* Sort Selection */}
            <div className="flex items-center gap-2">
              <label htmlFor="sortBySelect" className="text-xs text-gray-500 font-medium whitespace-nowrap">Sort by:</label>
              <select
                id="sortBySelect"
                value={filters.sortBy}
                onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as ProductFilterState['sortBy'] })}
                className="px-3 py-1.5 text-xs font-medium bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500 cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>
        </div>

        {/* Catalog Grid Layout (Sidebar + Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Desktop Filter Sidebar */}
          <div className="hidden md:block md:col-span-1">
            <ProductFilters
              filters={filters}
              onFilterChange={(newF) => {
                setFilters(newF);
                setCurrentPage(1);
              }}
              onResetFilters={handleResetFilters}
            />
          </div>

          {/* Product Grid & Pagination Column */}
          <div className="md:col-span-3 space-y-8 flex flex-col justify-between">
            <ProductGrid
              products={displayedProducts}
              onQuickView={(prod) => setSelectedProduct(prod)}
              onAddToCart={handleAddToCart}
              onClearFilters={handleResetFilters}
            />

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="pt-6 border-t border-gray-100 flex justify-center">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(p) => setCurrentPage(p)}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      <Modal
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        size="lg"
        title={selectedProduct?.title}
        footer={
          <>
            <Button variant="ghost" onClick={() => setSelectedProduct(null)}>Close</Button>
            {selectedProduct && (
              <Button
                variant="primary"
                icon="shopping_cart"
                disabled={!selectedProduct.inStock}
                onClick={() => {
                  handleAddToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
              >
                {selectedProduct.inStock ? `Add to Cart - $${selectedProduct.price.toFixed(2)}` : 'Out of Stock'}
              </Button>
            )}
          </>
        }
      >
        {selectedProduct && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
            <div className="aspect-square bg-slate-50 rounded-xl overflow-hidden">
              <img
                src={selectedProduct.images[0]}
                alt={selectedProduct.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
                  {selectedProduct.category} &bull; {selectedProduct.technology}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mt-1">{selectedProduct.title}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{selectedProduct.subtitle}</p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-2xl font-extrabold text-gray-900">
                  ${selectedProduct.price.toFixed(2)}
                </span>
                {selectedProduct.originalPrice && (
                  <span className="text-sm text-gray-400 line-through">
                    ${selectedProduct.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <p className="text-sm text-gray-600 leading-relaxed">
                {selectedProduct.description}
              </p>

              {/* Specs Table */}
              {selectedProduct.specs && (
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 space-y-1.5 text-xs">
                  <h4 className="font-semibold text-gray-700 uppercase tracking-wider text-[10px]">Specifications</h4>
                  {Object.entries(selectedProduct.specs).map(([key, val]) => (
                    <div key={key} className="flex justify-between text-gray-600">
                      <span className="text-gray-400">{key}:</span>
                      <span className="font-medium text-gray-800">{val}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Mobile Filter Modal */}
      <Modal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        size="md"
        title="Filter Products"
      >
        <ProductFilters
          filters={filters}
          onFilterChange={(newF) => {
            setFilters(newF);
            setCurrentPage(1);
          }}
          onResetFilters={handleResetFilters}
        />
      </Modal>
    </div>
  );
}
