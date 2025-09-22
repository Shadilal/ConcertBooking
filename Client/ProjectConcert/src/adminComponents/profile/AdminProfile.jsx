import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function AdminProfile() {
  const {id} = useParams()
  console.log("Admin Profile",id)
  useEffect(()=>{
    fetch()
  },[])
  const [admin ,setAdmin] = useState('')
  const [message ,setMessage] = useState('')
  const fetch = async()=>{
    try {
      const admin = await axios.get(`http://localhost:3000/v1/user/singleUser/${id}`,{withCredentials:true})
      console.log("ADMIN--->",admin.data.user)
      setAdmin(admin.data.user)
      setMessage(admin.data.message)
    } catch (error) {
      setMessage(error.response.data.message)
    }
  }
  return (
    
   <div style={{ height: "fit-content", width: "100%", backgroundColor: "#000000" }}>
  <div className="container d-flex justify-content-center align-items-center ">
    <div className="row w-100">
      <div className="col-12 col-sm-12 col-md-12 col-lg-12 w-100 rounded-1 bg-info p-3 d-flex flex-column flex-md-row justify-content-center align-items-center gap-3">
        
        {/* Profile Picture */}
        <div
          className="profile-pic bg-primary d-flex justify-content-center align-items-center text-white"
          style={{
            borderRadius: "50%",
            height: "150px",   // smaller for mobile
            width: "150px",
            fontSize: "50px"
          }}
        >
          {admin?.username ? admin.username.slice(0, 1).toUpperCase() : "U"}
        </div>

        {/* User Info */}
        <div className="text-center text-md-start">
          <h3 className="fs-4 fs-md-3">{admin?.username || "User"}</h3>
          <h5 className="fs-6 fs-md-5">{admin?.email || "user@email.com"}</h5>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default AdminProfile