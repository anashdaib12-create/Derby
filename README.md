# Derby Store

Static site (HTML, CSS, JavaScript, no build step). Open it through any web server.

- `catalogue.js`: kits, T-shirts and accessories (names, prices, sizes, players, photos). `data.js`: the five hoodies, the hero scenes and the settings.
- `i18n.js`: all English and Arabic text.
- `store.js` / `store.css`: home sections and category pages. `shop.js`: bag, product page, checkout. `rack.js`: the hoodie rail.

## Before taking real orders

Checkout needs a place to send orders. Put the address of an order service in `orderEndpoint` in `data.js` (it receives each order as JSON by POST). Until then, customers see a message that the order could not be placed.
