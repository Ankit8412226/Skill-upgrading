# Week 1 Notes (aasaan bhasha me)

Ye notes shuru se padho. Har cheez ka format: **kya hai, example, output, tumhare project me kahan aaya.**
Examples chhote hain, tum inhe `node` me chala ke dekh sakte ho: `node -e 'console.log(...)'` ya ek `test.js` file me.

Index:
1. Variables aur Types
2. Truthy aur Falsy
3. Conditions (if, &&, ||, ??, ?:)
4. String ke methods
5. Number ke methods aur checks
6. Object
7. Array ke methods (map, filter, find, some, reduce, sort, slice, splice)
8. Function (arrow function)
9. Validation kaise likhte hain
10. Express: request se response tak
11. Status codes
12. Project ke patterns
13. Common galtiyan
14. Quick cheat sheet

---

## 1. Variables aur Types

```js
const name = "Ankit"     // const: dobara value nahi de sakte
let count = 0            // let: badal sakte ho
count = 5
```
`const` default rakho. Jo badalna hai wahi `let`.
Dhyan do: `const arr = []` me `arr.push(1)` chalta hai (andar ka data badal sakta hai), par `arr = [1]` nahi chalta (naya assign).

Types:

| Type | Example | Check kaise |
|---|---|---|
| string | `"hello"` | `typeof x === "string"` |
| number | `10`, `3.5` | `typeof x === "number"` |
| boolean | `true`, `false` | `typeof x === "boolean"` |
| undefined | jab value di hi nahi | `x === undefined` |
| null | jaan bujh ke "kuch nahi" | `x === null` |
| object | `{id:1}` | `typeof x === "object"` |
| array | `[1,2]` | `Array.isArray(x)` |

Do ajeeb baatein:
- `typeof [1,2]` bhi `"object"` deta hai. Array check ke liye `Array.isArray(x)` use karo.
- `typeof null` bhi `"object"` deta hai (JS ki purani galti). `null` ko `x === null` se check karo.
- `typeof NaN` `"number"` hai, par NaN ka matlab "number nahi hai". `isNaN(x)` se check karo.

Equality:
```js
5 === 5      // true
5 === "5"    // false  (type bhi dekhta hai)
5 == "5"     // true   (type badal ke dekhta hai, isse bacho)
```
Hamesha `===` aur `!==` likho.

---

## 2. Truthy aur Falsy

`if (x)` me JS x ko true ya false maanta hai.

**Falsy (sirf ye 6):** `false`, `0`, `""` (khaali string), `null`, `undefined`, `NaN`.
Baaki sab truthy hai, jaise `"0"`, `[]`, `{}`, `-1`.

```js
if ("") {}       // nahi chalega
if ([]) {}       // CHALEGA (khaali array bhi truthy hai)
if (0) {}        // nahi chalega
```
Isiliye khaali array check karna ho to `arr.length === 0` likho, `!arr` nahi.

Tumhare project me: `if (!product)` ka matlab "product mila hi nahi (undefined)".

---

## 3. Conditions

### if / else
```js
if (stock === 0) {
  return { error: "Out of stock" }
}
```

### && (aur), || (ya), ! (ulta)
```js
age > 18 && hasId          // dono true ho to true
isAdmin || isOwner         // koi ek true ho to true
!isActive                  // ulta
```
Tumhare code me: `if (!Number.isInteger(id) || id <= 0)`: id number nahi hai YA 0 se chhota hai, to galat.

### Early return (sabse zaroori pattern)
Galat cheez pehle pakdo aur return karo. Sahi code neeche seedha chalta hai.
```js
if (!product) return null
if (product.stock < qty) return { error: "Insufficient stock" }
// yahan aate aate sab sahi hai
```

### Ternary `? :`
```js
const label = stock > 0 ? "In stock" : "Out of stock"
```
Matlab: `condition ? agar_true : agar_false`.

### `??` aur `||` ka farak (interview me aata hai)
```js
0 || 10       // 10   (0 falsy hai, isliye 10 mila)
0 ?? 10       // 0    (?? sirf null/undefined pe badalta hai)
undefined ?? 10   // 10
null ?? 10        // 10
```
Stock jaise number me hamesha `??` likho: `product.stock ?? 0`. `||` likhoge to 0 wala valid stock bhi badal jayega.

