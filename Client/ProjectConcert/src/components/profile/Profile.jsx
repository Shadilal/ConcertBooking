import React, { useEffect, useState } from 'react'
import axios from 'axios'

import { Link, useLoaderData } from 'react-router-dom'
import { useSelector } from 'react-redux'

export async function loader({params}){
    const res = await axios.get(`http://localhost:3000/v1/user/singleUser/${params.userId}`,{withCredentials:true})
    return {data :res.data}
}

function Profile() {
  const [message,setMessage ] = useState('')
  const user = useSelector((state)=> state.auth.user)
  useEffect(()=>{
   window.scrollTo(0, 0); 
   document.title=`BeatRush-User-Profile`
},[])
    const {data} = useLoaderData()
    console.log("----->",data.user)

    const handleCancel = async(id,userid)=>{
      if(!id) return
      const payload = {
        id,
        userid
      }
      try {
        setMessage("Canceling Ticket..")
        const res = await axios.delete(`http://localhost:3000/v1/user/delete/ticket`,{data:payload,withCredentials:true})
        setTimeout(()=>{
           setMessage(res.data.message)
        },2000)
       setTimeout(()=>{
        window.location.reload();
       },4000)
        
      } catch (error) {
        setMessage(error.response.data.message)
      }
    }
  return (
   <div style={{ height: "fit-content" }}>
  <div id="profile" className="container p-4">
    <hr />

    {/* PROFILE HEADER */}
    <div className="row align-items-center mb-4">
      {/* Avatar */}
      <div className="col-12 col-lg-6 d-flex justify-content-center mb-3 mb-lg-0">
        <div
          className="d-flex justify-content-center align-items-center bg-primary rounded-circle"
          style={{ width: "200px", height: "200px", fontSize: "100px" }}
        >
          {data.user.username.slice(0, 1)}
        </div>
      </div>

      {/* User Info */}
      <div className="col-12 col-lg-6 d-flex flex-column justify-content-center align-items-center align-items-lg-start text-center text-lg-start">
        <h1 className="mb-2">{data.user.username}</h1>
        <h5 className="mb-3">{data.user.email}</h5>
        <div>
          <Link
            className="text-decoration-none btn btn-outline-secondary px-3 py-1"
            to={`/user/profile/settings/${data.user._id}`}
          >
            Settings
          </Link>
        </div>
      </div>
    </div>
    <hr />

    {/* BOOKINGS */}
    <div className="row p-3">
      <h1 className="mb-4">My Bookings</h1>
      {message?(<p>{message}</p>):(<p></p>)}
      {data.user.tickets && data.user.tickets.length > 0 ? (
        data.user.tickets.map((ticket) => (
          <div
            key={ticket._id}
            className="col-12 col-md-6 col-lg-4 mb-4 d-flex"
          >
            {ticket.concert && ticket.concert.length > 0 ? (
              <article key={ticket._id} className="p-2 border rounded w-100 d-flex flex-column">
                <img
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "4px",
                  }}
                  src={ticket.concert[0]?.thumbnail}
                  alt={ticket.concert[0]?.concertName}
                  className="mb-3"
                />
                <div className="d-flex flex-column flex-grow-1">
                  <h3 className="mb-2">{ticket.concert[0]?.concertName}</h3>
                  <span className="mb-1">
                    Location: {ticket.concert[0]?.venue}
                  </span>
                  <span className="mb-1">
                    Date: {new Date(ticket.concert[0]?.date).toLocaleDateString()}
                  </span>
                  <span className="mb-1">
                    Duration: {ticket.concert[0]?.duration} hr
                  </span>
                  <button onClick={()=> handleCancel(ticket._id,user.user._id)} className='btn btn-danger w-100'>Cancel Ticket</button>
                </div>
              </article>
            ) : (
              <p>No concert details.</p>
            )}
          </div>
        ))
      ) : (
        <p>No tickets booked yet.</p>
      )}
    </div>
    <hr />
  </div>
</div>

  )
}

export default Profile