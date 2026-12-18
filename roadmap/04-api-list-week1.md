# API List: Week 1 (Days 1-7, 91 APIs)

Har API ke saath: kya karti hai, kya input leti hai, aur kaun sa status code kab dena hai.
Common rules (sab APIs par):
- Response shape: `{ success, message, data }`
- 200 ok, 201 created, 400 galat input, 404 nahi mila, 409 duplicate/conflict
- Number wali values (`id`, `price`, `min`, `max`) ko `Number()` me badlo, NaN ho to 400
- Fixed routes (`/count`, `/search`) hamesha `/:id` se PEHLE likho
- `/api/products` ka matlab base path hai

---
## Day 1: Products CRUD (6) DONE
| # | Method | Path | Kya karti hai | Status |
|---|---|---|---|---|
| 1 | GET | /products | saare products | 200 |
| 2 | GET | /products/:id | ek product | 200, 404 |
| 3 | POST | /products | naya product (body: name, price + baaki) | 201, 400 |
| 4 | PUT | /products/:id | product update (body: fields) | 200, 404 |
| 5 | PATCH | /products/:id | sirf name update (body: name) | 200, 400, 404 |
| 6 | DELETE | /products/:id | delete, deleted product return | 200, 404 |

## Day 2: Product queries (13)
| # | Method | Path | Kya karti hai | Status |
|---|---|---|---|---|
| 7 | GET | /products/count | total products ki ginti, `data: 10` | 200 |
| 8 | GET | /products/names | sirf naamon ki list (`map`) | 200 |
| 9 | GET | /products/active | `isActive === true` wale | 200 |
| 10 | GET | /products/inactive | `isActive === false` wale | 200 |
| 11 | GET | /products/in-stock | `stock >= 1` | 200 |
| 12 | GET | /products/out-of-stock | `stock === 0` | 200 |
| 13 | GET | /products/brands | unique brands (`Set`) | 200 |
| 14 | GET | /products/search?name= | naam me text match (case-insensitive, partial) | 200, 400 (name nahi diya) |
| 15 | GET | /products/price-range?min=&max= | price min se max ke beech | 200, 400 (NaN, min > max, negative) |
| 16 | GET | /products/category/:category | ek category ke products | 200, 404 (category hi nahi) |
| 17 | GET | /products/low-stock?threshold= | `stock <= threshold` (default 5) | 200, 400 |
| 18 | GET | /products/by-tag/:tag | jis product ke `tags` me tag ho | 200 |
| 19 | GET | /products/exists/:id | `{ exists: true/false }` | 200 |

## Day 3: Listing engine (6) + Categories CRUD (6)
Naya data: `database/categories.json` banao (id, name, description, isActive), 4-5 categories products se nikaal ke. `database/index.js` me add karo.
| # | Method | Path | Kya karti hai | Status |
|---|---|---|---|---|
| 20 | GET | /products?page=&limit= | pagination, response me `total`, `totalPages`, `page`, `items` (defaults page=1, limit=10) | 200, 400 |
| 21 | GET | /products?sort=price&order=desc | sort by koi field, `order` asc/desc | 200, 400 (galat field) |
| 22 | GET | /products?category=&brand=&isActive= | combined filters, jo diya wahi lagao | 200 |
| 23 | GET | /products?fields=name,price | sirf chuni hui fields return | 200, 400 |
| 24 | GET | /products/top-expensive?n= | n sabse mehnge (default 3) | 200, 400 |
| 25 | GET | /products/top-cheapest?n= | n sabse sasten (default 3) | 200, 400 |
| 26 | GET | /categories | saari categories | 200 |
| 27 | GET | /categories/:id | ek category | 200, 404 |
| 28 | POST | /categories | nayi category (name zaroori, unique) | 201, 400, 409 |
| 29 | PUT | /categories/:id | update | 200, 404, 409 |
| 30 | PATCH | /categories/:id/status | `isActive` toggle | 200, 404 |
| 31 | DELETE | /categories/:id | delete (agar products use kar rahe ho to 409) | 200, 404, 409 |
Note: #20-23 ek hi `GET /products` route par chalti hain, query ke hisaab se alag-alag kaam. Ek reusable function bana lo.

## Day 4: Aggregation, reviews, stock (10) + Brands CRUD (5)
Naya data: `database/brands.json` (id, name, country, isActive).
| # | Method | Path | Kya karti hai | Status |
|---|---|---|---|---|
| 32 | GET | /products/stats | `{ total, avgPrice, totalStock, minPrice, maxPrice }` | 200 |
| 33 | GET | /products/group-by-category | `{ Laptop: 2, Mobile: 3, ... }` count ya list | 200 |
| 34 | GET | /products/profit-margin | har product ka `price - costPrice` aur % | 200 |
| 35 | GET | /products/inventory-value | `sum(price * stock)` | 200 |
| 36 | GET | /products/top-rated | average rating ke hisaab se sorted (reviews ka avg) | 200 |
| 37 | GET | /products/:id/final-price | `price` minus `discount%` | 200, 404 |
| 38 | GET | /products/:id/rating-summary | `{ average, count, breakdown 1-5 }` | 200, 404 |
| 39 | GET | /products/:id/reviews | us product ke reviews | 200, 404 |
| 40 | POST | /products/:id/reviews | review add (customerId, rating 1-5, comment). Ek customer ek review | 201, 400, 404, 409 |
| 41 | PATCH | /products/:id/stock | body `{ change: -2 }` ya `{ change: 5 }`, stock 0 se neeche nahi | 200, 400, 404 |
| 42 | GET | /brands | saare brands | 200 |
| 43 | GET | /brands/:id | ek brand | 200, 404 |
| 44 | POST | /brands | naya brand (name unique) | 201, 400, 409 |
| 45 | PUT | /brands/:id | update | 200, 404 |
| 46 | DELETE | /brands/:id | delete (products use kar rahe hon to 409) | 200, 404, 409 |

