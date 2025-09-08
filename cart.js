const express=require("express");
const router=express.Router();
router.get('/:userId',(req,res)=>{
    const { id }=req.params;
    res.send("Fetching cart for user with ID:",id);
})
router.post('/:userId',(req,res)=>{
    console.log("Adding product to cart for user with ID:",req.params);
})
module.exports=router;