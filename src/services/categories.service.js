import db from "../../database/index.js";

export const getAllCategory = ()=>{
  const data = db.categories
  return data;
}

export const getCateogeryById = (id)=>{
  const ID = Number(id)
  if(Number.isInteger(ID)){
    const data = db.categories.find((item)=>Number(item.id)===ID)
      return data
  }
  return null
}

export const createCategories = (query) => {
  const {name, description , isActive} = query ?? {}
  if(typeof name !== "string" || !name.trim()){
    return {error:"INVALID"}
  }
  if(isActive !== undefined && typeof isActive !== "boolean"){
    return {error:"INVALID"}
  }
  const data = db.categories.find((item)=>item.name.toLowerCase()===name.trim().toLowerCase())
  if(data){
    return {error:"DUPLICATE_NAME"}
  }
  const id = Math.max(0, ...db.categories.map(item => item.id)) + 1;
  const category = Object.assign({id},{name:name.trim() , description:description ?? "" , isActive:isActive ?? true })
   db.categories.push(category);
return category;

}

export const deleteCategoryByid = (id) =>{
  const ID = Number(id)
  const data = db.categories.findIndex((item)=>Number(item.id)===ID)
  if(data ===-1){
    return {error:"NOT_FOUND"}
  }
  const inUse = db.products.some((item)=>(item.category ?? "").toLowerCase()===db.categories[data].name.toLowerCase())
  if(inUse){
    return {error:"IN_USE"}
  }
  return db.categories.splice(data,1)[0]
}

export const updateCategory = (query) => {
    const { name, description, isActive, id } = query;

    const data = db.categories.find(
        item => Number(item.id) === Number(id)
    );

    if (!data) {
        return { error: "NOT_FOUND" };
    }

    if (typeof name !== "string" || !name.trim()) {
        return { error: "INVALID" };
    }

    if (isActive !== undefined && typeof isActive !== "boolean") {
        return { error: "INVALID" };
    }

    const category = db.categories.some(
        item => Number(item.id) !== Number(id) &&
                item.name.toLowerCase() === name.trim().toLowerCase()
    );

    if (category) {
        return { error: "DUPLICATE_NAME" };
    }

    Object.assign(data, {
        name: name.trim(),
        description: description ?? data.description,
        isActive: isActive ?? data.isActive
    });

    return data;
};

export const toggleCategoryStatus = (id) => {
  const data = db.categories.find((item)=>Number(item.id)===Number(id))
  if(!data){
    return null
  }
  data.isActive = !data.isActive
  return data
}
