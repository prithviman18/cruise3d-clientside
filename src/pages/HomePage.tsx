import { Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../features/products/mockData';
import { ProductGrid } from '../features/products/components/ProductGrid';
import { Button } from '../components/ui/Button';

const trustBadges = [
  { icon: 'local_shipping', label: 'Free Express Shipping' },
  { icon: 'verified', label: 'Micron Precision' },
  { icon: 'lock', label: 'Encrypted Checkout' },
  { icon: 'payments', label: 'Flexible Payment' },
];

const featureSteps = [
  {
    icon: 'edit_note',
    title: '01. Generative Design',
    description:
      'Our design engineers utilize computational algorithms to create structures that were once impossible to manufacture. Every curve is optimized for strength and weight.',
  },
  {
    icon: 'precision_manufacturing',
    title: '02. Additive Printing',
    description:
      'Using state-of-the-art SLA and DMLS technologies, we bring designs to life with micron-level precision. Our material library includes medical-grade polymers and titanium alloys.',
  },
  {
    icon: 'inventory_2',
    title: '03. Quality Deliver',
    description:
      'Each piece undergoes a rigorous quality control check before being hand-packed in sustainable housing. Your precision-engineered object arrives ready for display.',
  },
];

export default function HomePage() {
  const featured = MOCK_PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <div className="overflow-hidden bg-[#f7f9fb]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pb-20 pt-28 md:pt-36 border-b border-gray-100">
        <div className="hero-gradient absolute inset-0 opacity-95" />
        <div className="relative mx-auto grid max-w-[1280px] gap-16 px-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-6 space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-blue-700">
              <span className="material-symbols-outlined text-sm">precision_manufacturing</span>
              Next-Gen Additive Manufacturing
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl leading-tight">
              Precision in <span className="block text-blue-600">Every Layer</span>
            </h1>
            <p className="max-w-xl text-base sm:text-lg leading-8 text-gray-600 font-normal">
              Expertly crafted 3D-printed products delivered to your door. Experience the fusion of surgical precision and artistic vision.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link to="/products">
                <Button variant="primary" size="lg" icon="shopping_bag" iconPosition="right">
                  Shop the Collection
                </Button>
              </Link>
              <Link to="/products">
                <Button variant="outline" size="lg">
                  Explore Materials
                </Button>
              </Link>
            </div>
          </div>

          <div className="md:col-span-6 flex items-center justify-center">
            <div className="relative h-[420px] w-full max-w-2xl rounded-2xl bg-slate-50 p-4 shadow-[0_30px_90px_-40px_rgba(0,74,198,0.18)] border border-gray-100">
              <div className="absolute inset-0 rounded-full bg-blue-600/10 blur-3xl" />
              <img
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
                alt="A sleek 3D-printed titanium kinetic object rendered with high precision"
                className="relative h-full w-full object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustBadges.map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-4 rounded-2xl bg-[#f7f9fb] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-gray-100/60"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <span className="material-symbols-outlined text-2xl">{badge.icon}</span>
                </div>
                <span className="text-sm font-semibold text-gray-800">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20">
        <div className="mx-auto max-w-[1280px] px-6 space-y-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-600">Curated Objects</p>
              <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl tracking-tight">Featured Additive Creations</h2>
            </div>
            <Link to="/products" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700">
              View Collection
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>

          <ProductGrid products={featured} />
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-white py-20 border-t border-b border-gray-100" id="process">
        <div className="mx-auto max-w-[1280px] px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-600">How We Build</span>
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl tracking-tight">Micron-Level Process</h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {featureSteps.map((step) => (
              <div key={step.title} className="space-y-6 rounded-2xl bg-[#f7f9fb] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-gray-100">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
                  <span className="material-symbols-outlined text-2xl">{step.icon}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="relative overflow-hidden bg-gray-900 py-20 text-white">
        <div className="absolute -right-28 top-0 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto flex max-w-[1280px] flex-col gap-10 px-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl space-y-3">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Join the Additive Vanguard</h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              Get early access to limited titanium drops, custom STL requests, and new material releases.
            </p>
          </div>
          <form className="flex flex-col gap-3 sm:flex-row sm:items-center w-full md:w-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="min-w-[280px] rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-sm text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
            />
            <Button variant="primary" size="md" type="submit" className="w-full sm:w-auto">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
