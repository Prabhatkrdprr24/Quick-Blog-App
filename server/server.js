import 'dotenv/config'
// import dotenv from 'dotenv'
// dotenv.config(
//     path= "../.env"
// )
import express from 'express'

import cors from 'cors'
import connectDB from './configs/db.js'


const app=express();
await connectDB();
//Middlewares
app.use(cors())
app.use(express.json())
//Routes

import adminRouter from './routes/adminRoutes.js';
import blogRouter from './routes/blogRoutes.js';

app.get('/',(req,res)=>res.send('API is working'))
app.use('/api/admin',adminRouter)
app.use('/api/blog',blogRouter)




const PORT= 3000;

app.listen(PORT,()=>{
    console.log('Server is running on port ' +PORT)
})

export default app;