import React, { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
function Contact() {
    useEffect(()=>{
      //  window.scrollTo(0, 0); 
      document.title=`BeatRush-Contact`
    },[])
    const [username ,setusername] = useState('')
    const [email,setEmail] = useState('')
    const [feedback , setFeedback] = useState('')
    const [message,setMessage] = useState('')
    const navigate = useNavigate()
    const handleSubmit = async(event)=>{
      event.preventDefault()
      const payload = {
        username,
        email,
        feedback
      }
      try {
        setTimeout(()=>{
          
        setMessage(res.data.message)
        },3000)
        setTimeout(()=>{
          navigate("/")
        },6000)
        setMessage(<div class="spinner-border" role="status">
                <span class="visually-hidden">Loading...</span>
                  </div>)
        const res = await axios.post(`http://localhost:3000/v1/user/userFeedback`,payload,{withCredentials:true})
        

      } catch (error) {
        setMessage(error.response.data.message)
      }
    }
  return (
    <div id="contact" className="container py-5">
      <div className="row">
        {/* Left Section - Contact Info */}
        <div className="col-12 col-md-12 col-lg-6 mb-4">
          <h1 className="fw-bold mb-3">Contact Us</h1>
          <p className="lead">
            Have questions, suggestions, or need help with your booking? We’re
            here for you! Reach out and let’s make your concert journey smooth
            and exciting. 🎶
          </p>

          <h5 className="mt-4">📍 Address</h5>
          <p>Beatrush HQ, MG Road, Kochi, Kerala, India</p>

          <h5>📞 Phone</h5>
          <p>+91 98765 43210</p>

          <h5>✉️ Email</h5>
          <p>support@beatrush.com</p>
        </div>

        {/* Right Section - Contact Form */}
        <div className="col-12 col-md-12 col-lg-6">
          <div className="card shadow p-4">
            <h4 className="mb-3">Send us a Message</h4>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" value={username} onChange={(event)=> setusername(event.target.value)} name="username" placeholder="Enter your name"  />
              </div>

              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input type="email" value={email} onChange={(event)=> setEmail(event.target.value)} className="form-control" name="email" placeholder="Enter your email"  />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Write your message here..."
                  
                 name="feedback" value={feedback} onChange={(event)=> setFeedback(event.target.value)}></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Send Message
              </button>
            </form>
            
          </div>
        </div>
        {message? (<p>{message}</p>):(<p></p>)}
      </div>
    </div>
  );
}

export default Contact;
