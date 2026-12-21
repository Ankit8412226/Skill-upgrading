import db from "../../database/index.js";

export const  getallActiveSupliears = ()=>{
   const data = db.suppliers.filter((item)=>item.isActive===true)
   return data
}

export const getSupliearsByid = (id)=>{
  id = Number(id)
  if(!Number.isInteger(id) || id<=0){
    return {error : "Please sent correct id"}
  }
  const data = db.suppliers.find((item)=>Number(item.id)===id)
  if(!data){
    return {error:"No Supliear found with this is"}
  }
  return data
}

export const UpdateSupliars = (query)=>{
  const { name, city, rating, deliveryDays, isActive } = query
  const data = getSupliearsByid(query.id)
  if(data.error){
    return data
  }
  if(typeof name !== "string" || name.trim()===""){
    return {error:"Name should be a non empty string"}
  }
  if(typeof city !== "string" || city.trim()===""){
    return {error:"City should be a non empty string"}
  }
  if(typeof rating !== "number" || rating<0 || rating>5){
    return {error:"Rating should be a number between 0 and 5"}
  }
  if(!Number.isInteger(deliveryDays) || deliveryDays<=0){
    return {error:"Delivery days should be a whole number greater than 0"}
  }
  if(isActive !== undefined && typeof isActive !== "boolean"){
    return {error:"isActive should be true or false"}
  }
  Object.assign(data,{
    name:name.trim(),
    city:city.trim(),
    rating,
    deliveryDays,
    isActive:isActive ?? data.isActive
  })
  return data
}

export const createSupliars = (query)=>{
  const { name, city, rating, deliveryDays, isActive } = query ?? {}
  if(typeof name !== "string" || name.trim()===""){
    return {error:"Name should be a non empty string"}
  }
  if(typeof city !== "string" || city.trim()===""){
    return {error:"City should be a non empty string"}
  }
  if(typeof rating !== "number" || rating<0 || rating>5){
    return {error:"Rating should be a number between 0 and 5"}
  }
  if(!Number.isInteger(deliveryDays) || deliveryDays<=0){
    return {error:"Delivery days should be a whole number greater than 0"}
  }
  if(isActive !== undefined && typeof isActive !== "boolean"){
    return {error:"isActive should be true or false"}
  }
  const id = Math.max(0, ...db.suppliers.map((item)=>item.id)) + 1
  const newSupplier = {
    id,
    name:name.trim(),
    city:city.trim(),
    rating,
    deliveryDays,
    isActive:isActive ?? true
  }
  db.suppliers.push(newSupplier)
  return newSupplier
}

export const deleteSupliarsByid = (id)=>{
  const data = getSupliearsByid(id)
  if(data.error){
    return data
  }
  const used = db.products.some((item)=>item.supplierId===data.id)
  if(used){
    return {error:"Supplier is used by products"}
  }
  db.suppliers.splice(db.suppliers.indexOf(data),1)
  return data
}

export const getSupliearsProducts = (id)=>{
  const data = getSupliearsByid(id)
  if(data.error){
    return data
  }
  return db.products.filter((item)=>item.supplierId===data.id)
}

export const getAllSupliears = (query)=>{
  const { isActive } = query ?? {}
  if(isActive !== undefined && isActive !== "true" && isActive !== "false"){
    return {error:"isActive should be true or false"}
  }
  if(isActive === undefined){
    return db.suppliers
  }
  return db.suppliers.filter((item)=>item.isActive === (isActive === "true"))
}
