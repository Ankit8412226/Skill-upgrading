import db from "../../database/index.js";
import { createOrder } from "./orders.service.js";

export const getCartOfcustomer = (customerId) => {

  customerId = Number(customerId)
  if (!Number.isInteger(customerId) || customerId <= 0) {
    return { error: 'Please sent correct customer id' }
  }
  const data = db.carts.find((item) => item.customerId === customerId)
  if (!data) {
    return { error: 'Nothing in the cart' }
  }
  return data
}

export const addItemIncart = (customerId, productId, quantity) => {

  const existingCustomer = getCartOfcustomer(customerId);

  if (existingCustomer.error === "Please sent correct customer id") {
    return existingCustomer;
  }

  customerId = Number(customerId);

  if (!db.customers.some(item => item.id === customerId)) {
    return { error: "Customer not found" };
  }

  if (!Number.isInteger(productId) || productId <= 0 ||
    !Number.isInteger(quantity) || quantity <= 0) {
    return { error: "Invalid product ID or quantity" };
  }

  const product = db.products.find(item => item.id === productId);

  if (!product) {
    return { error: "Product not found" };
  }

  if (product.isActive === false) {
    return { error: "Product is inactive" };
  }

  const cart = existingCustomer.error ? undefined : existingCustomer;

  const existingProduct = cart?.items.find(
    item => item.productId === productId
  );

  const totalQuantity = (existingProduct?.quantity ?? 0) + quantity;

  if (totalQuantity > (product.stock ?? 0)) {
    return { error: "Insufficient stock" };
  }

  if (cart) {
    if (existingProduct) {
      existingProduct.quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }

    return cart;
  }

  const newCart = {
    customerId,
    items: [{ productId, quantity }]
  };

  db.carts.push(newCart);

  return newCart;
};

export const addQuantityIncart = (customerId, productId, quantity) => {

  customerId = Number(customerId)
  const existingCustomer = getCartOfcustomer(customerId)
  if (existingCustomer.error) {
    return existingCustomer
  }
  if (!Number.isInteger(quantity) || quantity <= 0) {
    return { error: "Quantity should be a whole number greater than 0" }
  }
  const updateCart = existingCustomer.items.find(item => Number(item.productId) === productId)
  if (!updateCart) {
    return { error: "Product not found in cart" };
  }

  if (db.products.some(item =>
    item.id === productId &&
    item.stock < quantity + updateCart.quantity
  )) {
    return { error: "Insufficient stock" };
  }
  updateCart.quantity += quantity
  return updateCart

}

export const removeItemFromCart = (customerId, productId) => {
  const cart = getCartOfcustomer(customerId)
  if (cart.error) {
    return cart
  }
  if (!Number.isInteger(productId) || productId <= 0) {
    return { error: "Please send correct product id" }
  }
  const index = cart.items.findIndex(item => item.productId === productId)
  if (index === -1) {
    return { error: "Product not found in cart" }
  }
  cart.items.splice(index, 1)
  return cart
}

export const clearCart = (customerId) => {
  const cart = getCartOfcustomer(customerId)
  if (cart.error) {
    return cart
  }
  cart.items.splice(0, cart.items.length)
  return cart
}

export const getCartTotal = (customerId) => {
  const cart = getCartOfcustomer(customerId)
  if (cart.error) {
    return cart
  }
  if (cart.items.some(item => !db.products.some(product => product.id === item.productId))) {
    return { error: "Cart has a product that no longer exists" }
  }
  const subtotal = cart.items.reduce((sum, item) => {
    const product = db.products.find(product => product.id === item.productId)
    return sum + product.price * item.quantity
  }, 0)
  const total = cart.items.reduce((sum, item) => {
    const product = db.products.find(product => product.id === item.productId)
    return sum + (product.price - product.price * (product.discount ?? 0) / 100) * item.quantity
  }, 0)
  return {
    customerId: cart.customerId,
    totalItems: cart.items.length,
    subtotal: Number(subtotal.toFixed(2)),
    total: Number(total.toFixed(2))
  }
}
export const ValidateStock = (customerId) => {
  const data = getCartOfcustomer(customerId)
  if (data.error) {
    return data
  }
  const problems = data.items.filter(item => {
    const product = db.products.find(
      p => Number(p.id) === Number(item.productId)
    );

    return !product || (product.stock ?? 0) < item.quantity;
  });
  return {
    valid: problems.length === 0,
    problems
  };

}

export const checkOutFromcart = (query)=>{
   const  {customerId , payment} = query
  const cart = getCartOfcustomer(customerId)
  if(cart.error){
    return cart
  }
  const order =  createOrder({customerId , payment , items:cart.items})
  if(order.error){
    return order
  }
  if(order.id>0){
     clearCart(customerId)
  }
  return order
}
