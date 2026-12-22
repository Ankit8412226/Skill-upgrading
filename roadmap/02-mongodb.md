# MongoDB: when and how

Decision: no MongoDB before Day 11. Days 1-10 on JSON teach the API itself, and Day 10's repository pattern makes the switch small.

## Setup (Day 11 morning)
1. MongoDB Atlas free cluster (or local MongoDB Community).
2. Create DB user, allow your IP in Network Access.
3. `npm install mongoose`
4. `.env`: `MONGO_URI=mongodb+srv://<user>:<password>@<cluster>/product-management` (never commit `.env`)
5. `src/config/db.js`: `mongoose.connect(process.env.MONGO_URI)`, connect before `app.listen`.
6. Models in `src/models/`: Product, Customer, Order, Supplier, Coupon (fields from `/database/*.json`).
7. `src/seed.js`: read the JSON files and `insertMany` (deleteMany first so it is re-runnable).
8. Mongo repositories with the same function names as the JSON ones, switch in one place.
9. Controllers get `async/await` (async wrapper from Day 9 handles errors).
10. Numeric `id` -> `_id`, `supplierId`/`customerId` -> ObjectId refs.

Day 12 builds aggregation, populate, indexes and transactions on top.
