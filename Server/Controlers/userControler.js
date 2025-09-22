const User = require('../SchemaModel/userSchema')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');
const cloudinary = require("../config/cloudinary"); // if you're using cloudinary
const fs = require("fs");
const Concert = require('../SchemaModel/concertSchema');
const Ticket = require('../SchemaModel/ticketSchema');
const Contact = require('../SchemaModel/contactusSchema');


 const signupUser = async(req,res)=>{
    try {
        const {username , email , password ,confirmpassword , role } = req.body
        console.log(username,password,email,confirmpassword)
        if(!username || !email || !password || !confirmpassword){
            return res.status(400).json({message:"Required All Feilds"})
        }
        if(username.length<3){
            return res.status(400).json({message:"Your username should be at least 5 characters long"})
        }
        if(password.length<8){
            return res.status(400).json({message:"Your Password should be at least 8 characters long"})
        }
        if(password !== confirmpassword){
            return res.status(400).json({message:"Confirm password is Wrong!"})
        }
        const newUser = new User({
            username,
            email,
            password,
            role
        })
        console.log("newuser---->",newUser)
        if(!newUser) return res.status(400).json({message:"Error creating User"})
        await newUser.save()
        res.status(200).json({message:"Success",user:newUser})
    } catch (error) {
        res.status(500).json({message:"Internal Server Error"})
    }
}
const userLogin = async(req,res)=>{
    try {
        const {email,password} = req.body
         console.log(password,email)
        if(!email || !password ){
            return res.status(400).json({message:"All feilds are Required"})
        }
        const user = await User.findOne({email:email})
        if(!user){
            return res.status(404).json({message:"User Not Found"})
        }
        
        if(user.isActive === false){
            return res.status(400).json({message:"Deactivated Account! "})
        }

        const passwordCheck = await bcrypt.compare(password,user.password)
        if(!passwordCheck){
            return res.status(400).json({message:"Incorrect Password"})
        }

        const token =  jwt.sign({ id:user._id,role:user.role,isActive:user.isActive }, process.env.SCRT_KEY );

        res.cookie("token",token,{httpOnly:true,secure: false})
        res.status(201).json({message:"Success",user:user})
        

    } catch (error) {
        res.status(500).json({message:"Server Error"})
    }
}
const userlogout =  (req,res)=>{
    try {
        
        res.cookie('token','',{expires: new Date(0) ,httpOnly:true})
        res.status(200).json({ message: "Logged out successfully" });
        
    } catch (error) {
       res.status(500).json({message:"Internal Server Error"})
    }
}
const getConcerts = async(req,res)=>{
    try {
        const concerts = await Concert.find()
        if(!concerts) return res.status(404).json({message:"Fetch Concert Error"})
            res.status(200).json({message:"Concerts",concerts})
    } catch (error) {
        res.status(500).json({message:"Internal Server Error"})
    }
}
const getConcertById = async(req,res)=>{
    try {
        const concertId = req.params.id
        const concert = await Concert.findById(concertId)
        if(!concert) return res.status(400).json({message:"error Finding Concert"})
            res.status(200).json({message:"Success",concert})
    } catch (error) {
        res.status(500).json({message:"Server Error"})
    }
}
const getUserById = async (req,res)=>{
    try {
        const userId = req.params.userId
        console.log("IIIIIIIII---->",userId)
        const user = await User.findById(userId).populate({
            path:"tickets",
            populate:{
                path:'concert'
            }
        })
        if(!user){
            return res.status(404).json({message:"User not Found"})
        }
         return res.status(200).json({message:"Success",user})
    } catch (error) {
          res.status(500).json({message:"Server Error"})
    }
}
const changePassword = async(req,res)=>{
    try {
        const userId = req.params.userId
        console.log("USERID-->",userId)
        const { currentPassword , newPassword } = req.body

        if(!currentPassword || !newPassword){
            return res.status(400).json({message:"required all feilds"})
        }
        const checkUser = await User.findById(userId)
        if(!checkUser){
            return  res.status(404).json({message:"User not found"})
        }
        const verifyPassword = await bcrypt.compare(currentPassword,checkUser.password)
        if(!verifyPassword){
            return res.status(404).json({message:"your current-password is incorrect!"})
        }
        checkUser.password = newPassword
        await checkUser.save()
        res.status(200).json({ message: "Password updated successfully" });

    } catch (error) {
        res.status(500).json({message:"Server Error"})
    }
}
const deactivateAccount = async(req,res)=>{
    try {
        const userId = req.params.userId
        const { password } = req.body
         if(!password){
            return res.status(400).json({message:"Password required"})
         }
        const user = await User.findById(userId)
        if(!user){
            return res.status(404).json({message:"user not found"})
        }
        const verifyPassword = await bcrypt.compare(password,user.password)
        if(!verifyPassword){
            return res.status(404).json({message:"password is  incorrect"})
        }

        user.isActive = false
        await user.save()
        res.status(200).json({message:"Your Account Deactivated Successfully"})
    } catch (error) {
        res.status(500).json({message:"Server Error"})
    }
}
const checkUserStatus = async (req,res)=>{
    try {
        const userId = req.params.userId
        const user = await User.findById(userId)
        if(!user){
            return res.status(404).json({message:"User not Found"})
        }
        if(user.isActive === false){
            return res.status(400).json({message:"user is inactive!",data:false})
        }
        return res.status(200).json({message:"user is active!",data:true})
    } catch (error) {
        res.status(500).json({message:"Server Error"})
    }
}
const sortByDate = async(req,res)=>{
    try {
        const concerts = await Concert.find().sort({date:1})
        if(!concerts){
            return res.status(400).json({message:"concerts sort error"})
        }
            res.status(200).json({message:"Fetched Concerts by Date",concerts})
    } catch (error) {
            res.status(500).json({message:"Server Error"})
    }
}
const sortByPrice = async(req,res)=>{
    try {
        const concerts = await Concert.find().sort({ticketPrice:1})
        if(!concerts){
            return res.status(400).json({message:"concerts sort error"})
        }
            res.status(200).json({message:"Fetched Concerts by Price",concerts})
    } catch (error) {
            res.status(500).json({message:"Server Error"})
    }
}
const getSingleTicket = async(req,res)=>{
    try {
    const ticketId = req.params.id
    console.log("id--->",ticketId)
    const singleTicket = await Ticket.findById(ticketId).populate('concert').populate('user')
    if(!singleTicket){
      return res.status(404).json({message:"Ticket Not Found"})
    }
    res.status(200).json({message:"Success",singleTicket})
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
}
const userFeedback = async(req,res)=>{
    try {
        const {username,email,feedback} = req.body
        console.log("User feedback data-->",username,email,feedback)
        let userId;
        if(!username || !email || !feedback){
           return res.status(400).json({message:"Required all field"})
        }
        
            const user = await User.findOne({email})
            console.log("user---->",user)
            if(!user){
               return res.status(404).json({message:"user not found"})
            }
             userId = user._id
        
        const userFeedback = new Contact({
            username,
            email,
            feedback,
            user:userId
        })
        userFeedback.save()
        return  res.status(200).json({message:"Your feedback Submited Successfully"})
    } catch (error) {
         res.status(500).json({message:"Internal Server Error"})
    }
}
const deleteNotification = async(req,res)=>{
    try {
        const index = req.params.index
        const {userId} = req.body
        console.log("index--->",index,userId)
        const user = await User.findById(userId)
        console.log("before",user)
        user.notification = user.notification.filter((a,i)=> i!== parseInt(index))
        await user.save()
        console.log("after",user)
        res.status(200).json({message:"notification deleted!"})

    } catch (error) {
        res.status(500).json({message:"Internal Server Error"})
    }
}
const deleteTicket = async(req,res)=>{
    try {
        const {id,userid} = req.body
        let cancelTicket = await Ticket.findById(id).populate('concert')
        let concert = await Concert.findById(cancelTicket.concert[0]._id)
        concert.availableTickets += cancelTicket.ticket
        await concert.save()
        let user = await User.findById(userid)
        console.log("Before",user)
        user.tickets = user.tickets.filter(ticket=> ticket._id.toString() !== id)
        await user.save()
        await Ticket.findByIdAndDelete(id)
        res.status(200).json({message:"ticket cancelled!"})
    } catch (error) {
        res.status(500).json({message:"Internal Server Error"})
    }
}


module.exports = {
    signupUser,
    userLogin,
    userlogout,
    getConcerts,
    deleteTicket,
    getConcertById,
    getUserById,
    getSingleTicket,
    changePassword,
    deactivateAccount,
    checkUserStatus,
    sortByDate,
    sortByPrice,
    userFeedback,
    deleteNotification
}