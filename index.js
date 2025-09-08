const express=require("express");
const app=express();
const PORT=1000;
const usersRouter=require('./routes/users.js');
const productRouter=require('./routes/products.js');
const cartRouter=require('./routes/cart.js');
 
app.use('/users',usersRouter);
app.use('/products',productRouter);
app.use('/cart',cartRouter);


app.listen(PORT,()=>{
    console.log("Server is started at:",PORT);
})