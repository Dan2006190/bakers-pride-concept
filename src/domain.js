import { cells, centralTime, fleet, localDate, productById, products, sites, zoneCapacity, zones } from './data.js';

export const states = {
  new: 'New', reserved: 'Reserved', picking: 'Packing', ready: 'Ready for dispatch',
  transit: 'In transit', complete: 'Completed', cancelled: 'Canceled'
}         ;
                                         
                                              
                                
                                               
                                               
                     
                                                                                                                                                                                    
                                                                                               
                                                                               
                                           
  
                                                                          
                                                                                           
                     
                                                                       
                                                                               
  
                          
                                                                                 
                                                                                                                      
  

const now = () => new Date().toISOString();
export function orderDeadline(date        )         {
  const day = new Date(date + 'T00:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(+day) || day.toISOString().slice(0, 10) !== date) {
    throw new Error('Choose a valid delivery date.');
  }
  day.setUTCDate(day.getUTCDate() - 1);
  while (day.getUTCDay() === 0 || day.getUTCDay() === 6) day.setUTCDate(day.getUTCDate() - 1);
  return day.toISOString().slice(0, 10);
}
export function canOrder(date        , at = new Date())          {
  const cutoff = orderDeadline(date);
  const time = centralTime(at);
  return time.date < cutoff || (time.date === cutoff && time.hour < 14);
}
export function earliestDelivery(at = new Date())         {
  for (let offset = 1; offset <= 7; offset++) {
    const date = localDate(offset, at);
    if (canOrder(date, at)) return date;
  }
  throw new Error('Unable to determine the next delivery date.');
}
export const deliveryTimes = ['01:00','02:00','03:00','04:00','05:00','06:00'];
const holding = (status        ) => ['reserved', 'picking', 'ready'].includes(status);
const assert = (valid         , message        ) => { if (!valid) throw new Error(message); };
const isQty = (qty        ) => Number.isSafeInteger(qty) && qty > 0 && qty <= 1_000_000;
const normalLines = (lines        ) => {
  const groups = new Map                ();
  for (const { id, qty } of lines) {
    productById(id);
    assert(isQty(qty), 'Enter a positive whole quantity.');
    groups.set(id, (groups.get(id) ?? 0) + qty);
  }
  return [...groups].map(([id, qty]) => {
    assert(isQty(qty), 'Quantity exceeds the demo limit.');
    return { id, qty };
  });
};

export function positionStock(state       , id        , cell        ) {
  const physical = state.positions.find(pos => pos.id === id && pos.cell === cell)?.qty ?? 0;
  const reserved = state.orders.filter(order => holding(order.status))
    .flatMap(order => order.allocations).filter(pos => pos.id === id && pos.cell === cell)
    .reduce((sum, pos) => sum + pos.qty, 0);
  return { physical, reserved, available: physical - reserved };
}
export function stock(state       , id        ) {
  return cells.map(cell => positionStock(state, id, cell)).reduce((acc, item) => ({
    physical: acc.physical + item.physical, reserved: acc.reserved + item.reserved,
    available: acc.available + item.available
  }), { physical: 0, reserved: 0, available: 0 });
}
export function priceFor(id        , channel         ) {
  return productById(id).price;
}
export function quote(lines        , channel         ) {
  const cost = Math.round(lines.reduce((sum, line) => sum + line.qty * priceFor(line.id, channel), 0) * 100) / 100;
  const pieces = lines.reduce((sum, line) => sum + line.qty * productById(line.id).pieces, 0);
  // No current delivery minimum or fee is published in the FAQ. Show the product subtotal only.
  return { cost, pieces, freight: 0, total: cost };
}
function record(order       , label        , at = now()) { order.history.push({ label, at }); }

