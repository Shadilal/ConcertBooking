import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import AdminHomepageSkelitons from '../Skelitons/adminHomepageSkelitons/adminHomepageSkelitons'

function adminHome() {
  const [concerts,setConcerts] = useState([])
  const [tickets,setTickets] = useState([])
  const [users,setUsers] = useState([])
  const [feedback,setFeedback] = useState([])
  const [userStatus,setUserStatus]= useState('')
  useEffect (()=>{
      const fetchData = async ()=>{
        try {
          const res =  await axios.get("http://localhost:3000/v1/admin/getAllConcerts",{withCredentials:true})
          const resp = await axios.get("http://localhost:3000/v1/admin/getAllUsers",{withCredentials:true})
          const respo =  await axios.get('http://localhost:3000/v1/admin/getAllTickets',{withCredentials:true})
          const respon =  await axios.get('http://localhost:3000/v1/admin/getActiveUsers',{withCredentials:true})
          const respons = await axios.get('http://localhost:3000/v1/admin/allUserFeedbacks',{withCredentials:true})
         console.log("ADMIN front---->",respons.data.feedback)
            setConcerts(res.data.concerts)
            setUsers(resp.data.user)
            setTickets(respo.data.tickets)
            setUserStatus(respon.data)
            setFeedback(respons.data.feedback)
        } catch (error) {
          
        }
      }
       
       fetchData()
},[])
  useEffect(()=>{
     window.scrollTo(0, 0); 
    document.title=`BeatRush-Admin-Dashboard`
  },[])
  return (
<div  className="container">
  <div className="row">
    <div className="col-12 col-md-4 col-lg-4 ">
      <div className=" bg-secondary rounded-3 d-flex flex-column justify-content-center align-items-center p-3">
        <h5>User-Count</h5>
        {
          users && users.length>0?(<h4>{users.length}</h4>):(<div class="spinner-border text-light" role="status">
  <span class="visually-hidden">Loading...</span>
</div>)
        }
      </div>
    </div>
    <div className="col-12 col-md-4 col-lg-4 ">
      <div className=" bg-secondary  rounded-3 d-flex flex-column justify-content-center align-items-center p-3">
        <h5>Concert-Count</h5>
        {
          concerts && concerts.length>0?(<h4>{concerts.length}</h4>):(<div class="spinner-border text-light" role="status">
  <span class="visually-hidden">Loading...</span>
</div>)
        }
      </div>
    </div>
    <div className="col-12 col-md-4 col-lg-4 ">
      <div className=" bg-secondary rounded-3 d-flex flex-column justify-content-center align-items-center p-3">
        <h5>Ticket-Count</h5>
        {
            tickets && tickets.length>0?(<h4>{tickets.length}</h4>):
            (<div class="spinner-border text-light" role="status">
                <span class="visually-hidden">Loading...</span>
              </div>)
        }
      </div>
    </div>
  </div>
  <hr />
  <div className="row">
        <div className="col-12  p-3">
          <div className='d-flex justify-content-center align-items-center  gap-4'>
            <h5><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="M234-276q51-39 114-61.5T480-360q69 0 132 22.5T726-276q35-41 54.5-93T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 59 19.5 111t54.5 93Zm246-164q-59 0-99.5-40.5T340-580q0-59 40.5-99.5T480-720q59 0 99.5 40.5T620-580q0 59-40.5 99.5T480-440Zm0 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z"/></svg>Total Users</h5>
            {
              userStatus?(<h4 className='text-primary'>{userStatus.totalUsers}</h4>):(<h4 className='text-danger'>0</h4>)
            }
             
          </div>
          
            {
              userStatus?(
                <div className='d-flex justify-content-between align-items-center gap-3'>
                <h5><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#75FB4C"><path d="M234-276q51-39 114-61.5T480-360q69 0 132 22.5T726-276q35-41 54.5-93T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 59 19.5 111t54.5 93Zm246-164q-59 0-99.5-40.5T340-580q0-59 40.5-99.5T480-720q59 0 99.5 40.5T620-580q0 59-40.5 99.5T480-440Zm0 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z"/></svg>Active Users</h5>
                <div style={{width:"800px"}} class="progress " role="progressbar" aria-label="Warning example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                <div class="progress-bar progress-bar-striped progress-bar-animated text-white text-bg-success  " style={{width: `${userStatus.ActivePercentage}%`}}>{userStatus.ActivePercentage}%</div>
                </div>
                </div>
              ):(
                 <div className='d-flex justify-content-between align-items-center gap-3'>
                <h5><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#75FB4C"><path d="M234-276q51-39 114-61.5T480-360q69 0 132 22.5T726-276q35-41 54.5-93T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 59 19.5 111t54.5 93Zm246-164q-59 0-99.5-40.5T340-580q0-59 40.5-99.5T480-720q59 0 99.5 40.5T620-580q0 59-40.5 99.5T480-440Zm0 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z"/></svg>Active Users</h5>
                <div style={{width:"800px"}} class="progress " role="progressbar" aria-label="Warning example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                <div class="progress-bar text-white text-bg-success  " style={{width: `0%`}}>{userStatus.ActivePercentage}%</div>
                </div>
                </div>
              )
            }
          
          {
              userStatus?(
                <div className='d-flex justify-content-between align-items-center gap-3'>
                <h5><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#8C1A10"><path d="M480-160q43 0 84-11.5t78-33.5L487-360h-7q-67 0-130 21.5T234-276q50 55 110 85.5T480-160ZM819-28 701-146q-49 32-105 49T480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-59 16.5-115T145-701L27-820l57-57L876-85l-57 57Zm-5-232L586-488q17-19 25.5-42.5T620-580q0-58-41-99t-99-41q-26 0-49.5 8.5T388-686L260-814q49-32 105-49t115-17q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 59-17 115t-49 105Z"/></svg>Inactive Users</h5>
                <div style={{width:"800px"}} class="progress " role="progressbar" aria-label="Warning example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                <div class="progress-bar progress-bar-striped progress-bar-animated text-white text-bg-danger  " style={{width: `${userStatus.InactivePercentage}%`}}>{userStatus.InactivePercentage}%</div>
                </div>
                </div>
              ):(
                  <div className='d-flex justify-content-between align-items-center gap-3'>
                <h5><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#8C1A10"><path d="M480-160q43 0 84-11.5t78-33.5L487-360h-7q-67 0-130 21.5T234-276q50 55 110 85.5T480-160ZM819-28 701-146q-49 32-105 49T480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-59 16.5-115T145-701L27-820l57-57L876-85l-57 57Zm-5-232L586-488q17-19 25.5-42.5T620-580q0-58-41-99t-99-41q-26 0-49.5 8.5T388-686L260-814q49-32 105-49t115-17q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 59-17 115t-49 105Z"/></svg>Inactive Users</h5>
                <div style={{width:"800px"}} class="progress " role="progressbar" aria-label="Warning example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                <div class="progress-bar text-white text-bg-danger  " style={{width: `0%`}}>{userStatus.InactivePercentage}%</div>
                </div>
                </div>
              )
            }
        </div>
  </div>
  <hr />
  <div className="row">
    <h2>User Feedbacks</h2>
     {
      feedback && feedback.length>0?(
        feedback.map((feed)=>(
          <div className="col-12 col-sm-12 col-md-12 col-lg-4 g-2">
            
              <article style={{height:"200px"}} className='bg-primary rounded-2 p-2' key={feed._id}>
                <h5><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h404q-4 20-4 40t4 40H160l320 200 146-91q14 13 30.5 22.5T691-572L480-440 160-640v400h640v-324q23-5 43-14t37-22v360q0 33-23.5 56.5T800-160H160Zm0-560v480-480Zm600 80q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35Z"/></svg> {feed.email}</h5>
                <hr />
                <p><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="M320-400h320v-22q0-44-44-71t-116-27q-72 0-116 27t-44 71v22Zm160-160q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560ZM80-80v-720q0-33 23.5-56.5T160-880h640q33 0 56.5 23.5T880-800v480q0 33-23.5 56.5T800-240H240L80-80Z"/></svg> {feed.feedback}</p>
                <button className='btn btn-info'>Respond</button>
              </article>
          </div>
          
        ))
      ):(
        <div className="col-12 col-sm-12 col-md-12 col-lg-4 g-2">
            
              <article style={{height:"200px"}} className='bg-primary rounded-2 p-2' >
                <h5><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h404q-4 20-4 40t4 40H160l320 200 146-91q14 13 30.5 22.5T691-572L480-440 160-640v400h640v-324q23-5 43-14t37-22v360q0 33-23.5 56.5T800-160H160Zm0-560v480-480Zm600 80q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35Z"/></svg> 0</h5>
                <hr />
                <p><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="M320-400h320v-22q0-44-44-71t-116-27q-72 0-116 27t-44 71v22Zm160-160q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560ZM80-80v-720q0-33 23.5-56.5T160-880h640q33 0 56.5 23.5T880-800v480q0 33-23.5 56.5T800-240H240L80-80Z"/></svg>0</p>
              </article>
          </div>
      )

     }
  </div>
</div>


  )
}

export default adminHome