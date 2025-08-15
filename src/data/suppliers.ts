export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  image: string;
}

export interface Supplier {
  id: string;
  name: string;
  location: string;
  rating: number;
  response: string;
  image: string;
  bannerImage: string;
  description: string;
  products: Product[];
}

export const suppliers: Supplier[] = [
  {
    id: '1',
    name: 'Fresh Farms Co-op',
    location: 'Fresno, CA',
    rating: 4.9,
    response: '3 hours',
    image: 'https://images.pexels.com/photos/2255935/pexels-photo-2255935.jpeg?auto=compress&cs=tinysrgb&w=400',
    bannerImage: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    description: 'A collective of local organic farms providing the freshest seasonal produce. We are committed to sustainable agriculture and delivering high-quality ingredients to our partners.',
    products: [
      { id: 'p1', name: 'Organic Tomatoes', category: 'Vegetables', price: 2.50, unit: 'kg', image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=400' },
      { id: 'p2', name: 'Sweet Corn', category: 'Vegetables', price: 0.50, unit: 'ear', image: 'https://images.pexels.com/photos/1400172/pexels-photo-1400172.jpeg?auto=compress&cs=tinysrgb&w=400' },
      { id: 'p3', name: 'Avocados', category: 'Fruits', price: 1.75, unit: 'piece', image: 'https://images.pexels.com/photos/557659/pexels-photo-557659.jpeg?auto=compress&cs=tinysrgb&w=400' },
    ],
  },
  {
    id: '2',
    name: 'Artisan Bakers Guild',
    location: 'Brooklyn, NY',
    rating: 4.8,
    response: '5 hours',
    image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400',
    bannerImage: 'https://images.pexels.com/photos/896345/pexels-photo-896345.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    description: 'Master bakers specializing in traditional sourdough and European-style breads. All our products are handcrafted daily using premium, locally-sourced flour.',
    products: [
      { id: 'p4', name: 'Sourdough Loaf', category: 'Breads', price: 5.00, unit: 'loaf', image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400' },
      { id: 'p5', name: 'Croissants', category: 'Pastries', price: 2.75, unit: 'piece', image: 'https://images.pexels.com/photos/2693447/pexels-photo-2693447.jpeg?auto=compress&cs=tinysrgb&w=400' },
      { id: 'p6', name: 'Baguette', category: 'Breads', price: 3.50, unit: 'loaf', image: 'https://images.pexels.com/photos/1387070/pexels-photo-1387070.jpeg?auto=compress&cs=tinysrgb&w=400' },
    ],
  },
  {
    id: '3',
    name: 'Coastal Seafoods',
    location: 'Seattle, WA',
    rating: 4.7,
    response: '2 hours',
    image: 'https://images.pexels.com/photos/1483789/pexels-photo-1483789.jpeg?auto=compress&cs=tinysrgb&w=400',
    bannerImage: 'https://images.pexels.com/photos/395161/pexels-photo-395161.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    description: 'Your trusted source for sustainably-sourced, wild-caught seafood from the Pacific Northwest. We guarantee freshness from our docks to your kitchen.',
    products: [
      { id: 'p7', name: 'Fresh Salmon Fillets', category: 'Fish', price: 18.00, unit: 'kg', image: 'https://images.pexels.com/photos/8403006/pexels-photo-8403006.jpeg?auto=compress&cs=tinysrgb&w=400' },
      { id: 'p8', name: 'Oysters', category: 'Shellfish', price: 2.00, unit: 'each', image: 'https://images.pexels.com/photos/4051222/pexels-photo-4051222.jpeg?auto=compress&cs=tinysrgb&w=400' },
      { id: 'p9', name: 'Dungeness Crab', category: 'Shellfish', price: 25.00, unit: 'kg', image: 'https://images.pexels.com/photos/1639565/pexels-photo-1639565.jpeg?auto=compress&cs=tinysrgb&w=400' },
    ],
  },
];
