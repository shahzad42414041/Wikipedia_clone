const mongoose = require('mongoose');

const slugify = (s) =>
  String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    slug: { type: String, unique: true, index: true },
    category: { type: String, required: true, trim: true },
    brand: { type: String, trim: true, default: '' },
    tagline: { type: String, trim: true, default: '', maxlength: 200 },
    price: { type: Number, min: 0, default: 0 },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    image: { type: String, trim: true, default: '' },
    gallery: [{ type: String, trim: true }],
    description: { type: String, default: '' }, // overview, paragraphs separated by blank lines
    features: [{ type: String, trim: true }],
    specs: [{ _id: false, key: String, value: String }],
    pros: [{ type: String, trim: true }],
    cons: [{ type: String, trim: true }],
    tags: [{ type: String, trim: true }],
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Create a unique, readable URL slug when a product is first saved
productSchema.pre('validate', async function (next) {
  if (this.slug || !this.name) return next();
  const base = slugify(this.name) || 'product';
  let slug = base;
  while (await mongoose.models.Product.exists({ slug })) {
    slug = `${base}-${Math.random().toString(36).slice(2, 6)}`;
  }
  this.slug = slug;
  next();
});

module.exports = mongoose.model('Product', productSchema);
