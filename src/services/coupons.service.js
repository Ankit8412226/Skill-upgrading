import db from "../../database/index.js";

export const getAllCoupons = ()=>{
  const today = new Date().toISOString().slice(0,10)
  const data = db.coupons.filter((item)=>item.isActive === true && item.expiresAt >= today)
  return data
}

export const createCoupon = (query)=>{
  const { code, type, value, minOrder, maxDiscount, expiresAt, isActive } = query ?? {}
  if(typeof code !== "string" || !/^[A-Za-z0-9]{3,20}$/.test(code.trim())){
    return {error:"Code should be 3 to 20 letters or numbers"}
  }
  if(!["percentage","fixed"].includes(type)){
    return {error:"Type should be percentage or fixed"}
  }
  if(typeof value !== "number" || !Number.isFinite(value) || value<=0 || (type==="percentage" && value>100)){
    return {error:"Value should be a number greater than 0 (percentage cannot be more than 100)"}
  }
  if(minOrder !== undefined && (typeof minOrder !== "number" || !Number.isFinite(minOrder) || minOrder<0)){
    return {error:"minOrder should be a number 0 or more"}
  }
  if(maxDiscount !== undefined && (typeof maxDiscount !== "number" || !Number.isFinite(maxDiscount) || maxDiscount<=0)){
    return {error:"maxDiscount should be a number greater than 0"}
  }
  if(typeof expiresAt !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(expiresAt) || isNaN(new Date(expiresAt)) || expiresAt < new Date().toISOString().slice(0,10)){
    return {error:"expiresAt should be a valid future date (YYYY-MM-DD)"}
  }
  if(isActive !== undefined && typeof isActive !== "boolean"){
    return {error:"isActive should be true or false"}
  }
  const duplicate = db.coupons.some((item)=>item.code.toUpperCase() === code.trim().toUpperCase())
  if(duplicate){
    return {error:"Coupon code already exists"}
  }
  const newCoupon = {
    code:code.trim().toUpperCase(),
    type,
    value,
    minOrder:minOrder ?? 0,
    maxDiscount:maxDiscount ?? (type==="fixed" ? value : null),
    expiresAt,
    isActive:isActive ?? true
  }
  db.coupons.push(newCoupon)
  return newCoupon
}

export const updateCoupon = (query)=>{
  const { code, type, value, minOrder, maxDiscount, expiresAt, isActive } = query ?? {}
  if(typeof code !== "string" || code.trim()===""){
    return {error:"Please send a valid coupon code"}
  }
  const data = db.coupons.find((item)=>item.code.toUpperCase() === code.trim().toUpperCase())
  if(!data){
    return {error:"Coupon not found"}
  }
  if(!["percentage","fixed"].includes(type)){
    return {error:"Type should be percentage or fixed"}
  }
  if(typeof value !== "number" || !Number.isFinite(value) || value<=0 || (type==="percentage" && value>100)){
    return {error:"Value should be a number greater than 0 (percentage cannot be more than 100)"}
  }
  if(typeof minOrder !== "number" || !Number.isFinite(minOrder) || minOrder<0){
    return {error:"minOrder should be a number 0 or more"}
  }
  if(maxDiscount !== undefined && maxDiscount !== null && (typeof maxDiscount !== "number" || !Number.isFinite(maxDiscount) || maxDiscount<=0)){
    return {error:"maxDiscount should be a number greater than 0"}
  }
  if(typeof expiresAt !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(expiresAt) || isNaN(new Date(expiresAt))){
    return {error:"expiresAt should be a valid date (YYYY-MM-DD)"}
  }
  if(isActive !== undefined && typeof isActive !== "boolean"){
    return {error:"isActive should be true or false"}
  }
  Object.assign(data,{
    type,
    value,
    minOrder,
    maxDiscount:maxDiscount ?? (type==="fixed" ? value : null),
    expiresAt,
    isActive:isActive ?? data.isActive
  })
  return data
}

export const deleteCoupon = (code)=>{
  if(typeof code !== "string" || code.trim()===""){
    return {error:"Please send a valid coupon code"}
  }
  const index = db.coupons.findIndex((item)=>item.code.toUpperCase() === code.trim().toUpperCase())
  if(index === -1){
    return {error:"Coupon not found"}
  }
  const deleted = db.coupons.splice(index,1)
  return deleted[0]
}

export const validateCoupon = (query)=>{
  const { code, orderAmount } = query ?? {}
  if(typeof code !== "string" || code.trim()===""){
    return {error:"Please send a valid coupon code"}
  }
  if(typeof orderAmount !== "number" || !Number.isFinite(orderAmount) || orderAmount<=0){
    return {error:"Order amount should be a number greater than 0"}
  }
  const coupon = db.coupons.find((item)=>item.code.toUpperCase() === code.trim().toUpperCase())
  if(!coupon){
    return {error:"Coupon not found"}
  }
  if(coupon.isActive === false){
    return {error:"Coupon is inactive"}
  }
  if(coupon.expiresAt < new Date().toISOString().slice(0,10)){
    return {error:"Coupon has expired"}
  }
  if(orderAmount < coupon.minOrder){
    return {error:`Order amount is below minimum order of ${coupon.minOrder}`}
  }
  const rawDiscount = coupon.type === "percentage" ? orderAmount*coupon.value/100 : coupon.value
  const discount = Number(Math.min(rawDiscount, coupon.maxDiscount ?? Infinity, orderAmount).toFixed(2))
  return {
    code:coupon.code,
    discount,
    finalAmount:Number((orderAmount-discount).toFixed(2))
  }
}
