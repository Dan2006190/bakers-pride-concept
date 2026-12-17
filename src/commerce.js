import { cinematicHero } from './cinematic.js';
import { assortment, commercialStory, contactBlock, packingStory } from './public-editorial.js';
import { productById, products, sites } from './data.ts';
import { canOrder, deliveryTimes, earliestDelivery, orderDeadline, priceFor, quote, stock } from './domain.ts';
import { badge, btn, demo, empty, heading, icon, label, link, money, number, quantityUnit, option, safe, searchField } from './ui.js';

export const categories = [...new Set(products.map(product => product.category))];
const categoryLink = name => 'catalog?category=' + encodeURIComponent(name);

function publicLogo() {
  return `<a class="brand" href="#/">
    <img src="./assets/mark-ochre.svg" alt="" width="38" height="38">
    <span>Bakers Pride<small>WEST DIGITAL · Independent concept</small></span>
  </a>`;
}

export function publicShell(view, state, page) {
  const count = state.carts.commerce.length;
  const nav = [['catalog','Catalog'], ['calculator','Pack planner'], ['delivery','Online ordering'], ['contacts','Contact']];
  const links = nav.map(([path, text]) => `<a href="#/${path}" ${page === path ? 'aria-current="page"' : ''}>${text}</a>`).join('');
  return `<div class="public-shell">
    <header class="site-nav"><div class="wide nav-inner">
      ${publicLogo()}
      <nav id="public-menu" class="site-links" aria-label="Main navigation">${links}<a class="mobile-cabinet" href="#/business">B2B portal</a></nav>
      <div class="nav-actions">
        <a class="cabinet" href="#/business">B2B portal</a>
        <a class="cart-button" href="#/cart" aria-label="Cart">${icon('cart', 20)}<span>${count}</span></a>
        <button class="public-burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="public-menu"><span aria-hidden="true"></span></button>
      </div>
    </div></header>
    <main id="content" tabindex="-1">${view}</main>
    ${footer()}
  </div>`;
}

function footer() {
  return `<footer class="footer"><div class="wide footer-inner"><div>${publicLogo()}<p>Wholesale bakery · St. Louis & Illinois</p></div><div><a href="tel:+13145246314">(314) 524-6314</a><a href="mailto:orders@bakerspridestl.com">orders@bakerspridestl.com</a><span>1455 Page Industrial Ct., St. Louis, MO 63132</span></div><div><a href="#/business">Wholesale portal</a><a href="#/control">Control</a><span>Independent commercial concept by WEST DIGITAL.<br>Unaffiliated with Bakers Pride. Sample pricing, pack formats, inventories and workflows are illustrative. Product imagery is from the public bakery catalog.</span><a href="https://www.bakerspridestl.com/" rel="noopener">Official Bakers Pride website ↗</a></div></div></footer>`;
}

export function home() {
  return `${cinematicHero()}
    <section class="facts bakery-facts" aria-label="Published company information"><div class="wide facts-inner">
      <div><strong>300+</strong><span>Bakery products</span></div>
      <div><strong>200+</strong><span>Wholesale customers</span></div>
      <div><strong>100+</strong><span>Daily deliveries</span></div>
      <div><strong>7 days a week</strong><span>Morning delivery</span></div>
    </div></section>
    <div class="cinematic-bridge">${assortment()}</div>
    ${packingStory()}
    ${commercialStory()}
    ${contactBlock()}`;
}

