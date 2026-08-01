import React, { useState } from 'react';
import type { Product } from '../types';
import { Button } from '../../../components/ui/Button';

export interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onAddToCart,
}) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageError, setImageError] = useState(false);

  const fallbackImage = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80';

  return (
    <div className="group relative flex flex-col justify-between bg-white rounded-2xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_rgba(0,74,198,0.08)] hover:scale-[1.02] transition-all duration-300 border border-gray-100/80 overflow-hidden">
      <div>
        {/* Image Container with Slate 50 Neutral background */}
        <div className="relative aspect-4/3 w-full rounded-xl bg-slate-50 overflow-hidden mb-4 flex items-center justify-center">
          <img
            src={imageError ? fallbackImage : product.images[0]}
            alt={product.title}
            onError={() => setImageError(true)}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />

          {/* Top Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            {product.isNew && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wider bg-blue-100/90 text-blue-700 backdrop-blur-xs">
                New
              </span>
            )}
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wider bg-gray-900/80 text-white backdrop-blur-xs">
              {product.technology}
            </span>
          </div>

          {/* Wishlist Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsWishlisted(!isWishlisted);
            }}
            className="absolute top-3 right-3 z-10 flex items-center justify-center w-8 h-8 rounded-full bg-white/90 shadow-sm text-gray-600 hover:text-red-500 hover:bg-white transition-all cursor-pointer"
            aria-label="Add to wishlist"
          >
            <span className={`material-symbols-outlined text-[1.1rem] ${isWishlisted ? 'text-red-500 fill-current' : ''}`}>
              {isWishlisted ? 'favorite' : 'favorite'}
            </span>
          </button>

          {/* Quick View Hover Overlay */}
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            {onQuickView && (
              <Button
                variant="secondary"
                size="sm"
                icon="visibility"
                onClick={() => onQuickView(product)}
                className="bg-white/90 hover:bg-white text-gray-900 shadow-md backdrop-blur-xs font-semibold transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300"
              >
                Quick View
              </Button>
            )}
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-xs text-amber-500 font-medium">
              <span className="material-symbols-outlined text-[14px]">star</span>
              <span>{product.rating}</span>
              <span className="text-gray-400">({product.reviewCount})</span>
            </div>
          </div>

          <h3 className="text-base font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
            {product.title}
          </h3>

          <p className="text-xs text-gray-500 line-clamp-1 font-normal">
            {product.subtitle} &bull; {product.material}
          </p>
        </div>
      </div>

      {/* Footer / Price & Action */}
      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        <Button
          variant="primary"
          size="sm"
          icon="add_shopping_cart"
          disabled={!product.inStock}
          onClick={() => onAddToCart && onAddToCart(product)}
          className="rounded-lg shadow-none"
        >
          {product.inStock ? 'Add' : 'Out'}
        </Button>
      </div>
    </div>
  );
};
