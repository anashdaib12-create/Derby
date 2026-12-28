/* ===== Derby Store — catalogue & store settings =====
   Product details come from the brief supplied by Derby Store.
   Images are the supplied product photos, cut out from their backgrounds.
   ar = width / height of each cut-out (used to build the 3D garment). */
window.DERBY_CONFIG = {
  currency: 'JOD',
  deliveryFee: 0,                 // JOD — change here if delivery is charged
  // CliQ details are filled in by the store admin. While empty, customers are told
  // that the Derby team will send the payment details after confirming the order.
  cliq: { alias: '', name: '', bank: '' },
  // Optional: POST each order to your own backend as well (e.g. 'https://store-derby.com/api/orders').
  orderEndpoint: '',
  // Size guide: add rows when the measurements are available. While empty the size-guide button is hidden.
  sizeGuide: []    // e.g. [{ size:'S', chest:'..', length:'..' }]
};

window.DERBY_CUSTOM = {
  none:        { label: 'No Name',       price: 0 },
  player:      { label: 'Select Player', price: 3 },
  personalize: { label: 'Personalize',   price: 5 },
  ucl:         { label: 'Champions League badge', price: 4 },
  laliga:      { label: 'La Liga badge',          price: 4 },
  premier:     { label: 'Premier League badge',   price: 4 },
  wcq:         { label: 'World Cup 2026 Qualifiers badge', price: 4 }
};

window.DERBY_PRODUCTS = [
  {
    id: 'jordan-heritage-first', no: '01',
    name: 'Jordan Heritage Hoodie', edition: 'First Edition',
    price: 20, compareAt: 25,
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'Kids 8–9 yrs', 'Kids 10–11 yrs', 'Kids 12–13 yrs'],
    material: '100% Cotton — Turkish Fabric',
    description: 'A Jordanian heritage-inspired hoodie featuring iconic Jordanian cultural symbols, including Petra, Roman columns, the Jordanian flag, and traditional cultural patterns.',
    custom: ['none', 'player', 'personalize'], badges: [],
    color: { name: 'Black', hex: '#0e0e0e' },
    img: { front: 'jh1-front', side: 's-jh1', back: null },
    ar: { front: .6316, side: .3276, back: null }
  },
  {
    id: 'jordan-heritage-second', no: '02',
    name: 'Jordan Heritage Hoodie', edition: 'Second Edition',
    price: 20, compareAt: 25,
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'Kids 6–7 yrs', 'Kids 8–9 yrs', 'Kids 10–11 yrs', 'Kids 12–13 yrs'],
    material: '100% Cotton — Turkish Fabric',
    description: 'A Jordanian heritage hoodie featuring a bold Jordan graphic and national crest on the front, with Jordanian cultural symbols on the back.',
    custom: [], badges: [],
    color: { name: 'Grey', hex: '#c9c9c7' },
    img: { front: 'jh2-front', side: 's-jh2', back: 'jh2-back' },
    ar: { front: .6303, side: .347, back: .6053 }
  },
  {
    id: 'real-madrid-black-2425', no: '03',
    name: 'Real Madrid Black Hoodie', edition: '2024/25',
    price: 18, compareAt: null,
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'Kids 10–11 yrs', 'Kids 12–13 yrs'],
    material: '100% Cotton',
    description: 'Black hoodie with Real Madrid crest, Adidas logo, Emirates sponsor, and HP sleeve branding.',
    custom: ['none', 'player', 'personalize'], badges: ['ucl', 'laliga'],
    color: { name: 'Black', hex: '#0e0e0e' },
    img: { front: 'rmb-front', side: 's-rmb', back: 'rmb-back' },
    ar: { front: .8237, side: .3366, back: .7697 }
  },
  {
    id: 'real-madrid-hala-white', no: '04',
    name: 'Real Madrid Hala Madrid Hoodie', edition: 'White',
    price: 18, compareAt: null,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    material: '100% Cotton',
    description: 'White Real Madrid hoodie featuring the club identity and Hala Madrid-inspired design.',
    custom: [], badges: [],
    color: { name: 'White', hex: '#f2f2f0' },
    img: { front: 'rmw-front', side: 's-rmw', back: 'rmw-back' },
    ar: { front: .8237, side: .3524, back: .7934 }
  },
  {
    id: 'barcelona-midnight-gold-2526', no: '05',
    name: 'Barcelona Hoodie', edition: '2025/26 Midnight Gold Edition',
    price: 15, compareAt: null,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    material: '100% Cotton',
    description: 'Deep navy-blue hoodie with Barcelona crest and golden detailing, featuring the Spotify-inspired club design.',
    custom: ['none', 'player', 'personalize'], badges: ['ucl', 'laliga'],
    color: { name: 'Navy', hex: '#141a3a' },
    img: { front: 'fcb-front', side: 's-fcb', back: 'fcb-back' },
    ar: { front: .825, side: .3168, back: .7921 }
  }
];

