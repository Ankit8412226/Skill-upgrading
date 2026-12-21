import * as supplierService from "../services/suppliers.service.js";

export const getallActiveSupliears = (req,res)=>{
  const data = supplierService.getallActiveSupliears()
  return res.status(200).json({
    success:true,
    message:'Suppliers fetched successfully',
    count:data.length,
    data:data
  })
}

export const getSupliearsByid = (req,res)=>{
  const {id} = req.params
  const data = supplierService.getSupliearsByid(id)
  if(data.error === 'No Supliear found with this is'){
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
    message:'Supplier fetched successfully',
    data:data
  })
}

export const UpdateSupliars = (req,res)=>{
  const data = supplierService.UpdateSupliars({id:req.params.id,...req.body})
  if(data.error === 'No Supliear found with this is'){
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
    message:'Supplier updated successfully',
    data:data
  })
}

export const createSupliars = (req,res)=>{
  const data = supplierService.createSupliars(req.body)
  if(data.error){
    return res.status(400).json({
      success:false,
      message:data.error
    })
  }
  return res.status(201).json({
    success:true,
    message:'Supplier created successfully',
    data:data
  })
}

export const deleteSupliarsByid = (req,res)=>{
  const {id} = req.params
  const data = supplierService.deleteSupliarsByid(id)
  if(data.error === 'No Supliear found with this is'){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  if(data.error === 'Supplier is used by products'){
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
    message:'Supplier deleted successfully',
    data:data
  })
}

export const getSupliearsProducts = (req,res)=>{
  const {id} = req.params
  const data = supplierService.getSupliearsProducts(id)
  if(data.error === 'No Supliear found with this is'){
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
    message:'Supplier products fetched successfully',
    count:data.length,
    data:data
  })
}

export const getAllSupliears = (req,res)=>{
  const data = supplierService.getAllSupliears(req.query)
  if(data.error){
    return res.status(400).json({
      success:false,
      message:data.error
    })
  }
  return res.status(200).json({
    success:true,
    message:'Suppliers fetched successfully',
    count:data.length,
    data:data
  })
}
