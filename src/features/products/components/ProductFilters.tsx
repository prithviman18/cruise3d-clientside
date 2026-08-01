import React from 'react';
import type { ProductFilterState } from '../types';
import { CATEGORIES, MATERIALS, TECHNOLOGIES } from '../mockData';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';

export interface ProductFiltersProps {
  filters: ProductFilterState;
  onFilterChange: (newFilters: ProductFilterState) => void;
  onResetFilters: () => void;
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
}) => {
  const handleCategoryClick = (category: string) => {
    onFilterChange({ ...filters, category });
  };

  const handleMaterialToggle = (material: string) => {
    const exists = filters.materials.includes(material);
    const updated = exists
      ? filters.materials.filter((m) => m !== material)
      : [...filters.materials, material];
    onFilterChange({ ...filters, materials: updated });
  };

  const handleTechnologyToggle = (tech: string) => {
    const exists = filters.technologies.includes(tech);
    const updated = exists
      ? filters.technologies.filter((t) => t !== tech)
      : [...filters.technologies, tech];
    onFilterChange({ ...filters, technologies: updated });
  };

  return (
    <aside className="w-full space-y-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
      {/* Header & Reset */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
          <span className="material-symbols-outlined text-[1.2rem] text-blue-600">tune</span>
          Filter Products
        </h3>
        <Button variant="ghost" size="sm" onClick={onResetFilters} className="text-xs text-gray-500 hover:text-gray-900">
          Reset All
        </Button>
      </div>

      {/* Category Pills */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
          Category
        </h4>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filters.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryClick(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Technology Filter */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
          Manufacturing Tech
        </h4>
        <div className="space-y-2">
          {TECHNOLOGIES.map((tech) => {
            const checked = filters.technologies.includes(tech);
            return (
              <label key={tech} className="flex items-center gap-2.5 text-sm text-gray-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => handleTechnologyToggle(tech)}
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="font-medium">{tech}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Material Filter */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
          Material Grade
        </h4>
        <div className="space-y-2">
          {MATERIALS.map((mat) => {
            const checked = filters.materials.includes(mat);
            return (
              <label key={mat} className="flex items-center gap-2.5 text-sm text-gray-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => handleMaterialToggle(mat)}
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span>{mat}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
          Price Range ($)
        </h4>
        <div className="grid grid-cols-2 gap-3">
          <Input
            type="number"
            placeholder="Min"
            value={filters.minPrice || ''}
            onChange={(e) =>
              onFilterChange({ ...filters, minPrice: Number(e.target.value) || 0 })
            }
          />
          <Input
            type="number"
            placeholder="Max"
            value={filters.maxPrice === 10000 ? '' : filters.maxPrice}
            onChange={(e) =>
              onFilterChange({ ...filters, maxPrice: Number(e.target.value) || 10000 })
            }
          />
        </div>
      </div>

      {/* In Stock Only Toggle */}
      <div className="pt-2 border-t border-gray-100">
        <label className="flex items-center justify-between cursor-pointer select-none">
          <span className="text-sm font-medium text-gray-700">In-Stock Items Only</span>
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) =>
              onFilterChange({ ...filters, inStockOnly: e.target.checked })
            }
            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
        </label>
      </div>
    </aside>
  );
};
