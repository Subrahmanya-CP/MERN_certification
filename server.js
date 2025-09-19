const express=require('express');
const mongoose=require('mongoose');
const Product=require('./models/product.model');
const productRoute=require('./routes/product.route');
const app=express();

//middlleware

app.use(express.json());
app.use(express.urlencoded({extended:false}));

//route
app.use("/api/products",productRoute);

app.get("/",(req,res)=>{
res.send("hello from node api")
});
mongoose.connect("mongodb://localhost:27017/")
.then(()=>{
    console.log("connected to db");
    app.listen(4000,()=>{
        console.log("server is running on the port http://localhost:4000");
    });
    
})
.catch(()=>{
    console.log("connection failed");
    
})