export function catalog(state, filters) {
  return `<section class="wide section catalog-page">
    ${heading('Wholesale bakery selection', 'Bakery catalog', 'Explore selected real products with representative demo order units and prices.', link('business/catalog','Start B2B order','primary','arrow'))}
    <div class="category-strip">${['', ...categories].map(name => `<a class="${name === filters.category ? 'selected' : ''}" href="#/${name ? categoryLink(name) : 'catalog'}">${name || 'All'}</a>`).join('')}</div>
    <form class="filters" data-form="catalog">${searchField('query', filters.query, 'Product name or SKU')}
      ${label('Availability', `<select name="available">${option('', 'All', filters.available)}${option('yes', 'In stock', filters.available)}${option('low', 'Low demo stock', filters.available)}</select>`)}
      ${label('Sort', `<select name="sort">${option('name','By name',filters.sort)}${option('cheap','Price: low to high',filters.sort)}${option('expensive','Price: high to low',filters.sort)}${option('stock','By stock',filters.sort)}</select>`)}
    </form>
    <p class="muted">Selected catalog only. Nutritional information and allergens: <a class="inline-link" href="https://www.bakerspridestl.com/products.aspx">official product pages</a>.</p><div class="catalog-result-bar"><span class="demo"><i></i> Illustrative prices, pack sizes & inventory</span>${btn('Clear filters','clear-catalog','','subtle')}</div>
    <div id="catalog-results">${catalogResults(state, filters)}</div>
  </section>`;
}
export function catalogResults(state, filters) {
  const query = filters.query.trim().toLowerCase();
  const items = products.filter(product => {
    const { available } = stock(state, product.id);
    return (!filters.category || product.category === filters.category) &&
      (!query || `${product.name} ${product.id} ${product.detail}`.toLowerCase().includes(query)) &&
      (!filters.available || (filters.available === 'yes' ? available > 0 : available < product.min));
  });
  const sorters = {
    name: (a, b) => a.name.localeCompare(b.name, 'en'),
    cheap: (a, b) => a.price - b.price, expensive: (a, b) => b.price - a.price,
    stock: (a, b) => stock(state, b.id).available - stock(state, a.id).available
  };
  items.sort(sorters[filters.sort] ?? sorters.name);
  return `<p class="muted result-count">Products found: ${items.length}</p>${items.length ? `<div class="products">${items.map(product => {
    const photo = product.image;
    const available = stock(state, product.id).available;
    const cartQty = state.carts.commerce.find(item => item.id === product.id)?.qty ?? 0;
    return `<article class="product">
      <div class="product-media">${photo ? `<img loading="lazy" src="./assets/categories/${photo}.webp" alt="${safe(product.name)}">` : icon('layers', 46)}</div>
      <div class="product-body"><span class="product-reference">${product.id} / ${product.category}</span><h2>${product.name}</h2><p>${product.detail}</p><small class="muted">Demo order unit: ${product.unit} · ${product.pieces} ${product.pieces === 1 ? 'piece' : 'pieces'}</small>
      ${badge(available ? 'Demo stock ' + quantityUnit(available,product.unit) : 'Out of demo stock', available ? 'good' : 'warn')}
      <div class="price"><strong>${money(product.price)}</strong><span> / ${product.unit}</span></div>
      <form class="product-add" data-form="add" data-id="${product.id}"><input type="number" min="1" max="${Math.max(1, available - cartQty)}" value="1" aria-label="Quantity: ${product.name}" ${available <= cartQty ? 'disabled' : ''}><button class="btn primary" ${available <= cartQty ? 'disabled' : ''}>${icon('cart', 17)}Add to cart</button></form>
      ${cartQty ? `<a class="inline-link" href="#/cart">In cart ${quantityUnit(cartQty,product.unit)}</a>` : ''}
      </div></article>`;
  }).join('')}</div>` : empty('No matching bakery products.')}`;
}

function calcField(name, title, unit, value, step, min = step, max = '') {
  return `<label class="field calc-field"><span>${title}</span>
    <span class="qty-box"><input name="${name}" type="number" inputmode="decimal" step="${step}" min="${min}" ${max ? `max="${max}"` : ''} value="${safe(value)}" aria-label="${title}, ${unit}" required><span aria-hidden="true">${unit}</span></span>
  </label>`;
}

