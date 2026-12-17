export interface Product {
  id: string; name: string; category: string; unit: string; pieces: number; servings: number;
  price: number; cost: number; min: number; cell: string; initial: number; detail: string; image: string;
}
// Product names and available sizes are based on the official selection.
// SKUs, order packs, prices, inventory, costs and servings for individual items are illustrative.
export const products: Product[] = [
  {"id": "BAG-PLN", "name": "Plain Bagel", "category": "Bagels", "unit": "pack", "pieces": 12, "servings": 12, "price": 15.0, "cost": 9.15, "min": 16, "cell": "A-01", "initial": 150, "detail": "4 oz regular · demo dozen", "image": "bag-pln"},
  {"id": "BAG-BLU", "name": "Blueberry Bagel", "category": "Bagels", "unit": "pack", "pieces": 12, "servings": 12, "price": 16.2, "cost": 9.88, "min": 12, "cell": "A-01", "initial": 96, "detail": "4 oz regular · demo dozen", "image": "bag-blu"},
  {"id": "BAG-RAI", "name": "Cinnamon Raisin Bagel", "category": "Bagels", "unit": "pack", "pieces": 12, "servings": 12, "price": 16.2, "cost": 9.88, "min": 10, "cell": "A-01", "initial": 76, "detail": "4 oz regular · demo dozen", "image": "bag-rai"},
  {"id": "BAG-DEL", "name": "Deluxe Bagel", "category": "Bagels", "unit": "pack", "pieces": 12, "servings": 12, "price": 16.8, "cost": 10.25, "min": 10, "cell": "A-01", "initial": 60, "detail": "4 oz regular · demo dozen", "image": "bag-del"},
  {"id": "BAG-MIN", "name": "Mini Bagels", "category": "Petite pastries", "unit": "box", "pieces": 24, "servings": 24, "price": 22.0, "cost": 13.42, "min": 10, "cell": "A-02", "initial": 55, "detail": "2 oz mini assortment · demo box", "image": "bag-min"},
  {"id": "LOF-BLU", "name": "Blueberry Loaf", "category": "Breakfast loaves", "unit": "piece", "pieces": 1, "servings": 9, "price": 12.5, "cost": 7.62, "min": 8, "cell": "B-01", "initial": 44, "detail": "18 oz loaf · serves 8–10 per published form", "image": "lof-blu"},
  {"id": "LOF-CIN", "name": "Cinnamon Apple Loaf", "category": "Breakfast loaves", "unit": "piece", "pieces": 1, "servings": 9, "price": 12.5, "cost": 7.62, "min": 8, "cell": "B-01", "initial": 28, "detail": "18 oz loaf · serves 8–10 per published form", "image": "lof-cin"},
  {"id": "ROL-ICE", "name": "Gourmet Iced Cinnamon Roll", "category": "Sweet rolls", "unit": "box", "pieces": 12, "servings": 12, "price": 27.0, "cost": 16.47, "min": 12, "cell": "A-03", "initial": 112, "detail": "Regular rolls · demo dozen", "image": "rol-ice"},
  {"id": "ROL-NUT", "name": "Caramel Nut Roll", "category": "Sweet rolls", "unit": "box", "pieces": 12, "servings": 12, "price": 30.0, "cost": 18.3, "min": 8, "cell": "A-03", "initial": 63, "detail": "Regular rolls · demo dozen", "image": "rol-nut"},
  {"id": "CAK-GOO", "name": "Gooey Butter Cake", "category": "Coffee cakes", "unit": "piece", "pieces": 1, "servings": 9, "price": 18.0, "cost": 10.98, "min": 10, "cell": "B-02", "initial": 72, "detail": "8 × 8 in. cake · 9 servings", "image": "cak-goo"},
  {"id": "CAK-CHE", "name": "Cheese Coffee Cake", "category": "Coffee cakes", "unit": "piece", "pieces": 1, "servings": 9, "price": 17.5, "cost": 10.67, "min": 8, "cell": "B-02", "initial": 41, "detail": "8 × 8 in. cake · 9 servings", "image": "cak-che"},
  {"id": "CAK-BLU", "name": "Blueberry Coffee Cake", "category": "Coffee cakes", "unit": "piece", "pieces": 1, "servings": 9, "price": 18.5, "cost": 11.29, "min": 8, "cell": "B-02", "initial": 39, "detail": "8 × 8 in. cake · 9 servings", "image": "cak-blu"},
  {"id": "COO-CHC", "name": "Chocolate Chip Cookie", "category": "Cookies", "unit": "box", "pieces": 24, "servings": 24, "price": 26.4, "cost": 16.1, "min": 18, "cell": "B-03", "initial": 126, "detail": "Large 3–4 in. · demo box", "image": "coo-chc"},
  {"id": "COO-SUG", "name": "Sugar Cookie", "category": "Cookies", "unit": "box", "pieces": 24, "servings": 24, "price": 24.0, "cost": 14.64, "min": 12, "cell": "B-03", "initial": 84, "detail": "Large 3–4 in. · demo box", "image": "coo-sug"},
  {"id": "COO-OAT", "name": "Oatmeal Raisin Cookie", "category": "Cookies", "unit": "box", "pieces": 24, "servings": 24, "price": 26.4, "cost": 16.1, "min": 10, "cell": "B-03", "initial": 70, "detail": "Large 3–4 in. · demo box", "image": "coo-oat"},
  {"id": "COO-DBL", "name": "Double Chocolate Chip Cookie", "category": "Cookies", "unit": "box", "pieces": 24, "servings": 24, "price": 28.8, "cost": 17.57, "min": 10, "cell": "B-03", "initial": 55, "detail": "Large 3–4 in. · demo box", "image": "coo-dbl"},
  {"id": "CRO-PLN", "name": "Plain Croissant", "category": "Croissants", "unit": "box", "pieces": 12, "servings": 12, "price": 26.4, "cost": 16.1, "min": 18, "cell": "A-02", "initial": 135, "detail": "Large 3 oz · demo dozen", "image": "cro-pln"},
  {"id": "CRO-CHO", "name": "Chocolate Croissant", "category": "Croissants", "unit": "box", "pieces": 12, "servings": 12, "price": 31.2, "cost": 19.03, "min": 12, "cell": "A-02", "initial": 105, "detail": "Large 3 oz · demo dozen", "image": "cro-cho"},
  {"id": "CRO-STR", "name": "Strawberry & Cheese Croissant", "category": "Croissants", "unit": "box", "pieces": 12, "servings": 12, "price": 31.2, "cost": 19.03, "min": 10, "cell": "A-02", "initial": 74, "detail": "Large 3 oz · demo dozen", "image": "cro-str"},
  {"id": "DAN-APP", "name": "Apple Danish", "category": "Danish", "unit": "box", "pieces": 12, "servings": 12, "price": 26.4, "cost": 16.1, "min": 12, "cell": "A-03", "initial": 78, "detail": "Large Danish · demo dozen", "image": "dan-app"},
  {"id": "DAN-CHE", "name": "Cheese Danish", "category": "Danish", "unit": "box", "pieces": 12, "servings": 12, "price": 27.6, "cost": 16.84, "min": 10, "cell": "A-03", "initial": 68, "detail": "Large Danish · demo dozen", "image": "dan-che"},
  {"id": "DAN-CHR", "name": "Cherry Danish", "category": "Danish", "unit": "box", "pieces": 12, "servings": 12, "price": 27.6, "cost": 16.84, "min": 10, "cell": "A-03", "initial": 55, "detail": "Large Danish · demo dozen", "image": "dan-chr"},
  {"id": "DON-GLZ", "name": "Glazed Donut", "category": "Donuts", "unit": "box", "pieces": 12, "servings": 12, "price": 14.4, "cost": 8.78, "min": 20, "cell": "C-01", "initial": 170, "detail": "Yeast donut · demo dozen", "image": "don-glz"},
  {"id": "DON-OLD", "name": "Old Fashioned Cake Donut", "category": "Donuts", "unit": "box", "pieces": 12, "servings": 12, "price": 15.6, "cost": 9.52, "min": 18, "cell": "C-01", "initial": 130, "detail": "Cake donut · demo dozen", "image": "don-old"},
  {"id": "DON-BLU", "name": "Blueberry Cake Donut", "category": "Donuts", "unit": "box", "pieces": 12, "servings": 12, "price": 16.8, "cost": 10.25, "min": 12, "cell": "C-01", "initial": 84, "detail": "Cake donut · demo dozen", "image": "don-blu"},
  {"id": "DON-LON", "name": "Chocolate Long John", "category": "Donuts", "unit": "box", "pieces": 12, "servings": 12, "price": 18.0, "cost": 10.98, "min": 12, "cell": "C-01", "initial": 80, "detail": "Raised donut · demo dozen", "image": "don-lon"},
  {"id": "DON-CUS", "name": "Custard Filled Donut", "category": "Donuts", "unit": "box", "pieces": 12, "servings": 12, "price": 19.2, "cost": 11.71, "min": 10, "cell": "C-02", "initial": 62, "detail": "Filled donut · demo dozen", "image": "don-cus"},
  {"id": "DON-HOL", "name": "Yeast Donut Holes", "category": "Donuts", "unit": "box", "pieces": 36, "servings": 36, "price": 18.0, "cost": 10.98, "min": 10, "cell": "C-02", "initial": 72, "detail": "Mini bites · demo box of 36", "image": "don-hol"},
  {"id": "DON-FRI", "name": "Apple Fritter", "category": "Donuts", "unit": "box", "pieces": 6, "servings": 6, "price": 15.0, "cost": 9.15, "min": 12, "cell": "C-02", "initial": 54, "detail": "Large fritter · demo pack of six", "image": "don-fri"},
  {"id": "MUF-DBL", "name": "Double Chocolate Chip Muffin", "category": "Muffins", "unit": "box", "pieces": 12, "servings": 12, "price": 24.0, "cost": 14.64, "min": 15, "cell": "C-03", "initial": 90, "detail": "Monday featured flavor · demo dozen", "image": "muf-dbl"},
  {"id": "MUF-CRA", "name": "Cran Orange Muffin", "category": "Muffins", "unit": "box", "pieces": 12, "servings": 12, "price": 24.0, "cost": 14.64, "min": 12, "cell": "C-03", "initial": 70, "detail": "Tuesday featured flavor · demo dozen", "image": "muf-cra"},
  {"id": "MUF-LEM", "name": "Luscious Lemon Muffin", "category": "Muffins", "unit": "box", "pieces": 12, "servings": 12, "price": 24.0, "cost": 14.64, "min": 12, "cell": "C-03", "initial": 64, "detail": "Wednesday featured flavor · demo dozen", "image": "muf-lem"},
  {"id": "MUF-BAN", "name": "Banana Chocolate Chip Muffin", "category": "Muffins", "unit": "box", "pieces": 12, "servings": 12, "price": 24.0, "cost": 14.64, "min": 12, "cell": "C-03", "initial": 72, "detail": "Thursday featured flavor · demo dozen", "image": "muf-ban"},
  {"id": "MUF-BER", "name": "Very Berry Muffin", "category": "Muffins", "unit": "box", "pieces": 12, "servings": 12, "price": 25.2, "cost": 15.37, "min": 12, "cell": "C-03", "initial": 64, "detail": "Friday featured flavor · demo dozen", "image": "muf-ber"},
  {"id": "PET-SCO", "name": "Mini Scones", "category": "Petite pastries", "unit": "box", "pieces": 24, "servings": 24, "price": 36.0, "cost": 21.96, "min": 10, "cell": "A-02", "initial": 40, "detail": "Mini assortment · demo box", "image": "pet-sco"},
  {"id": "PET-DAN", "name": "Party Danish", "category": "Petite pastries", "unit": "box", "pieces": 24, "servings": 24, "price": 36.0, "cost": 21.96, "min": 10, "cell": "A-03", "initial": 45, "detail": "Mini assortment · demo box", "image": "pet-dan"},
  {"id": "PET-ROL", "name": "Mini Cinnamon Roll", "category": "Petite pastries", "unit": "box", "pieces": 24, "servings": 24, "price": 30.0, "cost": 18.3, "min": 10, "cell": "A-03", "initial": 36, "detail": "Mini rolls · demo box", "image": "pet-rol"},
  {"id": "STO-CHE", "name": "Cheese Stollen", "category": "Stollens", "unit": "piece", "pieces": 1, "servings": 10, "price": 22.0, "cost": 13.42, "min": 8, "cell": "B-02", "initial": 5, "detail": "Rectangular pastry · 9–12 servings", "image": "sto-che"},
  {"id": "STO-CHR", "name": "Cherry Stollen", "category": "Stollens", "unit": "piece", "pieces": 1, "servings": 10, "price": 22.0, "cost": 13.42, "min": 8, "cell": "B-02", "initial": 20, "detail": "Rectangular pastry · 9–12 servings", "image": "sto-chr"},
  {"id": "TUR-APP", "name": "Apple Turnover", "category": "Turnovers", "unit": "box", "pieces": 12, "servings": 12, "price": 28.8, "cost": 17.57, "min": 10, "cell": "A-03", "initial": 56, "detail": "Puff pastry · demo dozen", "image": "tur-app"},
  {"id": "TUR-CHR", "name": "Cherry Turnover", "category": "Turnovers", "unit": "box", "pieces": 12, "servings": 12, "price": 28.8, "cost": 17.57, "min": 10, "cell": "A-03", "initial": 44, "detail": "Puff pastry · demo dozen", "image": "tur-chr"},
  {"id": "CUP-DBL", "name": "Double Chocolate Cupcake", "category": "Cupcakes", "unit": "box", "pieces": 12, "servings": 12, "price": 27.6, "cost": 16.84, "min": 10, "cell": "B-03", "initial": 50, "detail": "Demo dozen", "image": "cup-dbl"},
];

