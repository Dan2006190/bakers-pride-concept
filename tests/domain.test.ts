import assert from 'node:assert/strict';
import test from 'node:test';
import { localDate } from '../src/data.ts';
import { addCart, advance, assignTruck, canOrder, checkout, createOrder, earliestDelivery, estimate, inventory, metrics, orderDeadline, positionStock, purchase, quote, receivePurchase, repeatOrder, routeLoad, seed, stock, type State } from '../src/domain.ts';
import { localRepository, mutate } from '../src/store.ts';

const info = { method:'delivery' as const, address:'Downtown St. Louis, MO demo', site:'object-1', account:'BP-DEMO-001',
  contactName:'Demo Buyer', phone:'314-555-0100', email:'buyer@example.invalid', deliveryBy:'05:00', notes:'' };
function order(state: State, id = 'DON-GLZ', qty = 4, date = earliestDelivery()) {
  return createOrder(state,{ channel:'business', lines:[{ id, qty }], ...info, date });
}
function prepare(state: State, id: string) {
  for (const action of ['reserve','picking','ready']) advance(state,id,action);
}

test('published Central-time cutoffs include Friday for Saturday, Sunday and Monday', () => {
  for(const day of ['2026-12-19','2026-12-20','2026-12-21']) {
    assert.equal(orderDeadline(day),'2026-12-18');
    assert.equal(canOrder(day,new Date('2026-12-18T19:59:59Z')),true);
    assert.equal(canOrder(day,new Date('2026-12-18T20:00:00Z')),false);
  }
  assert.equal(earliestDelivery(new Date('2026-12-18T19:59:59Z')),'2026-12-19');
  assert.equal(earliestDelivery(new Date('2026-12-18T20:00:00Z')),'2026-12-22');
  assert.equal(earliestDelivery(new Date('2026-12-20T12:00:00Z')),'2026-12-22');
  assert.equal(earliestDelivery(new Date('2026-12-21T19:59:59Z')),'2026-12-22');
  assert.equal(earliestDelivery(new Date('2026-12-21T20:00:00Z')),'2026-12-23');
  assert.equal(canOrder('2026-07-04',new Date('2026-07-03T18:59:59Z')),true);
  assert.equal(canOrder('2026-07-04',new Date('2026-07-03T19:00:00Z')),false);
  assert.throws(()=>orderDeadline('2026-02-30'),/valid delivery date/);
});

test('late online order and missing customer account are rejected', () => {
  const state = seed(), input = { ...info, channel:'business' as const, date:'2026-12-21', lines:[{id:'DON-GLZ',qty:1}] };
  assert.throws(()=>createOrder(state,input,'2026-12-18T20:00:00Z'),/cutoff has passed/);
  assert.throws(()=>createOrder(state,{...input,account:''},'2026-12-18T19:00:00Z'),/account number/);
  assert.throws(()=>createOrder(state,{...input,deliveryBy:'08:00'},'2026-12-18T19:00:00Z'),/delivery-by/);
  const next=createOrder(state,input,'2026-12-18T19:00:00Z');
  assert.equal(next.pieces,12);
  assert.equal(next.cost,14.4);
});

test('order reserves units, dispatches exactly once and updates metrics', () => {
  const state = seed(), id = 'DON-GLZ', initial = stock(state,id), previous = metrics(state);
  addCart(state,'business',id,4);
  const next=checkout(state,{...info,channel:'business',date:earliestDelivery()});
  assert.equal(state.carts.business.length,0);
  assert.equal(next.pieces,48);
  prepare(state,next.id);
  assert.deepEqual(next.allocations,[{id,cell:'C-01',qty:4}]);
  assert.equal(stock(state,id).reserved,initial.reserved+4);
  assert.throws(()=>advance(state,next.id,'ship'),/Assign a route/);
  assignTruck(state,next.id,'R-01');
  advance(state,next.id,'ship');
  assert.equal(next.status,'transit');
  assert.equal(stock(state,id).physical,initial.physical-4);
  assert.equal(stock(state,id).reserved,initial.reserved);
  assert.throws(()=>advance(state,next.id,'ship'),/unavailable/);
  assert.equal(metrics(state).revenue,previous.revenue+next.cost);
  advance(state,next.id,'complete');
  assert.equal(next.status,'complete');
});

test('repeat order creates a new cart without changing the original', () => {
  const state=seed(), next=order(state);
  repeatOrder(state,'business',next);
  assert.deepEqual(state.carts.business,[{id:'DON-GLZ',qty:4}]);
  const repeat=checkout(state,{...info,channel:'business',date:earliestDelivery()});
  assert.notEqual(next.id,repeat.id);
  assert.deepEqual(repeat.lines,next.lines);
  assert.equal(state.carts.business.length,0);
});

