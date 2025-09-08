const express=require("express");
const router=express.Router();
router.get('/',(req,res)=>{
    res.send("Fetching all users");
})
router.post('/',(req,res)=>{
    console.log("Adding a new user");
})
router.get('/:id',(req,res)=>{
    console.log(`Fetching user with ID:${req.params}`);
})
module.exports=router;