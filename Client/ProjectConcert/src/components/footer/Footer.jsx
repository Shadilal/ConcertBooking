import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <div>
            <div id='footer' className="container-fluid p-5 mt-5">
                <div className="row">
                    <div className="col-12 col-lg-4">
                        <div  className="d-flex justify-content-center align-items-center flex-wrap">
                            <h2 id='h1' style={{color:"#0691AE"}}>Beat<span>Rush</span></h2> 
                        </div>
                    </div>
                    <div className="col-12 col-lg-4">
                        <div  className="d-flex justify-content-center align-items-center flex-wrap">
                            <p>&copy; {new Date().getFullYear()} BeatRush. All Rights Reserved.</p>
                        </div>
                    </div>
                    <div className="col-12 col-lg-4 d-flex justify-content-center align-items-center">
                        <div  className="d-flex flex-column justify-content-start  flex-wrap">
                            <span><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm320-280L160-640v400h640v-400L480-440Zm0-80 320-200H160l320 200ZM160-640v-80 480-400Z"/></svg>beatrush12@gmail.com</span>
                           
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer