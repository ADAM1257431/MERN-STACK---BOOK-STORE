const express=require('express')
const cors=require('cors')
const mongos=require('mongoose')
const Book=require('./models/bookmodel')

const bookRoutes=require('./Routes/booksRoute.js')

const app=express()
app.use(cors())
app.use(express.json())

app.use('/books',bookRoutes)
mongos.connect('mongodb://127.0.0.1:27017/books').then(()=>{
    console.log('Connected')
}).catch((err)=>{
  console.log(err)
})
app.listen('3000',()=>{
    console.log('I am listing to port 3000')
})
