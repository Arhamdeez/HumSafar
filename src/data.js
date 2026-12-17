export const PLACES = [
  { id: 'here', name: 'Current location', detail: 'Gulberg III, Lahore', x: 48, y: 46 },
  { id: 'liberty', name: 'Liberty Market', detail: 'Noor Jehan Road, Gulberg', x: 56, y: 40 },
  { id: 'mmalam', name: 'MM Alam Road', detail: 'Gulberg II', x: 42, y: 36 },
  { id: 'packages', name: 'Packages Mall', detail: 'Walton Road', x: 70, y: 58 },
  { id: 'emporium', name: 'Emporium Mall', detail: 'Abdul Haque Road', x: 26, y: 66 },
  { id: 'dha', name: 'DHA Phase 5', detail: 'Sector Y, Lahore', x: 66, y: 74 },
  { id: 'model', name: 'Model Town', detail: 'Link Road', x: 38, y: 72 },
  { id: 'johar', name: 'Johar Town', detail: 'Block G', x: 22, y: 56 },
  { id: 'pu', name: 'Punjab University', detail: 'Canal Road', x: 28, y: 32 },
  { id: 'fort', name: 'Lahore Fort', detail: 'Walled City', x: 34, y: 18 },
  { id: 'airport', name: 'Allama Iqbal Airport', detail: 'Airport Road', x: 80, y: 22 },
  { id: 'cantt', name: 'Lahore Cantt', detail: 'Tufail Road', x: 62, y: 30 },
];

export const LOOKS = {
  ayesha: { bg: '#F8D5E6', skin: '#F6C7A8', cloth: '#E8578A', hijab: true },
  fatima: { bg: '#E6D9F8', skin: '#F3C3A4', cloth: '#8E74C9', hijab: true },
  hira: { bg: '#FFE4DB', skin: '#F8D0B4', hair: '#3D1F3A', cloth: '#E8578A', hijab: false },
  zainab: { bg: '#FDE3EA', skin: '#E8B898', cloth: '#F09A86', hijab: true },
  maham: { bg: '#E7DDF8', skin: '#F0C2A6', hair: '#24141E', cloth: '#B8A4E3', hijab: false, bun: true },
  sana: { bg: '#F8D9E4', skin: '#C98A62', hair: '#2A1218', cloth: '#E8578A', hijab: false },
  maryam: { bg: '#F7D6E6', skin: '#F4C6A6', cloth: '#D4537F', hijab: true },
  iqra: { bg: '#E9DFF8', skin: '#EDC0A4', cloth: '#B8A4E3', hijab: true },
  noor: { bg: '#FFE8E0', skin: '#F7CDB4', hair: '#4A2A22', cloth: '#FFB8A1', hijab: false },
  hania: { bg: '#F8D9EA', skin: '#E7B394', cloth: '#E8578A', hijab: true },
};

export const CAPTAINS = [
  {
    id: 'ayesha',
    name: 'Ayesha Rahman',
    rating: 4.98,
    trips: 1284,
    car: 'Honda City',
    color: 'Pearl white',
    plate: 'LEA 4821',
    tier: 'Comfort',
    eta: 4,
    look: 'ayesha',
    tags: ['Quiet ride', 'AC on'],
    languages: 'Urdu · English',
    bio: 'On Gulberg and DHA roads every day. ID checked last month.',
  },
  {
    id: 'zainab',
    name: 'Zainab Iqbal',
    rating: 4.96,
    trips: 640,
    car: 'Suzuki Alto',
    color: 'Silver',
    plate: 'LEC 7732',
    tier: 'Saver',
    eta: 3,
    look: 'zainab',
    tags: ['Closest', 'Happy to chat'],
    languages: 'Urdu · Punjabi',
    bio: 'Short city hops. She waits at the gate, not on the main road.',
  },
  {
    id: 'sana',
    name: 'Sana Khalid',
    rating: 4.94,
    trips: 488,
    car: 'Changan Alsvin',
    color: 'Blue',
    plate: 'LEF 4410',
    tier: 'Comfort',
    eta: 5,
    look: 'sana',
    tags: ['AC on'],
    languages: 'Urdu · English',
    bio: 'Newer captain, fully verified. Calm driver, no phone at the wheel.',
  },
  {
    id: 'fatima',
    name: 'Fatima Noor',
    rating: 4.97,
    trips: 864,
    car: 'Toyota Yaris',
    color: 'Silver',
    plate: 'LEB 2290',
    tier: 'Saver',
    eta: 6,
    look: 'fatima',
    tags: ['Happy to chat'],
    languages: 'Urdu',
    bio: 'Knows the canal shortcuts when MM Alam is jammed.',
  },
  {
    id: 'maham',
    name: 'Maham Raza',
    rating: 4.99,
    trips: 1560,
    car: 'Honda Civic',
    color: 'Black',
    plate: 'LEA 9091',
    tier: 'Comfort',
    eta: 7,
    look: 'maham',
    tags: ['Quiet ride', 'Night routes'],
    languages: 'Urdu · English',
    bio: 'Highest rated this month. She shares the live trip with your contact.',
  },
  {
    id: 'hira',
    name: 'Hira Shah',
    rating: 4.95,
    trips: 2104,
    car: 'Kia Sportage',
    color: 'White',
    plate: 'LED 1184',
    tier: 'Plus',
    eta: 8,
    look: 'hira',
    tags: ['Extra space', 'Luggage'],
    languages: 'Urdu · English',
    bio: 'Room for a suitcase. Airport runs are her usual evening trip.',
  },
];

