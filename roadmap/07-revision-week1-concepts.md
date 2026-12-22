# Revision: Week 1 (91 APIs) ke concepts aur methods

Ye file tumhare apne code se bani hai. Har concept ke saath file aur line likhi hai, wahan jaake code padho.
Rule: code ko dekh ke padhna nahi hai, har section ke baad file band karo aur wahi cheez khaali file me likh ke dekho.

## Part 1: Request ka safar (har API me yahi hota hai)

```
curl -> server.js (express.json) -> routes -> controller -> service -> db (memory) -> wapas controller -> res.json
```

| Layer | Kya karta hai | Kya NAHI karta |
|---|---|---|
| routes | URL aur method ko controller se jodta hai | logic |
| controller | `req` se id/query/body nikalta hai, service ko call, error string ko status code me badalta hai | data touch nahi karta |
| service | asli logic: validation, find, calculate, db badalna | `req`/`res` nahi jaanta |
| db | `database/index.js` ke JSON arrays, memory me. Restart pe reset | |

Padho: `src/routes/order.routes.js`, `src/controllers/order.controller.js`, `src/services/orders.service.js`. Ek API (`POST /orders`) ko upar se neeche trace karo.

Yaad rakho:
- `router.route('/x').get(...)`: fixed routes (`/count`, `/stats`, `/top-products`) HAMESHA `/:id` se pehle, warna `:id` unhe kha leta hai.
- Service me `null` ya `{error:"..."}` return, controller me 400/404/409 ka mapping.
- `req.params` aur `req.query` hamesha string hote hain, isliye `Number()` wahan lagta hai. `req.body` JSON hai, isliye number number hi aata hai, wahan `Number.isInteger(x)` seedha.

## Part 2: HTTP status codes (kab kaunsa)

| Code | Kab | Tumhare code me example |
|---|---|---|
| 200 | GET/PUT/PATCH/DELETE sahi | sab jagah |
| 201 | POST se naya bana | createOrder, addBrand |
| 400 | client ne galat data bheja | quantity string, rating 6 |
| 404 | id/resource mila hi nahi | product 999 |
| 409 | data sahi hai par state se takra raha hai | duplicate email, stock kam, brand in use, order already delivered |

400 vs 409 ka farak: 400 = request hi galat. 409 = request theek hai par abhi system ki haalat me nahi ho sakta.

## Part 3: Array methods (tumhare code me kitni baar aaye)

`.trim` 72, `.find` 32, `.toLowerCase` 30, `.filter` 24, `.map` 23, `.some` 21, `.reduce` 14, `.toFixed` 13, `.includes` 13, `.push` 12, `.splice` 9, `.slice` 8, `.sort` 5, `.findIndex` 5, `.indexOf` 3.

| Method | Kya deta hai | Kab use karna | Tumhare code me |
|---|---|---|---|
| `find(fn)` | pehla match ya `undefined` | ek record chahiye (by id) | har `getXById` |
| `findIndex(fn)` | position ya `-1` | splice/delete karna ho | `carts.service.js:112`, `variants.service.js:118` |
| `indexOf(x)` | position ya `-1` (value se, fn nahi) | primitive ya same object reference | wishlist `customers.service.js:143`, `brands.service.js:62` |
| `some(fn)` | `true/false` | sirf "hai ya nahi" | duplicate check, "brand in use": `brands.service.js:34,58` |
| `filter(fn)` | naya array (sab match) | list nikalni | in-stock, by-category, orders of customer |
| `map(fn)` | naya array, same length | har item ko badalna/shape dena | `orders.service.js:240` (top-products shape) |
| `reduce(fn, start)` | ek single value | total, count, group-by | `carts.service.js:137`, `orders.service.js:219` |
| `flatMap(fn)` | map + ek level flat | orders ke andar ke items ek list me | `orders.service.js:232` |
| `sort(fn)` | SAME array badalta hai | ranking | `products.service.js:220` |
| `slice(a,b)` | copy ka hissa, original safe | pagination, top N | `products.service.js:198` |
| `splice(i,n)` | original me se hata deta hai, hataya hua array deta | delete | `products.service.js:48` |
| `push` | end me jodta hai | create | createOrder |
| `includes` | array/string me value hai? | enum check (`["UPI","COD","CARD"].includes`) | createOrder |

Sabse zaroori farak:
1. `find` vs `filter` vs `some`: ek record / list / bas haan-na.
2. `findIndex` vs `indexOf`: fn se dhundna vs value se dhundna.
3. `sort` original ko badalta hai, isiliye `[...getAllProduct()].sort(...)` likha hai (`products.service.js:220`). Bina copy ke sort karoge to db ka order badal jayega.
4. `slice` copy deta hai, `splice` original badalta hai. Naam me sirf `p` ka farak hai, kaam alag.
5. `splice(i,1)` ek array deta hai, isliye `[0]` lagake object nikalte ho (`products.service.js:48`).

### reduce ko samjho (sabse mushkil, sabse zyada kaam ka)

```js
cart.items.reduce((sum, item) => sum + price*quantity, 0)
```
- `sum` accumulator hai, `0` uski shuruaat.
- Har item pe tum naya `sum` return karte ho, wahi agle round me `sum` banta hai.
- Group-by ke liye start `{}` hota hai: `acc[key] = (acc[key] ?? 0) + 1; return acc;` (`orders.service.js:219`, `products.service.js:244`).
- `return acc` bhoolna sabse common bug hai.

