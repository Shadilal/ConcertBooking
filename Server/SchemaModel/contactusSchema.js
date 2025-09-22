const mongoose = require('mongoose')

const contactSchema = new mongoose.Schema({
    username:{
        type:String,
        trim:true
    },
    email:{
        type:String,
        trim:true
    },
    feedback:{
        type:String,
        trim:true
    },
    createdAt:{
        type:Date,
        default: new Date()
    },
    user:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }]
})
const Contact = mongoose.model('Contact',contactSchema)

module.exports = Contact;