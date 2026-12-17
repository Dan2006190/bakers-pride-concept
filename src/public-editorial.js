import { products } from './data.ts';
import { icon, link } from './ui.js';

const groups = ['Donuts','Bagels','Croissants','Muffins','Cookies','Coffee cakes','Danish','Petite pastries'];
const materials = groups.map(category => {
  const product = products.find(item => item.category === category);
  return { name: category, category, file: product.image, text: product.name + ' · Explore bakery selection' };
});

export const masked = lines => `<span class="reveal-title" data-reveal><span class="public-sr-only">${lines.join(' ')}</span>${lines.map((line, row) =>
  `<span class="reveal-line" aria-hidden="true">${line.split(' ').map((word, col) =>
    `<span class="reveal-word" style="--delay:${row * 85 + col * 46}ms">${word}</span>`).join(' ')}</span>`).join('')}</span>`;

const materialImage = item => `./assets/categories/${item.file}.webp`;
const materialLink = item => link('catalog?category=' + encodeURIComponent(item.category),'Browse products','secondary','arrow');

export function assortment() {
  const first = materials[0];
  return `<section class="wide assortment" aria-label="Bakery assortment">
    <header class="editorial-head"><div><p class="eyebrow">The bakery selection</p><h2>${masked(['Made for your menu.'])}</h2></div>
      ${link('catalog','Browse full demo catalog','secondary','arrow')}</header>
    <div class="assortment-grid">
      <div class="material-index" role="group" aria-label="Select bakery category">
        ${materials.map((item, i) => `<button type="button" data-material="${i}" aria-pressed="${i === 0}">${item.name}${icon('arrow',18)}</button>`).join('')}
      </div>
      <figure class="material-figure">
        <div class="material-stage bakery-product-stage">
          <img src="${materialImage(first)}" width="960" height="720" loading="lazy" alt="" class="is-current">
          <img width="960" height="720" alt="">
        </div>
        <figcaption class="material-caption"><div aria-live="polite"><h3>${first.name}</h3><p>${first.text}</p></div><div class="material-link">${materialLink(first)}</div></figcaption>
      </figure>
    </div>
  </section>`;
}

export function packingStory() {
  return `<section class="packing-story" aria-labelledby="packing-heading">
    <div class="wide packing-grid"><div>
      <p class="eyebrow">Your next order</p>
      <h2 id="packing-heading">${masked(['From menu', 'to morning.'])}</h2>
      <p>Build a digital order without uploading an Excel form. Use your sample account and delivery details, repeat favorites, and follow fulfillment.</p>
    </div><ol class="packing-steps" data-reveal>
      ${[['Select products','Browse bakery favorites and add pieces, packs or boxes.'],['Submit by the cutoff','Request delivery before 2 PM Central on the applicable weekday.'],['Packed & delivered','Follow confirmation, packing, route dispatch and delivery in the demo.']].map(([title,text], i) =>
        `<li class="sequence-item" style="--delay:${i * 105}ms"><strong>${title}</strong><p>${text}</p></li>`).join('')}
    </ol></div>
  </section>`;
}

export function commercialStory() {
  return `<section class="commercial-story" aria-label="Plan and order">
    <div class="wide commercial-grid">
      <article class="commercial-calc" data-arrive><p class="eyebrow">Catering planning</p><h2>Plan your quantities.</h2><p>Calculate servings and order complete packs or boxes for your next gathering.</p>${link('calculator','Open pack planner','primary','calc')}</article>
      <article class="commercial-business" data-arrive><p class="eyebrow">Wholesale accounts</p><h2>Order again in seconds.</h2><p>Turn yesterday’s order into tomorrow’s draft. Track deliveries across customer locations from one portal.</p>${link('business','Open B2B portal','secondary','arrow')}</article>
    </div>
  </section>`;
}

export function contactBlock() {
  return `<section class="contact-band" aria-label="Contact Bakers Pride"><div class="wide contact-grid">
    <div><p class="eyebrow">Wholesale since 1991</p><h2>${masked(['Let’s bake','your next order.'])}</h2>
      <p>For an actual bakery account, current product availability, nutrition information and delivery terms, contact Bakers Pride directly.</p></div>
    <address><p>${icon('pin',20)} 1455 Page Industrial Ct., St. Louis, MO 63132</p>
      <a href="tel:+13145246314">(314) 524-6314</a>
      <a class="contact-email" href="mailto:orders@bakerspridestl.com">orders@bakerspridestl.com</a>
      <a class="inline-link" href="https://www.bakerspridestl.com/">Official website ↗</a>
    </address></div></section>`;
}

function connectMaterials(root, signal) {
  const index = root.querySelector('.material-index');
  if (!index) return;
  const gallery = index.closest('.assortment');
  const images = [...gallery.querySelectorAll('.material-stage img')];
  let selected = 0, active = 0, revision = 0;
  index.addEventListener('click', async event => {
    const button = event.target.closest('[data-material]');
    if (!button) return;
    const next = Number(button.dataset.material), requested = ++revision;
    if (selected === next) return;
    const item = materials[next], layer = 1-active, image = images[layer];
    image.src = materialImage(item);
    try { await image.decode(); } catch { return; }
    if (signal.aborted || requested !== revision) return;
    images[active].classList.remove('is-current'); image.classList.add('is-current'); active = layer;
    index.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed','false');
    button.setAttribute('aria-pressed','true');
    gallery.querySelector('.material-caption h3').textContent = item.name;
    gallery.querySelector('.material-caption p').textContent = item.text;
    gallery.querySelector('.material-link').innerHTML = materialLink(item);
    selected = next;
  }, { signal });
}
export function connectPublic() {
  const root = document.querySelector('.public-shell');
  if (!root) return () => {};
  const events = new AbortController(), { signal } = events;
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-revealed'); reveal.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  for (const target of root.querySelectorAll('[data-reveal], [data-arrive]')) {
    target.classList.add('motion-target'); reveal.observe(target);
  }
  const nav = root.querySelector('.site-nav');
  const updateHeader = () => nav.classList.toggle('is-scrolled', scrollY > 40);
  addEventListener('scroll', updateHeader, { passive: true, signal }); updateHeader();
  const menu = root.querySelector('#public-menu'), burger = root.querySelector('.public-burger');
  const setMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')), { signal });
  document.addEventListener('click', event => { if (!nav.contains(event.target)) setMenu(false); }, { signal });
  nav.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } }, { signal });
  connectMaterials(root, signal);
  return () => { events.abort(); reveal.disconnect(); };
}

