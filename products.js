const express=require("express");
const router=express.Router();
router.get('/',(req,res)=>{
    res.send("Fetching all products");
})
router.post('/',(req,res)=>{
    console.log("Adding a new product");
})
router.get('/:id',(req,res)=>{
    const { id }=req.params;
    console.log(`Fetching product with ID:${id}`);
})
module.exports=router;