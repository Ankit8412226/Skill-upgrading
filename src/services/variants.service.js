import db from "../../database/index.js";

export const getVariantsOfProduct = (productId)=>{
  productId = Number(productId)
  if(!Number.isInteger(productId) || productId<=0){
    return {error:"Please send a valid product id"}
  }
  const product = db.products.find((item)=>item.id === productId)
  if(!product){
    return {error:"Product not found"}
  }
  return db.variants.filter((item)=>item.productId === productId)
}

export const addVariant = (productId , query)=>{
  const { sku, color, size, price, stock } = query ?? {}
  productId = Number(productId)
  if(!Number.isInteger(productId) || productId<=0){
    return {error:"Please send a valid product id"}
  }
  const product = db.products.find((item)=>item.id === productId)
  if(!product){
    return {error:"Product not found"}
  }
  if(typeof sku !== "string" || sku.trim()===""){
    return {error:"SKU should be a non empty string"}
  }
  if(color !== undefined && (typeof color !== "string" || color.trim()==="")){
    return {error:"Color should be a non empty string"}
  }
  if(size !== undefined && (typeof size !== "string" || size.trim()==="")){
    return {error:"Size should be a non empty string"}
  }
  if(typeof price !== "number" || !Number.isFinite(price) || price<0){
    return {error:"Price should be a number 0 or more"}
  }
  if(stock !== undefined && (!Number.isInteger(stock) || stock<0)){
    return {error:"Stock should be a whole number 0 or more"}
  }
  const duplicate = db.variants.some((item)=>item.sku.toLowerCase() === sku.trim().toLowerCase())
  if(duplicate){
    return {error:"SKU already exists"}
  }
  const id = Math.max(0, ...db.variants.map((item)=>item.id)) + 1
  const newVariant = {
    id,
    productId,
    sku:sku.trim(),
    color:color?.trim(),
    size:size?.trim(),
    price,
    stock:stock ?? 0
  }
  db.variants.push(newVariant)
  return newVariant
}

export const updateVariant = (query)=>{
  const { sku, color, size, price } = query ?? {}
  const id = Number(query?.id)
  if(!Number.isInteger(id) || id<=0){
    return {error:"Please send a valid variant id"}
  }
  const data = db.variants.find((item)=>item.id === id)
  if(!data){
    return {error:"Variant not found"}
  }
  if(typeof sku !== "string" || sku.trim()===""){
    return {error:"SKU should be a non empty string"}
  }
  if(color !== undefined && (typeof color !== "string" || color.trim()==="")){
    return {error:"Color should be a non empty string"}
  }
  if(size !== undefined && (typeof size !== "string" || size.trim()==="")){
    return {error:"Size should be a non empty string"}
  }
  if(typeof price !== "number" || !Number.isFinite(price) || price<0){
    return {error:"Price should be a number 0 or more"}
  }
  const duplicate = db.variants.some((item)=>item.id !== data.id && item.sku.toLowerCase() === sku.trim().toLowerCase())
  if(duplicate){
    return {error:"SKU already exists"}
  }
  Object.assign(data,{
    sku:sku.trim(),
    color:color?.trim() ?? data.color,
    size:size?.trim() ?? data.size,
    price
  })
  return data
}

export const updateVariantStock = (id , change)=>{
  id = Number(id)
  if(!Number.isInteger(id) || id<=0){
    return {error:"Please send a valid variant id"}
  }
  if(!Number.isInteger(change) || change === 0){
    return {error:"Change in stock should be a whole number and not 0"}
  }
  const data = db.variants.find((item)=>item.id === id)
  if(!data){
    return {error:"Variant not found"}
  }
  const newStock = (data.stock ?? 0) + change
  if(newStock<0){
    return {error:"Insufficient stock"}
  }
  data.stock = newStock
  return data
}

export const deleteVariant = (id)=>{
  id = Number(id)
  if(!Number.isInteger(id) || id<=0){
    return {error:"Please send a valid variant id"}
  }
  const index = db.variants.findIndex((item)=>item.id === id)
  if(index === -1){
    return {error:"Variant not found"}
  }
  const deleted = db.variants.splice(index,1)
  return deleted[0]
}
