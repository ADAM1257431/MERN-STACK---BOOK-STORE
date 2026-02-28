const mongoss=require('mongoose')
const Schema=mongoss.Schema

const bookSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    publishYear: {
        type: Number,
        required:true 
    }
}, { timestamps: true })

const book=mongoss.model('book',bookSchema)
module.exports=book