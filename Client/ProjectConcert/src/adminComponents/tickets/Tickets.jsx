import React, { useEffect, useState } from 'react'
import axios from 'axios'
import AdminTicketSkelitons from '../Skelitons/adminTicketSkelitons/AdminTicketSkelitons'
import { Link } from 'react-router-dom'
function Tickets() {
    useEffect(()=>{
        fetchTickets()
         window.scrollTo(0, 0);
        

    },[])
    const [tickets ,setTickets] = useState('')
    const [message ,setMessage] = useState('')

    const fetchTickets = async()=>{
        try {
            const res = await axios.get('http://localhost:3000/v1/admin/getAllTickets',{withCredentials:true})
            console.log("Pppppppppp",res.data.tickets)
            setTickets(res.data.tickets)
        } catch (error) {
            setMessage(error.response.data.message);
        }
    }
      useEffect(()=>{
        document.title=`BeatRush-Admin-Dashboard-allTickets`
      },[])
  return (
   
    <div  style={{ height: "fit-content", backgroundColor: "black" }}>
  <div style={{ height: "600px" }} className="container p-3 p-md-5 overflow-auto">
    <div className="row g-3">
      {
        tickets && tickets.length > 0 ? (
          tickets.map((ticket) => (
            <div key={ticket._id} className="col-12 col-sm-6 col-md-6 col-lg-4">
              <Link
                to={`/admin/tickets/singletickets/${ticket._id}`}
                className="text-decoration-none"
              >
                <div className="border rounded p-3 h-100 bg-dark text-white">
                  <h6 className="mb-2">Number of Tickets: {ticket?.ticket}</h6>
                  <p className="mb-1">Concert-Name: {ticket?.concert[0]?.concertName}</p>
                  <p className="mb-0" style={{ fontSize: "14px" }}>
                    User-Name: {ticket?.user[0]?.username}
                  </p>
                </div>
              </Link>
              {message? <p>{message}</p>:<p></p>}
            </div>
          ))
        ) : (
          
          <AdminTicketSkelitons />
        )
      }
    </div>
  </div>
</div>

  )
}

export default Tickets