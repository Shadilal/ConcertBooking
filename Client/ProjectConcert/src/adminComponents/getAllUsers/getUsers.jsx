import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import UserSkelitons from '../Skelitons/adminusersSkelitons/userSkelitons'
import Active from '../userStatus/Active'
import Inactive from '../userStatus/Inactive'
function getUsers() {
    const [Users,setUsers] = useState('')
    const [message,setMessage] = useState('')
   

    const fetch = async ()=>{
         try {
            const res = await axios.get("http://localhost:3000/v1/admin/getAllUsers",{withCredentials:true})
            console.log("DATA--->",res.data.user)
            setUsers(res.data.user)
        } catch (error) {
            setMessage(error.message)
        }
    }
     useEffect(()=>{
       fetch()
    },[])

  useEffect(()=>{
     window.scrollTo(0, 0); 
    document.title=`BeatRush-Admin-Dashboard-allUsers`
  },[])
  return (

<div style={{ backgroundColor: "#000000", height: "fit-content" }}>
  <div className="container p-3 p-md-5">
    <div className="row g-3">
      {
        Users && Users.length > 0 ? (
          Users.map((user) => (
            <div key={user._id}  className="col-12  col-md-6 col-lg-4">
              <Link to={`/admin/getAllUsers/singleuser/${user._id}`} className="text-decoration-none ">
                <div style={{ width: "100%" }} className="d-flex flex-column flex-sm-row align-items-center bg-dark px-3 py-3 gap-3 rounded ">
                  
                  {/* Profile Picture */}
                  <div style={{ height: "70px",fontSize:"30px", width: "70px", borderRadius: "100%", overflow: "hidden", border: "5px solid white" }} className="profilepic flex-shrink-0 d-flex justify-content-center align-items-center">
                   {user.username.slice(0,1).toUpperCase()}
                  </div>

                  {/* User Info */}
                  <div style={{ width: "160px" }} className="text-center text-sm-start">
                    <h6 className="mb-1">{user.username}</h6>
                    <hr />
                    <p className="mb-0">Status: {user.isActive === true ? <Active /> : <Inactive />}</p>
                  </div>

                </div>
              </Link>
            </div>
          ))
        ) : (
          <UserSkelitons />
        )
      }
    </div>
  </div>
</div>


  )
}

export default getUsers