### Optional chaining `?.`
```js
user?.address?.city     // user ya address undefined ho to crash nahi, undefined milta hai
```

### Default value
```js
const { page = 1, limit = 10 } = req.query     // page na aaye to 1
```

---

## 4. String ke methods

| Method | Kya karta hai | Example | Output |
|---|---|---|---|
| `trim()` | dono taraf ke spaces hatata hai | `"  hi  ".trim()` | `"hi"` |
| `toLowerCase()` | chhote letters | `"ABC".toLowerCase()` | `"abc"` |
| `toUpperCase()` | bade letters | `"abc".toUpperCase()` | `"ABC"` |
| `includes(x)` | andar hai? | `"iphone".includes("pho")` | `true` |
| `startsWith(x)` | shuru me hai? | `"iphone".startsWith("ip")` | `true` |
| `slice(a,b)` | hissa kaatna | `"2026-12-22".slice(0,10)` | `"2026-12-22"` |
| `split(sep)` | array banata hai | `"a,b,c".split(",")` | `["a","b","c"]` |
| `localeCompare(b)` | alphabetical compare (sort ke liye) | `"a".localeCompare("b")` | `-1` |
| `.length` | lambai | `"abc".length` | `3` |

Validation me trim kyun: `"   "` (sirf spaces) bhi string hai. `name.trim() === ""` se pakadte hain.

Case ignore karke compare:
```js
"Nike".toLowerCase() === "NIKE".toLowerCase()   // true
```
Duplicate email, brand, SKU, coupon code me yahi kiya hai.

Template string (backtick):
```js
const msg = `product with id ${id} not found`
```

Regex (pattern check):
```js
/^\d{4}-\d{2}-\d{2}$/.test("2026-12-22")   // true  (date format)
```
`\d` = digit, `{4}` = chaar baar, `^` shuru, `$` ant.

---

## 5. Number ke methods aur checks

| Cheez | Matlab | Example | Output |
|---|---|---|---|
| `Number("12")` | string ko number | `Number("12")` | `12` |
| `Number("abc")` | | | `NaN` |
| `Number("")` | khaali string 0 ban jaati hai (dhyan!) | | `0` |
| `isNaN(x)` | NaN hai? | `isNaN(Number("abc"))` | `true` |
| `Number.isInteger(x)` | poora number (decimal nahi), aur type number | `Number.isInteger(5)` | `true` |
| | | `Number.isInteger("5")` | `false` |
| | | `Number.isInteger(5.5)` | `false` |
| `toFixed(2)` | 2 decimal, STRING deta hai | `(3.14159).toFixed(2)` | `"3.14"` |
| `Math.round(x)` | nazdeeki poora | `Math.round(2.5)` | `3` |
| `Math.max(a,b)` | bada | `Math.max(1,9)` | `9` |
| `Math.min(a,b)` | chhota | | |
| `%` | bacha hua | `10 % 3` | `1` |

Paise ka rounding:
```js
Number((19.999).toFixed(2))    // 20   (toFixed string deta hai, Number se wapas number)
```

### Sabse zaroori rule (tumne khud seekha)
- **URL ka data (`req.params`, `req.query`) hamesha STRING hota hai.** `/products/5` me id `"5"` hai. Isliye `Number(req.params.id)` lagana padta hai.
- **Body ka data (`req.body`) JSON hai**, number number hi aata hai. Isliye wahan `Number()` mat lagao, seedha `Number.isInteger(x)` se check karo. Agar client `"5"` bheje to wo galat hai, 400 do.

```js
const id = Number(req.params.id)           // URL se: convert
if (!Number.isInteger(req.body.quantity))  // body se: seedha check
```

Percent discount:
```js
const finalPrice = price - price * discount / 100
// 1000 aur 10% -> 1000 - 100 = 900
```

---

## 6. Object

```js
const product = { id: 1, name: "Phone", price: 1000 }
product.name          // "Phone"
product["price"]      // 1000
product.stock = 5     // naya field jodna
delete product.stock  // hatana
```

Destructuring (field bahar nikalna):
```js
const { name, price } = product
```

Spread (copy aur merge):
```js
const copy = { ...product }                    // copy
const updated = { ...product, price: 900 }     // copy + price badla
const arr2 = [...arr1]                         // array ki copy
```
Spread shallow copy hai. Andar ka array/object share rehta hai.