export const zones = [
  { id: 'A', name: 'Bagels & pastries', cells: ['A-01', 'A-02', 'A-03'], capacitiesPieces: [12000, 15000, 15000] },
  { id: 'B', name: 'Cakes, loaves & cookies', cells: ['B-01', 'B-02', 'B-03'], capacitiesPieces: [600, 600, 12000] },
  { id: 'C', name: 'Donuts & muffins', cells: ['C-01', 'C-02', 'C-03'], capacitiesPieces: [15000, 9000, 9000] }
];
export const cells = zones.flatMap(zone => zone.cells);
export const zoneCapacity = (zone: (typeof zones)[number]) => zone.capacitiesPieces.reduce((sum, count) => sum + count, 0);
// Illustrative multi-stop delivery routes, not actual fleet or schedules.
export const fleet = [
  { id: 'R-01', name: 'Central St. Louis', capacity: 2400, label: '2,400 pieces' },
  { id: 'R-02', name: 'West County', capacity: 2400, label: '2,400 pieces' },
  { id: 'R-03', name: 'Metro East, IL', capacity: 2400, label: '2,400 pieces' },
  { id: 'R-04', name: 'North / St. Charles', capacity: 2400, label: '2,400 pieces' }
];

export const sites = [
  { id: 'object-1', name: 'Downtown café', address: 'Downtown St. Louis, MO (demo location)', stage: 'Breakfast & catering', account: 'BP-DEMO-001' },
  { id: 'object-2', name: 'West County café', address: 'Chesterfield, MO (demo location)', stage: 'Daily counter service', account: 'BP-DEMO-001' },
  { id: 'object-3', name: 'Metro East café', address: 'Belleville, IL (demo location)', stage: 'Morning hospitality', account: 'BP-DEMO-001' }
];

export function productById(id: string): Product {
  const product = products.find(item => item.id === id);
  if (!product) throw new Error('Product not found.');
  return product;
}
const centralClock = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago',
  year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
export function centralTime(now = new Date()) {
  const date = Object.fromEntries(centralClock.formatToParts(now).map(part => [part.type, part.value]));
  return { date: date.year + '-' + date.month + '-' + date.day, hour: Number(date.hour), minute: Number(date.minute) };
}
export function localDate(offset = 0, now = new Date()): string {
  const date = new Date(centralTime(now).date + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}
