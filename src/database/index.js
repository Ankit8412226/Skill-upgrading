import { readFileSync } from "node:fs";


const load = (name) =>
  JSON.parse(
    readFileSync(new URL(`../../database/${name}.json`, import.meta.url), "utf-8")
  );

const db = {
  products: load("products"),
  customers: load("customers"),
  orders: load("orders"),
  suppliers: load("suppliers"),
  coupons: load("coupons"),
};

export default db;
