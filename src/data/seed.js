import { convertLegacyUsdToInr } from '../utils/currency'

export const menuExpansionCategories = ['Burgers', 'Pasta', 'Maggi']
export const categories = ['Espresso', 'Cappuccino', 'Latte', 'Americano', 'Mocha', 'Cold Coffee', 'Iced Coffee', 'Frappuccino', 'Tea', 'Snacks', 'Desserts', ...menuExpansionCategories]

const image = (id) => id
const inr = convertLegacyUsdToInr

export const menuExpansionProducts = [
  { id: 'p-13', name: 'The Willow Street Burger', category: 'Burgers', description: 'Crispy-edged smashed patty, aged cheddar, house pickles, and our slow-made sauce.', price: inr(12.5), rating: 4.9, popular: 96, image: image('photo-1568901346375-23c9450c58cd'), available: true, featured: false },
  { id: 'p-14', name: 'Creamy Pesto Pasta', category: 'Pasta', description: 'Silky basil pesto, parmesan, toasted pine nuts, and a little lemon.', price: inr(13.5), rating: 4.8, popular: 93, image: image('photo-1473093295043-cdd812d0e601'), available: true, featured: false },
  { id: 'p-15', name: 'Chili Cheese Maggi', category: 'Maggi', description: 'A comfort-food classic with melty cheese, scallions, and a gentle chili kick.', price: inr(7.5), rating: 4.8, popular: 91, image: image('photo-1569718212165-3a8278d5f624'), available: true, featured: false },
  { id: 'p-16', name: 'Masala Chai', category: 'Tea', description: 'Black tea simmered with ginger, cardamom, cinnamon, and steamed milk.', price: inr(4.75), rating: 4.9, popular: 90, image: image('photo-1544787219-7f47ccb76574'), available: true, featured: false },
  { id: 'p-17', name: 'Crispy Truffle Fries', category: 'Snacks', description: 'Golden fries tossed with parmesan, herbs, and a touch of truffle oil.', price: inr(6.5), rating: 4.7, popular: 86, image: image('photo-1573080496219-bb080dd4f877'), available: true, featured: false },
]

export const starterProducts = [
  { id: 'p-1', name: 'Velvet Flat White', category: 'Latte', description: 'Double ristretto, silky steamed milk, and a whisper of cocoa.', price: inr(5.5), rating: 4.9, popular: 98, image: image('photo-1461023058943-07fcbe16d735'), available: true, featured: true },
  { id: 'p-2', name: 'House Cappuccino', category: 'Cappuccino', description: 'A beautifully balanced shot beneath cloud-soft milk foam.', price: inr(4.75), rating: 4.8, popular: 94, image: image('photo-1570968915860-54d5c301fa9f'), available: true, featured: true },
  { id: 'p-3', name: 'Honey Oat Latte', category: 'Latte', description: 'Our signature espresso with oat milk and local wildflower honey.', price: inr(6.25), rating: 4.9, popular: 97, image: image('photo-1461023058943-07fcbe16d735'), available: true, featured: true },
  { id: 'p-4', name: 'Midnight Mocha', category: 'Mocha', description: 'Dark chocolate, rich espresso, and a little sea salt.', price: inr(6.5), rating: 4.8, popular: 89, image: image('photo-1570968915860-54d5c301fa9f'), available: true, featured: true },
  { id: 'p-5', name: 'Slow Bar Americano', category: 'Americano', description: 'A clean, generous cup made with our rotating single origin.', price: inr(4.25), rating: 4.7, popular: 77, image: image('photo-1510707577719-ae7c14805e3a'), available: true, featured: false },
  { id: 'p-6', name: 'Shakerato', category: 'Iced Coffee', description: 'Fresh espresso shaken over ice until bright and beautifully foamy.', price: inr(5.75), rating: 4.9, popular: 92, image: image('photo-1461023058943-07fcbe16d735'), available: true, featured: true },
  { id: 'p-7', name: 'Brown Sugar Cold Brew', category: 'Cold Coffee', description: 'Eighteen-hour steep, brown sugar cream, and plenty of ice.', price: inr(6.5), rating: 4.8, popular: 90, image: image('photo-1517701604599-bb29b565090c'), available: true, featured: false },
  { id: 'p-8', name: 'Vanilla Bean Frappe', category: 'Frappuccino', description: 'Real vanilla, espresso, and a cool, velvety finish.', price: inr(6.75), rating: 4.6, popular: 82, image: image('photo-1517701604599-bb29b565090c'), available: true, featured: false },
  { id: 'p-9', name: 'Jasmine Green Tea', category: 'Tea', description: 'Delicate whole-leaf green tea scented with jasmine blossoms.', price: inr(4.5), rating: 4.8, popular: 72, image: image('photo-1544787219-7f47ccb76574'), available: true, featured: false },
  { id: 'p-10', name: 'Butter Croissant', category: 'Snacks', description: 'Laminated by hand each morning, crisp outside and tender within.', price: inr(4), rating: 4.7, popular: 85, image: image('photo-1509440159596-0249088772ff'), available: true, featured: false },
  { id: 'p-11', name: 'Chocolate Cloud Cake', category: 'Desserts', description: 'A dark chocolate torte finished with barely-sweet cream.', price: inr(7), rating: 4.9, popular: 93, image: image('photo-1578985545062-69928b1d9587'), available: true, featured: false },
  { id: 'p-12', name: 'Double Shot Espresso', category: 'Espresso', description: 'Our seasonal house blend: caramel, toasted almond, and plum.', price: inr(3.75), rating: 4.9, popular: 91, image: image('photo-1510707577719-ae7c14805e3a'), available: true, featured: false },
  ...menuExpansionProducts,
]

export const starterOffers = [
  { id: 'o-1', title: 'Your first cup is on us', description: 'Take 15% off your first order with a little welcome from our baristas.', code: 'FIRSTSIP', discount: 15, active: true },
  { id: 'o-2', title: 'A little something for two', description: 'Buy one handcrafted drink and enjoy a second on us, every Tuesday.', code: 'TUESDAYTWO', discount: 100, type: 'bogo', active: true },
  { id: 'o-3', title: 'Slow mornings, sweeter', description: 'A pastry and any small coffee for one lovely morning price.', code: 'SLOWMORN', discount: 20, active: true },
]

export const starterReviews = [
  { id: 'r-1', name: 'Maya R.', text: 'The kind of coffee that makes you slow down and stay a little longer.', rating: 5, approved: true },
  { id: 'r-2', name: 'Daniel K.', text: 'Beautifully made coffee, lovely people, and the best croissant in the neighborhood.', rating: 5, approved: true },
  { id: 'r-3', name: 'Amara S.', text: 'My favorite little corner of the city. The honey oat latte is a must.', rating: 5, approved: true },
]

export const starterSettings = {
  shopName: 'Brew & Bean', phone: '+1 (212) 555-0148', email: 'hello@brewandbean.cafe',
  address: '28 Willow Street, Brooklyn, NY 11201', hours: 'Mon–Fri 7am–7pm · Sat–Sun 8am–6pm',
  instagram: 'https://instagram.com', facebook: 'https://facebook.com', logo: '',
}

export const photoUrl = (id, width = 900) => {
  if (typeof id === 'string' && /^(https?:|data:)/.test(id)) return id
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
}
