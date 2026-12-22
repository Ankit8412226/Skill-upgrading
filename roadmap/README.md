# 32-Day Backend Master Plan (30 working days + 2 revision days) (500 APIs + Redis, queues, system design)

Project: product-management-api. Express + JSON first, MongoDB on Day 11, Redis/queues/microservices in Weeks 3-4.
Data: `/database/*.json` (products, customers, orders, suppliers, coupons).

Files:
- `01-days.md`: day by day, exact topics and API count (adds up to 500).
- `02-mongodb.md`: MongoDB decision and setup (Day 11).
- `04-api-list-week1.md`: Week 1 ki har API ki detail (method, path, kya karti hai, status codes)
- `07-revision-week1-concepts.md`: Day 8 revision guide (Week 1 ke concepts, methods, padhne ka order)
- `08-week1-notes.md`: Week 1 ke notes, aasaan bhasha me (types, conditions, string/number/array methods, validation, Express)
- `06-api-list-week2.md`: Week 2 (Days 9-15, APIs 92-171) ki detail, Day 15 revision ka plan
- `05-file-map.md`: kaun sa code kis file me likhna hai (routes, controller, service), har API ke liye
- `03-progress-checklist.md`: tick per day, API counter toward 500.

Assumption: you already know SQL/Postgres and TypeScript basics, so they are not scheduled. Tell me if that is wrong.

Rules:
1. Every API = route + controller + service (later repository). Response shape `{success, message, data}`.
2. Every API has validation and the right status code (200/201/400/401/403/404/409/422).
3. Daily rhythm: morning concept, afternoon write the APIs yourself, evening tell me "evaluate day N".
4. Honest note: 500 APIs in 32 days (30 working + 2 revision) is about 17 a day. It works only because later APIs reuse the same patterns. If you fall behind, cut count, never cut Redis, queues or tests.

Your product controller, service and routes files are empty on purpose. Start with Day 1.
