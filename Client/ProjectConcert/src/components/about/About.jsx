import React from "react";
import { useEffect } from "react";
function About() {
  useEffect(()=>{
     window.scrollTo(0, 0); 
    document.title = `BeatRush-About`
  },[])
  return (
    <div id="about" className="container py-5">
       
      <div className="row align-items-center">
        {/* Left Section - Image */}
        <div className="col-12 col-md-6 mb-4 mb-md-0">
          <img
            src="https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2" 
            alt="Concert Crowd"
            className="img-fluid rounded shadow"
          />
        </div>

        {/* Right Section - Text */}
        <div className="col-12 col-md-6">
          <div className="d-flex gap-2">
                 <h1 className="fw-bold mb-3">About</h1>
          <h1 id='h1' style={{color:"#0691AE"}}>Beat<span>Rush</span></h1>
          </div>
        
          <p className="lead">
            Welcome to <strong>Beatrush</strong>, your one-stop destination for
            discovering and booking tickets to the most electrifying concerts in
            town.
          </p>
          <p>
            At Beatrush, we believe music isn’t just sound—it’s an experience.
            Whether it’s a soulful unplugged night, a fiery rock performance, or
            a heart-thumping EDM festival, we make sure you never miss a beat.
          </p>

          <h4 className="mt-4">🌟 Our Mission</h4>
          <p>
            To connect fans with their favorite artists by providing a fast,
            reliable, and hassle-free concert booking platform.
          </p>

          <h4 className="mt-4">💡 Why Choose Beatrush?</h4>
          <ul>
            <li>Easy and secure ticket booking</li>
            <li>Real-time updates on upcoming concerts</li>
            <li>Transparent pricing—no hidden costs</li>
            <li>A smooth, user-friendly experience</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;
