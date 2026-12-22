import * as cartService from "../services/carts.service.js";

export const getCartOfcustomer = (req,res)=>{
  const {customerId} = req.params
  const data = cartService.getCartOfcustomer(customerId)
  if(data.error === 'Nothing in the cart'){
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
    message:'Cart fetched successfully',
    data:data
  })
}

export const addItemIncart = (req,res)=>{
  const {customerId} = req.params
  const {productId,quantity} = req.body ?? {}
  const data = cartService.addItemIncart(customerId,productId,quantity)
  if(data.error === 'Customer not found' || data.error === 'Product not found'){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  if(data.error === 'Insufficient stock'){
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
    message:'Item added to cart successfully',
    data:data
  })
}

export const addQuantityIncart = (req,res)=>{
  const {customerId} = req.params
  const productId = Number(req.params.productId)
  const {quantity} = req.body ?? {}
  const data = cartService.addQuantityIncart(customerId,productId,quantity)
  if(data.error === 'Nothing in the cart' || data.error === 'Product not found in cart'){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  if(data.error === 'Insufficient stock'){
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
    message:'Cart item quantity updated successfully',
    data:data
  })
}

export const removeItemFromCart = (req,res)=>{
  const {customerId} = req.params
  const productId = Number(req.params.productId)
  const data = cartService.removeItemFromCart(customerId,productId)
  if(data.error === 'Nothing in the cart' || data.error === 'Product not found in cart'){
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
    message:'Item removed from cart successfully',
    data:data
  })
}

export const clearCart = (req,res)=>{
  const {customerId} = req.params
  const data = cartService.clearCart(customerId)
  if(data.error === 'Nothing in the cart'){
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
    message:'Cart cleared successfully',
    data:data
  })
}

export const getCartTotal = (req,res)=>{
  const {customerId} = req.params
  const data = cartService.getCartTotal(customerId)
  if(data.error === 'Nothing in the cart'){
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
    message:'Cart total calculated successfully',
    data:data
  })
}

export const ValidateStock = (req,res)=>{
  const {customerId} = req.params
  const data = cartService.ValidateStock(customerId)
  if(data.error === 'Nothing in the cart'){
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
    message:'Cart validated successfully',
    data:data
  })
}

export const checkOutFromcart = (req,res)=>{
  const customerId = Number(req.params.customerId)
  const {payment} = req.body ?? {}
  const data = cartService.checkOutFromcart({customerId,payment})
  if(data.error === 'Nothing in the cart' || data.error === 'No customer with this id found' || data.error?.endsWith('not found')){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  if(data.error?.startsWith('Insufficient stock')){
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
    message:'Order placed successfully',
    data:data
  })
}
