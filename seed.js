// Run once: npm run seed   (adds sample products so the site isn't empty)
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const samples = [
  {
    name: 'Aurora X1 Laptop', category: 'Laptops', brand: 'Aurora', price: 1299, rating: 4.6, featured: true,
    tagline: 'A light 14-inch laptop built for long workdays.',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900',
    gallery: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900', 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=900'],
    description: 'The Aurora X1 is a 14-inch ultraportable aimed at people who work away from a desk.\n\nIt weighs 1.2 kg, charges to 80% in 45 minutes and keeps its fans silent during everyday tasks.',
    features: ['18-hour battery life', 'OLED 2.8K display', 'Fingerprint power button', 'Backlit keyboard'],
    specs: [{ key: 'Processor', value: '8-core, 3.8 GHz' }, { key: 'Memory', value: '16 GB' }, { key: 'Storage', value: '512 GB SSD' }, { key: 'Weight', value: '1.2 kg' }],
    pros: ['Very light', 'Excellent screen', 'Quiet'], cons: ['Only two USB-C ports', 'Memory is soldered'], tags: ['ultrabook', 'work', 'portable'],
  },
  {
    name: 'Pulse Pro Headphones', category: 'Audio', brand: 'Pulse', price: 249, rating: 4.4, featured: true,
    tagline: 'Noise-cancelling headphones with 40-hour playback.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900',
    gallery: ['https://images.unsplash.com/photo-1583394838336-acd977736f90?w=900'],
    description: 'Pulse Pro over-ear headphones combine adaptive noise cancelling with a warm, balanced sound.\n\nThey fold flat and come with a hard case.',
    features: ['Adaptive noise cancelling', 'Multipoint Bluetooth', '40-hour battery', 'USB-C fast charge'],
    specs: [{ key: 'Driver', value: '40 mm' }, { key: 'Battery', value: '40 hours' }, { key: 'Bluetooth', value: '5.3' }],
    pros: ['Comfortable for hours', 'Strong noise cancelling'], cons: ['No water resistance'], tags: ['wireless', 'anc'],
  },
  {
    name: 'Lumen Smart Watch', category: 'Wearables', brand: 'Lumen', price: 329, rating: 4.2,
    tagline: 'Fitness and sleep tracking with a week of battery.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900', gallery: [],
    description: 'Lumen tracks workouts, heart rate and sleep, and shows phone notifications on a bright always-on display.',
    features: ['GPS built in', 'Heart-rate and SpO2 sensors', '50 m water resistance'],
    specs: [{ key: 'Display', value: '1.4" AMOLED' }, { key: 'Battery', value: '7 days' }],
    pros: ['Long battery life'], cons: ['Third-party apps are limited'], tags: ['fitness', 'sleep'],
  },
  {
    name: 'Brew One Coffee Maker', category: 'Home', brand: 'Brew', price: 89, rating: 4.0,
    tagline: 'Programmable drip coffee maker for 10 cups.',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=900', gallery: [],
    description: 'Brew One makes up to 10 cups and can be scheduled to start before you wake up.',
    features: ['24-hour timer', 'Reusable filter', 'Keep-warm plate'],
    specs: [{ key: 'Capacity', value: '1.25 L' }, { key: 'Power', value: '1000 W' }],
    pros: ['Simple to use'], cons: ['Plastic carafe lid'], tags: ['kitchen', 'coffee'],
  },
];

(async () => {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/product_wiki');
  await Product.deleteMany({});
  for (const s of samples) await Product.create(s);
  console.log(`Seeded ${samples.length} products.`);
  process.exit(0);
})();
