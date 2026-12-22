import * as ProductService from "../services/products.service.js";
import * as variantService from "../services/variants.service.js";

export const getAllProduct = (req,res)=>{
  const data = ProductService.getAllProduct()
  return res.status(200).json({
    success:true,
    message:"Products fetched successfully",
    data:data
  })
}

export const createProduct = (req,res)=>{
  const product = req.body;
  const data = ProductService.createProducts(product)
  if(!data){
    return res.status(400).json({
      success:false,
      message:"Invalid product data (name and price are required)"
    })
  }
  return res.status(201).json({
    success:true,
    message:'product created successfully',
    data:data
  })

}
export const deleteProductById = (req,res)=>{
  const {id} = req.params

   const data = ProductService.deleteProductById(id);
   if(!data){
    return res.status(404).json({
      success:false,
      message:"Product not found"
    })
   }
    return res.status(200).json({
    success:true,
    message:'product deleted successfully',
    data:data
  })


}

export const updateById = (req,res)=>{
  const { id } = req.params;
  const  newData = req.body

   const data = ProductService.updateProductById(id , newData)

    if(!data){
    return res.status(404).json({
      success:false,
      message:"Product not found"
    })
   }
    return res.status(200).json({
    success:true,
    message:'product updated successfully',
    data:data
  })

}

export const getProductById = (req,res)=>{
  const {id} = req.params
  const data = ProductService.getProductById(id)
  if(!data){
    return res.status(404).json({
      success:false,
      message:"Product not found"
    })
   }
    return res.status(200).json({
    success:true,
    message:'request is successfully executed',
    data:data
  })
}

export const updateProductName = (req,res)=>{
  const {id} = req.params
  const {name}=req.body
  if (typeof name !== "string" || !name.trim()){
    return res.status(400).json({
      success:false,
      message:"Please give a name"
    })
  }
  const data = ProductService.updateProductNameById(id , name)
  if(!data){
    return res.status(404).json({
      success:false,
      message:"Product not found"
    })
   }
    return res.status(200).json({
    success:true,
    message:'Name is updated successfully',
    data:data
  })

}

export const countOfProducts = (req,res)=>{
  const data = ProductService.getTotalNumberOfProduct()
  return res.status(200).json({
    success:true,
    message:"Total Products are",
    data:data
  })
}

export const getProductName = (req,res)=>{
  const data = ProductService.getProductName();
  return res.status(200).json({
    success:true,
    message:"Product names fetched successfully",
    data:data
  })
}

export const getAllActiveProducts = (req,res)=>{
  const data = ProductService.getAllActiveProducts()
  if(!data){
    return res.status(404).json({
      success:false,
      message:'no active product found'
    })
  }
  return res.status(200).json({
    success:true,
    message:"Products whose status is active",
    data:data
  })
}

export const getAllInactiveProducts = (req,res)=>{
  const data = ProductService.getAllInactiveProducts()
  if(!data){
    return res.status(404).json({
      success:false,
      message:'no inactive product found'
    })
  }
  return res.status(200).json({
    success:true,
    message:"Products whose status is inactive",
    data:data
  })
}

export const getAllInStockProduct = (req,res)=>{
  const data = ProductService.getAllInStockProduct()
  if(!data){
    return res.status(404).json({
      success:false,
      message:'no product is in stock'
    })
  }
  return res.status(200).json({
    success:true,
    message:"Products which are in stock",
    data:data
  })
}

export const getAllOutOfStockProduct = (req,res)=>{
  const data = ProductService.getAllOutOfStockProduct()
  if(!data){
    return res.status(404).json({
      success:false,
      message:'no product is out of stock'
    })
  }
  return res.status(200).json({
    success:true,
    message:"Products which are out of stock",
    data:data
  })
}

export const getUniqueBrand = (req,res)=>{
  const data = ProductService.getUniqueBrand()
  if(!data){
    return res.status(404).json({
      success:false,
      message:'no brands found'
    })
  }
  return res.status(200).json({
    success:true,
    message:"Unique brands fetched successfully",
    data:data
  })
}

export const searchProductByName = (req,res)=>{
  const {name} = req.query
  if (typeof name !== "string" || !name.trim()){
    return res.status(400).json({
      success:false,
      message:"Please give a name to search"
    })
  }
  const data = ProductService.searchProductByName(name.trim())
  if(!data){
    return res.status(404).json({
      success:false,
      message:'no product found with this name'
    })
  }
  return res.status(200).json({
    success:true,
    message:"Products found successfully",
    data:data
  })
}