export function calculator(calc, result, error = '') {
  return `<div class="calculator-surface"><section class="wide section calculator-page">
    ${heading('Catering planning','Pack planner','Estimate servings and the number of whole order units needed for an event.',demo)}
    <div class="calc-workspace"><form class="calc-form" data-form="calc">
      <div class="calc-step"><fieldset><legend class="step-title"><span aria-hidden="true">01</span> Bakery product</legend>
        <label class="field"><span>Bakery product</span><select name="id" aria-label="Bakery product" required>
          ${products.map(product => option(product.id, product.name + ' · ' + product.servings + ' servings / ' + product.unit, calc.id)).join('')}
        </select></label>
      </fieldset></div>
      <div class="calc-step"><fieldset><legend class="step-title"><span aria-hidden="true">02</span> Guests & portions</legend>
        <div class="calc-fields">
          ${calcField('guests','Number of guests','guests',calc.guests,'1',1,100000)}
          ${calcField('portions','Servings per guest','servings',calc.portions,'.5','.5',20)}
        </div>
      </fieldset></div>
      <div class="calc-step"><fieldset><legend class="step-title"><span aria-hidden="true">03</span> Extra servings</legend>
        <div class="qty-row"><input type="range" min="0" max="50" step=".1" value="${safe(calc.margin)}" aria-label="Extra servings, percent" aria-describedby="reserve-hint" data-margin-range>
          ${calcField('margin','Allowance','%',calc.margin,'.1',0,50)}</div>
        <p class="calc-hint" id="reserve-hint">Use the slider or enter an allowance from 0 to 50%.</p>
      </fieldset></div>
      <button class="btn secondary">${icon('calc',18)}Calculate</button>
    </form><aside class="calc-result" tabindex="-1" aria-label="Estimate results"><div class="calc-result-body">${calculatorResult(calc.id,result,error)}</div>
    <p class="public-sr-only" role="status" data-calc-status></p></aside></div>
  </section></div>`;
}
export function calculatorResult(id, result, error = '') {
  const product = productById(id);
  return `<p class="eyebrow">Event estimate</p>
    ${error ? `<p class="calc-error">${safe(error)}</p>` : result ? `
      <h2><span class="calc-value" data-metric="quantity">${number(result.qty,0)}</span> <span class="calc-unit">${product.unit}${result.qty === 1 ? '' : product.unit === 'box' ? 'es' : 's'}</span></h2>
      <p class="calc-material">${product.name}</p>
      <dl class="facts-list"><div><dt>Required servings with allowance</dt><dd>${number(result.required,0)}</dd></div>
      <div><dt>Servings supplied</dt><dd>${number(result.servings,0)}</dd></div>
      <div><dt>Individual baked items</dt><dd>${number(result.pieces,0)}</dd></div></dl>
      <div class="calc-cost"><span>Demo wholesale subtotal</span><strong class="calc-value" data-metric="cost">${money(result.cost)}</strong></div>
      <p class="calc-note">Order quantities are rounded up to whole demo units. Confirm actual packaging, pricing and servings with Bakers Pride.</p>
      ${btn('Add estimate to B2B order','calc-add','','primary')}` : `<p class="calc-error">Check guest count and serving quantities.</p>`}`;
}

export function scheduleMessage(date) {
  if (!date) return 'Choose a delivery date.';
  try {
    const cutoff = orderDeadline(date);
    const deadline = new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(cutoff+'T12:00:00Z'));
    return canOrder(date) ? `Order by ${deadline}, before 2 PM Central.` : `Cutoff passed: ${deadline}, 2 PM Central. Choose a later date.`;
  } catch { return 'Choose a valid date.'; }
}

