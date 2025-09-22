import React, { useState } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setNotification } from '../../Redux/notification'
function UserNotificationForm() {
    const[message,setMessage] = useState('')
    const [response ,setResponse] = useState('')
    const dispatch = useDispatch()
    const handleSubmit = async (event)=>{
        event.preventDefault()
        let payload ={
            message
        }
        try {
            
                setResponse("Sending message.....")
           
            const res = await axios.post(`http://localhost:3000/v1/admin/sendnotification`,payload,{withCredentials:true})
             setTimeout(()=>{
                setResponse(res.data.message)
                dispatch(setNotification(10))

            },2000)
             setTimeout(()=>{
                setResponse("")
                setMessage("")
                

            },8000)
            
        } catch (error) {
            setResponse(error.response.data.message)
        }
    }
  return (
    <>
    <div className="container">
        <div className="row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-12">
                    <h1>Send User Notification</h1>
                    <form onSubmit={handleSubmit} action="">
                        <div class="form-floating">
                            <textarea class="form-control" placeholder="Leave a comment here" name="message" value={message} onChange={(event)=> setMessage(event.target.value)} id="floatingTextarea"></textarea>
                            <label for="floatingTextarea">Comments</label>
                        </div>
                        <div className="mt-2">
                            <button className='btn btn-primary w-100' type='submit'>Send Notification</button>
                        </div>
                    </form>
            </div>
            {response?(<p>{response}</p>):(<p></p>)}
        </div>
    </div>
    </>
  )
}

export default UserNotificationForm