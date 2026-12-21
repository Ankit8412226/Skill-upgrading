import db from "../../database/index.js";

export const getAllProduct = () => {
  const products = db.products
  return products
}

export const getProductById = (id) => {
  const products = db.products.find((p) => p.id === Number(id))
  if (!products) {
    return null;
  }
  return products
}

export const createProducts = (data) => {
  const { name, price } = data ?? {};
  if (typeof name !== "string" || !name.trim() || typeof price !== "number" || !Number.isFinite(price) || price < 0) {
    return null;
  }
  const id = Math.max(0, ...db.products.map(item => item.id)) + 1;

  const product = {
    ...data,
    id
  };

  db.products.push(product);

  return product;
}

export const updateProductById = (id, newData) => {
  const product = db.products.find((item) => item.id === Number(id));
  if (!product) {
    return null;
  }
  Object.assign(product, newData)
  return product;
}

export const deleteProductById = (id) => {

  const data = db.products.findIndex((item) => item.id === Number(id))
  if (data === -1) {
    return null
  }
  const newData = db.products.splice(data, 1)[0]
  return newData
}

export const updateProductNameById = (id, newName) => {
  const data = db.products.find((item) => item.id == Number(id))
  if (!data) {
    return null
  }
  data.name = newName;
  return data
}

export const getTotalNumberOfProduct = () => {
  const data = db.products.length
  return data
}

export const getProductName = () => {
  const data = db.products.map((item) => item.name)
  return data
}

export const getAllActiveProducts = () => {
  const data = db.products.filter((item) => item.isActive === true)
  if (data.length === 0) {
    return null;
  }
  return data
}

export const getAllInactiveProducts = () => {

  const data = db.products.filter((item) => item.isActive != true)
  if (data.length === 0) {
    return null;
  }
  return data
}

export const getAllInStockProduct = () => {
  const data = db.products.filter((item) => item.stock > 0)
  if (data.length === 0) {
    return null
  }
  return data
}

export const getAllOutOfStockProduct = () => {
  const data = db.products.filter((item) => item.stock === 0)
  if (data.length === 0) {
    return null
  }
  return data

}

export const getUniqueBrand = () => {
  const data = [...new Set(db.products.map((item) => item.brand))]
  if (data.length === 0) {
    return null
  }
  return data

}

export const searchProductByName = (name) => {
  const data = db.products.filter((item) => item.name.toLowerCase().includes(name.toLowerCase()))
  if (data.length === 0) {
    return null
  }
  return data
}

export const getPriceByRange = (min, max) => {
  const data = db.products.filter((item) => Number(item.price) >= Number(min) && Number(item.price) <= Number(max))

  if (data.length === 0) {
    return null
  }
  return data

}

export const getAllProductsOfACategory = (category) => {

  const data = db.products.filter((item) => item.category.toLowerCase() === category.toLowerCase())
  if (data.length === 0) {
    return null
  }
  return data

}

export const getAllProductBelowThreshold = (threshold) => {
  const data = db.products.filter((item) => item.stock <= threshold)
  if (data.length === 0) {
    return null
  }
  return data
}

export const getAllProductByTag = (tags) => {
  const data = db.products.filter(item =>
    (item.tags ?? [])
      .map(tag => tag.toLowerCase())
      .includes(tags.toLowerCase())
  );
  if (data.length === 0) {
    return null
  }
  return data
}

export const checkProductExist = (id) => {

  const data = db.products.some((item) => Number(item.id) === Number(id))
  return data

}

export const queryProducts = (query) => {

    const { page, limit, sort, order, category, brand, isActive, fields } = query;

    let data = [...getAllProduct()];

    data = data.filter(item =>
        (category === undefined || (item.category ?? "").toLowerCase() === category.toLowerCase()) &&
        (brand === undefined || (item.brand ?? "").toLowerCase() === brand.toLowerCase()) &&
        (isActive === undefined || item.isActive === (isActive === "true"))
    );

    if (sort !== undefined) {
        const direction = order === "desc" ? -1 : 1;

        data.sort((a, b) =>
            typeof a[sort] === "string"
                ? a[sort].localeCompare(b[sort]) * direction
                : (a[sort] - b[sort]) * direction
        );
    }

    if (page !== undefined || limit !== undefined) {
        const currentPage = Number(page ?? 1);
        const pageLimit = Number(limit ?? 10);

        const startIndex = (currentPage - 1) * pageLimit;
        const endIndex = startIndex + pageLimit;

        data = data.slice(startIndex, endIndex);
    }

    if (fields !== undefined && fields.trim() !== "") {
        const selectedFields = fields.split(",").map(field => field.trim());

        data = data.map(item => {
            const product = {};

            selectedFields.forEach(field => {
                product[field] = item[field];
            });

            return product;
        });
    }

    return data;
};

export const topExpensiveProduct = (n) =>{
  n = Number(n)
  const data = [...getAllProduct()].sort((a,b)=>b.price-a.price).slice(0,n)
  return data
}

export const topChepeastProduct = (n)=>{
  n = Number(n)
  const data = [...getAllProduct()].sort((a,b)=>a.price-b.price).slice(0,n)
   return data
}

