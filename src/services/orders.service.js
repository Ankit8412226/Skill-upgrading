import db, { orders } from "../../database/index.js";
import { validateCoupon } from "./coupons.service.js";


export const getAllOrder = ()=>{
  const data = db.orders
  if(data.length===0){
    return {error:'No order found'}
  }
  return data
}

export const getOrderById=(id)=>{
  id=Number(id)
  if(!Number.isInteger(id) || id<=0){
    return {error :"Please provide valid Id"}
  }
  const data = db.orders.find((item)=>Number(item.id)===id)
  if(!data){
    return {error:'No order found with this id'}
  }
  return data
}

export const createOrder = (query)=>{
 const  {customerId , payment , items} = query
 if (!Number.isInteger(customerId) || customerId <= 0) {
    return { error: "Invalid customer ID" };
}
 const customerExist = db.customers.find((item)=>item.id === customerId)
 if(!customerExist){
  return {error :'No customer with this id found'}
 }

 if(!Array.isArray(items) ||items.length===0){
    return {error: 'Please send valid items'}
 }

 if(items.some(item=>!item || !Number.isInteger(item.productId) || item.productId <=0  || !Number.isInteger(item.quantity) || item.quantity <=0 )){
   return {error:'One of the product is invalid please check '}
 }

 const productMap = new Map(
  db.products.map(product =>[product.id , product])
 )

 const products = items.map(item=>{
    return productMap.get(item.productId)
 })
 const MissingProduct = items.filter(item=>!productMap.has(item.productId))
 if(MissingProduct.length>0){
  return {error: `product with id ${ MissingProduct.map(item => item.productId)} not found`}
 }

  if(new Set(items.map((item=>item.productId))).size != products.length){
    return {error :'Duplicate products are not allowed'}
  }

  if(payment !== undefined && (typeof payment !== "object" || payment === null || !["UPI","COD","CARD"].includes(payment.method))){
    return {error:'Payment method should be UPI, COD or CARD'}
  }

  const lowStock = items.filter(item=>(productMap.get(item.productId).stock ?? 0) < item.quantity)
  if(lowStock.length>0){
    return {error:`Insufficient stock for product id ${lowStock.map(item=>item.productId)}`}
  }

  items.forEach(item=>{
    productMap.get(item.productId).stock -= item.quantity
  })

  const orderItems = items.map(item=>{
    return {
      productId:item.productId,
      quantity:item.quantity,
      unitPrice:Number((productMap.get(item.productId).price - productMap.get(item.productId).price*(productMap.get(item.productId).discount ?? 0)/100).toFixed(2))
    }
  })
  const total = Number(orderItems.reduce((sum,item)=>sum + item.unitPrice*item.quantity,0).toFixed(2))
  const id = Math.max(1000, ...db.orders.map(item=>item.id)) + 1
  const newOrder = {
    id,
    customerId,
    items:orderItems,
    total,
    status:"pending",
    payment:{
      method:payment?.method ?? "COD",
      status:"pending"
    },
    createdAt:new Date().toISOString().slice(0,10)
  }
  db.orders.push(newOrder)
  return newOrder
}


export const getOrderOfcustomer = (customerId)=>{
  customerId = Number(customerId)
  if(!Number.isInteger(customerId) || customerId<=0 ){
    return {error :"Please provide valid customer id"}
  }
  if(!db.customers.some((item)=>item.id===customerId)){
    return {error :" Customer with this id does not exist "}
  }
  const orders = db.orders.filter((item)=>item.customerId===customerId)
  if(!orders){
    return {error:'No orders Found '}
  }
  return orders
}

export const getOrdersInrange =(status , from , to)=>{
  if(typeof from !== "string" || typeof to !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to) || isNaN(new Date(from)) || isNaN(new Date(to))){
    return {error:"Please send valid from and to date (YYYY-MM-DD)"}
  }
  if(from > to){
    return { error: "From date cannot be greater than to date" };
  }
  if(typeof(status)!="string" || status.trim() ===''  || !['delivered' , 'pending' , 'shipped' , 'cancelled'].includes(status)){
    return {error:'Please send correct status'}
  }
 const data = db.orders.filter((item)=>item.createdAt >= from && item.createdAt <= to && item.status===status)
 return data
}

