import React, { useState } from 'react'
import axios from 'axios'
import { useLoaderData, useNavigate } from 'react-router-dom'

export async function loader({ params }) {
  const res = await axios.get(
    `http://localhost:3000/v1/user/concert/${params.id}`,
    { withCredentials: true }
  )
  const concert = res.data.concert
  console.log(concert)
  return concert
}

function SingleConcert() {



const navigate = useNavigate()

  const concert = useLoaderData()
  const [ticketCount, setTicketCount] = useState(1)
  const [message,setMessage] = useState('')
  const [error, setError] = useState("")

  // Always calculate price dynamically based on ticketCount
  const ticketPrice = concert.ticketPrice * ticketCount

  const handleSubmit = async (id,ticketCount)=>{
    try {
      setMessage("Initiating Booking...")
      const res = await axios.post(`http://localhost:3000/v1/ticket/bookTickets/${id}`,{ticketCount},{withCredentials:true})
      console.log("TICKET-->",res.data.ticket)
      
      setTimeout(()=>{
        setMessage(res.data.message)
      },4000)
      
      setTimeout(()=>{
        navigate(`/concertTicket/download-Booked-Ticket/${res.data.ticket._id}`)
      },8000)
      
    } catch (error) {
      setMessage(error.response.data.message)
    }
  }


  const handleDecrement = () => {
    if (ticketCount > 1) {
      setTicketCount(ticketCount - 1)
      setError("") 
    }
  }

  const handleIncrement = () => {
    if (ticketCount < 3) {
      setTicketCount(ticketCount + 1)
      setError("") 
    } else {
      setError(" You can only book up to 3 tickets per concert.")
    }
  }

  return (
   <div id="singleconcert" style={{ height: "fit-content" }}>
  <div className="container-fluid p-3 p-sm-4 p-md-5 overflow-hidden">
    <div className="row g-4 align-items-center">
      
      {/* LEFT: IMAGE */}
      <div className="col-12 col-lg-6 d-flex justify-content-center">
        <img
          className="rounded shadow"
          style={{
            objectFit: "cover",
            width: "100%",
            maxWidth: "500px",
            maxHeight: "400px",
          }}
          src={concert.thumbnail}
          alt={concert.concertName}
        />
      </div>

      {/* RIGHT: DETAILS */}
      <div className="col-12 col-lg-6 text-white">
        <div className="p-3 p-md-4 bg-dark rounded shadow-sm h-100 d-flex flex-column justify-content-between">
          <div>
            <h1 className="fs-4 fw-bold mb-3">
              Concert: {concert.concertName}
            </h1>
            <h2 className="fs-6 mb-2">Location: {concert.venue}</h2>
            <h2 className="fs-6 mb-2">Tickets Available: {concert.availableTickets}</h2>
            <h2 className="fs-6 mb-2">Duration: {concert.duration} hr</h2>
            <h2 className="fs-6 mb-2">
              Start at:{" "}
              {new Date(`1970-01-01T${concert.starttime}`).toLocaleTimeString(
                [],
                {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                }
              )}
            </h2>
            <h4 className="fs-6 mb-4">
              Date: {new Date(concert.date).toLocaleDateString()}
            </h4>
          </div>
         {concert.availableTickets === 0 ? (
  <>
    <div className="d-flex align-items-center gap-2 mb-3">
      <button onClick={handleDecrement} className="btn btn-primary disabled">
        <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#FFFFFF">
          <path d="M194-412v-136h572v136H194Z" />
        </svg>
      </button>
      <button className="btn btn-outline-light flex-grow-1">{ticketCount} Tickets</button>
      <button onClick={handleIncrement} className="btn btn-primary disabled">
        <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#FFFFFF">
          <path d="M412-412H154v-136h258v-259h136v259h258v136H548v258H412v-258Z" />
        </svg>
      </button>
    </div>

    <div>
      <button
        onClick={() => handleSubmit(concert._id, ticketCount)}
        className="btn btn-success w-100 disabled"
      >
        Book Now
        <svg xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="#FFFFFF" className="ms-2">
          <path d="M544-74 252-389v-119h175q34 0 61-14t36-42H208v-136h313q-14-26-42-38t-59-12H208v-136h544v136H632q8 6 18 22t14 28h88v136h-87q-13 81-74 133.5T448-374h6L733-74H544Z" />
        </svg>
        {ticketPrice}
      </button>
    </div>
  </>
) : (
  <>
    <div className="d-flex align-items-center gap-2 mb-3">
      <button onClick={handleDecrement} className="btn btn-primary">
        <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#FFFFFF">
          <path d="M194-412v-136h572v136H194Z" />
        </svg>
      </button>
      <button className="btn btn-outline-light flex-grow-1">{ticketCount} Tickets</button>
      <button onClick={handleIncrement} className="btn btn-primary">
        <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#FFFFFF">
          <path d="M412-412H154v-136h258v-259h136v259h258v136H548v258H412v-258Z" />
        </svg>
      </button>
    </div>

    <div>
      <button
        onClick={() => handleSubmit(concert._id, ticketCount)}
        className="btn btn-success w-100"
      >
        Book Now
        <svg xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="#FFFFFF" className="ms-2">
          <path d="M544-74 252-389v-119h175q34 0 61-14t36-42H208v-136h313q-14-26-42-38t-59-12H208v-136h544v136H632q8 6 18 22t14 28h88v136h-87q-13 81-74 133.5T448-374h6L733-74H544Z" />
        </svg>
        {ticketPrice}
      </button>
    </div>
  </>
)}


         

          {/* MESSAGES */}
          <div className="mt-3">
            {message ? <p>{message}</p> : null}
            {error ? <p className="text-danger">{error}</p> : null}
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default SingleConcert