export function setCart(state       , channel         , id        , qty        ) {
  productById(id);
  assert(qty === 0 || isQty(qty), 'Enter a positive whole quantity.');
  assert(qty <= stock(state, id).available, 'Quantity exceeds available demo stock.');
  const cart = state.carts[channel].filter(item => item.id !== id);
  state.carts[channel] = qty ? [...cart, { id, qty }] : cart;
}
export function addCart(state       , channel         , id        , qty        ) {
  assert(isQty(qty), 'Enter a positive whole quantity.');
  setCart(state, channel, id, (state.carts[channel].find(item => item.id === id)?.qty ?? 0) + qty);
}
export function repeatOrder(state       , channel         , order       ) {
  const combined = normalLines([...state.carts[channel], ...order.lines]);
  combined.forEach(line => assert(line.qty <= stock(state, line.id).available, 'Not enough stock to repeat the order.'));
  state.carts[channel] = combined;
}
export function createOrder(state       , input            , created = now(), seed = false) {
  const lines = normalLines(input.lines);
  assert(lines.length && input.method === 'delivery', 'Select at least one delivery item.');
  const cutoff = orderDeadline(input.date);
  assert(seed || canOrder(input.date, new Date(created)), 'Order cutoff has passed (' + cutoff + ', before 2 PM Central). Choose a later date.');
  assert(input.address.trim().length >= 5, 'Enter a delivery address.');
  assert(input.account.trim().length >= 3 && input.contactName.trim().length >= 2 &&
    /^\+?[\d\s().-]{7,20}$/.test(input.phone) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email),
    'Enter an account number, contact name, phone and email.');
  assert(deliveryTimes.includes(input.deliveryBy), 'Choose a requested delivery-by time.');
  assert(!input.site || sites.some(site => site.id === input.site), 'Choose a valid customer location.');
  for (const line of lines) assert(line.qty <= stock(state, line.id).available, 'Insufficient demo stock: ' + productById(line.id).name);
  const { cost, pieces, freight } = quote(lines, input.channel);
  const id = 'BP-' + ++state.sequence;
  const order        = { id, created, date: input.date, address: input.address.trim(), method: 'delivery',
    site: input.site, channel: input.channel, account: input.account.trim(), contactName: input.contactName.trim(),
    phone: input.phone.trim(), email: input.email.trim(), deliveryBy: input.deliveryBy, notes: input.notes.trim(),
    lines: lines.map(line => ({ ...line, price: priceFor(line.id, input.channel) })), cost, pieces, freight,
    status: 'new', truck: '', allocations: [], history: [] };
  record(order, 'Order submitted', created);
  state.orders.unshift(order);
  return order;
}
export function checkout(state       , input                           ) {
  const order = createOrder(state, { ...input, lines: state.carts[input.channel] });
  state.carts[input.channel] = [];
  return order;
}
function reserve(state       , order       ) {
  const allocations             = [];
  for (const line of order.lines) {
    let remaining = line.qty;
    for (const cell of cells) {
      const qty = Math.min(remaining, positionStock(state, line.id, cell).available);
      if (qty > 0) allocations.push({ id: line.id, cell, qty });
      remaining -= qty;
    }
    assert(!remaining, 'Insufficient available stock: ' + productById(line.id).name);
  }
  order.allocations = allocations;
  for (const line of allocations) state.movements.unshift({ ...line, at: now(), reason: 'Reserved', order: order.id });
}
function changePosition(state       , id        , cell        , qty        , reason        , order         ) {
  const position = state.positions.find(pos => pos.id === id && pos.cell === cell);
  if (position) position.qty += qty;
  else state.positions.push({ id, cell, qty });
  if (qty || reason === 'Count') state.movements.unshift({ id, cell, qty, at: now(), reason, order });
}
export function inventory(state       , command        , id        , from        , to        , qty        ) {
  productById(id);
  assert(cells.includes(from) && (command !== 'move' || (cells.includes(to) && to !== from)), 'Check the inventory bins.');
  assert(isQty(qty) || (qty === 0 && ['adjust', 'count'].includes(command)), 'Enter a whole quantity.');
  const current = positionStock(state, id, from);
  switch (command) {
    case 'receive': changePosition(state, id, from, qty, 'Receive'); break;
    case 'move':
      assert(qty <= current.available, 'Only unreserved stock can be transferred.');
      changePosition(state, id, from, -qty, 'Transfer to ' + to);
      changePosition(state, id, to, qty, 'Transfer from ' + from);
      break;
    case 'adjust': case 'count':
      assert(qty >= current.reserved, 'On-hand quantity cannot be below reserved stock.');
      changePosition(state, id, from, qty - current.physical, command === 'count' ? 'Count' : 'Adjust');
      break;
    default: throw new Error('Unknown operation.');
  }
}
function findOrder(state       , id        )        {
  const found = state.orders.find(order => order.id === id);
  if (!found) throw new Error('Order not found.');
  return found;
}
export function routeLoad(state       , id        , date        , exclude         ) {
  return state.orders.filter(order => order.id !== exclude && order.truck === id && order.date === date &&
    ['ready','transit','complete'].includes(order.status)).reduce((sum, order) => sum + order.pieces, 0);
}
export function truckBusy(state       , truckId        , date        , exclude         ) {
  const route = fleet.find(item => item.id === truckId);
  return !!route && routeLoad(state, truckId, date, exclude) >= route.capacity;
}
export function assignTruck(state       , id        , truckId        ) {
  const order = findOrder(state, id);
  const route = fleet.find(item => item.id === truckId);
  assert(order.status === 'ready', 'Route assignment requires a packed order.');
  if (!route) throw new Error('Choose a route.');
  assert(routeLoad(state, truckId, order.date, order.id) + order.pieces <= route.capacity,
    'Order exceeds remaining demo route capacity.');
  if (order.truck !== truckId) {
    order.truck = truckId;
    record(order, 'Assigned to route ' + route.name);
  }
}
export function advance(state       , id        , action        ) {
  const order = findOrder(state, id);
  const expected                         = { reserve: 'new', picking: 'reserved', ready: 'picking', ship: 'ready', complete: 'transit' };
  const next                         = { reserve: 'reserved', picking: 'picking', ready: 'ready', ship: 'transit', complete: 'complete' };
  if (action === 'cancel') {
    assert(['new', 'reserved', 'picking', 'ready'].includes(order.status), 'Cancellation is available before dispatch.');
    for (const line of order.allocations) state.movements.unshift({ ...line, qty: -line.qty, at: now(), reason: 'Reservation released', order: order.id });
    order.status = 'cancelled'; order.truck = '';
    record(order, states.cancelled);
    return order;
  }
  assert(expected[action] === order.status, 'Action unavailable for current status.');
  if (action === 'reserve') reserve(state, order);
  if (action === 'ship') {
    if (order.method === 'delivery') {
      assert(order.truck, 'Assign a route before dispatch.');
      const route = fleet.find(item => item.id === order.truck);
      assert(route && routeLoad(state, order.truck, order.date) <= route.capacity, 'Assigned route capacity exceeded.');
    }
    for (const line of order.allocations) {
      assert(positionStock(state, line.id, line.cell).physical >= line.qty, 'Check on-hand inventory.');
    }
    for (const line of order.allocations) changePosition(state, line.id, line.cell, -line.qty, 'Dispatch', order.id);
  }
  order.status = next[action];
  record(order, states[order.status]);
  return order;
}
export function purchase(state       , id        , qty        ) {
  const product = productById(id);
  assert(isQty(qty), 'Enter a whole production batch quantity.');
  state.purchases.unshift({ id: 'BA-' + ++state.sequence, item: id, qty, cell: product.cell, received: false });
}
export function receivePurchase(state       , id        ) {
  const entry = state.purchases.find(item => item.id === id);
  if (!entry || entry.received) throw new Error('Batch already received or not found.');
  inventory(state, 'receive', entry.item, entry.cell, '', entry.qty);
  entry.received = true;
}

                                                                                 
export function estimate(input          ) {
  const { guests, portions, margin, id } = input;
  assert(Number.isSafeInteger(guests) && guests > 0 && Number.isFinite(portions) && portions > 0 &&
    portions <= 20 && Number.isFinite(margin) && margin >= 0 && margin <= 50, 'Check guest count, portions and allowance.');
  const product = productById(id);
  const required = Math.ceil(guests * portions * (1 + margin / 100) - 1e-9);
  const qty = Math.ceil(required / product.servings);
  assert(isQty(qty), 'Estimate exceeds the demo limit.');
  return { qty, required, servings: qty * product.servings, pieces: qty * product.pieces,
    cost: Math.round(qty * priceFor(id, 'business') * 100) / 100 };
}

