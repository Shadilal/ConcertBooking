import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import axios from 'axios'

import { Link } from 'react-router-dom'

function NotificationPage() {
  const [notification, setNotification] = useState([])
  const [message,setMessage] = useState('')
  const user = useSelector((state) => state.auth.user)
      
  useEffect(() => {
    window.scrollTo(0, 0); 
    const getUser = async (id) => {
      try {
        const res = await axios.get(
          `http://localhost:3000/v1/user/singleUser/${id}`,
          { withCredentials: true }
        )
        console.log("for notification", res.data?.user?.notification)
        setNotification(res.data.user.notification)
      } catch (error) {
        console.log(error.message)
      }
    }

    if (user?.user?._id) {
      getUser(user.user._id)
    }

    document.title = `BeatRush - Notifications`
  }, [user,message])
  const handleDelete = async (index,user)=>{
    try {
      setMessage("deleting notification...")
      const res = await axios.delete(`http://localhost:3000/v1/user/delete/notification/${index}`,{data:{userId:user},withCredentials:true})
      
      setTimeout(()=>{
        setMessage(res.data.message)
      },1000)
      setTimeout(()=>{
        setMessage("")
      },2000)
    } catch (error) {
      setMessage(data.response.data.message)
    }
  }

  return (
    <div id='notification' style={{height:'fit-content'}}>
       
        <div  className="container my-4 p-5">
          {message?(<p>{message}</p>):(<p></p>)}
      <div className="row">
        <h2>Notification</h2>
        {notification && user && notification.length > 0 ? (
          notification.map((N, index) => (
            
             <div key={index} className="col-12 mb-3">
              <div className="p-3 border rounded bg-dark d-flex justify-content-between">
                <h5 className="mb-0">{N}</h5>
                
                <button onClick={()=>handleDelete(index,user?.user?._id)} className='btn'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="M267-74q-55.73 0-95.86-39.44Q131-152.88 131-210v-501H68v-136h268v-66h287v66h269v136h-63v501q0 57.12-39.44 96.56Q750.13-74 693-74H267Zm67-205h113v-363H334v363Zm180 0h113v-363H514v363Z"/></svg></button>
               
                
              </div>
              
            </div>
            
           
          ))
        ) : (
          <p>No notifications yet.</p>
        )}
      </div>
    </div>
 
    </div>
    
    
  )
}

export default NotificationPage
