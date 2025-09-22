import React from 'react'
import Ticket from '../../../images/ticket.jpg'
import { Link } from 'react-router-dom'
function sectionFourth2() {
  return (
    <>
    <div className="container p-5">
      <div className="row">
        <div className="col-12 col-sm-12 col-md-12 col-lg-12 ">
          <div className='d-flex flex-column justify-content-center align-items-center'>
              <h3 className='m-2'>Your one-stop hub for concerts, tickets, and the rush of live music</h3>
            <Link to={"/concerts"}> <button style={{backgroundColor:'#0691AE'}} className='btn btn-primary'  >Book Now</button></Link> 
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default sectionFourth2