# Kaun sa code kis file me likhna hai

## Ek rule (bas ye yaad rakho)
URL ka pehla word (`/api/<ye>`) decide karta hai kaun si files me code jayega.
- `/api/products/...` har API, chahe `/:id/reviews` ho ya `/stats`, products ki files me.
- `/api/customers/:id/orders` pehla word customers hai, to customer files me (service `db.orders` bhi padh sakti hai).
- `/api/orders/:id/apply-coupon` pehla word orders hai, to order files me.

Har resource ki 3 files hoti hain, aur teeno ka kaam alag hai:

| File | Kya likhna hai | Kya nahi likhna |
|---|---|---|
| `routes/<x>.routes.js` | URL aur method ko controller se jodna (`router.route(...)`) | Koi logic nahi |
| `controllers/<x>.controller.js` | `req` se data nikalna, validation (400), service call, status code (200, 404...) | `db` seedha nahi chhoona |
| `services/<x>s.service.js` | Asli logic: `db` par filter, find, push, splice, calculation. Data return karo, `null` ya `{error}` agar fail | `req` ya `res` nahi |

Flow: `route -> controller -> service -> db (database/*.json)`.

## Folder structure
```
database/               data (JSON) + index.js (db export)
src/server.js           app, middleware, app.use('/api/...') mounts
src/routes/             <resource>.routes.js
src/controllers/        <resource>.controller.js
src/services/           <resource>s.service.js
```
Naam ka pattern: routes aur controller singular (`brand.routes.js`), service plural (`brands.service.js`).

## Kaun si resource kahan (files ban chuki hain)

| Resource | Base URL | Routes | Controller | Service | Data | Kab |
|---|---|---|---|---|---|---|
| Products | /api/products | product.routes.js | product.controller.js | products.service.js | products.json | Day 1-4, 7 (ban gayi) |
| Categories | /api/categories | category.routes.js | category.controller.js | categories.service.js | categories.json | Day 3 (done) |
| Brands | /api/brands | brand.routes.js | brand.controller.js | brands.service.js | brands.json (ban gaya) | Day 4 |
| Suppliers | /api/suppliers | supplier.routes.js | supplier.controller.js | suppliers.service.js | suppliers.json | Day 5 |
| Customers | /api/customers | customer.routes.js | customer.controller.js | customers.service.js | customers.json | Day 5 |
| Orders | /api/orders | order.routes.js | order.controller.js | orders.service.js | orders.json | Day 6-7 |
| Carts | /api/carts | cart.routes.js | cart.controller.js | carts.service.js | carts.json (Day 6 par banega) | Day 6 |
| Coupons | /api/coupons | coupon.routes.js | coupon.controller.js | coupons.service.js | coupons.json | Day 7 |
| Variants | /api/variants | variant.routes.js | variant.controller.js | variants.service.js | variants.json (Day 7 par banega) | Day 7 |

Sab files bana di gayi hain (abhi sirf imports hain), aur `src/server.js` me saare `app.use('/api/...')` lage hain. Tumhe sirf function likhne hain.

## Day 4: har API kis file me (#32 se #46)

| # | API | Routes | Controller | Service |
|---|---|---|---|---|
| 32 | GET /products/stats | product.routes | product.controller | products.service |
| 33 | GET /products/group-by-category | product.routes | product.controller | products.service |
| 34 | GET /products/profit-margin | product.routes | product.controller | products.service |
| 35 | GET /products/inventory-value | product.routes | product.controller | products.service |
| 36 | GET /products/top-rated | product.routes | product.controller | products.service |
| 37 | GET /products/:id/final-price | product.routes | product.controller | products.service |
| 38 | GET /products/:id/rating-summary | product.routes | product.controller | products.service |
| 39 | GET /products/:id/reviews | product.routes | product.controller | products.service |
| 40 | POST /products/:id/reviews | product.routes | product.controller | products.service |
| 41 | PATCH /products/:id/stock | product.routes | product.controller | products.service |
| 42-46 | Brands CRUD (list, get, POST, PUT, DELETE) | brand.routes | brand.controller | brands.service |