Practice (bina dekhe likho): customer ka cart total, status ke hisaab se order count, category ke hisaab se product count.

## Part 4: Value aur type checks

| Check | Kab |
|---|---|
| `Number.isInteger(x)` | body me id/quantity (strict, string reject) |
| `typeof x === "string"` | body ke text fields |
| `Number(x)` + `isNaN` | URL param/query (hamesha string aata hai) |
| `x ?? 0` | sirf `null`/`undefined` pe default |
| `x \|\| 0` | `0`, `""`, `false` pe bhi default (dhyan se) |
| `?.` | optional chaining, `a?.b` agar `a` undefined to crash nahi |
| `req.body ?? {}` | body na aaye to crash se bachao |
| `.trim()` | text me sirf spaces ko reject karne ke liye |
| `.toLowerCase()` | duplicate check case ignore |

`??` vs `||`: `stock ?? 0` me stock 0 ho to 0 hi rahega. `stock || 10` me 0 hote hi 10 ho jayega, ye bug hai.

Dates: `YYYY-MM-DD` string hain, isliye `<` `>` se lexicographically compare ho jate hain (`coupons.service.js:114`). `new Date().toISOString().slice(0,10)` aaj ki date.

Paise: `Number(x.toFixed(2))`, kyunki `toFixed` string deta hai (`orders.service.js:79`).

## Part 5: Business logic ke patterns (interview me yahi poochte hain)

1. **Soft delete**: customer `isActive=false`, data delete nahi (audit, orders ka history bacha rehta hai).
2. **Delete pe 409**: brand/supplier/category kisi product me use ho to delete nahi (referential integrity ka manual version). Mongo/SQL me ye foreign key karti hai.
3. **Two-pass stock**: pehle saare items ke checks, phir stock ghatao. Beech me fail hua to aadha stock ghat chuka hota. (`createOrder`)
4. **Price server se**: `unitPrice` client se nahi lete, product se lete hain. Client pe bharosa nahi.
5. **Snapshot**: order me price copy hota hai, product ka price baad me badle to purana order na badle.
6. **State machine**: `pending -> shipped -> delivered`, cancel sirf pending/shipped se. Galat transition pe 409.
7. **Compensation**: cancel pe stock wapas, payment `refunded`, wallet refund. Jo karte waqt badla, wapas uska ulta.
8. **Idempotency ka bij**: ek order pe ek hi coupon, paid order dobara pay nahi hota.
9. **Cap**: coupon `maxDiscount` (percentage ko limit).
10. **Unique key**: SKU/email/coupon code, case ignore karke.
11. **Aggregation**: stats, top-products, rating-summary, inventory-value, sab `filter + reduce + sort + slice`.
12. **Pagination**: `startIndex = (page-1)*limit`, `slice(startIndex, startIndex+limit)`.

## Part 6: Jo galtiyan Week 1 me hui (dobara mat karna)

- `const id = Number(id)` redeclare, `res.staus` typo, `(req,res)` bhool jana.
- `.find` ke baad `[0]` lagana (cart duplicate bug).
- `!` bhool jana (`if(!x)`), `orders` vs `db.orders`.
- `toLowerCase` bina `()` ke.
- `Number()` ko body pe lagana, strict check ka matlab khatam.
- `const` ko reassign karna.
- Fixed route ko `/:id` ke baad likhna.
- `return` bhool jana, `res.json` do baar bhejna.

## Part 7: Padhne ka order (2 din)

Din A (padho aur trace karo):
1. `products.service.js` (Day 1-4): find/filter/sort/slice/reduce, saare patterns yahin hain.
2. `brands.service.js` (chhota): update, duplicate check, 409.
3. `customers.service.js`: soft delete, wishlist (indexOf+splice).
4. `carts.service.js`: reduce total, findIndex+splice.
5. `orders.service.js`: createOrder, status, cancel, coupon, wallet.

Din B (bina dekhe likho, phir apne purane code se compare):
1. `GET /products/stats`
2. `POST /brands` (validation + 409)
3. `DELETE /customers/:id/wishlist/:productId`
4. `GET /carts/:customerId/total`
5. `PATCH /orders/:id/status`
6. `POST /orders/:id/cancel` (stock wapas aur payment refund)

Jo adhura rahe use is file me likh lo, wahi tumhari weak list hai.

## Part 8: Khud se pucho (bina code dekhe jawab do)

1. `find`, `filter`, `some` me kya farak hai aur kab kaunsa?
2. `sort` ke baad original array kyun badal jata hai, aur kaise bachaoge?
3. `slice` aur `splice` me farak?
4. `req.params.id` string kyun hai, `req.body.id` kyun nahi?
5. 400, 404, 409 me kab kaunsa?
6. `??` aur `||` me farak? `stock || 5` ka kya bug hai?
7. createOrder me stock ghatane se pehle saare checks kyun?
8. Order me `unitPrice` kyun copy hota hai?
9. Brand delete pe 409 kyun, cascade kyun nahi?
10. Cancel pe kya kya wapas karna padta hai?
11. `/stats` ko `/:id` se pehle kyun likhte hain?
12. `reduce` me `return acc` bhool gaye to kya hoga?
13. Memory ke `db` me kya problem hai (restart)? Isiliye Day 10 persistence aur Day 11 Mongo.
