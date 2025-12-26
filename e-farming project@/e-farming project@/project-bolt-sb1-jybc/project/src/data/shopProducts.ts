import { ShopProduct } from '../types';

export const shopProducts: ShopProduct[] = [
  // Fertilizers
  {
    id: 'fert-001',
    name: 'NPK Complex Fertilizer 20-20-20',
    category: 'fertilizers',
    price: 850,
    originalPrice: 950,
    description: 'High-quality NPK fertilizer with balanced nutrients for optimal crop growth. Suitable for all types of crops and soil conditions.',
    images: [
      'https://5.imimg.com/data5/SELLER/Default/2024/6/430265819/ZH/JQ/JL/140661974/organic-nutricomplex.jpeg',
    ],
    brand: 'AgroMax',
    availability: [
      { city: 'Delhi, India', inStock: true, quantity: 500, deliveryTime: '2-3 days' },
      { city: 'Hyderabad, India', inStock: true, quantity: 300, deliveryTime: '1-2 days' },
      { city: 'Vijayawada, India', inStock: true, quantity: 200, deliveryTime: '2-4 days' }
    ],
    specifications: {
      'Weight': '50 kg',
      'NPK Ratio': '20:20:20',
      'Application Rate': '200-300 kg/hectare',
      'Shelf Life': '3 years'
    },
    ratings: { average: 4.5, count: 128 },
    reviews: [
      {
        id: 'rev-001',
        userId: 'user-001',
        userName: 'Rajesh Kumar',
        rating: 5,
        comment: 'Excellent fertilizer! My tomato yield increased by 30%.',
        date: '2024-01-10',
        verified: true
      }
    ],
    sellerId: 'seller-001',
    sellerName: 'AgroMax Distributors',
    tags: ['organic', 'balanced', 'all-crops'],
    featured: true
  },
  {
    id: 'fert-002',
    name: 'Organic Compost Fertilizer',
    category: 'fertilizers',
    price: 450,
    description: 'Premium organic compost made from cow dung and agricultural waste. Improves soil structure and provides slow-release nutrients.',
    images: [
      'https://www.jiomart.com/images/product/original/rvofke4tfs/prarambh-organic-vermicompost-fertilizer-manure-for-plants-1-kg-100-organic-natural-fertilizer-product-images-orvofke4tfs-p604146421-0-202308282158.jpg?im=Resize=(1000,1000)'
    ],
    brand: 'EcoGrow',
    availability: [
      { city: 'Delhi, India', inStock: true, quantity: 800, deliveryTime: '3-4 days' },
      { city: 'Hyderabad, India', inStock: true, quantity: 600, deliveryTime: '2-3 days' },
      { city: 'Vijayawada, India', inStock: true, quantity: 400, deliveryTime: '3-5 days' }
    ],
    specifications: {
      'Weight': '25 kg',
      'Organic Content': '85%',
      'Moisture': '15-20%',
      'pH': '6.5-7.5'
    },
    ratings: { average: 4.7, count: 89 },
    reviews: [],
    sellerId: 'seller-002',
    sellerName: 'EcoGrow Organics',
    tags: ['organic', 'eco-friendly', 'soil-health'],
    featured: false
  },

  // Seeds
  {
    id: 'seed-001',
    name: 'Hybrid Tomato Seeds - Premium Variety',
    category: 'seeds',
    price: 1200,
    originalPrice: 1400,
    description: 'High-yielding hybrid tomato seeds with excellent disease resistance. Perfect for commercial cultivation with consistent fruit quality.',
    images: [
      'https://www.urbanplant.in/cdn/shop/files/Tomatocopy.webp?v=1686578634'
    ],
    brand: 'SeedTech',
    availability: [
      { city: 'Delhi, India', inStock: true, quantity: 150, deliveryTime: '1-2 days' },
      { city: 'Hyderabad, India', inStock: true, quantity: 200, deliveryTime: '1-2 days' },
      { city: 'Vijayawada, India', inStock: true, quantity: 100, deliveryTime: '2-3 days' }
    ],
    specifications: {
      'Packet Size': '100g',
      'Germination Rate': '90%+',
      'Maturity': '75-80 days',
      'Yield': '40-50 tons/hectare'
    },
    ratings: { average: 4.6, count: 156 },
    reviews: [],
    sellerId: 'seller-003',
    sellerName: 'SeedTech Solutions',
    tags: ['hybrid', 'high-yield', 'disease-resistant'],
    featured: true
  },
  {
    id: 'seed-002',
    name: 'Organic Wheat Seeds - Sharbati Variety',
    category: 'seeds',
    price: 800,
    description: 'Premium quality Sharbati wheat seeds with high protein content. Ideal for organic farming with excellent grain quality.',
    images: [
      'https://images.pexels.com/photos/265216/pexels-photo-265216.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    brand: 'GrainMaster',
    availability: [
      { city: 'Delhi, India', inStock: true, quantity: 1000, deliveryTime: '2-3 days' },
      { city: 'Hyderabad, India', inStock: true, quantity: 800, deliveryTime: '1-2 days' },
      { city: 'Vijayawada, India', inStock: true, quantity: 600, deliveryTime: '2-4 days' }
    ],
    specifications: {
      'Weight': '50 kg',
      'Purity': '98%',
      'Germination': '85%+',
      'Protein Content': '12-14%'
    },
    ratings: { average: 4.4, count: 92 },
    reviews: [],
    sellerId: 'seller-004',
    sellerName: 'GrainMaster Seeds',
    tags: ['organic', 'high-protein', 'premium'],
    featured: false
  },
  {
    id: 'seed-003',
    name: 'Cotton Seeds - Bt Variety',
    category: 'seeds',
    price: 1500,
    originalPrice: 1800,
    description: 'High-yielding Bt cotton seeds with excellent bollworm resistance. Perfect for commercial cotton cultivation.',
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBAB8BjlPU0Yo0Mtaj7v4hF7nOGxmw6Vklfg&s'
    ],
    brand: 'CottonPro',
    availability: [
      { city: 'Delhi, India', inStock: true, quantity: 800, deliveryTime: '2-3 days' },
      { city: 'Hyderabad, India', inStock: true, quantity: 1200, deliveryTime: '1-2 days' },
      { city: 'Vijayawada, India', inStock: true, quantity: 900, deliveryTime: '2-3 days' }
    ],
    specifications: {
      'Packet Size': '450g',
      'Germination Rate': '92%+',
      'Maturity': '150-160 days',
      'Fiber Length': '28-30mm'
    },
    ratings: { average: 4.7, count: 134 },
    reviews: [],
    sellerId: 'seller-010',
    sellerName: 'CottonPro Seeds',
    tags: ['hybrid', 'bt-cotton', 'high-yield'],
    featured: true
  },
  {
    id: 'seed-004',
    name: 'Groundnut Seeds - Virginia Type',
    category: 'seeds',
    price: 950,
    description: 'High-quality Virginia type groundnut seeds with excellent oil content. Suitable for both oil extraction and direct consumption.',
    images: [
      'https://www.orgoallnatural.com/wp-content/uploads/2023/04/Organic-Groundnut-Seeds_1.png'
    ],
    brand: 'NutriFarm',
    availability: [
      { city: 'Delhi, India', inStock: true, quantity: 700, deliveryTime: '2-3 days' },
      { city: 'Hyderabad, India', inStock: true, quantity: 900, deliveryTime: '1-2 days' },
      { city: 'Vijayawada, India', inStock: true, quantity: 600, deliveryTime: '2-3 days' }
    ],
    specifications: {
      'Weight': '40 kg',
      'Purity': '99%',
      'Germination': '90%+',
      'Oil Content': '48-50%'
    },
    ratings: { average: 4.5, count: 87 },
    reviews: [],
    sellerId: 'seller-011',
    sellerName: 'NutriFarm Seeds',
    tags: ['virginia', 'high-oil', 'premium'],
    featured: false
  },
  {
    id: 'seed-005',
    name: 'Corn Seeds - Sweet Corn Variety',
    category: 'seeds',
    price: 1100,
    originalPrice: 1300,
    description: 'Sweet corn hybrid seeds with excellent taste and high sugar content. Perfect for fresh market and processing.',
    images: [
      'https://agrijunction.s3.ap-south-1.amazonaws.com/uploads/products/meta/JeVplq4XxhgHAd3EQYnfWnmnJHanH2aBje98OWCB.webp'
    ],
    brand: 'SweetHarvest',
    availability: [
      { city: 'Delhi, India', inStock: true, quantity: 600, deliveryTime: '2-3 days' },
      { city: 'Hyderabad, India', inStock: true, quantity: 800, deliveryTime: '1-2 days' },
      { city: 'Vijayawada, India', inStock: true, quantity: 500, deliveryTime: '2-3 days' }
    ],
    specifications: {
      'Packet Size': '500g',
      'Germination Rate': '95%+',
      'Maturity': '75-80 days',
      'Sugar Content': '18-20%'
    },
    ratings: { average: 4.6, count: 112 },
    reviews: [],
    sellerId: 'seller-012',
    sellerName: 'SweetHarvest Seeds',
    tags: ['sweet-corn', 'hybrid', 'high-sugar'],
    featured: true
  },
  {
    id: 'seed-006',
    name: 'Mirchi (Chili) Seeds - Guntur Variety',
    category: 'seeds',
    price: 850,
    description: 'Authentic Guntur mirchi seeds known for high pungency and rich color. Ideal for commercial chili cultivation.',
    images: [
      'https://m.media-amazon.com/images/I/51GEyDJyiZL._UF1000,1000_QL80_.jpg'
    ],
    brand: 'SpiceKing',
    availability: [
      { city: 'Delhi, India', inStock: true, quantity: 400, deliveryTime: '2-3 days' },
      { city: 'Hyderabad, India', inStock: true, quantity: 600, deliveryTime: '1-2 days' },
      { city: 'Vijayawada, India', inStock: true, quantity: 800, deliveryTime: '1-2 days' }
    ],
    specifications: {
      'Packet Size': '100g',
      'Germination Rate': '88%+',
      'Maturity': '90-100 days',
      'Pungency Level': 'High'
    },
    ratings: { average: 4.8, count: 156 },
    reviews: [],
    sellerId: 'seller-013',
    sellerName: 'SpiceKing Seeds',
    tags: ['guntur', 'high-pungency', 'commercial'],
    featured: false
  },

  // Pesticides
  {
    id: 'pest-001',
    name: 'Bio-Pesticide Neem Oil Concentrate',
    category: 'pesticides',
    price: 680,
    description: 'Natural neem oil-based pesticide for organic farming. Effective against aphids, whiteflies, and other common pests.',
    images: [
      'https://biogrow.co.za/wp-content/uploads/2022/01/Biogrow-Bioneem-grouped-garden.png'
    ],
    brand: 'BioShield',
    availability: [
      { city: 'Delhi, India', inStock: true, quantity: 300, deliveryTime: '2-3 days' },
      { city: 'Hyderabad, India', inStock: true, quantity: 250, deliveryTime: '1-2 days' },
      { city: 'Vijayawada, India', inStock: true, quantity: 180, deliveryTime: '2-4 days' }
    ],
    specifications: {
      'Volume': '1 Liter',
      'Active Ingredient': 'Azadirachtin 1500 ppm',
      'Dilution Ratio': '1:200',
      'Application': 'Foliar spray'
    },
    ratings: { average: 4.3, count: 74 },
    reviews: [],
    sellerId: 'seller-005',
    sellerName: 'BioShield Organics',
    tags: ['organic', 'eco-friendly', 'natural'],
    featured: false
  },

  // Equipment
  {
    id: 'equip-001',
    name: 'Solar Water Pump System - 5HP',
    category: 'equipment',
    price: 85000,
    originalPrice: 95000,
    description: 'Complete solar-powered water pump system with 5HP motor. Includes solar panels, controller, and installation kit.',
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAGQ0NtXY7E6fq_E02SE5TPin8-NAn-FdaMg&s'
    ],
    brand: 'SolarAgri',
    availability: [
      { city: 'Delhi, India', inStock: true, quantity: 15, deliveryTime: '7-10 days' },
      { city: 'Hyderabad, India', inStock: true, quantity: 20, deliveryTime: '5-7 days' },
      { city: 'Vijayawada, India', inStock: true, quantity: 12, deliveryTime: '7-12 days' }
    ],
    specifications: {
      'Motor Power': '5 HP',
      'Solar Panel': '7.5 kW',
      'Max Head': '150 feet',
      'Flow Rate': '25,000 liters/hour'
    },
    ratings: { average: 4.8, count: 45 },
    reviews: [],
    sellerId: 'seller-006',
    sellerName: 'SolarAgri Solutions',
    tags: ['solar', 'eco-friendly', 'irrigation'],
    featured: true
  },
  {
    id: 'equip-002',
    name: 'Rotary Tiller - 7 Feet',
    category: 'equipment',
    price: 45000,
    description: 'Heavy-duty rotary tiller for soil preparation. Compatible with 35-50 HP tractors. Durable construction with replaceable blades.',
    images: [
      'https://5.imimg.com/data5/VK/BD/MY-49946771/rotary-tiller-500x500.jpg'
    ],
    brand: 'FarmTech',
    availability: [
      { city: 'Delhi, India', inStock: true, quantity: 25, deliveryTime: '5-7 days' },
      { city: 'Hyderabad, India', inStock: true, quantity: 30, deliveryTime: '3-5 days' },
      { city: 'Vijayawada, India', inStock: true, quantity: 20, deliveryTime: '5-8 days' }
    ],
    specifications: {
      'Working Width': '7 feet',
      'Tractor HP': '35-50 HP',
      'Blades': '36 pieces',
      'Weight': '450 kg'
    },
    ratings: { average: 4.5, count: 67 },
    reviews: [],
    sellerId: 'seller-007',
    sellerName: 'FarmTech Equipment',
    tags: ['tractor-attachment', 'soil-preparation', 'heavy-duty'],
    featured: false
  },

  // Tools
  {
    id: 'tool-001',
    name: 'Professional Pruning Shears Set',
    category: 'tools',
    price: 1200,
    originalPrice: 1500,
    description: 'High-quality pruning shears set with bypass and anvil cutters. Ergonomic design with non-slip grips.',
    images: [
      'https://www.thespruce.com/thmb/c1UrHhimedIULMwnnGiBh8PH1F0=/fit-in/1500x2667/filters:no_upscale():max_bytes(150000):strip_icc()/spr-tier-3-detail-gonicc-professional-premium-titanium-shears-ebrockob-006-2-cd72540d9ec648928e57fa4a1f8bdb69.jpeg'
    ],
    brand: 'GardenPro',
    availability: [
      { city: 'Delhi, India', inStock: true, quantity: 200, deliveryTime: '1-2 days' },
      { city: 'Hyderabad, India', inStock: true, quantity: 150, deliveryTime: '1-2 days' },
      { city: 'Vijayawada, India', inStock: true, quantity: 100, deliveryTime: '2-3 days' }
    ],
    specifications: {
      'Blade Material': 'Carbon Steel',
      'Handle Material': 'Aluminum',
      'Cutting Capacity': '25mm',
      'Weight': '300g'
    },
    ratings: { average: 4.6, count: 234 },
    reviews: [],
    sellerId: 'seller-008',
    sellerName: 'GardenPro Tools',
    tags: ['hand-tools', 'pruning', 'professional'],
    featured: false
  },
  {
    id: 'tool-002',
    name: 'Digital Soil pH Meter',
    category: 'tools',
    price: 2500,
    description: 'Accurate digital soil pH meter with temperature compensation. Essential tool for soil testing and crop management.',
    images: [
      'https://m.media-amazon.com/images/I/71uG-tVm5fL._UF1000,1000_QL80_.jpg'
    ],
    brand: 'SoilTest',
    availability: [
      { city: 'Delhi, India', inStock: true, quantity: 80, deliveryTime: '2-3 days' },
      { city: 'Hyderabad, India', inStock: true, quantity: 60, deliveryTime: '1-2 days' },
      { city: 'Vijayawada, India', inStock: true, quantity: 40, deliveryTime: '2-4 days' }
    ],
    specifications: {
      'pH Range': '0-14',
      'Accuracy': '±0.1 pH',
      'Temperature Range': '0-50°C',
      'Display': 'LCD'
    },
    ratings: { average: 4.4, count: 89 },
    reviews: [],
    sellerId: 'seller-009',
    sellerName: 'SoilTest Instruments',
    tags: ['testing', 'digital', 'precision'],
    featured: true
  }
];