export function cart(state, channel, form, business = false) {
  const lines = state.carts[channel];
  const rates = quote(lines, channel);
  return `<section class="${business ? '' : 'wide section'}">${heading(business ? 'Wholesale order desk' : 'Checkout', business ? 'New order' : 'Cart & delivery', 'Review your items, account information and requested morning delivery.', demo)}
    ${lines.length ? `<div class="split cart-grid"><div class="panel cart-panel">
      <div class="panel-title"><h2>Order items</h2>${link(business ? 'business/catalog' : 'catalog','Browse products','secondary')}</div>
      ${lines.map(line => {
        const product = productById(line.id);
        const available = stock(state, line.id).available;
        return `<div class="cart-row"><div><b>${product.name}</b><span class="muted">${product.id} · ${money(priceFor(line.id, channel))} / ${product.unit} · ${product.pieces} pcs per unit · demo stock ${available}</span></div>
          <form data-form="qty" data-id="${line.id}"><input type="number" value="${line.qty}" min="1" max="${available}" aria-label="Quantity ${product.name}" required><button class="btn secondary">Save</button></form>
          <div class="cart-line-end"><strong>${money(priceFor(line.id, channel) * line.qty)}</strong>${btn(icon('close',17), 'remove', `data-id="${product.id}" aria-label="Remove ${product.name}"`, 'icon-btn')}</div></div>`;
      }).join('')}
    </div><form class="panel form-panel" data-form="checkout"><h2>Account & delivery</h2>
      <input type="hidden" name="method" value="delivery">
      ${label('Account number', `<input name="account" value="${safe(form.account)}" minlength="3" maxlength="40" required>`)}
      ${label('Contact name', `<input name="contactName" value="${safe(form.contactName)}" minlength="2" maxlength="80" required>`)}
      ${label('Phone', `<input type="tel" name="phone" value="${safe(form.phone)}" required>`)}
      ${label('Email', `<input type="email" name="email" value="${safe(form.email)}" required>`)}
      ${business ? label('Customer location', `<select name="site" required>${option('', 'Select location',form.site)}${sites.map(site => option(site.id,site.name,form.site)).join('')}</select>`) : ''}
      ${label('Delivery address', `<input name="address" placeholder="Street, city, state ZIP" value="${safe(form.address)}" minlength="5" maxlength="160" required>`)}
      ${label('Delivery date', `<input type="date" name="date" min="${earliestDelivery()}" value="${safe(form.date)}" required>`)}
      <p id="order-cutoff" class="cutoff-status" role="status">${scheduleMessage(form.date)}</p>
      ${label('Deliver by (Central time)', `<select name="deliveryBy" required>${deliveryTimes.map(time => option(time, Number(time.slice(0,2)) + ':00 AM',form.deliveryBy)).join('')}</select>`)}
      <p class="muted">The bakery plans deliveries by a requested time within its early morning window. Exact arrival is subject to route scheduling.</p>
      ${label('Order notes', `<textarea name="notes" maxlength="400" rows="2" placeholder="Packing preference or delivery instructions">${safe(form.notes)}</textarea>`)}
      <div id="cart-quote">${cartQuote(rates)}</div>
      <button class="btn primary">Save demo order</button><small class="muted">Local demonstration only · no order or email will be sent. Actual delivery minimum, price, and fees must be confirmed with Bakers Pride.</small>
    </form></div>` : `<div class="panel">${empty('Your cart is empty.')}${link(business ? 'business/catalog' : 'catalog', 'Choose baked goods')}</div>`}
  </section>`;
}
export const cartQuote = rates => `<dl class="facts-list"><div><dt>Individual baked items</dt><dd>${number(rates.pieces,0)}</dd></div>
    <div><dt>Delivery minimum & fees</dt><dd>Confirm with office</dd></div><div class="total"><dt>Demo subtotal</dt><dd>${money(rates.cost)}</dd></div></dl>`;

export function information(page) {
  if (page === 'contacts') return `<div class="contact-page"><div class="wide section">
    ${heading('Bakers Pride · St. Louis','Contact the bakery','Wholesale bakery products for the St. Louis and Illinois metro area.')}
  </div>${contactBlock()}<div class="wide estimate-invite"><div><h2>Wholesale accounts</h2></div>
    <div><p>New customers should contact Bakers Pride to open an actual account. Explore the proposed digital experience with a sample account.</p>${link('business','B2B portal','secondary','arrow')}</div></div></div>`;
  return `<div class="delivery-page"><div class="wide section">${heading('Wholesale order desk','Order & delivery rules','Published rules from the Bakers Pride ordering page and FAQ.',demo)}</div>
    <section class="wide delivery-details">
      <article><h2>Order cutoff</h2><p>Place or change orders before 2 PM Central, Monday–Friday, for next morning delivery. Sunday and Monday orders must be placed before the Friday cutoff. Saturday orders also close Friday.</p><p class="cutoff-status">Next available demo delivery: ${earliestDelivery()}</p>${link('business/catalog','Start an order','primary','arrow')}</article>
      <article><h2>Early morning routes</h2><p>Published delivery window is approximately 1–6 AM, every day. The bakery positions the stop on its route to arrive by the requested time.</p></article>
      <article><h2>Accounts & order minimum</h2><p>Actual customers need an account number. The minimum for delivery and all current prices or fees are confirmed through customer service. All demo orders remain local.</p></article>
      <article><h2>Service area</h2><p>Greater St. Louis, Lake St. Louis, St. Charles, St. Peters, Fenton, Arnold, East St. Louis, Belleville and Edwardsville.</p><a class="inline-link" href="https://www.bakerspridestl.com/faq.aspx">Official FAQs ↗</a></article>
      <article><h2>Allergen information</h2><p>Bakers Pride is not a nut-free facility. Check current nutrition labels and individual ingredient information with the bakery.</p><a class="inline-link" href="https://www.bakerspridestl.com/products.aspx">Official product catalog ↗</a></article>
    </section></div>`;
}
