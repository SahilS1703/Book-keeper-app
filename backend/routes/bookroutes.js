const express = require('express');

const router= express.Router();

const {addbook,getbook,deleteBook, updatebook} = require ("../controllers/bookcontrollers");
const { model } = require('mongoose');

router.post("/",addbook);
router.get("/",getbook);
router.delete("/:id", deleteBook);
router.put("/:id",updatebook);
module.exports=router;