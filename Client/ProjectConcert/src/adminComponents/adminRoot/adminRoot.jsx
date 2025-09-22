import React from 'react'
import { Outlet } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import AdminHeader from '../header/adminHeader'


function AdminRoot() {
  return (
      <div>
        <AdminHeader />
        <div style={{marginTop:"9rem"}} className="container-fluid">
          <div className="row">
            <div style={{height:"100vh"}} className="col-12 col-md-2 col-lg-2 d-none d-md-none d-lg-flex border-end">
                    <ul style={{
    height: "100vh",
    width: "220px",   // ⬅️ not 100%
    position: "fixed",
    top: "9rem",      // ⬅️ so it sits below header
    left: 0,
    zIndex: 1000,     // ⬅️ keeps it above content but not blocking
  }}
  className="nav d-flex flex-column gap-4 p-3" >
                      <li ><NavLink to="/admin" className={({isActive})=> `block text-decoration-none rounded-lg   ${isActive? 'text-info':"text-white"}`}>Dashboard</NavLink></li>
                      <li><NavLink to="/admin/getAllUsers" className={({isActive})=> `block text-decoration-none rounded-lg   ${isActive? 'text-info':"text-white"}`}>Users</NavLink></li>
                      <li ><NavLink to="/admin/tickets" className={({isActive})=> `block text-decoration-none rounded-lg   ${isActive? 'text-info':"text-white"}`}>Tickets</NavLink></li>
                      <li ><NavLink to="/admin/createconcerts" className={({isActive})=> `block text-decoration-none rounded-lg   ${isActive? 'text-info':"text-white"}`}>Concerts</NavLink></li>
                      <li ><NavLink to="/admin/sendUserNotification" className={({isActive})=> `block text-decoration-none rounded-lg   ${isActive? 'text-info':"text-white"}`}>Send-User-Notification</NavLink></li>
                    </ul>
            </div>
            <div style={{height:'fit-content'}} className="col-12 col-md-10 col-lg-10   p-1 d-flex d-md-flex d-lg-flex  mx-auto">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
  )
}

export default AdminRoot