export const updateOrderStatus = (id)=>{
  const order = getOrderById(id)
  if(order.error){
    return order
  }
  if(order.status === "pending"){
    order.status = "shipped"
    return order
  }
  if(order.status === "shipped"){
    order.status = "delivered"
    return order
  }
  return {error:`Order is already ${order.status}`}
}

export const cancelOrder = (id)=>{
  const order = getOrderById(id)
  if(order.error){
    return order
  }
  if(order.status !== "pending" && order.status !== "shipped"){
    return {error:`Order cannot be cancelled, it is already ${order.status}`}
  }
  order.items.forEach((item)=>{
    const product = db.products.find((p)=>p.id === item.productId)
    if(product){
      product.stock = (product.stock ?? 0) + item.quantity
    }
  })
  if(order.payment.status === "paid"){
    order.payment.status = "refunded"
    if(order.payment.method === "WALLET"){
      const customer = db.customers.find((c)=>c.id === order.customerId)
      if(customer){
        customer.wallet += order.total
      }
    }
  }
  order.status = "cancelled"
  return order
}

export const applyCouponToOrder = (id , code)=>{
  const order = getOrderById(id)
  if(order.error){
    return order
  }
  if(order.status !== "pending"){
    return {error:"Coupon can only be applied to a pending order"}
  }
  if(order.payment.status !== "pending"){
    return {error:"Coupon cannot be applied after payment"}
  }
  if(order.couponCode){
    return {error:"Coupon already applied to this order"}
  }
  const result = validateCoupon({code , orderAmount:order.total})
  if(result.error){
    return result
  }
  order.couponCode = result.code
  order.discount = result.discount
  order.total = result.finalAmount
  return order
}

export const payWithWallet = (id)=>{
  const order = getOrderById(id)
  if(order.error){
    return order
  }
  if(order.status === "cancelled"){
    return {error:"Cancelled order cannot be paid"}
  }
  if(order.payment.status !== "pending"){
    return {error:`Order payment is already ${order.payment.status}`}
  }
  const customer = db.customers.find((c)=>c.id === order.customerId)
  if(!customer){
    return {error:"No customer with this id found"}
  }
  if(customer.wallet < order.total){
    return {error:"Insufficient wallet balance"}
  }
  customer.wallet = Number((customer.wallet - order.total).toFixed(2))
  order.payment.method = "WALLET"
  order.payment.status = "paid"
  return {order , walletBalance:customer.wallet}
}

export const getOrderStats = ()=>{
  const byStatus = db.orders.reduce((acc,item)=>{
    acc[item.status] = (acc[item.status] ?? 0) + 1
    return acc
  },{pending:0,shipped:0,delivered:0,cancelled:0})
  const revenue = db.orders.filter((item)=>item.status !== "cancelled").reduce((sum,item)=>sum + item.total,0)
  return {
    totalOrders:db.orders.length,
    revenue:Number(revenue.toFixed(2)),
    byStatus
  }
}

export const getTopOrderedProducts = (n)=>{
  const totals = db.orders.filter((item)=>item.status !== "cancelled").flatMap((item)=>item.items).reduce((acc,item)=>{
    acc[item.productId] = {
      productId:item.productId,
      quantity:(acc[item.productId]?.quantity ?? 0) + item.quantity,
      revenue:(acc[item.productId]?.revenue ?? 0) + item.unitPrice*item.quantity
    }
    return acc
  },{})
  return Object.values(totals).sort((a,b)=>b.quantity - a.quantity).slice(0,n).map((item)=>({
    productId:item.productId,
    name:db.products.find((p)=>p.id === item.productId)?.name ?? null,
    quantity:item.quantity,
    revenue:Number(item.revenue.toFixed(2))
  }))
}