export const getPriceByRange = (req,res)=>{
  const {min , max} = req.query
  const minPrice = min === undefined ? 0 : Number(min)
  const maxPrice = max === undefined ? Infinity : Number(max)
  if (Number.isNaN(minPrice) || Number.isNaN(maxPrice) || minPrice < 0 || maxPrice < 0 || minPrice > maxPrice){
    return res.status(400).json({
      success:false,
      message:"Please give a valid price range"
    })
  }
  const data = ProductService.getPriceByRange(minPrice , maxPrice)
  if(!data){
    return res.status(404).json({
      success:false,
      message:'no product found in this price range'
    })
  }
  return res.status(200).json({
    success:true,
    message:"Products in price range fetched successfully",
    data:data
  })
}

export const getAllProductsOfACategory = (req,res)=>{
  const {category} = req.params
  const data = ProductService.getAllProductsOfACategory(category)
  if(!data){
    return res.status(404).json({
      success:false,
      message:'no product found in this category'
    })
  }
  return res.status(200).json({
    success:true,
    message:"Category products fetched successfully",
    data:data
  })
}

export const getAllProductBelowThreshold = (req,res)=>{
  const {threshold} = req.query
  const limit = threshold === undefined ? 5 : Number(threshold)
  if (Number.isNaN(limit) || limit < 0){
    return res.status(400).json({
      success:false,
      message:"threshold must be a number (0 or more)"
    })
  }
  const data = ProductService.getAllProductBelowThreshold(limit)
  if(!data){
    return res.status(404).json({
      success:false,
      message:'no low stock product found'
    })
  }
  return res.status(200).json({
    success:true,
    message:"Low stock products fetched successfully",
    data:data
  })
}

export const getAllProductByTag = (req,res)=>{
  const {tag} = req.params
  const data = ProductService.getAllProductByTag(tag)
  if(!data){
    return res.status(404).json({
      success:false,
      message:'no product found with this tag'
    })
  }
  return res.status(200).json({
    success:true,
    message:"Products fetched successfully",
    data:data
  })
}

export const checkProductExist = (req,res)=>{
  const {id} = req.params
  const data = ProductService.checkProductExist(id)
  return res.status(200).json({
    success:true,
    message:"Existence check completed",
    data:{exists:data}
  })
}

const sortFields = ["id", "name", "brand", "category", "price", "stock", "discount", "createdAt"];
const allFields = ["id", "name", "brand", "category", "price", "costPrice", "stock", "discount", "supplierId", "isActive", "tags", "specifications", "reviews", "createdAt"];