/* How every garment photo hangs. ar = width/height, hx = where the hanger holds it (0 = left edge),
   h and top are in units of one hood-up hoodie, so all garments share the same physical scale. */
window.DERBY_HANG = {
 "fcb-back": { "ar": 0.7921, "hx": 0.509, "h": 0.87, "top": 0.1 },
 "fcb-front": { "ar": 0.8243, "hx": 0.494, "h": 0.84, "top": 0.13 },
 "jh1-front": { "ar": 0.6321, "hx": 0.5, "h": 1, "top": 0 },
 "jh2-back": { "ar": 0.605, "hx": 0.494, "h": 1.03, "top": 0 },
 "jh2-front": { "ar": 0.63, "hx": 0.5, "h": 1, "top": 0 },
 "rmb-back": { "ar": 0.7693, "hx": 0.516, "h": 0.89, "top": 0.08 },
 "rmb-front": { "ar": 0.8236, "hx": 0.494, "h": 0.84, "top": 0.13 },
 "rmw-back": { "ar": 0.7936, "hx": 0.5, "h": 0.87, "top": 0.1 },
 "rmw-front": { "ar": 0.8236, "hx": 0.5, "h": 0.84, "top": 0.13 },
 "s-fcb": { "ar": 0.3164, "hx": 0.51, "h": 1, "top": 0 },
 "s-jh1": { "ar": 0.3279, "hx": 0.503, "h": 1, "top": 0 },
 "s-jh2": { "ar": 0.3471, "hx": 0.517, "h": 1, "top": 0 },
 "s-rmb": { "ar": 0.3364, "hx": 0.513, "h": 1, "top": 0 },
 "s-rmw": { "ar": 0.3521, "hx": 0.513, "h": 1, "top": 0 }
};

/* ===== Hero campaign =====
   People: ar = width/height, heads = photo height in heads, cx = where the head sits, l/s = pixel width of the two files. */
window.DERBY_PEOPLE = {"jordan-front": {"ar": 0.6433, "heads": 3.05, "cx": 0.506, "l": 903, "s": 530},
 "madrid-hoodie": {"ar": 0.6764, "heads": 3.645, "cx": 0.44, "l": 604, "s": 604},
 "portugal-back": {"ar": 0.64, "heads": 4.055, "cx": 0.515, "l": 999, "s": 701},
 "barca-hoodie": {"ar": 0.7071, "heads": 3.126, "cx": 0.495, "l": 1017, "s": 597},
 "jordan-back": {"ar": 0.7467, "heads": 3.764, "cx": 0.512, "l": 1082, "s": 759},
 "duo": {"ar": 0.9400, "heads": 4.112, "cx": 0.5, "l": 831, "s": 640},
 "heritage-hoodie": {"ar": 0.6471, "heads": 3.665, "cx": 0.536, "l": 913, "s": 640},
 "argentina-back": {"ar": 0.6097, "heads": 4.324, "cx": 0.508, "l": 870, "s": 620},
 "mbappe-back": {"ar": 0.7585, "heads": 4.046, "cx": 0.493, "l": 666, "s": 666}};
/* Scenes. Every scene is a finished composition; only one is ever on stage.
   wide:  who stands where (x = head position across the hero, h = head size). The last one stands in front.
   phone: solo = one photo, centred. Otherwise [behind, in front]: both always whole, sized to fill the width together.
          k = height of the one behind against the one in front, first = who stands on the left. */
window.DERBY_SCENES = [
 { wide: [{ id: 'jordan-back', h: .2, x: .555 }, { id: 'jordan-front', h: .3, x: .81 }], phone: { pair: ['jordan-back', 'jordan-front'], k: .84, first: 0 } },
 { wide: [{ id: 'argentina-back', h: .186, x: .56 }, { id: 'barca-hoodie', h: .285, x: .81 }], phone: { pair: ['argentina-back', 'barca-hoodie'], k: .86, first: 0 } },
 { wide: [{ id: 'portugal-back', h: .19, x: .865 }, { id: 'heritage-hoodie', h: .262, x: .615 }], phone: { pair: ['portugal-back', 'heritage-hoodie'], k: .82, first: 1 } },
 { wide: [{ id: 'mbappe-back', h: .178, x: .565 }, { id: 'madrid-hoodie', h: .252, x: .79 }], phone: { pair: ['mbappe-back', 'madrid-hoodie'], k: .82, first: 0 } },
 { wide: [{ id: 'duo', h: 0.2371, x: .69 }], phone: { solo: { id: 'duo' } } }
];
