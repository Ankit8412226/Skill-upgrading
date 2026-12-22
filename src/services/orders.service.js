import db, { orders } from "../../database/index.js";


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
