const bcrypt = require('bcryptjs');
const { uid, slugify } = require('./utils/ids');

function nowIso() {
  return new Date().toISOString();
}

function defaultSite() {
  return {
    brand: {
      name: 'Molayo',
      tagline: 'Quality Imports for Home & Lifestyle'
    },
    home: {
      hero: {
        images: [
          'https://bafybeiay2cdhoatyhdp6ldh3epmmvqx5ncwtlef3nk5c76i4ce4ghvo6su.ipfs.w3s.link/cover%201.jpg',
          'https://bafybeigqkrmehppxje7ayusmsqmtmvclypdrwdlwj7ojqieuu2mzfe53lu.ipfs.w3s.link/cover%202.jpg'
        ]
      },
      highlights: [
        {
          title: 'Nationwide Shipping',
          subtitle: 'We deliver to every corner of the country.',
          icon: 'truck'
        },
        {
          title: 'Best Quality',
          subtitle: 'Premium imports you can trust.',
          icon: 'badge'
        },
        {
          title: 'Best Offers',
          subtitle: 'Buy one or buy in bulk—your way.',
          icon: 'tag'
        },
        {
          title: 'Secure Payments',
          subtitle: 'Dummy checkout today, real gateways later.',
          icon: 'lock'
        }
      ],
      tiles: [
        {
          title: 'Shop Premium Imports',
          subtitle: 'Household & lifestyle essentials.',
          ctaLabel: 'Shop now',
          href: '/shop',
          image: 'https://bafybeib76ntw3lyczmgs5vbmgnkc35eexllhquklqsb2u2asoognohp5pq.ipfs.w3s.link/shopping.jpg'
        },
        {
          title: 'Smart Buys, Minimal Living',
          subtitle: 'Organization, cookware, hydration.',
          ctaLabel: 'Explore',
          href: '/shop',
          image: 'https://bafybeihughqhgg3bwbozoh636a2filt4ugk2hxg2o4cbkroeqbgsllbqry.ipfs.w3s.link/buy.jpg'
        }
      ]
    }
  };
}

