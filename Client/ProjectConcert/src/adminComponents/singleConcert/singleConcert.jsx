import React, { useEffect } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { useLoaderData } from 'react-router-dom'

export async function loader({params}){
    const res = await axios.get(`http://localhost:3000/v1/admin/singleConcert/${params.id}`,{withCredentials:true})
    console.log("Single--->",res.data)
    return { singleConcert:res.data }
}

function singleConcert() {
    const {singleConcert} = useLoaderData()
    const navigate = useNavigate()
    const handleDelete= async(id)=>{
  try {
    await axios.delete(`http://localhost:3000/v1/admin/deleteConcert/${id}`,{withCredentials:true})
    navigate("/admin/createconcerts")
  } catch (error) {
    console.log(error)
  }
  
}
useEffect(()=>{
  window.scrollTo(0, 0); 
},[])
  return (
   
    <div  style={{ minHeight: "fit-content", backgroundColor: "#000000" }}>
  <div className="container p-5">
    <div className="row g-3">
      {/* Concert Image */}
      <div className="col-12 col-lg-5" style={{ minHeight: "300px" }}>
        <img
          className="img-fluid w-100 h-100"
          style={{ objectFit: "cover" }}
          src={singleConcert?.concert?.thumbnail || 'https://baumgartnerlaw.com/wp-content/uploads/bb-plugin/cache/placeholder-landscape-portrait-4eea2dd1d1d9ff8f187f36b7e122959a-60d3e1bfe9c4c.jpg'}
          alt=""
        />
      </div>

      {/* Concert Details Card */}
      <div className="col-12 col-lg-7 d-flex flex-column justify-content-center align-items-start">
        <div className="text-white w-100">
          <h1 className="fs-5 fs-sm-4 fs-md-3">Concert Name: {singleConcert?.concert?.concertName}</h1>
          <h3 className="fs-6 fs-sm-5 fs-md-4">Venue: {singleConcert?.concert?.venue}</h3>
          <h3 className="fs-6 fs-sm-5 fs-md-4">Ticket Price: {singleConcert?.concert?.ticketPrice}</h3>
          <h3 className="fs-6 fs-sm-5 fs-md-4">Available Tickets: {singleConcert?.concert?.availableTickets}</h3>
          <h3 className="fs-6 fs-sm-5 fs-md-4">Date: {singleConcert?.concert?.date}</h3>
          <h3 className="fs-6 fs-sm-5 fs-md-4">Duration: {singleConcert?.concert?.duration} hr</h3>

          <div className="d-flex flex-column flex-sm-row gap-2 mt-3 w-100">
            <Link to={`/admin/createconcerts/singleConcert/editConcert/${singleConcert.concert._id}`} className="w-100">
              <button className="btn btn-dark w-100">Edit</button>
            </Link>
            <button onClick={() => handleDelete(singleConcert.concert._id)} className="btn btn-danger w-100">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default singleConcert