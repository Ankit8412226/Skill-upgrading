import * as customerService from "../services/customers.service.js";
import * as orderService from "../services/orders.service.js";

export const getAllCustomers = (req,res)=>{
  const data = customerService.getAllCustomers(req.query)
  if(data.error){
    return res.status(400).json({
      success:false,
      message:data.error
    })
  }
  return res.status(200).json({
    success:true,
    message:'Customers fetched successfully',
    count:data.length,
    data:data
  })
}

export const getCustomerById = (req,res)=>{
  const {id} = req.params
  const data = customerService.getCustomerById(id)
  if(data.error === 'Customer not found'){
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
    message:'Customer fetched successfully',
    data:data
  })
}

export const createCustomer = (req,res)=>{
  const data = customerService.createCustomer(req.body)
  if(data.error === 'Email already exists'){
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
    message:'Customer created successfully',
    data:data
  })
}

export const updateCustomerById = (req,res)=>{
  const data = customerService.updateCustomerById({id:req.params.id,...req.body})
  if(data.error === 'Customer not found'){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  if(data.error === 'Email already exists'){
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
  return res.status(200).json({
    success:true,
    message:'Customer updated successfully',
    data:data
  })
}

export const deleteCustomerById = (req,res)=>{
  const {id} = req.params
  const data = customerService.deleteCustomerById(id)
  if(data.error === 'Customer not found'){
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
    message:'Customer deactivated successfully',
    data:data
  })
}

export const getCustomerWishlist = (req,res)=>{
  const {id} = req.params
  const data = customerService.getCustomerWishlist(id)
  if(data.error === 'Customer not found'){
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
    message:'Wishlist fetched successfully',
    count:data.length,
    data:data
  })
}

export const addToWishlist = (req,res)=>{
  const {id} = req.params
  const data = customerService.addToWishlist(id,req.body)
  if(data.error === 'Customer not found' || data.error === 'Product not found'){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  if(data.error === 'Product already in wishlist'){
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
    message:'Product added to wishlist successfully',
    data:data
  })
}

export const removeFromWishlist = (req,res)=>{
  const {id,productId} = req.params
  const data = customerService.removeFromWishlist(id,productId)
  if(data.error === 'Customer not found' || data.error === 'Product not in wishlist'){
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
    message:'Product removed from wishlist successfully',
    data:data
  })
}

export const getOrderOfcustomer = (req,res)=>{
  const {id} = req.params
  const data = orderService.getOrderOfcustomer(id)
  if(data.error === ' Customer with this id does not exist '){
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
    message:'Customer orders fetched successfully',
    count:data.length,
    data:data
  })
}

export const addWalletToCustomer = (req,res)=>{
  const {id} = req.params
  const data = customerService.addWalletToCustomer(id,req.body)
  if(data.error === 'Customer not found'){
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
    message:'Wallet updated successfully',
    data:data
  })
}