export const productStats = ()=>{
  const data = [...getAllProduct()]
  const  totalProducts = data.length
  if(totalProducts===0){
    return null
  }
  const avgPrice = data.reduce((sum,item)=>sum+item.price,0)/totalProducts
  const totalStock = data.reduce((sum,item)=>sum+(item.stock ?? 0),0)
  const stats = Object.assign({},{totalProducts,avgPrice:Math.round(avgPrice*100)/100,totalStock})
  return stats
}

export const groupBycategory  = ()=>{
  const data = [...getAllProduct()]
  const groupCount = data.reduce((acc,item)=>{
    const key = item.category ?? "Uncategorized"
    acc[key] = (acc[key]??0) +1
    return acc
  },{})
  return groupCount
}

export const profitMargin = () => {
    const data = getAllProduct();

    const profit = data.map((item) => ({
        name: item.name,
        profit: item.price - item.costPrice,
        profitMargin: item.price === 0
            ? null
            : Number(((item.price - item.costPrice) / item.price * 100).toFixed(2))
    }));

    return profit;
};


export const inventoryValue = ()=>{
  const data = [...getAllProduct()].map((item)=>{
    return {
    ProductName:item.name,
    ProductInventoryValue:item.price*(item.stock ?? 0)
    }
  })

  if(data.length===0){
    return {error:"No productFound"}
  }
  const totalProdcutValue = data.reduce((acc,item)=>{
    return  acc +item.ProductInventoryValue
  },0)

  return {
  Products:data,
  TotalInventoryValue:totalProdcutValue
  }
}


const avgRating = (item)=>{
  const reviews = item.reviews ?? []
  if(reviews.length === 0){
    return 0
  }
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
}

export const topRatedProducts = ()=>{
  const data = [...getAllProduct()]
    .sort((a,b)=>avgRating(b)-avgRating(a))
    .map((item)=>({
      ...item,
      avgRating:Number(avgRating(item).toFixed(2)),
      reviewCount:(item.reviews ?? []).length
    }))
  return data
}

export const finalPriceofProduct = (id)=>{

id = Number(id)
if(!Number.isInteger(id) || id<0){
  return {error:"Please sent correct id"}
}
const data = getProductById(id)
if(!data){
   return {error:'Product not found'}
}
return {
  name:data.name,
  finalPrice:data.price-(data.price*(data.discount ?? 0)/100)
}
}

export const getReviewOfProduct = (id) => {
    id = Number(id);

    if (!Number.isInteger(id) || id <= 0) {
        return { error: "Please send a valid id" };
    }

    const data = getProductById(id);

    if (!data) {
        return { error: "No product found with this id" };
    }

    const reviews = data.reviews ?? [];

    return {
        reviews,
        totalRatings: reviews.length,
        avgRating: reviews.length
            ? reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length
            : 0
    };
};

export const getRattingSummaryOfProduct = (id)=>{
  id = Number(id)
  if(!Number.isInteger(id) || id<=0){

    return {error:'Please send correct form of id'}
  }
  const data = getProductById(id)
  if(!data){
    return {error:'Product not found'}
  }
  const reviews = data.reviews ?? []
  const breakdown = reviews.reduce((acc,item)=>{
    acc[item.rating] = (acc[item.rating] ?? 0) + 1
    return acc
  },{1:0,2:0,3:0,4:0,5:0})
  return {
    totalRatings:reviews.length,
    avgRating:reviews.length ? Number((reviews.reduce((sum,item)=>sum+item.rating,0)/reviews.length).toFixed(2)) : 0,
    breakdown
  }
}

export const updateProductStock = (id , change)=>{
   id= Number(id)
   if(!Number.isInteger(id) || id<=0){
     return {error:'Please give a valid id'}
   }
   change = Number(change)
   if(!Number.isInteger(change) || change ===0){
    return {error:'Change in stock should be Number and not 0'}
   }
   const data = getProductById(id)
   if(!data){
    return {error:'Product not found'}
   }
   const newStock = (data.stock ?? 0) + change
   if(newStock<0){
    return {error:'Insufficient stock'}
   }
   data.stock = newStock
   return data
}

export const addProductReview = (id,query)=>{
  id = Number(id)
  if(!Number.isInteger(id) || id<=0){
    return {error:'Please send a valid id'}
  }
  const {customerId,rating,comment} = query ?? {}
  if(!Number.isInteger(customerId) || customerId<=0){
    return {error:'customerId should be a valid number'}
  }
  if(!Number.isInteger(rating) || rating<1 || rating>5){
    return {error:'Rating should be a whole number between 1 and 5'}
  }
  if(comment !== undefined && typeof comment !== 'string'){
    return {error:'Comment should be a string'}
  }
  const data = getProductById(id)
  if(!data){
    return {error:'Product not found'}
  }
  if(!db.customers.some((item)=>item.id===customerId)){
    return {error:'Customer not found'}
  }
  data.reviews = data.reviews ?? []
  if(data.reviews.some((item)=>item.customerId===customerId)){
    return {error:'Customer has already reviewed this product'}
  }
  const review = {customerId,rating,comment:comment?.trim()}
  data.reviews.push(review)
  return review
}

export const getProductSupplier = (id)=>{
  id = Number(id)
  if(!Number.isInteger(id) || id<=0){
    return {error:'Please send a valid id'}
  }
  const data = getProductById(id)
  if(!data){
    return {error:'Product not found'}
  }
  const supplier = db.suppliers.find((item)=>item.id===data.supplierId)
  if(!supplier){
    return {error:'Supplier not found for this product'}
  }
  return supplier
}
