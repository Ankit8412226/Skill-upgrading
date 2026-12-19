import express from 'express';
import productsRoutes from './routes/product.routes.js';
import categoryRoutes from './routes/category.routes.js';
const app = express()
const port =3000

app.use(express.json());

app.use('/api/products' , productsRoutes)
app.use('/api/categories' , categoryRoutes)

app.get('/', (req,res)=>{
    res.status(200).json({
      success:200,
      Message:"This is product managment api building for practice purpose "
    })
})

app.listen(port ,() =>{
   console.log("server is running on port" , port)
})
