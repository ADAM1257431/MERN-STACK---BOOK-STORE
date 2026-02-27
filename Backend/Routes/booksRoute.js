const express=require('express');
const router=express.Router();
const Book=require('../models/bookmodel.js')

router.post('/',(req,res)=>{
    if(!req.body.title || !req.body.author || !req.body.publishYear){
      res.status(400).send({message:'All field required'})
    }
    const newbook= new Book({
      title:req.body.title,
      author:req.body.author,
      publishYear:req.body.publishYear
    })
    newbook.save().then(()=>{
      res.status(200).send({message:'book created successfully'})
    }).catch((err)=>{
      console.log(err)
    })
})

router.get('/',async (req,res)=>{
  try{
  const Books= await Book.find({})
  return res.status(200).send(Books)
}catch(err){
  console.log(err.message)
  res.status(500).send({message:err.message})
}
})
router.get('/:id',async (req,res)=>{
  const id=req.params.id
  try{
    const book= await Book.findById(id)
    res.status(200).json(book)
  }catch(err){
    console.log(err.message)
    res.status(400).send({message:err.message})
  }
   
})
router.put('/:id',async (req,res)=>{
  const id=req.params.id
  if(!req.body){
    res.send('nothing to update ')
  }
  try{
   const updateBook= await Book.findByIdAndUpdate(id,req.body,{new:true})
   if(!updateBook){
      res.status(404).json({message:'book not found'})
   }
   res.json(updateBook)
  }catch(err){
  res.status(400).json({message:err.message})
  }
})

router.delete('/:id', async (req,res)=>{
  const id = req.params.id
  try{
    const deletedBook= await Book.findByIdAndDelete(id)
    if(!deletedBook){
      res.status(404).json({message:'book not found'})
    }
    res.json({message:'book deleted successfuly'})
  }catch(err){
     res.status(400).json(err.message)
  }
})

module.exports=router
