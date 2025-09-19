const express=require('express');
const Product= require("../models/product.model");
const router = express.Router();
const{getProducts,getProduct,createProduct,updateProduct,deleteProduct}=require("../controllers/product.controller");

//router for displaying all products

router.get('/',getProducts);

//to get single product

router.get('/:id',getProduct);

//creating product

router.post("/",createProduct);

//updating product

router.put('/:id',updateProduct);

//delete product

router.delete('/:id',deleteProduct);

module.exports=router;