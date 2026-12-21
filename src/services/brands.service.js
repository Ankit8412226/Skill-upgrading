import db from "../../database/index.js";

export const getAllBrand = ()=>{
  return db.brands;
}

export const getBrandByid = (id)=>{
  id=Number(id)
    if(!Number.isInteger(id)|| id<=0){
      return {error:"Please send correct brand id"}
    }
  const data = db.brands.find((item)=>Number(item.id)===id)
  if(!data){
    return {error:"Brand with This id does not exist"}
  }
  return data
}

export const updateBrandById =(query)=>{
  const {name,country,isActive} = query
  const data = getBrandByid(query.id)
  if(data.error){
    return data
  }
  if(typeof name !== "string" || name.trim()===""){
    return {error:"Brand name should be a non empty string"}
  }
  if(country !== undefined && (typeof country !== "string" || country.trim()==="")){
    return {error:"Country should be a non empty string"}
  }
  if(isActive !== undefined && typeof isActive !== "boolean"){
    return {error:"isActive should be true or false"}
  }
  const duplicate = db.brands.some((item)=>item.id!==data.id && item.name.toLowerCase()===name.trim().toLowerCase())
  if(duplicate){
    return {error:"Brand with same name already Exist"}
  }
  const oldName = data.name
  Object.assign(data,{
    name:name.trim(),
    country:country?.trim() ?? data.country,
    isActive:isActive ?? data.isActive
  })
  db.products.forEach((item)=>{
    if(item.brand===oldName){
      item.brand = data.name
    }
  })
  return data
}

export const deleteBrandByid = (id)=>{
  id = Number(id)
  const data = getBrandByid(id)
  if(data.error){
    return data
  }
   const used = db.products.some((item)=>item.brand===data.name)
  if(used){
    return {error:"Brand is used by products"}
  }
  db.brands.splice(db.brands.indexOf(data),1)
  return data
}

export const addBrand = (query)=>{
    const {name,country,isActive} = query
    if(typeof name !== "string" || name.trim()===""){
    return {error:"Brand name should be a non empty string"}
  }
  if(country !== undefined && (typeof country !== "string" || country.trim()==="")){
    return {error:"Country should be a non empty string"}
  }
  if(isActive !== undefined && typeof isActive !== "boolean"){
    return {error:"isActive should be true or false"}
  }
  const brand = getAllBrand()
const isDuplicate = brand.some(
    item => item.name.toLowerCase() === name.trim().toLowerCase()
)
if (isDuplicate) {
    return {error: "Brand with same name already exists"}
}
 const id = Math.max(0, ...db.brands.map(item => item.id)) + 1
  let newBrand = {
      id:id,
      name:name.trim(),
      country:country?.trim(),
      isActive:isActive ?? true
  }

  brand.push(newBrand)
  return newBrand


}
