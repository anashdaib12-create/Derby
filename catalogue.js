/* ===== Derby Store — the rest of the catalogue =====
   Read from store-derby.com on 28 December 2026 (product number = n in store-derby.com/en/products/n/show).
   Only what those pages state is written here. Rules used by the shop:
     sizes: [...]      → can be ordered here
     sizes: null       → the sizes were not readable, so the button leads to the product on store-derby.com
     price: null       → not found in the catalogue, only a photo was supplied: "Ask on Instagram"
     photos: [name]    → files in img/c/<name>-700.webp and -1400.webp (or a full path)
     remote: [url]     → the store's own photo. It is used as soon as the site runs on a normal domain;
                         where outside pictures are blocked the colour plate below stays instead.
     tone: [colours]   → colours named in the product's own description, for that plate */
(function () {
  const R = 'https://store-derby.com/storage/', page = n => `https://store-derby.com/en/products/${n}/show`;
  const ADULT = ['S', 'M', 'L', 'XL', 'XXL'], KIDS = ['Kids 6–7 yrs', 'Kids 8–9 yrs', 'Kids 10–11 yrs', 'Kids 12–13 yrs'], PRINT = ['none', 'player', 'personalize'], BARCA = [['Pedri', 8], ['Lamine Yamal', 10], ['Raphinha', 11]];
  const add = o => Object.assign({ edition: '', compareAt: null, sizes: null, material: '', description: '', custom: [], badges: [], color: { name: '', hex: '' }, photos: [], remote: [], tone: ['#e9e7e2'], img: {} }, o);

  // the five hoodies already in the shop
  const place = { 'jordan-heritage-first': 'hoodies-special', 'jordan-heritage-second': 'hoodies-special', 'real-madrid-black-2425': 'hoodies-madrid', 'real-madrid-hala-white': 'hoodies-madrid', 'barcelona-midnight-gold-2526': 'hoodies-barcelona' };
  window.DERBY_HOODIES = window.DERBY_PRODUCTS.slice();
  window.DERBY_PRODUCTS.forEach(p => Object.assign(p, { cat: 'hoodies', sub: place[p.id], photos: [], remote: [], tone: ['#efeeeb'], url: { 'jordan-heritage-first': page(44), 'jordan-heritage-second': page(53), 'real-madrid-black-2425': page(90), 'real-madrid-hala-white': page(93), 'barcelona-midnight-gold-2526': page(104) }[p.id] }));

  window.DERBY_PRODUCTS.push(
    // ---- kits with photos, 28 December 2026
    add({ id: 'psg-player-2627', cat: 'kits', sub: 'kits-player', name: 'PSG Home Kit 2026/27', edition: 'Player Version', price: 20, sizes: ADULT, custom: PRINT, players: [['Hakimi', 2], ['Marquinhos', 5], ['Kvaratskhelia', 7], ['O.Dembélé', 10], ['D.Doué', 14]], badges: ['ucl'], material: '100% Polyester', fit: 'Slim fit', url: page(118), photos: ['img/k/psg.webp'], isNew: true }),
    add({ id: 'united-player-2627', cat: 'kits', sub: 'kits-player', name: 'Manchester United Home Kit 2026/27', edition: 'Player Version', price: 20, sizes: ADULT, custom: PRINT, players: [['Maguire', 5], ['Mainoo', 37], ['Cunha', 10], ['Mbeumo', 19]], badges: ['ucl', 'premier'], material: '100% Polyester', fit: 'Slim fit', url: page(117), photos: ['img/k/united.webp'], isNew: true }),
    add({ id: 'city-player-2627', cat: 'kits', sub: 'kits-player', name: 'Manchester City Home Kit 2026/27', edition: 'Player Version', price: 20, sizes: ADULT, custom: PRINT, players: [['Ruben', 3], ['Doku', 11], ['Haaland', 9]], badges: ['ucl', 'premier'], material: '100% Polyester', fit: 'Slim fit', url: page(116), photos: ['img/k/city.webp'], isNew: true }),
    add({ id: 'liverpool-player-2627', cat: 'kits', sub: 'kits-player', name: 'Liverpool Home Kit 2026/27', edition: 'Player Version', price: 20, sizes: ADULT, custom: PRINT, players: [['Frimpong', 30], ['Szoboszlai', 8], ['Mac Allister', 10], ['Gravenberch', 38], ['Isak', 9], ['Ekitike', 22]], badges: ['ucl', 'premier'], material: '100% Polyester', fit: 'Slim fit', url: page(115), photos: ['img/k/liverpool.webp'], isNew: true }),
    add({ id: 'chelsea-player-2627', cat: 'kits', sub: 'kits-player', name: 'Chelsea Home Kit 2026/27', edition: 'Player Version', price: 20, sizes: ADULT, custom: PRINT, players: [['Palmer', 10]], badges: ['ucl', 'premier'], material: '100% Polyester', fit: 'Slim fit', url: page(114), photos: ['img/k/chelsea.webp'], isNew: true }),
    add({ id: 'bayern-player-2627', cat: 'kits', sub: 'kits-player', name: 'Bayern Munich Home Kit 2026/27', edition: 'Player Version', price: 20, sizes: ADULT, custom: PRINT, players: [['Kimmich', 6], ['Kane', 9], ['Luis Díaz', 14], ['Olise', 17]], badges: ['ucl'], material: '100% Polyester', fit: 'Slim fit', url: page(113), photos: ['img/k/bayern.webp'], isNew: true }),
    add({ id: 'brazil-home', cat: 'kits', sub: 'kits-wc', name: 'Brazil Home Kit 2026', price: 13, compareAt: 15, sizes: [...ADULT, ...KIDS], custom: PRINT, players: [['Raphinha', 11], ['Vini Jr.', 7], ['Rodrygo', 10], ['Neymar JR', 10]], badges: ['wcq'], url: page(64), photos: ['img/k/brazil-home.webp'] }),
    add({ id: 'argentina-away', cat: 'kits', sub: 'kits-wc', name: 'Argentina Away Kit 2026', price: 13, compareAt: 15, sizes: [...ADULT, ...KIDS.slice(2)], custom: PRINT, players: [['J. ALVAREZ', 9], ['DE PAUL', 7], ['DI MARIA', 11], ['MESSI', 10]], badges: ['wcq'], url: page(66), photos: ['img/k/argentina-away.webp'] }),
    add({ id: 'spain-away', cat: 'kits', sub: 'kits-wc', name: 'Spain Away Kit 2026', price: 13, compareAt: 15, sizes: [...ADULT, ...KIDS.slice(2)], custom: PRINT, players: [['Lamine Yamal', 19]], badges: ['wcq'], url: page(65), photos: ['img/k/spain-away.webp'] }),
    add({ id: 'spain-home', cat: 'kits', sub: 'kits-2526', name: 'Spain Home Kit 2025/26', price: 13, compareAt: null, sizes: [...ADULT, ...KIDS], custom: PRINT, players: [['Pedri', 20], ['Fermín', 8], ['Williams', 17], ['Cubarsí', 4], ['Ferran', 11], ['Olmo', 10], ['Lamine Yamal', 19]], badges: ['wcq'], url: page(39), photos: ['img/k/spain-home.webp'] }),
    add({ id: 'england-home', cat: 'kits', sub: 'kits-wc', name: 'England Home Kit', price: null, photos: ['img/k/england-home.webp'] }),      // price and sizes not found yet
    add({ id: 'germany-away', cat: 'kits', sub: 'kits-wc', name: 'Germany Away Kit', price: null, photos: ['img/k/germany-away.webp'] }),      // price and sizes not found yet
    add({ id: 'italy-home', cat: 'kits', sub: 'kits-wc', name: 'Italy Home Kit', price: null, photos: ['img/k/italy-home.webp'] }),      // price and sizes not found yet
    add({ id: 'brazil-away', cat: 'kits', sub: 'kits-wc', name: 'Brazil Away Kit', price: null, photos: ['img/k/brazil-away.webp'] }),      // price and sizes not found yet
    add({ id: 'barca-home-2627', cat: 'kits', sub: 'kits-2627', name: 'FC Barcelona Home Kit 2026/27', price: 13, sizes: [...ADULT, ...KIDS], custom: PRINT, players: BARCA, badges: ['ucl', 'laliga'], url: page(131),
      description: 'Short-sleeve jersey and dark navy shorts. Garnet red and blue vertical stripes, a yellow Spotify logo on the chest, the Barça crest and a yellow Nike Swoosh on both pieces.', remote: [R + '1112/conversions/01M9Y1WPBEJKSGX122CYTBN8NZ-high_res.jpg'], tone: ['#8d1537', '#1c3c93', '#8d1537', '#1c3c93', '#121a3d'] }),
    add({ id: 'madrid-home-2627', cat: 'kits', sub: 'kits-2627', name: 'Real Madrid Home Kit 2026/27', price: 13, custom: PRINT, url: page(128),
      description: 'White short-sleeve jersey with matching white shorts. Dark green trim on the collar and cuffs, pink stripes along the shoulders and the sides of the shorts.', tone: ['#ffffff', '#ffffff', '#ffffff', '#e9a9c0', '#143d30'] }),
    add({ id: 'barca-kobe-away-2627', cat: 'kits', sub: 'kits-2627', name: 'FC Barcelona x Kobe Bryant Away Kit 2026/27', price: 13, url: page(136), remote: [R + '1183/conversions/01MA9DSJG9HPX8WZXT4A927C76-standard.jpg'], tone: ['#dcdad5'] }),
    add({ id: 'barca-third-2627', cat: 'kits', sub: 'kits-2627', name: 'FC Barcelona Third Kit 2026/27 – Turquoise', price: 13, url: page(139), remote: [R + '1186/conversions/01MA9E5P69GR39ES4RS4A02AHC-standard.jpg'], tone: ['#3fc1bd'] }),
    add({ id: 'madrid-third-2627', cat: 'kits', sub: 'kits-2627', name: 'Real Madrid 3rd Kit 2026/27', price: 13, url: 'https://store-derby.com/en/products?sub_category=15', tone: ['#dcdad5'] }),
    add({ id: 'barca-training-2627', cat: 'kits', sub: 'kits-player', name: 'Barcelona Checkered Training Kit 2026/27', edition: 'Player Version', price: 20, sizes: ADULT, custom: PRINT, players: BARCA, badges: ['ucl', 'laliga'], material: '100% Polyester', fit: 'Slim fit', url: page(119),
      description: 'Training shirt with a checkered design of red, royal blue and navy squares, short sleeves and navy trims. Crest on the front, yellow Nike Swoosh and a large yellow Spotify logo.', remote: [R + '1031/conversions/01M6HYC2MGGCQ807WXQ3Q084JQ-high_res.jpg', R + '1032/conversions/01M6HYC4NGJGD42A42SRAPXXXN-high_res.jpg'], tone: ['#a51c34', '#2247b8', '#141b3f'], check: true }),
    // ---- t-shirts
    add({ id: 'barca-city-crest', cat: 'tshirts', sub: 'tees-barcelona', name: 'Barcelona City Crest Oversized T-shirt', edition: 'Off White Edition', price: 15, sizes: ADULT, material: '100% Cotton', fit: 'Oversized', url: page(87), color: { name: 'Off white', hex: '#efe8d8' },
      description: 'Off-white oversized tee. A quiet “Futbol Club Barcelona” on the front; on the back, a crest filled with the city’s skyline and Camp Nou. Wash at 30°C.', photos: ['crest-model', 'crest-front', 'crest-back', 'crest-print'] }),
    add({ id: 'lamine-white', cat: 'tshirts', sub: 'tees-barcelona', name: 'Lamine Yamal Graphic T-Shirt – Rising Star Edition', edition: 'White', price: 12, compareAt: 15, sizes: ADULT, url: page(60), color: { name: 'White', hex: '#fff' },
      description: 'A blue crest and LM10 on the front. On the back, Lamine Yamal in the number 10 shirt.', photos: ['lamine-back', 'lamine-front'] }),
    add({ id: 'lamine-blue', cat: 'tshirts', sub: 'tees-barcelona', name: 'Lamine Yamal Graphic T-Shirt – Rising Star Edition', edition: 'Dark Blue', price: 12, compareAt: 15, url: page(59), color: { name: 'Dark blue', hex: '#15224a' }, tone: ['#15224a'] }),
    add({ id: 'barca-fan-club', cat: 'tshirts', sub: 'tees-barcelona', name: 'Barcelona Fan Club Oversized T-Shirt', edition: 'Off White Edition', price: 15, url: page(85), tone: ['#efe8d8'] }),
    add({ id: 'barca-tots-units', cat: 'tshirts', sub: 'tees-barcelona', name: 'Barcelona Tots Units Oversized T-Shirt', edition: 'Off White Edition', price: 15, url: page(86), tone: ['#efe8d8'] }),
    add({ id: 'barca-camp-nou', cat: 'tshirts', sub: 'tees-barcelona', name: 'Barcelona Camp Nou Oversized T-shirt', edition: 'Off-White Edition', price: 15, url: page(88), tone: ['#efe8d8'] }),
    // ---- accessories
    add({ id: 'ball-premier', cat: 'accessories', sub: 'acc-football', name: 'Puma Premier League Official Match Football 2026', price: 22, sizes: ['5'], material: '100% TPU cover', url: page(48), description: 'Match ball with Premier League branding, for matches and training. Size 5.', photos: ['img/c/ball-premier.webp'], ball: true }),
    add({ id: 'ball-ucl', cat: 'accessories', sub: 'acc-football', name: 'Adidas UEFA Champions League Official Match Football 2026', price: 22, sizes: ['5'], material: '100% TPU cover', url: page(49), description: 'Match ball with the star panel design and official Champions League branding. Size 5.', remote: [R + '512/conversions/01KKRV6N3CFC6XJTJ59KESNS4N-high_res.jpg', R + '513/conversions/01KKRV6PSPPSWN0ZV7ZSGHPSR4-high_res.jpg'], tone: ['#e4e3e0'], ball: true }),
    add({ id: 'trophy-world', cat: 'accessories', sub: 'acc-cups', name: 'World Cup Trophy (Original Size – 36CM)', price: 22, material: 'Premium resin, gold-like finish', url: page(84), description: 'A 36 cm replica in premium resin with a gold-like finish and a green base.', photos: ['img/c/trophy.webp'], ball: true }),
    // ---- photos supplied, but no matching product page found: no price is shown
    add({ id: 'ball-trionda', cat: 'accessories', sub: 'acc-football', name: 'Trionda Pro match ball', price: null, photos: ['img/c/ball-trionda.webp'], ball: true }),
    add({ id: 'ball-laliga', cat: 'accessories', sub: 'acc-football', name: 'Puma LaLiga ball', price: null, photos: ['img/c/ball-laliga.webp'], ball: true })
  );

  /* categories: [name key, store category number] — a category with nothing readable links to its real page */
  window.DERBY_CATS = {
    kits: ['kits-wc', 'kits-2526', 'kits-player', 'kits-2627'], hoodies: ['hoodies-special', 'hoodies-madrid', 'hoodies-barcelona'],
    accessories: ['acc-football', 'acc-cups'], tshirts: ['tees-special', 'tees-barcelona', 'tees-madrid', 'tees-wc']
  };
  const N = { 'kits-wc': 1, 'kits-2526': 2, 'kits-player': 14, 'kits-2627': 15, 'hoodies-special': 5, 'hoodies-madrid': 12, 'hoodies-barcelona': 13, 'acc-football': 6, 'acc-cups': 8, 'tees-special': 7, 'tees-barcelona': 9, 'tees-madrid': 10, 'tees-wc': 11 };
  window.DERBY_LIVE = k => `https://store-derby.com/en/products?sub_category=${N[k]}`;
})();