Dhyan: `/stats`, `/group-by-category`, `/profit-margin`, `/inventory-value`, `/top-rated` ko `/:id` wale route se PEHLE likho. Brand DELETE me check: us brand ke products hon to 409 (service `db.products` padhegi).

## Day 5 (#47 se #61)

| # | API | Files |
|---|---|---|
| 47-51 | Suppliers CRUD | supplier.* |
| 52 | GET /suppliers/:id/products | supplier.* (service `db.products` padhegi) |
| 53-57 | Customers CRUD (soft delete) | customer.* |
| 58-60 | Wishlist (GET, POST, DELETE) `/customers/:id/wishlist...` | customer.* |
| 61 | GET /products/:id/supplier | product.* (service `db.suppliers` padhegi) |

## Day 6 (#62 se #74)

| # | API | Files |
|---|---|---|
| 62-64, 66 | Orders list, by id, create, filter | order.* |
| 65 | GET /customers/:id/orders | customer.* (service `db.orders` padhegi) |
| 67-73 | Cart (get, add item, update qty, remove item, clear, total, validate) | cart.* |
| 74 | POST /carts/:customerId/checkout | cart.* (service order bana ke `db.orders` me push karegi) |
Naya data: `database/carts.json` (Day 6 par bata dena, main bana dunga) aur `database/index.js` me add.

## Day 7 (#75 se #91)

| # | API | Files |
|---|---|---|
| 75-76 | PATCH /orders/:id/status, POST /orders/:id/cancel | order.* |
| 77-81 | Coupons CRUD + POST /coupons/validate | coupon.* |
| 82 | POST /orders/:id/apply-coupon | order.* (service `db.coupons` padhegi) |
| 83 | POST /customers/:id/wallet/add | customer.* |
| 84 | POST /orders/:id/pay-with-wallet | order.* (service `db.customers` ka wallet ghatayegi) |
| 85-86 | GET /orders/stats, /orders/top-products | order.* |
| 87-88 | GET aur POST /products/:id/variants | product.* |
| 89-91 | PUT /variants/:id, PATCH /variants/:id/stock, DELETE /variants/:id | variant.* |
Naya data: `database/variants.json` (Day 7 par bana dunga).

## Kaam ka tareeka (har API ke liye)
1. Service me function likho, `node -e` ya curl se sochkar test karo.
2. Controller me `req` se data lo, validate karo, service call karo, status code do.
3. Route me jodo (fixed routes `/:id` se pehle).
4. curl se hit karo: sahi input, galat input, missing id.

## Week 2 (Days 9-15, #92 se #171)
Rule wahi hai: URL ka pehla shabd file decide karta hai. Naye resources ki files (routes, controller, service) us din ke shuru me banani hain.

| # | API | Files |
|---|---|---|
| 92-98 | /customers/:id/addresses... | customer.* (service `db.addresses` padhegi) |
| 99-100 | /addresses, /addresses/stats | address.* (nayi files) |
| 101 | GET /health | server.js me ya health.* |
| 102-113 | /reviews... | review.* (nayi files) |
| 114 | GET /products/:id/reviews/stats | product.* |
| 115 | GET /customers/:id/reviews | customer.* |
| 116-133, 135 | /reports/... | report.* (nayi files) |
| 134 | GET /products/text-search | product.* (`/:id` se pehle) |
| 136-150 | /returns... | return.* (nayi files) |
| 151 | GET /orders/:id/returns | order.* |
| 152 | GET /customers/:id/returns | customer.* |
| 153 | GET /products/:id/returns | product.* |
| 154-158, 165-171 | /inventory/... | inventory.* (nayi files) |
| 159-160, 164 | /products/:id/movements, stock-history, reorder-level | product.* |
Naya data: `addresses.json` (Day 9), `reviews.json` (Day 10), `returns.json` (Day 13), `inventory-movements.json` (Day 14). Mai ye aur skeleton files us din bana dunga.