Useful:
```js
Object.keys(obj)      // keys ka array
Object.values(obj)    // values ka array (tumne top-products me use kiya)
Object.entries(obj)   // [key, value] pairs
```

Reference ka concept (bohot zaroori):
```js
const a = { x: 1 }
const b = a          // b ALAG copy nahi hai, wahi object hai
b.x = 2
a.x                  // 2
```
Tumhare project me `find()` jo object deta hai wo `db` ka asli object hai. Usme badlav karoge to `db` badal jayega. Isiliye update me seedha `data.name = name` kaam karta hai.

---

## 7. Array ke methods

Sab ke liye ye array lo:
```js
const products = [
  { id: 1, name: "Phone",  price: 1000, stock: 5 },
  { id: 2, name: "Laptop", price: 5000, stock: 0 },
  { id: 3, name: "Cable",  price: 100,  stock: 20 }
]
```

### find: pehla match (ek object) ya undefined
```js
products.find(p => p.id === 2)      // { id:2, name:"Laptop", ... }
products.find(p => p.id === 99)     // undefined
```
Use: id se ek record.

### filter: sab match (naya array)
```js
products.filter(p => p.stock > 0)   // Phone aur Cable
products.filter(p => p.id === 99)   // []   (khaali array, undefined nahi)
```
Use: in-stock list, kisi customer ke orders.

### map: har item ko badalke naya array (length same)
```js
products.map(p => p.name)                       // ["Phone","Laptop","Cable"]
products.map(p => ({ name: p.name, price: p.price }))   // sirf 2 field wale objects
```
Use: response ka shape badalna, sirf names nikalna. Object return karna ho to `({ ... })` bracket lagao.

### some: kya koi ek bhi match? (true/false)
```js
products.some(p => p.stock === 0)    // true
```
Use: duplicate check, "brand use ho raha hai kya".

### every: kya SAB match? (true/false)
```js
products.every(p => p.price > 50)    // true
```

### includes: value array me hai?
```js
["UPI","COD","CARD"].includes("COD")   // true
```

### findIndex: position (ya -1)
```js
products.findIndex(p => p.id === 3)   // 2
products.findIndex(p => p.id === 99)  // -1
```
Use: delete karne se pehle position chahiye.

### indexOf: value se position
```js
[10, 20, 30].indexOf(20)    // 1
```
Wishlist (`[1,3,5]`) jaise simple array me use kiya.

### find vs filter vs some vs findIndex (yaad rakho)
| Chahiye | Use |
|---|---|
| ek record | `find` |
| saari matching list | `filter` |
| sirf haan ya na | `some` |
| position | `findIndex` |

### push: end me jodo
```js
products.push({ id: 4, name: "Mouse", price: 300, stock: 8 })
```

### splice: original me se hatana
```js
const removed = products.splice(1, 1)   // index 1 se 1 item hatao
removed[0]                              // hataya hua object
```
`splice(index, kitne)`. Ye ORIGINAL array badalta hai. Hataya hua array deta hai, isliye `[0]`.

### slice: copy ka hissa (original safe)
```js
[1,2,3,4,5].slice(0, 3)   // [1,2,3]
[1,2,3,4,5].slice(2)      // [3,4,5]
```
`slice(start, end)`, end shamil nahi. Use: pagination, top N.

Pagination ka formula:
```js
const start = (page - 1) * limit
const end = start + limit
list.slice(start, end)
// page 2, limit 10 -> slice(10, 20)
```

### sort: kram me lagao (ORIGINAL badalta hai)
```js
[3,1,2].sort((a,b) => a - b)     // [1,2,3]   chhota se bada
[3,1,2].sort((a,b) => b - a)     // [3,2,1]   bada se chhota
names.sort((a,b) => a.localeCompare(b))   // text A se Z
```
Compare function me `a - b` negative ho to a pehle aata hai.
Bina compare function ke `sort()` number ko text maanke sort karta hai (`[10,9,1].sort()` galat deta hai), hamesha function do.
Original na badle isliye copy pe sort karo: `[...products].sort(...)`.

### reduce: poore array se ek value
```js
const total = products.reduce((sum, p) => sum + p.price, 0)
// sum=0 se shuru. 0+1000=1000, 1000+5000=6000, 6000+100=6100
// total = 6100
```
- Pehla argument: function `(sum, item) => naya_sum`
- Doosra argument: shuruaat ki value (`0`)
- Function ko HAMESHA naya sum **return** karna hai.