test('cancel releases packing reservations and route assignment', () => {
  const state=seed(), initial=stock(state,'DON-GLZ'), next=order(state);
  prepare(state,next.id);
  assignTruck(state,next.id,'R-02');
  advance(state,next.id,'cancel');
  assert.equal(next.status,'cancelled');
  assert.equal(next.truck,'');
  assert.deepEqual(stock(state,'DON-GLZ'),initial);
  assert.throws(()=>advance(state,next.id,'cancel'),/Cancellation/);
});

test('late stock shortage blocks the entire reservation', () => {
  const state=seed(), id='STO-CHE', qty=stock(state,id).available;
  const next=order(state,id,qty);
  advance(state,order(state,id,qty).id,'reserve');
  assert.throws(()=>advance(state,next.id,'reserve'),/Insufficient/);
  assert.equal(next.status,'new');
  assert.equal(next.allocations.length,0);
});

test('multi-stop routes share daily capacity across orders and reject overloading', () => {
  const state=seed(), date=earliestDelivery();
  const a=order(state,'COO-CHC',60,date); prepare(state,a.id); assignTruck(state,a.id,'R-04');
  const b=order(state,'CRO-PLN',60,date); prepare(state,b.id); assignTruck(state,b.id,'R-04');
  assert.equal(routeLoad(state,'R-04',date),2160);
  const c=order(state,'DON-GLZ',25,date); prepare(state,c.id);
  assert.throws(()=>assignTruck(state,c.id,'R-04'),/capacity/);
  assignTruck(state,c.id,'R-03');
  advance(state,a.id,'ship'); advance(state,a.id,'complete');
  assert.equal(routeLoad(state,'R-04',date),2160);
  advance(state,b.id,'cancel');
  assert.equal(routeLoad(state,'R-04',date),1440);
  assignTruck(state,c.id,'R-04');
  assert.equal(routeLoad(state,'R-04',date),1740);
});

test('production receipts and staging operations respect existing reservations', () => {
  const state=seed(), id='DON-OLD', qty=stock(state,id).physical;
  inventory(state,'receive',id,'C-01','',20);
  inventory(state,'move',id,'C-01','C-03',20);
  assert.equal(positionStock(state,id,'C-03').physical,20);
  assert.equal(stock(state,id).physical,qty+20);
  assert.throws(()=>inventory(state,'count',id,'C-01','',0),/below reserved/);
  inventory(state,'count',id,'C-03','',12);
  purchase(state,'STO-CHE',30);
  const purchaseId=state.purchases[0].id;
  receivePurchase(state,purchaseId);
  assert.throws(()=>receivePurchase(state,purchaseId),/already received/);
});

test('pack planner rounds servings to complete boxes and quote uses USD demo units', () => {
  const result=estimate({id:'DON-GLZ',guests:60,portions:1.5,margin:10});
  assert.equal(result.required,99); assert.equal(result.qty,9);
  assert.equal(result.servings,108); assert.equal(result.pieces,108);
  assert.equal(result.cost,129.6);
  assert.equal(estimate({id:'CAK-GOO',guests:18,portions:1,margin:0}).qty,2);
  assert.throws(()=>estimate({id:'DON-GLZ',guests:0,portions:1,margin:0}),/guest count/);
  assert.deepEqual(quote([{id:'BAG-PLN',qty:2},{id:'CAK-GOO',qty:1}],'business'),{cost:48,pieces:25,freight:0,total:48});
});

test('local persistence and reset are isolated from other concepts', () => {
  const storage = new Map<string,string>();
  const adapter: Storage = {
    get length() { return storage.size; }, clear:()=>storage.clear(),
    key:index=>[...storage.keys()][index]??null, getItem:key=>storage.get(key)??null,
    setItem:(key,val)=>void storage.set(key,val),removeItem:key=>void storage.delete(key)
  };
  storage.set('adkins-materials-demo.v1','untouched');
  const repo=localRepository(adapter);
  const id=mutate(repo,state=>order(state).id);
  assert.equal(localRepository(adapter).read().orders[0].id,id);
  assert.throws(()=>mutate(repo,state=>{state.orders.splice(0,1); throw new Error('test');}),/test/);
  assert.equal(repo.read().orders[0].id,id);
  repo.reset();
  assert.equal(storage.get('adkins-materials-demo.v1'),'untouched');
  assert.notEqual(repo.read().orders[0].id,id);
});

