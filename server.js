require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const crypto = require('crypto');
const path = require('path');
const Product = require('./models/Product');

const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

/* ---------- Simple admin auth (password -> signed, expiring token) ---------- */
const SECRET = process.env.TOKEN_SECRET || 'dev-secret-change-me';
const sign = (payload) =>
  payload + '.' + crypto.createHmac('sha256', SECRET).update(payload).digest('hex');
const verify = (token) => {
  if (!token) return false;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return false;
  const expected = crypto.createHmac('sha256', SECRET).update(payload).digest('hex');
  if (sig.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected)) && Number(payload) > Date.now();
};
const requireAdmin = (req, res, next) =>
  verify((req.headers.authorization || '').replace('Bearer ', ''))
    ? next()
    : res.status(401).json({ error: 'Please sign in again.' });

app.post('/api/admin/login', (req, res) => {
  const expected = process.env.ADMIN_PASSWORD || 'admin123';
  if (req.body.password !== expected) return res.status(401).json({ error: 'Wrong password.' });
  res.json({ token: sign(String(Date.now() + 1000 * 60 * 60 * 8)) }); // 8 hours
});

/* ---------- Helpers ---------- */
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const FIELDS = ['name', 'category', 'brand', 'tagline', 'price', 'rating', 'image', 'gallery',
  'description', 'features', 'specs', 'pros', 'cons', 'tags', 'featured'];
const pickFields = (body) => Object.fromEntries(FIELDS.filter((f) => f in body).map((f) => [f, body[f]]));

/* ---------- Public API ---------- */
app.get('/api/products', async (req, res) => {
  try {
    const { search, category } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (search) {
      const rx = new RegExp(escapeRegex(String(search)), 'i');
      filter.$or = [{ name: rx }, { brand: rx }, { tagline: rx }, { tags: rx }, { category: rx }];
    }
    const products = await Product.find(filter)
      .select('-description -features -specs -pros -cons -gallery')
      .sort({ featured: -1, createdAt: -1 });
    res.json(products);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/categories', async (_req, res) => {
  res.json((await Product.distinct('category')).sort());
});

app.get('/api/products/:key', async (req, res) => {
  try {
    const { key } = req.params;
    const product = mongoose.isValidObjectId(key)
      ? await Product.findById(key)
      : await Product.findOne({ slug: key });
    if (!product) return res.status(404).json({ error: 'Product not found.' });
    const related = await Product.find({ category: product.category, _id: { $ne: product._id } })
      .select('name slug image tagline category price rating brand')
      .limit(4);
    res.json({ product, related });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

/* ---------- Admin API (CRUD) ---------- */
app.post('/api/products', requireAdmin, async (req, res) => {
  try {
    res.status(201).json(await Product.create(pickFields(req.body)));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.put('/api/products/:id', requireAdmin, async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, pickFields(req.body), {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: 'Product not found.' });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.delete('/api/products/:id', requireAdmin, async (req, res) => {
  try {
    const removed = await Product.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Product not found.' });
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

/* ---------- Start ---------- */
const PORT = process.env.PORT || 3000;
mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/product_wiki')
  .then(() => app.listen(PORT, () => console.log(`Product Wiki running at http://localhost:${PORT}`)))
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