async function buildSeed({ adminEmail, adminPassword }) {
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  const categories = [
    { id: uid('cat'), name: 'Home Appliances', slug: 'home-appliances' },
    { id: uid('cat'), name: 'Cleaning & Organization', slug: 'cleaning-organization' },
    { id: uid('cat'), name: 'Kitchen & Cookware', slug: 'kitchen-cookware' },
    { id: uid('cat'), name: 'Lifestyle & Hydration', slug: 'lifestyle-hydration' },
    { id: uid('cat'), name: 'Content Creation', slug: 'content-creation' }
  ];

  const catId = (slug) => categories.find((c) => c.slug === slug)?.id;

  const products = [
    {
      id: uid('prd'),
      name: 'Nano Wall Hooks (10-Pack)',
      slug: slugify('Nano Wall Hooks 10-Pack'),
      description:
        'Strong, residue-free hooks for clean organization. Ideal for kitchen tools, bathroom accessories, and lightweight décor.',
      categoryId: catId('cleaning-organization'),
      price: 6500,
      compareAtPrice: 8500,
      currency: 'NGN',
      inventory: 120,
      images: [
        'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=1400&q=80'
      ],
      featured: true,
      createdAt: nowIso(),
      updatedAt: nowIso()
    },
    {
      id: uid('prd'),
      name: 'Premium Microfiber Mop',
      slug: slugify('Premium Microfiber Mop'),
      description:
        'High-absorbency microfiber mop with smooth glide and easy wring. Designed for fast, streak-free cleaning.',
      categoryId: catId('cleaning-organization'),
      price: 18500,
      compareAtPrice: 22500,
      currency: 'NGN',
      inventory: 40,
      images: [
        'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=1400&q=80'
      ],
      featured: true,
      createdAt: nowIso(),
      updatedAt: nowIso()
    },
    {
      id: uid('prd'),
      name: 'Double-Wall Water Bottle (1L)',
      slug: slugify('Double-Wall Water Bottle 1L'),
      description:
        'Insulated bottle for all-day hydration. Minimal look, premium feel—perfect for home, office, and errands.',
      categoryId: catId('lifestyle-hydration'),
      price: 14500,
      compareAtPrice: 17000,
      currency: 'NGN',
      inventory: 65,
      images: [
        'https://images.unsplash.com/photo-1526401485004-2aa7a033e354?auto=format&fit=crop&w=1400&q=80'
      ],
      featured: false,
      createdAt: nowIso(),
      updatedAt: nowIso()
    },
    {
      id: uid('prd'),
      name: 'Non-Stick Cookware Set (3-Piece)',
      slug: slugify('Non-Stick Cookware Set 3 Piece'),
      description:
        'Reliable non-stick cookware for everyday meals. Even heat distribution and easy clean-up.',
      categoryId: catId('kitchen-cookware'),
      price: 49500,
      compareAtPrice: 56000,
      currency: 'NGN',
      inventory: 18,
      images: [
        'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1400&q=80'
      ],
      featured: true,
      createdAt: nowIso(),
      updatedAt: nowIso()
    },
    {
      id: uid('prd'),
      name: 'Foldable Shoe Rack (5-Tier)',
      slug: slugify('Foldable Shoe Rack 5 Tier'),
      description:
        'Space-saving shoe rack with a clean silhouette. Easy setup for tidy entryways and closets.',
      categoryId: catId('cleaning-organization'),
      price: 26500,
      compareAtPrice: 32000,
      currency: 'NGN',
      inventory: 22,
      images: [
        'https://images.unsplash.com/photo-1616627984399-2ea3f70c17b8?auto=format&fit=crop&w=1400&q=80'
      ],
      featured: false,
      createdAt: nowIso(),
      updatedAt: nowIso()
    },
    {
      id: uid('prd'),
      name: 'Compact Electric Kettle (1.7L)',
      slug: slugify('Compact Electric Kettle 1.7L'),
      description:
        'Fast-boil electric kettle with a premium finish. Built for everyday comfort—tea, coffee, and quick meals.',
      categoryId: catId('home-appliances'),
      price: 35500,
      compareAtPrice: 39000,
      currency: 'NGN',
      inventory: 14,
      images: [
        'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1400&q=80'
      ],
      featured: true,
      createdAt: nowIso(),
      updatedAt: nowIso()
    },
    {
      id: uid('prd'),
      name: 'Phone Tripod Stand (Content Kit)',
      slug: slugify('Phone Tripod Stand Content Kit'),
      description:
        'Stable tripod + mount for clean shots. Great for creators, product photography, and quick reels.',
      categoryId: catId('content-creation'),
      price: 21500,
      compareAtPrice: 25000,
      currency: 'NGN',
      inventory: 33,
      images: [
        'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1400&q=80'
      ],
      featured: false,
      createdAt: nowIso(),
      updatedAt: nowIso()
    },
    {
      id: uid('prd'),
      name: 'Clip-On LED Ring Light',
      slug: slugify('Clip-On LED Ring Light'),
      description:
        'Soft, flattering light for content and video calls. Adjustable brightness with a minimal look.',
      categoryId: catId('content-creation'),
      price: 16500,
      compareAtPrice: 19500,
      currency: 'NGN',
      inventory: 48,
      images: [
        'https://images.unsplash.com/photo-1618750395224-9a0a90fdc6bd?auto=format&fit=crop&w=1400&q=80'
      ],
      featured: true,
      createdAt: nowIso(),
      updatedAt: nowIso()
    }
  ];

  return {
    meta: { createdAt: nowIso(), version: 1 },
    admin: { email: adminEmail, passwordHash },
    site: defaultSite(),
    categories,
    products,
    orders: []
  };
}

module.exports = { buildSeed, defaultSite };