## Day 5: Suppliers (6), Customers (5), Wishlist (3), Product supplier (1)
| # | Method | Path | Kya karti hai | Status |
|---|---|---|---|---|
| 47 | GET | /suppliers | list (`?isActive=` filter) | 200 |
| 48 | GET | /suppliers/:id | ek supplier | 200, 404 |
| 49 | POST | /suppliers | naya (name, city, rating 0-5, deliveryDays) | 201, 400 |
| 50 | PUT | /suppliers/:id | update | 200, 404 |
| 51 | DELETE | /suppliers/:id | delete, agar uske products hon to 409 | 200, 404, 409 |
| 52 | GET | /suppliers/:id/products | us supplier ke saare products | 200, 404 |
| 53 | GET | /customers | list (`?membership=&city=`) | 200 |
| 54 | GET | /customers/:id | ek customer | 200, 404 |
| 55 | POST | /customers | naya (name, email unique, city, membership) | 201, 400, 409 |
| 56 | PUT | /customers/:id | update | 200, 404, 409 |
| 57 | DELETE | /customers/:id | soft delete: `isActive = false`, hataana nahi | 200, 404 |
| 58 | GET | /customers/:id/wishlist | wishlist ke products (id se poora product) | 200, 404 |
| 59 | POST | /customers/:id/wishlist | body `{ productId }`, duplicate nahi | 201, 400, 404, 409 |
| 60 | DELETE | /customers/:id/wishlist/:productId | wishlist se hatao | 200, 404 |
| 61 | GET | /products/:id/supplier | product ka supplier | 200, 404 |

## Day 6: Orders core (5) + Cart (8)
Naya data: `database/carts.json` (customerId, items[{productId, quantity}]).
| # | Method | Path | Kya karti hai | Status |
|---|---|---|---|---|
| 62 | GET | /orders | saare orders | 200 |
| 63 | GET | /orders/:id | ek order | 200, 404 |
| 64 | POST | /orders | body `{ customerId, items:[{productId, quantity}] }`. Check: customer hai, product hai, stock kaafi hai. Stock ghatao, total nikalo, status `pending` | 201, 400, 404, 409 (stock kam) |
| 65 | GET | /customers/:id/orders | us customer ke orders | 200, 404 |
| 66 | GET | /orders?status=&from=&to= | status aur date range se filter | 200, 400 |
| 67 | GET | /carts/:customerId | customer ka cart | 200, 404 |
| 68 | POST | /carts/:customerId/items | item add (productId, quantity), same product ho to quantity badhao | 201, 400, 404 |
| 69 | PATCH | /carts/:customerId/items/:productId | quantity badlo | 200, 400, 404 |
| 70 | DELETE | /carts/:customerId/items/:productId | ek item hatao | 200, 404 |
| 71 | DELETE | /carts/:customerId | poora cart khali | 200, 404 |
| 72 | GET | /carts/:customerId/total | cart ka total (discount ke baad) | 200, 404 |
| 73 | GET | /carts/:customerId/validate | check: sab items stock me hain? `{ valid, problems:[] }` | 200, 404 |
| 74 | POST | /carts/:customerId/checkout | cart se order banao, cart khali karo | 201, 400, 404, 409 |

## Day 7: Order lifecycle, coupons, wallet (12) + Variants (5)
Naya data: `database/variants.json` (id, productId, sku, color, size, price, stock).
| # | Method | Path | Kya karti hai | Status |
|---|---|---|---|---|
| 75 | PATCH | /orders/:id/status | sirf sahi order: pending -> shipped -> delivered | 200, 400, 404, 409 (galat transition) |
| 76 | POST | /orders/:id/cancel | sirf pending/shipped ho to; stock wapas, payment refund | 200, 404, 409 |
| 77 | GET | /coupons | sirf valid (active aur expire nahi hua) | 200 |
| 78 | POST | /coupons | naya (code unique, type percentage/fixed, value, minOrder, maxDiscount, expiresAt) | 201, 400, 409 |
| 79 | PUT | /coupons/:code | update | 200, 404 |
| 80 | DELETE | /coupons/:code | delete | 200, 404 |
| 81 | POST | /coupons/validate | body `{ code, orderAmount }`, discount kitna milega nikalo | 200, 400, 404 |
| 82 | POST | /orders/:id/apply-coupon | order par coupon lagao (minOrder, expiry, maxDiscount check) | 200, 400, 404, 409 |
| 83 | POST | /customers/:id/wallet/add | wallet me paisa daalo (amount > 0) | 200, 400, 404 |
| 84 | POST | /orders/:id/pay-with-wallet | wallet se pay, balance kam ho to 400, payment status `paid` | 200, 400, 404, 409 |
| 85 | GET | /orders/stats | `{ totalOrders, revenue, byStatus:{...} }` | 200 |
| 86 | GET | /orders/top-products | sabse zyada bike hue products | 200 |
| 87 | GET | /products/:id/variants | product ke variants | 200, 404 |
| 88 | POST | /products/:id/variants | naya variant (sku unique) | 201, 400, 404, 409 |
| 89 | PUT | /variants/:id | update | 200, 404 |
| 90 | PATCH | /variants/:id/stock | variant ka stock badlo | 200, 400, 404 |
| 91 | DELETE | /variants/:id | delete | 200, 404 |

---
Week 1 total: 6 + 13 + 12 + 15 + 15 + 13 + 17 = 91.
Har din ke baad "evaluate day N" bolna. Week 2 ki detailed list (Days 8-14) mai Week 1 khatam hone par bana dunga, taaki jo tumne Week 1 me design badla ho wo usme aa jaye.
