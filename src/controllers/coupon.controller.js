import * as couponService from "../services/coupons.service.js";

export const getAllCoupons = (req,res)=>{
  const data = couponService.getAllCoupons()
  return res.status(200).json({
    success:true,
    message:'Coupons fetched successfully',
    count:data.length,
    data:data
  })
}

export const createCoupon = (req,res)=>{
  const data = couponService.createCoupon(req.body)
  if(data.error === 'Coupon code already exists'){
    return res.status(409).json({
      success:false,
      message:data.error
    })
  }
  if(data.error){
    return res.status(400).json({
      success:false,
      message:data.error
    })
  }
  return res.status(201).json({
    success:true,
    message:'Coupon created successfully',
    data:data
  })
}

export const updateCoupon = (req,res)=>{
  const data = couponService.updateCoupon({code:req.params.code,...req.body})
  if(data.error === 'Coupon not found'){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  if(data.error){
    return res.status(400).json({
      success:false,
      message:data.error
    })
  }
  return res.status(200).json({
    success:true,
    message:'Coupon updated successfully',
    data:data
  })
}

export const deleteCoupon = (req,res)=>{
  const {code} = req.params
  const data = couponService.deleteCoupon(code)
  if(data.error === 'Coupon not found'){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  if(data.error){
    return res.status(400).json({
      success:false,
      message:data.error
    })
  }
  return res.status(200).json({
    success:true,
    message:'Coupon deleted successfully',
    data:data
  })
}

export const validateCoupon = (req,res)=>{
  const data = couponService.validateCoupon(req.body)
  if(data.error === 'Coupon not found'){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  if(data.error){
    return res.status(400).json({
      success:false,
      message:data.error
    })
  }
  return res.status(200).json({
    success:true,
    message:'Coupon is valid',
    data:data
  })
}