export const CUSTOMERS = [
  {
    id: 'maryam',
    name: 'Maryam Adeel',
    rating: 4.92,
    trips: 38,
    look: 'maryam',
    party: 'Traveling alone',
    partyShort: 'Just her',
    note: 'One suitcase. Her flight is this evening.',
    pickupId: 'dha',
    dropId: 'airport',
    pay: 'JazzCash',
  },
  {
    id: 'iqra',
    name: 'Iqra Hussain',
    rating: 4.88,
    trips: 21,
    look: 'iqra',
    party: 'With her sister',
    partyShort: 'Her + 1 woman',
    note: 'Two women, waiting by the park gate.',
    pickupId: 'model',
    dropId: 'emporium',
    pay: 'Cash',
  },
  {
    id: 'noor',
    name: 'Noor Fatima',
    rating: 4.95,
    trips: 14,
    look: 'noor',
    party: 'Traveling alone',
    partyShort: 'Just her',
    note: 'Class at 4. She will be at the block gate.',
    pickupId: 'johar',
    dropId: 'pu',
    pay: 'Cash',
  },
  {
    id: 'hania',
    name: 'Hania Sheikh',
    rating: 4.9,
    trips: 27,
    look: 'hania',
    party: 'Traveling alone',
    partyShort: 'Just her',
    note: 'A few shopping bags on the way back.',
    pickupId: 'liberty',
    dropId: 'packages',
    pay: 'Card',
  },
];

export const PAYMENTS = [
  { id: 'cash', name: 'Cash', detail: 'Pay your captain in the car', icon: 'cash' },
  { id: 'jazz', name: 'JazzCash', detail: '03•• •••4567', icon: 'phone' },
  { id: 'card', name: 'Card', detail: 'Visa ·· 4412', icon: 'card' },
];

export const EMERGENCY = { name: 'Ammi', phone: '0300 5550199' };

export function place(id) {
  return PLACES.find((item) => item.id === id) || PLACES[0];
}

export function captainById(id) {
  return CAPTAINS.find((item) => item.id === id) || null;
}

export function customerById(id) {
  return CUSTOMERS.find((item) => item.id === id) || null;
}

export function destinations() {
  return PLACES.filter((item) => item.id !== 'here');
}

export function distanceKm(a, b) {
  const km = Math.hypot(a.x - b.x, a.y - b.y) * 0.36;
  return Math.round(Math.max(km, 2.2) * 10) / 10;
}

export function quote(km, tier) {
  const rates = { Saver: [100, 34], Comfort: [140, 46], Plus: [180, 58] };
  const [base, perKm] = rates[tier] || rates.Comfort;
  const amount = Math.max(220, Math.round((base + km * perKm) / 10) * 10);
  const minutes = Math.max(8, Math.round(km * 2.5 + 3));
  return { amount, minutes, km };
}

export function payout(amount) {
  return Math.round((amount * 0.8) / 10) * 10;
}

export function breakdown(amount) {
  const booking = 40;
  let base = 120;
  let distance = amount - booking - base;
  if (distance < 30) {
    base = Math.max(60, amount - booking - 50);
    distance = amount - booking - base;
  }
  return { base, distance, booking, total: amount };
}

export function controlPoint(a, b) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  return { x: mx + (-dy / len) * 10, y: my + (dx / len) * 10 };
}

export function routePath(a, b) {
  const c = controlPoint(a, b);
  return `M ${a.x} ${a.y} Q ${c.x} ${c.y} ${b.x} ${b.y}`;
}

export function curvePoint(a, b, t) {
  const c = controlPoint(a, b);
  const u = 1 - t;
  return {
    x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
    y: u * u * a.y + 2 * u * t * c.y + t * t * b.y,
  };
}

export function pkr(amount) {
  return `Rs ${Number(amount).toLocaleString('en-PK')}`;
}

export function firstName(name) {
  return (name || 'there').trim().split(/\s+/)[0];
}

export function formatPhone(digits) {
  const a = digits.slice(0, 3);
  const b = digits.slice(3, 6);
  const c = digits.slice(6, 10);
  return [a, b, c].filter(Boolean).join(' ');
}

export function whenLabel(ts) {
  const date = new Date(ts);
  const time = date.toLocaleTimeString('en-PK', { hour: 'numeric', minute: '2-digit' });
  if (date.toDateString() === new Date().toDateString()) return `Today · ${time}`;
  const day = date.toLocaleDateString('en-PK', { day: 'numeric', month: 'short' });
  return `${day} · ${time}`;
}

export function makePin() {
  return String(1000 + Math.floor(Math.random() * 9000));
}

export function uid() {
  return Math.random().toString(36).slice(2, 10);
}
