import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { removeUser } from "../../Redux/user";
import axios from "axios";
import { removeNotification, setNotification } from "../../Redux/notification";

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const notification = useSelector((state)=>state.notificationValue.notification)
  const handleLogout = async () => {
    try {
      await axios.get("http://localhost:3000/v1/user/userlogout", {
        withCredentials: true,
      });
      dispatch(removeUser());
      navigate("/user/login/form");
    } catch (error) {
      console.log("logout error");
    }
  };
 
  
  const clearStyle = ()=>{
    dispatch(removeNotification(0))
  }

  return (
    <div>
      <div id="header" className="container-fluid p-5 fixed-top bg-black">
        <div className="row">
          <div className="d-flex flex-row justify-content-between align-items-center">
            {
              user?(   
                <div className="d-flex d-md-flex d-lg-none">
                 <div className="dropdown">
                <button
                  className="btn dropdown-toggle p-0 border-0"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "100%",
                    overflow: "hidden",
                    backgroundColor: "transparent",
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/></svg>
                </button>
                <ul className="dropdown-menu dropdown-menu-end bg-dark">
                   <li>
                    <Link
                      className="dropdown-item text-white"
                      to={`/`}
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item text-white"
                      to={`/user/profile/${user.user._id}`}
                    >
                      Profile
                    </Link>
                  </li>
                   <li>
                    <Link
                      className="dropdown-item text-white"
                      to={`/concerts`}
                    >
                      Concerts
                    </Link>
                  </li>
                   <li>
                    <Link
                      className="dropdown-item text-white"
                      to={`/about`}
                    >
                     About
                    </Link>
                  </li>
                   <li>
                    <Link
                      className="dropdown-item text-white"
                      to={`/contact`}
                    >
                      Contact
                    </Link>
                  </li>
                  <li>
                    <button
                      className="btn bg-warning text-white w-100 mt-1"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
               </div>):(<p className="d-none"></p>)
                
               
                
            }
            {/* Logo */}
            <div className="d-flex">
              <Link className="text-decoration-none" to={'/'}>
              <h2 id="h1" style={{ color: "#0691AE" }}>
                Beat<span>Rush</span>
              </h2>
              </Link>
              
            </div>

            {/* Desktop Navigation */}
            <div className="d-none d-lg-flex">
              <ul className="nav d-flex gap-5">
                {user ? (
                  <>
                    <li className="nav-item">
                      <NavLink
                        style={{ textDecoration: "none" }}
                        to={"/"}
                        className={({ isActive }) =>
                          isActive ? "text-primary p-2" : "text-white"
                        }
                      >
                        Home
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink
                        style={{ textDecoration: "none" }}
                        to={"/concerts"}
                        className={({ isActive }) =>
                          isActive ? "text-primary" : "text-white"
                        }
                      >
                        Concerts
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink
                        style={{ textDecoration: "none" }}
                        to={"/about"}
                        className={({ isActive }) =>
                          isActive ? "text-primary" : "text-white"
                        }
                      >
                        About
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink
                        to={"/contact"}
                        style={{ textDecoration: "none" }}
                        className={({ isActive }) =>
                          isActive ? "text-primary" : "text-white"
                        }
                      >
                        Contact
                      </NavLink>
                    </li>
                   
                  </>
                ) : (
                  <>
                    <li className="nav-item">
                      <NavLink
                        style={{ textDecoration: "none" }}
                        to={"/"}
                        className={({ isActive }) =>
                          isActive ? "text-primary p-2" : "text-white"
                        }
                      >
                        Home
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink
                        style={{ textDecoration: "none" }}
                        to={"/about"}
                        className={({ isActive }) =>
                          isActive ? "text-primary" : "text-white"
                        }
                      >
                        About
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink
                        to={"/contact"}
                        style={{ textDecoration: "none" }}
                        className={({ isActive }) =>
                          isActive ? "text-primary" : "text-white"
                        }
                      >
                        Contact
                      </NavLink>
                    </li>
                  </>
                )}
              </ul>
            </div>


      

              

        <div className="d-flex flex-row justify-content-center align-items-center gap-5">
          {
            user?(
              <Link title="notification" className="d-none d-md-none d-lg-flex" to={'/user/notification'}>
          <div onClick={clearStyle} className="notification">
            
            {/* toast */}
                      <div  type="button" class=" position-relative">
                        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="M114-154v-136h68v-246q0-99 57-179t153-106v-17q0-36.67 25.65-62.33Q443.3-926 479.94-926t62.35 25.67Q568-874.67 568-838v17q96 25 153.5 104.54T779-536v246h68v136H114ZM480.96-18q-40.91 0-68.94-28.2Q384-74.4 384-114h193q0 40-28.21 68t-67.83 28Z"/></svg>
                        {
                          notification === 0?(
                               <span style={{width:`${notification}px` ,height:`${notification}px`}} class="position-absolute d-none justify-content-center align-items-center top-0 start-100 translate-middle  bg-danger border border-light rounded-circle"></span>
                          ):(
                             <span style={{width:`${notification}px` ,height:`${notification}px`}} class="position-absolute d-flex justify-content-center align-items-center top-0 start-100 translate-middle  bg-danger border border-light rounded-circle"></span>
                          )
                        }
                       
          </div>

          </div>
          </Link>
            ):(<p></p>)
          }
          
          
          <div className="profilepicture">
                   {user ? (
              <div className="dropdown">
                <button
                  className="btn dropdown-toggle p-0 border-0"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "100%",
                    overflow: "hidden",
                    backgroundColor: "transparent",
                  }}
                >
                  <div style={{height:"50px",fontSize:'25px'}} className="bg-primary d-flex justify-content-center align-items-center">{user.user.username.slice(0,1)}</div>
                </button>
                <ul className="dropdown-menu dropdown-menu-end bg-dark">
                  <li>
                    <Link
                      className="dropdown-item text-white"
                      to={`/user/profile/${user.user._id}`}
                    >
                      Profile
                    </Link>
                  </li>
                  <li>
                    <button
                      className="btn bg-warning text-white w-100 mt-1"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="d-flex gap-2 d-none d-lg-flex">
                <Link to={"/user/login/form"}>
                  <button className="btn text-white">Login</button>
                </Link>
                <Link
                  style={{ textDecoration: "none", color: "white" }}
                  to={"/user/signup/Form"}
                >
                  <button
                    style={{ backgroundColor: "#0691AE" }}
                    className="btn"
                  >
                    Signup
                  </button>
                </Link>
              </div>
            )}
             {
              user?(<p className="d-none"></p>):(
                <div className="d-flex d-md-flex d-lg-none">
                   <div className="dropdown">
                <button
                  className="btn dropdown-toggle p-0 border-0"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "100%",
                    overflow: "hidden",
                    backgroundColor: "transparent",
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/></svg>
                </button>
                <ul className="dropdown-menu dropdown-menu-end bg-dark">
                   <li>
                    <Link
                      className="dropdown-item text-white"
                      to={`/`}
                    >
                      Home
                    </Link>
                  </li>
                   <li>
                    <Link
                      className="dropdown-item text-white"
                      to={`/about`}
                    >
                     About
                    </Link>
                  </li>
                   <li>
                    <Link
                      className="dropdown-item text-white"
                      to={`/contact`}
                    >
                      Contact
                    </Link>
                    <hr />
                  </li>
                  
                  <li>
                    <Link to={'/user/login/form'}>
                    <button
                      className="btn  text-white w-100 mt-1"
                      
                    >
                      Login
                    </button>
                    </Link>
                  </li>
                  <li>
                    <Link to={'/user/signup/Form'}>
                    <button style={{backgroundColor:'#0691AE'}}
                      className="btn  text-white w-100 mt-1"
                      
                    >
                      Signup
                    </button>
                    </Link>
                  </li>
                </ul>
              </div>
                </div>
             
              )
            }
          </div>
        </div>
     
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
