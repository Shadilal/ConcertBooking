import React from 'react'
import axios from 'axios'
import { useLoaderData, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Inactive from '../userStatus/Inactive'
import Active from '../userStatus/Active'
export async function loader({params}){
    const res = await axios.get(`http://localhost:3000/v1/admin/singleuser/${params.id}`,{withCredentials:true})
    console.log("USER-->",res.data.user)
    return {user:res.data.user}
}
function SingleUser() { 
    const user = useLoaderData()
    const navigate = useNavigate()
    const[message,setMessage] = useState('')
    const deactivateUser = async (id)=>{
        try {
            setMessage("Deactivating User Account....")
            const userDeactivate = await axios.post(`http://localhost:3000/v1/admin/deactivate-user-account/${id}`,{withCredentials:true})
            setTimeout(()=>{
                    
                    setMessage(userDeactivate.data.message)
            },4000)
                setTimeout(()=>{
                    navigate('/admin/getAllUsers')
                },8000)
        } catch (error) {
            setMessage(error.response.data.message)
        }
    }

    const activateUser = async (id)=>{
        try {
            setMessage("Activating User Account....")
            const useractivate = await axios.post(`http://localhost:3000/v1/admin/activate-user-account/${id}`,{withCredentials:true})
            setTimeout(()=>{
                setMessage(useractivate.data.message)
            },4000)
            
                setTimeout(()=>{
                    navigate('/admin/getAllUsers')
                },8000)
        } catch (error) {
            setMessage(error.response.data.message)
        }
    }

    const UserAccountdel = async (id)=>{
        try {
            console.log("ID---->",id)
            setMessage("Deleting User Account...")
            const userdeletion = await axios.delete(`http://localhost:3000/v1/admin/delete-user-account/${id}`,{withCredentials:true})
            setTimeout(()=>{
                setMessage(userdeletion.data.message)
            },4000)
                setTimeout(()=>{
                navigate('/admin/getAllUsers')
                },8000)
        } catch (error) {
            setMessage(error.response.data.message)
        }
    }
  return (
    
    <div   style={{ height: "fit-content"}}>
  <div  className="container p-3 p-md-5 w-100 bg-dark rounded border">
    <div className="row g-4 align-items-center">
      
      {/* Left side - Profile */}
      <div className="col-12 col-md-6  col-lg-12 text-center text-md-start">
        <h1 className="mb-3 w-100">{user.user.username}</h1>
        <div style={{fontSize:"50px"}} className='bg-primary p-5 d-flex rounded justify-content-center align-items-center'>
           {user.user.username.slice(0,1).toUpperCase()}
        </div>
         
      </div>

      {/* Right side - Details */}
      <div className="col-12 col-md-6 col-lg-7 d-flex flex-column justify-content-center align-items-center align-items-md-start">
        <div>
          <h6 className="mb-3">
            User-Status: {user.user.isActive}
            {user.user.isActive === false ? <Inactive /> : <Active />}
          </h6>
          <span className="d-block">Email: {user.user.email}</span>
          <span className="d-block">Created At: {new Date(user.user.createdAt).toLocaleString()}</span>

          {/* Buttons */}
          {
            user.user.isActive === false ? (
              <div className="buttons d-flex flex-wrap gap-3 p-2">
                <button onClick={() => activateUser(user.user._id)} className="btn bg-primary text-white">
                  Activate-User
                </button>
                <button onClick={() => UserAccountdel(user.user._id)} className="btn bg-danger text-white">
                  Delete-User
                </button>
              </div>
            ) : (
              <div className="buttons d-flex flex-wrap gap-3 p-2">
                <button onClick={() => deactivateUser(user.user._id)} className="btn bg-warning text-white">
                  Deactivate-User
                </button>
                <button onClick={() => UserAccountdel(user.user._id)} className="btn bg-danger text-white">
                  Delete-User
                </button>
              </div>
            )
          }

          {/* Message */}
          {message ? (
            <p className="text-success mt-2">{message}</p>
          ) : (
            <p className="mt-2">{message}</p>
          )}
        </div>
      </div>

    </div>
  </div>
</div>

  )
}

export default SingleUser