import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { removeUser } from "../../Redux/user";
import { Link, NavLink, useNavigate } from 'react-router-dom'

function AdminHeader() {
  const admin = useSelector((state) => state.auth.user)
  const navigate = useNavigate()
  const dispatch = useDispatch()
const handleLogout = async () => {
    try {
      await axios.get("http://localhost:3000/v1/user/userlogout", {
        withCredentials: true,
      });
      dispatch(removeUser());
      navigate("/user/login/form");
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
   <div className="bg-black">
  <div style={{width:"100%"}} className="container-fluid w-100 bg-black d-flex flex-wrap justify-content-between align-items-center p-5 fixed-top">
    {/* Mobile Menu + Hamburger */}
    <div className="d-flex d-lg-none">
      {admin ? (
        <div className="dropdown">
          <button
            className="btn dropdown-toggle p-0 border-0"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "100%",
              overflow: "hidden",
              backgroundColor: "transparent",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              fill="#FFFFFF"
            >
              <path d="M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z" />
            </svg>
          </button>
          <ul className="dropdown-menu dropdown-menu-end bg-dark">
            <li>
              <Link
                className="dropdown-item text-white"
                to={`/admin/profile/${admin.user._id}`}
              >
                Profile
              </Link>
            </li>
            <li>
              <Link className="dropdown-item text-white" to={"/admin/getAllUsers"}>
                Users
              </Link>
            </li>
            <li>
              <Link className="dropdown-item text-white" to={"/admin/tickets"}>
                Tickets
              </Link>
            </li>
            <li>
              <Link
                className="dropdown-item text-white"
                to={"/admin/createconcerts"}
              >
                Create-Concerts
              </Link>
            </li>
            <li>
              <button onClick={handleLogout} className="btn bg-warning text-white w-100 mt-1">
                Logout
              </button>
            </li>
          </ul>
        </div>
      ) : (
        <p className="d-none"></p>
      )}
    </div>

    {/* Logo / Title */}
    <div className="text-white text-center flex-grow-1 flex-lg-grow-0">
      <Link className='text-decoration-none' to={'/admin'}><h1 className="h5 m-0">AdminDashboard</h1></Link>
      
    </div>

    {/* Desktop Nav */}
   

    {/* Profile / Dropdown (desktop only) */}
    <div className="d-none d-lg-flex">
      {admin ? (
        <div className="dropdown">
          <button
            className="btn dropdown-toggle p-0 border-0"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "100%",
              overflow: "hidden",
              backgroundColor: "transparent",
            }}
          >
           <div style={{height:"40px"}} className='d-flex bg-primary justify-content-center align-items-center ' >
            {admin.user.username.slice(0,1).toUpperCase()}
           </div>
          </button>
          <ul className="dropdown-menu dropdown-menu-end bg-dark">
            <li>
              <Link
                className="dropdown-item text-white"
                to={`/admin/profile/${admin.user._id}`}
              >
                Profile
              </Link>
            </li>
            <li>
              <button onClick={handleLogout} className="btn bg-warning text-white w-100 mt-1">
                Logout
              </button>
            </li>
          </ul>
        </div>
      ) : (
        <div></div>
      )}
    </div>
  </div>
</div>

  )
}

export default AdminHeader
