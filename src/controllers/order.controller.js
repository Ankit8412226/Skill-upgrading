import * as orderService from "../services/orders.service.js";

export const createOrder = (req,res)=>{
  const data = orderService.createOrder(req.body ?? {})
  if(data.error === 'No customer with this id found' || data.error?.endsWith('not found')){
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
    message:'Order created successfully',
    data:data
  })
}

export const getAllOrder = (req,res)=>{
  const {status,from,to} = req.query
  if(status !== undefined || from !== undefined || to !== undefined){
    const filtered = orderService.getOrdersInrange(status,from,to)
    if(filtered.error){
      return res.status(400).json({
        success:false,
        message:filtered.error
      })
    }
    return res.status(200).json({
      success:true,
      message:'Orders fetched successfully',
      count:filtered.length,
      data:filtered
    })
  }
  const data = orderService.getAllOrder()
  if(data.error){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  return res.status(200).json({
    success:true,
    message:'Orders fetched successfully',
    count:data.length,
    data:data
  })
}

export const getOrderById = (req,res)=>{
  const {id} = req.params
  const data = orderService.getOrderById(id)
  if(data.error === 'No order found with this id'){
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
    message:'Order fetched successfully',
    data:data
  })
}

export const updateOrderStatus = (req,res)=>{
  const {id} = req.params
  const data = orderService.updateOrderStatus(id)
  if(data.error === 'No order found with this id'){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  if(data.error?.startsWith('Order is already')){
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
    message:'Order status updated successfully',
    data:data
  })
}

export const cancelOrder = (req,res)=>{
  const {id} = req.params
  const data = orderService.cancelOrder(id)
  if(data.error === 'No order found with this id'){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  if(data.error?.startsWith('Order cannot be cancelled')){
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
    message:'Order cancelled successfully',
    data:data
  })
}

export const applyCouponToOrder = (req,res)=>{
  const {id} = req.params
  const {code} = req.body ?? {}
  const data = orderService.applyCouponToOrder(id,code)
  if(data.error === 'No order found with this id' || data.error === 'Coupon not found'){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  if(['Coupon can only be applied to a pending order','Coupon cannot be applied after payment','Coupon already applied to this order'].includes(data.error)){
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
    message:'Coupon applied successfully',
    data:data
  })
}

export const payWithWallet = (req,res)=>{
  const {id} = req.params
  const data = orderService.payWithWallet(id)
  if(data.error === 'No order found with this id' || data.error === 'No customer with this id found'){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  if(data.error === 'Cancelled order cannot be paid' || data.error?.startsWith('Order payment is already')){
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
    message:'Order paid with wallet successfully',
    data:data
  })
}

export const getOrderStats = (req,res)=>{
  const data = orderService.getOrderStats()
  return res.status(200).json({
    success:true,
    message:'Order stats fetched successfully',
    data:data
  })
}

export const getTopOrderedProducts = (req,res)=>{
  const n = req.query.n === undefined ? 3 : Number(req.query.n)
  if(!Number.isInteger(n) || n < 1){
    return res.status(400).json({
      success:false,
      message:'n should be a whole number greater than 0'
    })
  }
  const data = orderService.getTopOrderedProducts(n)
  return res.status(200).json({
    success:true,
    message:'Top products fetched successfully',
    count:data.length,
    data:data
  })
}