export function metrics(state       ) {
  const start = localDate(-29);
  const orders = state.orders.filter(order => order.created.slice(0, 10) >= start && order.status !== 'cancelled');
  const active = state.orders.filter(order => !['cancelled', 'complete'].includes(order.status));
  const shipped = orders.filter(order => ['transit', 'complete'].includes(order.status));
  const balances = products.map(product => ({ product, ...stock(state, product.id) }));
  const inventoryValue = balances.reduce((sum, item) => sum + item.physical * item.product.cost, 0);
  const shippedCost = shipped.flatMap(order => order.lines).reduce((sum, line) => sum + line.qty * productById(line.id).cost, 0);
  const low = balances.filter(item => item.available < item.product.min);
  const stagnant = balances.filter(item => item.physical > 0 && !shipped.some(order => order.lines.some(line => line.id === item.product.id)));
  const capacity = zones.reduce((sum, zone) => sum + zoneCapacity(zone), 0);
  const physicalPieces = balances.reduce((sum, item) => sum + item.physical * item.product.pieces, 0);
  return { orders, active, shipped, balances, low, stagnant, inventoryValue,
    orderValue: orders.reduce((sum, order) => sum + order.cost, 0),
    revenue: shipped.reduce((sum, order) => sum + order.cost + order.freight, 0),
    turnover: inventoryValue ? shippedCost / inventoryValue : 0, load: physicalPieces / capacity,
    deliveries: active.filter(order => order.method === 'delivery' && order.status === 'transit').length };
}

