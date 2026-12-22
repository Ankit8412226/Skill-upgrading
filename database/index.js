import products from "./products.json" with { type: "json" };
import customers from "./customers.json" with { type: "json" };
import orders from "./orders.json" with { type: "json" };
import suppliers from "./suppliers.json" with { type: "json" };
import coupons from "./coupons.json" with { type: "json" };
import categories from "./categories.json" with { type: "json" };
import brands from "./brands.json" with { type: "json" };
import carts from "./carts.json" with { type: "json" };
import variants from "./variants.json" with { type: "json" };

const db = { products, customers, orders, suppliers, coupons, categories, brands, carts, variants };

export { products, customers, orders, suppliers, coupons, categories, brands, carts, variants };
export default db;
