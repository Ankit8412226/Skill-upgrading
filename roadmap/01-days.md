# Day by day (32 days, API count adds up to 500)

## Week 1: Express core (91 APIs)
- Day 1 (6): Products CRUD. GET /products, GET /:id, POST, PUT /:id, PATCH /:id, DELETE /:id
- Day 2 (13): Product queries. count, names, active, inactive, in-stock, out-of-stock, brands, search, price-range, category/:c, low-stock, by-tag/:t, exists/:id
- Day 3 (12): Listing engine (pagination, sort, combined filters, field select, top-expensive, top-cheapest = 6) + Categories CRUD (6)
- Day 4 (15): Aggregation (stats, group-by-category, profit-margin, inventory-value, final-price, top-rated, rating-summary, reviews GET/POST, stock PATCH = 10) + Brands (5)
- Day 5 (15): Suppliers CRUD + /:id/products (6), Customers CRUD with soft delete (5), Wishlist (3), product supplier (1)
- Day 6 (13): Orders core (list, by id, create with stock check, by customer, filter = 5) + Cart (8)
- Day 7 (17): Order status flow, cancel, Coupons CRUD, validate, apply, wallet add, pay-with-wallet, order stats, top-products (12) + Product variants (5)

## Week 2: Revision + Architecture + MongoDB (80 APIs)
- Day 8 (0): REVISION DAY 1. Week 1 ke 91 APIs ke concepts aur methods padho, trace karo, bina dekhe likho. Guide: 07-revision-week1-concepts.md
- Day 9 (10): Middleware (logger, 404, global error, AppError, zod) + Addresses CRUD and default address, health
- Day 10 (14): Repository pattern, JSON persistence (atomic writes) + Reviews and ratings (14)
- Day 11 (0): MongoDB + Mongoose migration of all APIs so far (see 02-mongodb.md)
- Day 12 (20): Mongo advanced: aggregation, populate, indexes, transactions + Reports (revenue by month, top customers, stock aging, supplier performance, text search ...)
- Day 13 (18): Returns and refunds
- Day 14 (18): Inventory movements (stock in/out, adjustments, history, low stock alerts, reserve)
- Day 15 (0): REVISION DAY. Rewrite 5 APIs from memory, supertest tests, mistakes list, explain the design, Mongo explain(). Full Week 2 evaluation.
Detailed list: 06-api-list-week2.md

## Week 3: Security, Redis, platform features (156 APIs)
- Day 16 (20): Shipments (carrier, tracking, status) and Invoices
- Day 17 (20): Auth (register, login, refresh, logout, me) + Admin users and roles (RBAC: admin, manager, customer, supplier)
- Day 18 (15): API keys, sessions, devices, password reset, email verify, account lock
- Day 19 (18): Redis: cache-aside for GET /products, TTL, invalidation, sessions in Redis, rate limit, distributed lock + cache admin APIs (8) + Wishlist v2 (10)
- Day 20 (16): File uploads (product images), CSV import/export, bulk create/update/delete
- Day 21 (20): Notifications (in-app, preferences, mark read, templates)
- Day 22 (22): Support tickets (create, assign, reply, status, SLA)
- Day 23 (25): Loyalty points and Promotions (campaigns, rules, redeem, expire)

## Week 4: Queues, jobs, scaling, system design (162 APIs)
- Day 24 (25): BullMQ: email on order, retries, delayed jobs, dead-letter queue + job admin APIs (list, retry, remove, stats) + email templates
- Day 25 (20): Background jobs: invoice PDF generation, report generation, download links
- Day 26 (20): RabbitMQ: publish order events, one consumer, subscriptions API, event log
- Day 27 (22): Cron/scheduler: expire coupons, low-stock alerts, daily report + schedule management APIs
- Day 28 (30): Webhooks in/out, idempotency keys, payment gateway simulation (intent, capture, refund, status)
- Day 29 (25): System design: split into 3 services (auth, catalog, orders) + API gateway, service-to-service calls
- Day 30 (20): Scaling: nginx load balancer with 2-3 instances, health checks, circuit breaker, graceful shutdown, admin ops APIs

## Finish
- Day 31 (11): Docker compose (API, Mongo, Redis, RabbitMQ, nginx), pino logging, metrics, GitHub Actions, deploy, analytics dashboard APIs (11)
- Day 32 (0): Load test (k6/autocannon), system design doc, final full evaluation by me.

Totals: Week 1 = 91, Week 2 = 80, Week 3 = 156, Week 4 = 162, Day 31 = 11. Total 500.
Plan is now 32 days: 30 working days plus two revision days (Day 8 and Day 15).
