import React from 'react'
import VideoFront from "../../../videos/videofront.mp4"
import Image from "../../../images/front.png"
import Image3 from '../../../images/front3.png'
import Image4 from '../../../images/front4.png'


function firstSection() {
  return (
    <div>
        <div className="row">
                     <div  id="main" className="col-12">
      <div  id="carouselExampleCaptions" className="carousel slide" data-bs-ride="carousel">
        
        {/* Indicators */}
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>

        {/* Inner */}
        <div  className="carousel-inner">
          
          {/* Slide 1 */}
          <div style={{height:"400px",width:"100%"}} className="carousel-item active  ">
            {/* <img  src={Image} className="d-block w-100  img-fluid" style={{ height:"100%", objectFit: "cover" }} alt="concert 1"/> */}
            <video className='d-none d-md-flex d-lg-flex' src={VideoFront} autoPlay loop muted playsInline style={{width:"100%", height:"auto"}}></video>
            <img style={{width:"100%",height:"100%",objectFit:"cover"}} className='d-flex d-md-none d-lg-none' src={Image4} alt="" />
            <div className="carousel-caption d-none d-md-block d-lg-flex flex-column justify-content-center align-items-center top-0 ">
              <div  className="d-flex justify-content-center align-items-center gap-0">
              <h2 id='h1' style={{color:"#0691AE",fontSize:"100px"}}>Beat<span>Rush</span></h2> 
              </div>
              <h3 style={{fontSize:"3rem"}} className="fw-bold">Feel the Rush of Music with BeatRush</h3>
            </div>
          </div>

          {/* Slide 2 */}
          <div  style={{height:"400px"}} className="carousel-item">
            <img  src={Image3} className="d-block w-100 img-fluid" style={{ height:"100%",  objectFit: "cover" }} alt="concert 2"/>
            <div className="carousel-caption d-none d-md-block ">
              
              <h3>BeatRush is your one-stop destination for hassle-free concert booking. Browse upcoming shows, secure your seats, and get ready to dive into unforgettable nights filled with music, energy, and memories.</h3>
            </div>
          </div>

          {/* Slide 3 */}
          <div style={{height:"400px"}} className="carousel-item">
            <img  src={Image} className="d-block w-100 img-fluid" style={{ height:"100%", objectFit: "cover" }} alt="concert 3"/>
            <div className="carousel-caption d-none d-md-block">
              <h3>Booking concert tickets has never been easier. With BeatRush, you get secure, fast, and reliable access to your favorite shows. Choose your seat, book in seconds, and let the music do the rest.</h3>
            </div>
          </div>

        </div>

        {/* Controls */}
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
                </div>
        </div>
    </div>
  )
}

export default firstSection