export const queryProducts = (req, res) => {
    try {
        const { page, limit, sort, order, isActive, fields } = req.query;

        if (page !== undefined && (!Number.isInteger(Number(page)) || Number(page) < 1)) {
            return res.status(400).json({
                success: false,
                message: "page must be a whole number greater than 0"
            });
        }

        if (limit !== undefined && (!Number.isInteger(Number(limit)) || Number(limit) < 1)) {
            return res.status(400).json({
                success: false,
                message: "limit must be a whole number greater than 0"
            });
        }

        if (isActive !== undefined && isActive !== "true" && isActive !== "false") {
            return res.status(400).json({
                success: false,
                message: "isActive must be true or false"
            });
        }

        if (sort !== undefined && !sortFields.includes(sort)) {
            return res.status(400).json({
                success: false,
                message: `sort must be one of: ${sortFields.join(", ")}`
            });
        }

        if (order !== undefined && order !== "asc" && order !== "desc") {
            return res.status(400).json({
                success: false,
                message: "order must be asc or desc"
            });
        }

        if (fields !== undefined && fields.split(",").some(field => !allFields.includes(field.trim()))) {
            return res.status(400).json({
                success: false,
                message: `fields must be from: ${allFields.join(", ")}`
            });
        }

        const data = ProductService.queryProducts(req.query);

        return res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            count: data.length,
            data
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const topNexpenciveProduct = (req,res)=>{
    const n = req.query.n === undefined ? 3 : Number(req.query.n)
    if(!Number.isInteger(n) || n<1){
      return res.status(400).json({
        success:false,
        message:'n must be a whole number greater than 0'
      })
    }
    const data = ProductService.topExpensiveProduct(n)
    if(data.length===0){
      return res.status(404).json({
        success:false,
        message:'No product found'
      })
    }
    return res.status(200).json({
      success:true,
      message:'Top expensive products fetched successfully',
      count:data.length,
      data:data
    })

}

export const topNcheapestProduct = (req,res)=>{
    const n = req.query.n === undefined ? 3 : Number(req.query.n)
    if(!Number.isInteger(n) || n<1){
      return res.status(400).json({
        success:false,
        message:'n must be a whole number greater than 0'
      })
    }
    const data = ProductService.topChepeastProduct(n)
    if(data.length===0){
      return res.status(404).json({
        success:false,
        message:'No product found'
      })
    }
    return res.status(200).json({
      success:true,
      message:'Top cheapest products fetched successfully',
      count:data.length,
      data:data
    })
}

export const productStats = (req,res)=>{
    const data = ProductService.productStats()
    if(!data){
      return res.status(404).json({
        success:false,
        message:'No product found'
      })
    }
    return res.status(200).json({
      success:true,
      message:'Product stats fetched successfully',
      data:data
    })
}

export const groupBycategory = (req,res)=>{
    const data = ProductService.groupBycategory()
    return res.status(200).json({
      success:true,
      message:'Products grouped by category successfully',
      data:data
    })
}

export const profitMargin = (req,res)=>{
    const data = ProductService.profitMargin()
    return res.status(200).json({
      success:true,
      message:'Profit margin fetched successfully',
      count:data.length,
      data:data
    })
}

export const inventoryValue = (req,res)=>{
    const data = ProductService.inventoryValue()
    if(data.error){
      return res.status(404).json({
        success:false,
        message:data.error
      })
    }
    return res.status(200).json({
      success:true,
      message:'Inventory value fetched successfully',
      data:data
    })
}

export const topRatedProducts = (req,res)=>{
    const data = ProductService.topRatedProducts()
    return res.status(200).json({
      success:true,
      message:'Top rated products fetched successfully',
      count:data.length,
      data:data
    })
}

export const finalPriceofProduct = (req,res)=>{
    const {id} = req.params
    const data = ProductService.finalPriceofProduct(id)
    if(data.error === 'Product not found'){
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
      message:'Final price fetched successfully',
      data:data
    })
}

export const getReviewOfProduct = (req,res)=>{
    const {id} = req.params
    const data = ProductService.getReviewOfProduct(id)
    if(data.error === 'No product found with this id'){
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
      message:'Product reviews fetched successfully',
      data:data
    })
}

export const updateProductStock = (req,res)=>{
    const {id} = req.params
    const {change} = req.body ?? {}
    const data = ProductService.updateProductStock(id,change)
    if(data.error === 'Product not found'){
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
      message:'Product stock updated successfully',
      data:data
    })
}

export const getRattingSummaryOfProduct = (req,res)=>{
    const {id} = req.params
    const data = ProductService.getRattingSummaryOfProduct(id)
    if(data.error === 'Product not found'){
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
      message:'Rating summary fetched successfully',
      data:data
    })
}

export const addProductReview = (req,res)=>{
    const {id} = req.params
    const data = ProductService.addProductReview(id,req.body)
    if(data.error === 'Product not found' || data.error === 'Customer not found'){
      return res.status(404).json({
        success:false,
        message:data.error
      })
    }
    if(data.error === 'Customer has already reviewed this product'){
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
      message:'Review added successfully',
      data:data
    })
}

export const getProductSupplier = (req,res)=>{
    const {id} = req.params
    const data = ProductService.getProductSupplier(id)
    if(data.error === 'Product not found' || data.error === 'Supplier not found for this product'){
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
      message:'Product supplier fetched successfully',
      data:data
    })
}

export const getVariantsOfProduct = (req,res)=>{
    const {id} = req.params
    const data = variantService.getVariantsOfProduct(id)
    if(data.error === 'Product not found'){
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
      message:'Product variants fetched successfully',
      count:data.length,
      data:data
    })
}

export const addVariant = (req,res)=>{
    const {id} = req.params
    const data = variantService.addVariant(id,req.body)
    if(data.error === 'Product not found'){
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
    return res.status(201).json({
      success:true,
      message:'Variant created successfully',
      data:data
    })
}
