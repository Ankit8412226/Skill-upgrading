import * as brandService from "../services/brands.service.js";

export const getAllBrand = (req,res)=>{
  const data = brandService.getAllBrand()
  return res.status(200).json({
    success:true,
    message:'Brands fetched successfully',
    data:data
  })
}

export const getBrandByid = (req,res)=>{
  const {id} = req.params
  const data = brandService.getBrandByid(id)
  if(data.error === 'Brand with This id does not exist'){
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
    message:'Brand fetched successfully',
    data:data
  })
}

export const updateBrandById = (req,res)=>{
  const data = brandService.updateBrandById({id:req.params.id,...req.body})
  if(data.error === 'Brand with This id does not exist'){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  if(data.error === 'Brand with same name already Exist'){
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
    message:'Brand updated successfully',
    data:data
  })
}

export const deleteBrandByid = (req,res)=>{
  const {id} = req.params
  const data = brandService.deleteBrandByid(id)
  if(data.error === 'Brand with This id does not exist'){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  if(data.error === 'Brand is used by products'){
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
    message:'Brand deleted successfully',
    data:data
  })
}

export const addBrand = (req,res)=>{
  const data = brandService.addBrand(req.body ?? {})
  if(data.error === 'Brand with same name already exists'){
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
    message:'Brand created successfully',
    data:data
  })
}
