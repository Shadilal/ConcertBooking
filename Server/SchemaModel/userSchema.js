
const bcrypt = require('bcrypt')
const mongoose = require('mongoose')
const saltRounds = 10;

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        trim:true
    },
    password:{
        type:String,
        required:true,

    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    isActive:{
      type:Boolean,
      default:true
    },
   createAt: {
    type: Date,
    default: Date.now
},
    profilepic:{
        type:String
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    },
    tickets:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Ticket"
    }],
    notification:[]

},{timestamps:true})

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  try {
    this.password = await bcrypt.hash(this.password, saltRounds);
    next();
  } catch (error) {
    next(error);
  }
});

const User = mongoose.model("User",userSchema)
module.exports = User;