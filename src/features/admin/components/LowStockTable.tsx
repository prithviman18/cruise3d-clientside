import type { LowStockProduct } from '../types'

interface LowStockTableProps {
  products: LowStockProduct[]
}

export default function LowStockTable({ products }: LowStockTableProps) {
  if (products.length === 0) {
    return (
      <div className="overflow-hidden rounded-[1.5rem] border border-surface-container bg-surface-container-lowest">
        <div className="border-b border-surface-container bg-surface-container-low px-4 py-3">
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Low stock</h3>
        </div>
        <div className="p-8 text-center text-on-surface-variant">
          No low stock products
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-surface-container bg-surface-container-lowest">
      <div className="border-b border-surface-container bg-surface-container-low px-4 py-3">
        <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Low stock</h3>
      </div>
      <table className="min-w-full text-left text-sm">
        <thead className="bg-surface-container-low text-on-surface-variant">
          <tr>
            <th className="px-4 py-3">Product</th>
            <th className="px-4 py-3">SKU</th>
            <th className="px-4 py-3">Stock</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-t border-surface-container">
              <td className="px-4 py-3 font-medium text-on-surface">{product.title}</td>
              <td className="px-4 py-3 text-on-surface-variant">{product.sku || '-'}</td>
              <td className="px-4 py-3">
                <span className={product.stock <= 5 ? 'text-error font-medium' : 'text-on-surface-variant'}>
                  {product.stock}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
