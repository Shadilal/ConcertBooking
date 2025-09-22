import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useLoaderData, useNavigate } from 'react-router-dom'
export async function loader({params}){
    const res = await axios.get(`http://localhost:3000/v1/admin/getSingleTicket/${params.id}`,{withCredentials:true})
    console.log("res---->",res.data.singleTicket)
    return {ticket:res.data.singleTicket}
}
function SingleTicket() {
    const {ticket} = useLoaderData()
    const [message,setMessage] = useState('')
    const navigate = useNavigate()
    const handleClick = async (id)=>{
        try {
            
           const res =  await axios.delete(`http://localhost:3000/v1/admin/deleteTicket/${id}`,{withCredentials:true})
            setMessage(res.data.message)
            setTimeout(()=>{
                navigate('/admin/tickets')
            },3000)
        } catch (error) {
            setMessage(error.response.data.message)
        }
    }
  return (
    
    <div  style={{ height: "fit-content", backgroundColor: "black",width:"100%" }}>
  <div className="container p-5  d-flex flex-column justify-content-center align-items-center">
    {/* Tickets Count */}
    <div className="row mb-4">
      <div className="col-12 d-flex justify-content-center align-items-center p-4 border">
        <div>
          <h4 className="text-white">Number Of Tickets Booked: {ticket.ticket}</h4>
        </div>
      </div>
    </div>

    {/* Concert Details */}
    <div className="row g-3">
      {ticket && ticket.concert.length > 0 ? (
        ticket.concert.map((concert) => (
          <div key={concert._id} className="col-12 col-md-6 p-4 d-flex justify-content-center align-items-center border">
            <div className="text-center text-md-start">
              <h5 className="text-white">Concert-Name: {concert.concertName}</h5>
              <h5 className="text-white">Ticket-Price: {concert.ticketPrice}</h5>
            </div>
          </div>
        ))
      ) : (
        <div className="col-12 col-md-6 p-4 d-flex justify-content-center align-items-center border">
          <div className="text-center text-md-start">
            <p className="text-white">Concert details not available</p>
          </div>
        </div>
      )}

      {/* User Details */}
      {ticket && ticket.user.length > 0 ? (
        ticket.user.map((user) => (
          <div key={user._id} className="col-12 col-md-6 p-4 d-flex justify-content-center align-items-center border">
            <div className="text-center text-md-start">
              <h5 className="text-white">User-Name: {user.username}</h5>
              <h5 className="text-white">User-Email: {user.email}</h5>
            </div>
          </div>
        ))
      ) : (
        <div className="col-12 col-md-6 p-4 d-flex justify-content-center align-items-center border">
          <div className="text-center text-md-start">
            <p className="text-white">User details not available</p>
          </div>
        </div>
      )}

      {/* Delete Button */}
      <div className="col-12 d-flex justify-content-center align-items-center p-4 border">
        <div>
          <button onClick={() => handleClick(ticket._id)} className="btn btn-danger btn-lg">
            Delete
          </button>
        </div>
      </div>
    </div>

    {/* Message */}
    {message && <p className="text-white text-center mt-3">{message}</p>}
  </div>
</div>

  )
}

export default SingleTicket