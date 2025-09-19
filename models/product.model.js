const mongoose=require('mongoose');

const ProductSchema= mongoose.Schema({
    name:{type:String,required:true},
    brand:{type:String,required:true},
    price:{type:Number,required:true},
    quantity:{type:Number,required:false,default:0},
    image:{type:String,required:false},
    ratings:{type:Number,required:false}
},
{
    timestamps:true,
});

module.exports=mongoose.model('product',ProductSchema);

// const Product=mongoose.model("Product",ProductSchema);