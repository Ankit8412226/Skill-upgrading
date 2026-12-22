# API List: Week 2 (Days 9-15, 80 APIs)

Week 1 ke 91 ke baad ye #92 se shuru hoti hain. Week 2 ke 80 APIs me Day 11 (Mongo migration) aur Day 15 (revision) me koi nayi API nahi hai.
Common rules wahi hain jo Week 1 me the: response `{ success, message, data }`, 200/201/400/404/409, fixed routes `/:id` se PEHLE.
Naya rule: Day 9 ke baad validation zod se, aur errors global error handler se (`AppError`). Service se `{error}` return karna band, `throw new AppError(message, status)` karna.

---
## Day 9: Middleware + Addresses (10)
Middleware (endpoint nahi): request logger, 404 handler, global error handler, `AppError`, async wrapper, zod validate middleware. Week 1 ke manual typeof checks ko zod schema se badlo (products, brands, suppliers, customers).
Naya data: `database/addresses.json` (id, customerId, label, line1, city, pincode, isDefault).
| # | Method | Path | Kya karti hai | Status |
|---|---|---|---|---|
| 92 | GET | /customers/:id/addresses | customer ke saare addresses | 200, 404 |
| 93 | GET | /customers/:id/addresses/default | default address (`/:addressId` se PEHLE) | 200, 404 |
| 94 | GET | /customers/:id/addresses/:addressId | ek address | 200, 404 |
| 95 | POST | /customers/:id/addresses | naya (label, line1, city, pincode 6 digit). Pehla address apne aap default | 201, 400, 404 |
| 96 | PUT | /customers/:id/addresses/:addressId | update | 200, 400, 404 |
| 97 | PATCH | /customers/:id/addresses/:addressId/default | ise default banao, baaki ka `isDefault` false | 200, 404 |
| 98 | DELETE | /customers/:id/addresses/:addressId | delete. Default tha to pehla bacha hua default ban jaye | 200, 404 |
| 99 | GET | /addresses?city=&pincode= | sab customers ke addresses ka search | 200, 400 |
| 100 | GET | /addresses/stats | city ke hisaab se count `{ Delhi: 2, ... }` | 200 |
| 101 | GET | /health | `{ status, uptime, time }` (load balancer ke liye, Day 29 me kaam aayega) | 200 |

---
## Day 10: Repository pattern + persistence + Reviews (14)
Persistence (endpoint nahi): har resource ke liye repository (`findAll`, `findById`, `create`, `update`, `remove`), JSON file me atomic write (temp file likho, phir rename), taaki restart par data na jaye.
Naya data: `database/reviews.json` (id, productId, customerId, rating, comment, status, helpful[], isVerified, createdAt). Products ke andar jo purane `reviews` hain unhe isme migrate karo, aur Day 4 ki `GET/POST /products/:id/reviews` is naye data se chalao.
| # | Method | Path | Kya karti hai | Status |
|---|---|---|---|---|
| 102 | GET | /reviews?productId=&customerId=&rating=&status= | filter ke saath list | 200, 400 |
| 103 | GET | /reviews/pending | moderation ke liye pending reviews (`/:id` se PEHLE) | 200 |
| 104 | GET | /reviews/top-helpful?n= | sabse zyada helpful votes | 200, 400 |
| 105 | GET | /reviews/recent?days= | pichhle N din ke reviews | 200, 400 |
| 106 | GET | /reviews/:id | ek review | 200, 404 |
| 107 | POST | /reviews | `{ productId, customerId, rating 1-5, comment }`. Ek customer ek product pe ek review. `isVerified` = customer ka delivered order hai us product ka | 201, 400, 404, 409 |
| 108 | PUT | /reviews/:id | rating aur comment badlo, sirf us customer ka (`customerId` body me) | 200, 400, 403, 404 |
| 109 | DELETE | /reviews/:id | delete | 200, 404 |
| 110 | PATCH | /reviews/:id/status | `approved`, `rejected` ya `pending` | 200, 400, 404 |
| 111 | POST | /reviews/:id/helpful | `{ customerId }`, ek customer ek vote, apne review pe nahi | 200, 400, 404, 409 |
| 112 | DELETE | /reviews/:id/helpful | vote wapas lo (`customerId` body me) | 200, 404 |
| 113 | POST | /reviews/:id/report | `{ customerId, reason }`, 3 reports par status `pending` ho jaye | 201, 400, 404, 409 |
| 114 | GET | /products/:id/reviews/stats | `{ average, count, breakdown 1-5, verifiedCount }` (sirf approved) | 200, 404 |
| 115 | GET | /customers/:id/reviews | customer ke apne reviews | 200, 404 |

