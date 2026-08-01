import type { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: 'Orbital Kinematic Sculpture',
    subtitle: 'Selective Laser Sintered Titanium',
    description: 'A precision-engineered kinetic sculpture featuring nested gyroscopic rings produced as a single assembly using direct metal laser sintering.',
    price: 450.00,
    originalPrice: 520.00,
    category: 'Sculptures',
    material: 'Titanium Grade 5',
    technology: 'DMLS',
    rating: 4.9,
    reviewCount: 38,
    isNew: true,
    isFeatured: true,
    inStock: true,
    images: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80'
    ],
    specs: {
      'Print Accuracy': '±0.05 mm',
      'Weight': '340g',
      'Layer Resolution': '30 microns'
    }
  },
  {
    id: 'prod-2',
    title: 'Voronoi Architectural Vase',
    subtitle: 'Matte Onyx Carbon Polymer',
    description: 'Generatively designed voronoi structural vessel optimized for strength and minimum material usage through mathematical algorithmic partitioning.',
    price: 180.00,
    category: 'Home & Decor',
    material: 'Onyx Carbon Fiber',
    technology: 'SLS',
    rating: 4.8,
    reviewCount: 54,
    isNew: false,
    isFeatured: true,
    inStock: true,
    images: [
      'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=800&q=80',
    ],
    specs: {
      'Height': '280 mm',
      'Density': '1.2 g/cm³',
      'Finish': 'Satin Matte'
    }
  },
  {
    id: 'prod-3',
    title: 'Linear Pavilion Model',
    subtitle: 'High-Detail Frosted Resin',
    description: 'Scaled architectural conceptual model printed with optical clarity resin to display interior structural lattice frameworks.',
    price: 2100.00,
    originalPrice: 2400.00,
    category: 'Architectural',
    material: 'Clear Resin',
    technology: 'SLA',
    rating: 5.0,
    reviewCount: 12,
    isNew: true,
    isFeatured: true,
    inStock: true,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    ],
    specs: {
      'Scale': '1:100',
      'Technology': 'Stereolithography (SLA)',
      'Curing': 'UV Stabilized'
    }
  },
  {
    id: 'prod-4',
    title: 'Parametric Acoustic Lamp',
    subtitle: 'Recycled Polycarbonate Lattice',
    description: 'Biomimetic acoustic lamp that diffuses light through a mathematically tuned honeycomb grid designed to dampen room reverberation.',
    price: 320.00,
    category: 'Lighting',
    material: 'Recycled Polycarbonate',
    technology: 'SLS',
    rating: 4.7,
    reviewCount: 29,
    isNew: false,
    isFeatured: false,
    inStock: true,
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    ],
    specs: {
      'Lumens': '850 lm',
      'Sound Absorption': 'NRC 0.65'
    }
  },
  {
    id: 'prod-5',
    title: 'Biomimetic Mesh Headphone Stand',
    subtitle: 'Anodized Aluminum Alloy',
    description: 'Topology-optimized audio accessory crafted to distribute headband pressure evenly while serving as a centerpiece desk sculpture.',
    price: 260.00,
    category: 'Accessories',
    material: 'Aluminum AlSi10Mg',
    technology: 'DMLS',
    rating: 4.9,
    reviewCount: 82,
    isNew: true,
    isFeatured: false,
    inStock: true,
    images: [
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
    ],
    specs: {
      'Height': '260 mm',
      'Base Weight': '620g'
    }
  },
  {
    id: 'prod-6',
    title: 'Mechanical Iris Clock',
    subtitle: 'Sintered Brass & Carbon Composite',
    description: 'Functional 3D-printed clock with interlocking mechanical aperture leaves that open and contract each hour on the dot.',
    price: 680.00,
    category: 'Sculptures',
    material: 'Brass & Carbon Fiber',
    technology: 'SLS',
    rating: 4.9,
    reviewCount: 19,
    isNew: false,
    isFeatured: true,
    inStock: false,
    images: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
    ],
    specs: {
      'Movement': 'Quartz Precision',
      'Diameter': '320 mm'
    }
  },
  {
    id: 'prod-7',
    title: 'Aerodynamic Drone Chassis',
    subtitle: 'Ultra-Lightweight Carbon PEEK',
    description: 'High-performance drone frame with integrated cable routing channels designed for maximum torsional rigidity and minimal wind resistance.',
    price: 890.00,
    category: 'Engineering',
    material: 'Carbon PEEK',
    technology: 'SLS',
    rating: 5.0,
    reviewCount: 41,
    isNew: true,
    isFeatured: false,
    inStock: true,
    images: [
      'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=800&q=80',
    ],
    specs: {
      'Tensile Strength': '100 MPa',
      'Weight': '185g'
    }
  },
  {
    id: 'prod-8',
    title: 'Fractal Polyhedron Planter',
    subtitle: 'Ceramic Composite Polymer',
    description: 'Geometric self-watering planter printed with microporous ceramic composite that regulates soil humidity naturally.',
    price: 140.00,
    category: 'Home & Decor',
    material: 'Ceramic Composite',
    technology: 'SLA',
    rating: 4.6,
    reviewCount: 67,
    isNew: false,
    isFeatured: false,
    inStock: true,
    images: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80',
    ],
    specs: {
      'Drainage': 'Self-Regulated',
      'Dimensions': '160x160x140 mm'
    }
  }
];

export const CATEGORIES = ['All', 'Sculptures', 'Home & Decor', 'Architectural', 'Lighting', 'Accessories', 'Engineering'];
export const MATERIALS = ['Titanium Grade 5', 'Onyx Carbon Fiber', 'Clear Resin', 'Recycled Polycarbonate', 'Aluminum AlSi10Mg', 'Ceramic Composite'];
export const TECHNOLOGIES = ['DMLS', 'SLS', 'SLA'];
