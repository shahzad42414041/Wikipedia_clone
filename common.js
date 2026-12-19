// Shared helpers used by every page
const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const money = (n) => (n > 0 ? '$' + Number(n).toLocaleString() : 'Price not listed');

const PLACEHOLDER =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="#E6E9EF"/><text x="50%" y="50%" fill="#8A94A6" font-family="sans-serif" font-size="20" text-anchor="middle">No image</text></svg>'
  );

const img = (src, alt, cls = '') =>
  `<img src="${esc(src || PLACEHOLDER)}" alt="${esc(alt)}" class="${cls}" loading="lazy" onerror="this.onerror=null;this.src='${PLACEHOLDER}'">`;

const stars = (r) =>
  r > 0 ? `<span class="text-amber-700 font-medium" title="${r} out of 5">★ ${Number(r).toFixed(1)}</span>` : '';

const productCard = (p) => `
  <a href="/product.html?slug=${encodeURIComponent(p.slug)}"
     class="group block bg-white border border-line rounded-md overflow-hidden hover:border-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-link">
    <div class="aspect-[4/3] bg-slate-100 overflow-hidden">${img(p.image, p.name, 'w-full h-full object-cover')}</div>
    <div class="p-4">
      <div class="flex items-center justify-between text-sm text-muted">
        <span>${esc(p.category)}</span>${stars(p.rating)}
      </div>
      <h3 class="font-serif text-xl mt-1 text-link group-hover:underline">${esc(p.name)}</h3>
      <p class="text-sm text-ink/80 mt-1 line-clamp-2">${esc(p.tagline)}</p>
      <p class="text-sm mt-3 font-medium">${money(p.price)}</p>
    </div>
  </a>`;

const tailwindConfig = {
  theme: {
    extend: {
      colors: { ink: '#1B2433', link: '#1F4FD8', line: '#D5D9E0', muted: '#5F6B7E', sheet: '#F5F6F8', infobox: '#EEF1F6' },
      fontFamily: { serif: ['"Source Serif 4"', 'Georgia', 'serif'], sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'] },
    },
  },
};

const siteHeader = (active = '') => `
  <header class="bg-white border-b border-line">
    <div class="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
      <a href="/" class="font-serif text-2xl font-semibold tracking-tight">Product<span class="text-link">Wiki</span></a>
      <nav class="flex gap-5 text-sm">
        <a href="/" class="${active === 'home' ? 'font-semibold' : 'text-muted hover:text-ink'}">Browse</a>
        <a href="/admin.html" class="${active === 'admin' ? 'font-semibold' : 'text-muted hover:text-ink'}">Admin</a>
      </nav>
    </div>
  </header>`;