---
## Day 11: MongoDB + Mongoose migration (0 nayi API)
Koi nayi API nahi. Setup aur steps `02-mongodb.md` me hain.
Migration ke baad Week 1 ki har API dobara hit karo. Checklist:
- Products (1-31): CRUD, queries, listing engine, categories.
- Brands, suppliers, customers, wishlist (42-61).
- Orders, cart, checkout (62-74), aur Day 7 ke order status, coupons, wallet, variants (75-91).
- Addresses aur reviews (92-115).
Controllers `async/await` ho jayenge, repository ke andar sirf Mongoose rahega, service ka logic nahi badlega.

---
## Day 12: Mongo advanced + Reports (20)
Concepts: `$group`, `$match`, `$lookup`, `$unwind`, `$project`, `$sort`, index, text index, `explain()`, transaction (order create me stock ghatana aur order banana ek saath).
Sab reports `GET` hain aur `from` aur `to` (`YYYY-MM-DD`) optional hain, galat date par 400.
| # | Method | Path | Kya karti hai | Status |
|---|---|---|---|---|
| 116 | GET | /reports/revenue-by-month?year= | har mahine ka revenue (cancelled chhodke) | 200, 400 |
| 117 | GET | /reports/revenue-by-category | category ke hisaab se revenue | 200 |
| 118 | GET | /reports/revenue-by-brand | brand ke hisaab se revenue | 200 |
| 119 | GET | /reports/top-customers?n= | sabse zyada kharch karne wale | 200, 400 |
| 120 | GET | /reports/top-products?n=&from=&to= | sabse zyada bike hue (quantity aur revenue) | 200, 400 |
| 121 | GET | /reports/customers/:id/lifetime-value | us customer ka total kharch aur order count | 200, 404 |
| 122 | GET | /reports/stock-aging | har product kitne din se nahi bika | 200 |
| 123 | GET | /reports/supplier-performance | supplier ke hisaab se products, stock, avg rating | 200 |
| 124 | GET | /reports/low-margin-products?threshold= | profit margin % threshold se kam | 200, 400 |
| 125 | GET | /reports/abandoned-carts?days= | cart jisme item hain par order nahi bana | 200, 400 |
| 126 | GET | /reports/order-funnel | status ke hisaab se count aur percentage | 200 |
| 127 | GET | /reports/cancellation-rate | cancelled / total, brand aur category ke hisaab se | 200 |
| 128 | GET | /reports/average-order-value?from=&to= | AOV | 200, 400 |
| 129 | GET | /reports/orders-by-city | customer ki city ke hisaab se orders | 200 |
| 130 | GET | /reports/membership-spend | silver, gold, platinum ka total aur avg spend | 200 |
| 131 | GET | /reports/discount-impact | kitna discount diya gaya, kitna revenue gaya | 200 |
| 132 | GET | /reports/wishlist-vs-purchase | wishlist me kitne, kitne kharide gaye | 200 |
| 133 | GET | /reports/rating-vs-sales | rating ke buckets me bikri | 200 |
| 134 | GET | /products/text-search?q= | Mongo text index se name, brand, tags me search (`/:id` se PEHLE) | 200, 400 |
| 135 | GET | /reports/dashboard-summary | revenue, orders, customers, low stock, pending returns ek response me | 200 |

---
## Day 13: Returns and refunds (18)
Naya data: `database/returns.json` (id, orderId, customerId, items[{productId, quantity, reason}], status, refundAmount, notes[], createdAt).
Status flow: `requested -> approved -> received -> refunded`, ya `requested -> rejected`. Galat transition par 409.
| # | Method | Path | Kya karti hai | Status |
|---|---|---|---|---|
| 136 | GET | /returns?status=&customerId= | list aur filter | 200, 400 |
| 137 | GET | /returns/pending | `requested` wale (`/:id` se PEHLE) | 200 |
| 138 | GET | /returns/reasons | reasons ki fixed list (damaged, wrong item, not needed...) | 200 |
| 139 | GET | /returns/stats | status ke hisaab se count, total refund | 200 |
| 140 | GET | /returns/rate-by-product?top= | kis product ki return rate sabse zyada | 200, 400 |
| 141 | GET | /returns/:id | ek return | 200, 404 |
| 142 | POST | /returns | `{ orderId, items, reason }`. Sirf `delivered` order, 7 din ke andar, quantity kharide hue se zyada nahi (pehle wale returns ghatake) | 201, 400, 404, 409 |
| 143 | PUT | /returns/:id | items ya reason badlo, sirf `requested` me | 200, 400, 404, 409 |
| 144 | DELETE | /returns/:id | sirf `requested` ho to | 200, 404, 409 |
| 145 | PATCH | /returns/:id/approve | `requested -> approved` | 200, 404, 409 |
| 146 | PATCH | /returns/:id/reject | `{ reason }`, `requested -> rejected` | 200, 400, 404, 409 |
| 147 | PATCH | /returns/:id/received | `approved -> received`, stock wapas badhao | 200, 404, 409 |
| 148 | POST | /returns/:id/refund | poora refund customer ke wallet me, `received -> refunded` | 200, 404, 409 |
| 149 | POST | /returns/:id/partial-refund | `{ amount }`, refundable se zyada nahi | 200, 400, 404, 409 |
| 150 | POST | /returns/:id/notes | admin note add karo | 201, 400, 404 |
| 151 | GET | /orders/:id/returns | us order ke returns | 200, 404 |
| 152 | GET | /customers/:id/returns | us customer ke returns | 200, 404 |
| 153 | GET | /products/:id/returns | us product ke returns | 200, 404 |

