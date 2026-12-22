import db from "../../database/index.js";

export const getAllCustomers = (query)=>{
  const { membership, city } = query ?? {}
  if(membership !== undefined && !["silver","gold","platinum"].includes(membership)){
    return {error:"Membership should be silver, gold or platinum"}
  }
  if(city !== undefined && (typeof city !== "string" || city.trim()==="")){
    return {error:"City should be a non empty string"}
  }
  const data = db.customers.filter((item)=>{
    const membershipMatch = membership === undefined || item.membership === membership
    const cityMatch = city === undefined || item.city.toLowerCase() === city.trim().toLowerCase()
    return membershipMatch && cityMatch
  })
  return data
}

export const getCustomerById = (id)=>{
  id = Number(id)
  if(!Number.isInteger(id) || id<=0){
    return {error:"Please send correct customer id"}
  }
  const data = db.customers.find((item)=>item.id===id)
  if(!data){
    return {error:"Customer not found"}
  }
  return data
}

export const createCustomer = (query)=>{
  const { name, email, city, membership } = query ?? {}
  if(typeof name !== "string" || name.trim()===""){
    return {error:"Name should be a non empty string"}
  }
  if(typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())){
    return {error:"Email should be a valid email"}
  }
  if(typeof city !== "string" || city.trim()===""){
    return {error:"City should be a non empty string"}
  }
  if(!["silver","gold","platinum"].includes(membership)){
    return {error:"Membership should be silver, gold or platinum"}
  }
  const duplicate = db.customers.some((item)=>item.email.toLowerCase()===email.trim().toLowerCase())
  if(duplicate){
    return {error:"Email already exists"}
  }
  const id = Math.max(200, ...db.customers.map((item)=>item.id)) + 1
  const newCustomer = {
    id,
    name:name.trim(),
    email:email.trim(),
    city:city.trim(),
    membership,
    wallet:0,
    isActive:true,
    address:null,
    wishlist:[]
  }
  db.customers.push(newCustomer)
  return newCustomer
}

export const updateCustomerById = (query)=>{
  const { name, email, city, membership } = query
  const data = getCustomerById(query.id)
  if(data.error){
    return data
  }
  if(typeof name !== "string" || name.trim()===""){
    return {error:"Name should be a non empty string"}
  }
  if(typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())){
    return {error:"Email should be a valid email"}
  }
  if(typeof city !== "string" || city.trim()===""){
    return {error:"City should be a non empty string"}
  }
  if(!["silver","gold","platinum"].includes(membership)){
    return {error:"Membership should be silver, gold or platinum"}
  }
  const duplicate = db.customers.some((item)=>item.id!==data.id && item.email.toLowerCase()===email.trim().toLowerCase())
  if(duplicate){
    return {error:"Email already exists"}
  }
  Object.assign(data,{
    name:name.trim(),
    email:email.trim(),
    city:city.trim(),
    membership
  })
  return data
}

export const deleteCustomerById = (id)=>{
  const data = getCustomerById(id)
  if(data.error){
    return data
  }
  data.isActive = false
  return data
}

export const getCustomerWishlist = (id)=>{
  const data = getCustomerById(id)
  if(data.error){
    return data
  }
  const products = data.wishlist.map((productId)=>db.products.find((item)=>item.id===productId)).filter((item)=>item !== undefined)
  return products
}

export const addToWishlist = (id,query)=>{
  const { productId } = query ?? {}
  const data = getCustomerById(id)
  if(data.error){
    return data
  }
  if(!Number.isInteger(productId) || productId<=0){
    return {error:"productId should be a valid number"}
  }
  const product = db.products.find((item)=>item.id===productId)
  if(!product){
    return {error:"Product not found"}
  }
  if(data.wishlist.includes(productId)){
    return {error:"Product already in wishlist"}
  }
  data.wishlist.push(productId)
  return product
}

export const removeFromWishlist = (id,productId)=>{
  const data = getCustomerById(id)
  if(data.error){
    return data
  }
  productId = Number(productId)
  if(!Number.isInteger(productId) || productId<=0){
    return {error:"productId should be a valid number"}
  }
  const index = data.wishlist.indexOf(productId)
  if(index === -1){
    return {error:"Product not in wishlist"}
  }
  data.wishlist.splice(index,1)
  return {customerId:data.id,removedProductId:productId,wishlist:data.wishlist}
}

export const addWalletToCustomer = (id , query)=>{
  const { amount } = query ?? {}
  const data = getCustomerById(id)
  if(data.error){
    return data
  }
  if(typeof amount !== "number" || !Number.isFinite(amount) || amount<=0){
    return {error:"Amount should be a number greater than 0"}
  }
  if(data.isActive === false){
    return {error:"Customer is inactive"}
  }
  data.wallet = Number((data.wallet + amount).toFixed(2))
  return {customerId:data.id , wallet:data.wallet}
}
