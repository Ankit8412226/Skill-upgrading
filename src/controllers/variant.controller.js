import * as variantService from "../services/variants.service.js";

export const updateVariant = (req,res)=>{
  const data = variantService.updateVariant({id:req.params.id,...req.body})
  if(data.error === 'Variant not found'){
    return res.status(404).json({
      success:false,
      message:data.error
    })
  }
  if(data.error === 'SKU already exists'){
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
    message:'Variant updated successfully',
    data:data
  })
}

export const updateVariantStock = (req,res)=>{
  const {id} = req.params
  const {change} = req.body ?? {}
  const data = variantService.updateVariantStock(id,change)
  if(data.error === 'Variant not found'){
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
    message:'Variant stock updated successfully',
    data:data
  })
}

export const deleteVariant = (req,res)=>{
  const {id} = req.params
  const data = variantService.deleteVariant(id)
  if(data.error === 'Variant not found'){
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
    message:'Variant deleted successfully',
    data:data
  })
}
