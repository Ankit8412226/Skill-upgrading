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