Group by (kitne kisme):
```js
const byStock = products.reduce((acc, p) => {
  const key = p.stock > 0 ? "inStock" : "outOfStock"
  acc[key] = (acc[key] ?? 0) + 1
  return acc
}, {})
// { inStock: 2, outOfStock: 1 }
```
Yahan shuruaat `{}` hai aur `return acc` zaroori hai.

### flatMap: map + ek level flat
```js
const orders = [{ items: [1,2] }, { items: [3] }]
orders.flatMap(o => o.items)     // [1,2,3]
```

### Chaining (ek ke baad ek)
```js
products
  .filter(p => p.stock > 0)
  .map(p => p.price)
  .reduce((sum, x) => sum + x, 0)
// stock wale products ke price ka total
```
Tumhare top-products: `Object.values(...).sort(...).slice(0, n).map(...)`.

---

## 8. Function

```js
function add(a, b) { return a + b }
const add2 = (a, b) => a + b            // arrow, ek line, return apne aap
const add3 = (a, b) => { return a + b } // bracket lagao to return likhna padta hai
const sq = x => x * x                   // ek argument me bracket optional
```
Tumhare code me `(item) => item.id === id` yahi hai.

`export const getProduct = (id) => {...}` ka matlab dusri file isse `import` kar sakti hai.

---

## 9. Validation kaise likhte hain

Pehle sochne ka tarika (har field ke liye 3 sawal):
1. Aaya bhi? (`undefined` to nahi)
2. Sahi type? (string/number)
3. Sahi value? (khaali nahi, 0 se bada, range me)

Text field:
```js
if (typeof name !== "string" || name.trim() === "") {
  return { error: "name is required" }
}
```

Poora number (id, quantity):
```js
if (!Number.isInteger(quantity) || quantity <= 0) {
  return { error: "quantity must be a positive whole number" }
}
```

Price (decimal chalega):
```js
if (typeof price !== "number" || price < 0) { ... }
```

Rating 1 se 5:
```js
if (!Number.isInteger(rating) || rating < 1 || rating > 5) { ... }
```

Enum (fixed options me se):
```js
if (!["UPI", "COD", "CARD"].includes(method)) { ... }
```

Email:
```js
/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
```

Array check:
```js
if (!Array.isArray(items) || items.length === 0) { ... }
```

Date (`YYYY-MM-DD`):
```js
/^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(new Date(d))
```

Duplicate (update me khud ko chhodo):
```js
db.brands.some(b => b.id !== data.id && b.name.toLowerCase() === name.trim().toLowerCase())
```

Validation ke 2 prakaar (farak samjho):
- **Format validation** (type, khaali, range): ye 400 deta hai. Aage Zod se hoga.
- **Business validation** (product mila? stock hai? duplicate?): ye 404/409 deta hai. Ye service me hi rahega, Zod nahi karega.

---

## 10. Express: request se response tak

```
Client (curl/Postman)
   -> server.js         app.use("/api/products", productRoutes)
   -> product.routes.js router.route("/:id").get(getProductById)
   -> controller         req se data nikalo, service call, response bhejo
   -> service            logic
   -> db                 memory ka data
```

Request me data kahan se aata hai:
| Kahan | Kaise | Type | Example |
|---|---|---|---|
| URL ka hissa | `req.params.id` | string | `/products/5` |
| `?` ke baad | `req.query.page` | string | `/products?page=2` |
| Body | `req.body.name` | JSON ka type | POST/PUT me |

Controller ka template (tumhare style me):
```js
export const getProductById = (req, res) => {
  const id = Number(req.params.id)
  const data = productService.getProductById(id)
  if (!data) {
    return res.status(404).json({ success: false, message: "Product not found", data: null })
  }
  return res.status(200).json({ success: true, message: "Product fetched", data })
}
```

Service ka template:
```js
export const getProductById = (id) => {
  return db.products.find(item => item.id === id) ?? null
}
```

Route ka template:
```js
router.route("/").get(getAll).post(create)
router.route("/:id").get(getById).put(update).delete(remove)
```

Route ka order: fixed pehle, `/:id` baad me.
```js
router.route("/count")    // pehle
router.route("/:id")      // baad me. Warna "count" ko id samajh lega
```