export function seed()        {
  const state        = { version: 1, sequence: 1040, positions: products.map(product => ({ id: product.id, cell: product.cell, qty: product.initial })),
    orders: [], movements: [], purchases: [], carts: { commerce: [], business: [] } };
  const samples = [
    { delta: -24, item: 'DON-GLZ', qty: 16, phase: 'complete' },
    { delta: -19, item: 'BAG-PLN', qty: 12, phase: 'complete' },
    { delta: -16, item: 'CRO-PLN', qty: 10, phase: 'complete' },
    { delta: -12, item: 'COO-CHC', qty: 12, phase: 'complete' },
    { delta: -8, item: 'CAK-GOO', qty: 9, phase: 'complete' },
    { delta: -3, item: 'DON-GLZ', qty: 8, phase: 'transit' },
    { delta: -2, item: 'BAG-PLN', qty: 7, phase: 'ready' },
    { delta: -1, item: 'CRO-PLN', qty: 10, phase: 'picking' },
    { delta: 0, item: 'DON-OLD', qty: 9, phase: 'reserved' },
    { delta: 0, item: 'MUF-LEM', qty: 10, phase: 'new' }
  ];
  samples.forEach((entry, index) => {
    const site = sites[index % sites.length];
    const day = localDate(entry.delta);
    const order = createOrder(state, { channel: 'business', lines: [{ id: entry.item, qty: entry.qty }], method: 'delivery',
      date: localDate(entry.delta + 2), address: site.address, site: site.id, account: site.account, contactName: 'Demo Buyer', phone: '314-555-0100', email: 'buyer@example.invalid', deliveryBy: '05:00', notes: '' }, day + 'T09:00:00.000Z', true);
    for (const action of ['reserve', 'picking', 'ready', 'ship', 'complete']) {
      if (order.status === entry.phase) break;
      if (action === 'ship') assignTruck(state, order.id, fleet[index % fleet.length].id);
      advance(state, order.id, action);
    }
    order.history.forEach((event, step) => { event.at = day + `T${String(9 + step).padStart(2, '0')}:00:00.000Z`; });
    state.movements.filter(event => event.order === order.id).forEach(event => { event.at = day + 'T10:00:00.000Z'; });
  });
  return state;
}