---
## Day 14: Inventory movements (18)
Naya data: `database/inventory-movements.json` (id, productId, type, quantity, balanceAfter, reason, reference, createdAt). `type` = `in`, `out`, `adjust`, `sale`, `return`, `reserve`, `release`.
Ab jo bhi stock badle wo ek movement bane: order create se `sale`, cancel aur return se `return`, Day 4 ka `PATCH /products/:id/stock` se `adjust`. Isse purane code me bhi movement likhne ka kaam jodna hai.
| # | Method | Path | Kya karti hai | Status |
|---|---|---|---|---|
| 154 | POST | /inventory/stock-in | `{ productId, quantity, supplierId, reason }`, stock badhao | 201, 400, 404 |
| 155 | POST | /inventory/stock-out | `{ productId, quantity, reason }`, stock 0 se neeche nahi | 201, 400, 404, 409 |
| 156 | POST | /inventory/adjust | `{ productId, newStock, reason }` reason zaroori, difference movement me | 201, 400, 404 |
| 157 | GET | /inventory/movements?productId=&type=&from=&to= | list aur filter | 200, 400 |
| 158 | GET | /inventory/movements/:id | ek movement | 200, 404 |
| 159 | GET | /products/:id/movements | us product ki movements | 200, 404 |
| 160 | GET | /products/:id/stock-history | har movement ke baad ka balance (running) | 200, 404 |
| 161 | GET | /inventory/low-stock?threshold= | stock threshold se kam | 200, 400 |
| 162 | GET | /inventory/out-of-stock | stock 0 | 200 |
| 163 | GET | /inventory/reorder-suggestions | `stock <= reorderLevel`, saath me supplier | 200 |
| 164 | PATCH | /products/:id/reorder-level | `{ reorderLevel }` | 200, 400, 404 |
| 165 | POST | /inventory/stock-count | `{ counts:[{productId, counted}] }`, system aur counted ka difference wapas karo | 200, 400, 404 |
| 166 | GET | /inventory/summary | total units, products, out-of-stock count | 200 |
| 167 | GET | /inventory/valuation | `sum(costPrice * stock)` aur `sum(price * stock)` | 200 |
| 168 | GET | /inventory/movement-summary?from=&to= | type ke hisaab se kitna in, kitna out | 200, 400 |
| 169 | POST | /inventory/reserve | `{ productId, quantity, orderId }`, available stock se zyada nahi | 201, 400, 404, 409 |
| 170 | POST | /inventory/release | `{ orderId }`, reserved wapas | 200, 404 |
| 171 | GET | /inventory/reserved | abhi kitna stock reserved hai | 200 |

---
## Day 15: REVISION DAY (0 nayi API)
Koi naya endpoint nahi. Ye din sirf code pakka karne ke liye hai.
1. Week 1 ki 5 APIs bina dekhe dobara likho, phir purane code se milao: stock PATCH, create order, checkout, brand update, wishlist delete.
2. `supertest` se orders aur cart ke tests: sahi input, galat id, khali body, stock kam, duplicate.
3. Apni baar-baar wali galtiyon ki list banao aur ek-ek karke code me dhundho: `const` ko dobara assign karna, missing field pe crash, apne aap se duplicate check, response ke baad `return` bhoolna.
4. Zubaani samjhao: route, controller aur service ki layering; delete pe 409 kyun; `unitPrice` client se kyun nahi; transaction kab chahiye.
5. Ek Mongo query pe `explain()` chalao aur index lagake dikhao.
6. Mai Week 2 ka poora code evaluate karunga aur Days 9-15 tick honge.

---
Week 2 total: 10 + 14 + 0 + 20 + 18 + 18 + 0 = 80. API #171 tak (91 + 80).
Day 16 (Shipments aur Invoices, 20 APIs) Week 3 me hai. Uski detailed list Week 2 khatam hone par.