HTTP methods:
| Method | Kaam |
|---|---|
| GET | padhna |
| POST | naya banana |
| PUT | poora badalna |
| PATCH | thoda sa badalna |
| DELETE | hatana |

`express.json()` body ko `req.body` me object bana deta hai. Isi ke bina `req.body` undefined hota hai, isliye `req.body ?? {}` likhte hain.

---

## 11. Status codes

| Code | Naam | Kab |
|---|---|---|
| 200 | OK | sahi se ho gaya |
| 201 | Created | naya bana |
| 400 | Bad Request | client ka data galat (type, khaali, range) |
| 404 | Not Found | id ka record hai hi nahi |
| 409 | Conflict | data sahi hai par abhi nahi ho sakta (duplicate, stock kam, in use, galat state) |
| 500 | Server Error | humare code me crash |

400 vs 409: "quantity abc" = 400. "email pehle se hai" = 409. "order delivered ho chuka, cancel nahi" = 409.

Response ka standard shape:
```json
{ "success": true, "message": "...", "data": {} }
```

---

## 12. Project ke patterns (Week 1 me kya kya seekha)

| Pattern | Matlab |
|---|---|
| Soft delete | customer ko `isActive=false` kiya, data nahi hataya |
| Delete pe 409 | brand/supplier/category kisi product me use ho to delete nahi |
| Two-pass stock | pehle saare checks, phir stock ghatao. Beech me fail ho to aadha ghata hua na rahe |
| Price server se | `unitPrice` client se nahi, product ke price se |
| Snapshot | order me price copy hota hai. Baad me product ka price badle to purana order na badle |
| State flow | `pending -> shipped -> delivered`. Cancel sirf pending/shipped se |
| Cancel = ulta | stock wapas, payment `refunded`, wallet me paisa wapas |
| Ek order ek coupon | do baar apply nahi |
| Cap | coupon `maxDiscount` se zyada nahi |
| Unique | SKU/email/coupon code, case ignore karke |
| Aggregation | stats/top = `filter + reduce + sort + slice` |
| Pagination | `slice((page-1)*limit, page*limit)` |

---

## 13. Common galtiyan (jo ho chuki hain)

1. `(req, res)` bhool jana.
2. `const id = Number(id)` (usi naam se dobara bana diya).
3. `res.staus` jaisa typo (spelling ka code me farak padta hai).
4. `.find()` ek object deta hai, usme `[0]` lagana.
5. `if(!x)` me `!` bhool jana.
6. `orders` likhna jab `db.orders` chahiye tha.
7. `toLowerCase` bina `()` ke (call nahi hota).
8. Body ke number pe `Number()` lagana (strict check kamzor ho jata hai).
9. `const` ko dobara assign karna.
10. Fixed route ko `/:id` ke baad likhna.
11. `return` bhool jana. Response do baar bhejne ka error aata hai.
12. `reduce` me `return acc` bhool jana.
13. `sort` ko original array pe chalana.
14. `x || 0` likhna jab `x ?? 0` chahiye.

---

## 14. Quick cheat sheet

```
type check      typeof x === "string"  |  Number.isInteger(x)  |  Array.isArray(x)
khaali string   x.trim() === ""
case ignore     a.toLowerCase() === b.toLowerCase()
ek record       arr.find(fn)
list            arr.filter(fn)
haan/na         arr.some(fn)
position        arr.findIndex(fn)
badalna         arr.map(fn)
total/group     arr.reduce(fn, start)
ranking         [...arr].sort(fn)
top N / page    arr.slice(a, b)
hatana          arr.splice(i, 1)
default         x ?? 0
URL ka number   Number(req.params.id)
body ka number  Number.isInteger(req.body.x)
paise           Number(x.toFixed(2))
```

Practice (har ek 5 minute, bina dekhe):
1. `[1,2,3,4]` me se sirf even numbers nikalo (`filter`).
2. Un sab ka square (`map`).
3. Unka total (`reduce`).
4. `[{n:"a",p:3},{n:"b",p:1}]` ko `p` se sort karo (`sort`).
5. Ek string ke spaces hatao aur lowercase karo, aur check karo khaali to nahi (`trim`, `toLowerCase`).
6. Ek function jo `quantity` validate kare: poora number, 0 se bada.
