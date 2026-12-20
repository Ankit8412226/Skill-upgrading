import express from 'express';
import productsRoutes from './routes/product.routes.js';
import categoryRoutes from './routes/category.routes.js';
import brandRoutes from './routes/brand.routes.js';
import supplierRoutes from './routes/supplier.routes.js';
import customerRoutes from './routes/customer.routes.js';
import orderRoutes from './routes/order.routes.js';
import cartRoutes from './routes/cart.routes.js';
import couponRoutes from './routes/coupon.routes.js';
import variantRoutes from './routes/variant.routes.js';
const app = express()
const port =3000

app.use(express.json());

app.use('/api/products' , productsRoutes)
app.use('/api/categories' , categoryRoutes)
app.use('/api/brands' , brandRoutes)
app.use('/api/suppliers' , supplierRoutes)
app.use('/api/customers' , customerRoutes)
app.use('/api/orders' , orderRoutes)
app.use('/api/carts' , cartRoutes)
app.use('/api/coupons' , couponRoutes)
app.use('/api/variants' , variantRoutes)

app.get('/', (req,res)=>{
    res.status(200).json({
      success:200,
      Message:"This is product managment api building for practice purpose "
    })
})

app.listen(port ,() =>{
   console.log("server is running on port" , port)
})
