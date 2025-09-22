import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'

import ConcertSketiton from '../Skelitons/concertSkelitons/ConcertSketiton'
import { Link } from 'react-router-dom'
import { setFilterValue } from '../../Redux/concert'
function Concerts() {
const [concert ,setconcert] = useState([])
const [message,setMessage] = useState('')
const dispatch = useDispatch()
const [sortvalue ,setSort] = useState('default')
const FilterValue = useSelector((state)=> state.filterValue.sortvalue)
  useEffect(()=>{
     window.scrollTo(0, 0); 
    if(FilterValue === 'default'){
       fetch()
    }else if(FilterValue === 'date'){
      getconcertbydate()
    }else{
      getconcertbyprice()
    }
    
    
  },[FilterValue])
  const fetch = async()=>{
    try {
              const res = await axios.get('http://localhost:3000/v1/user/getConcerts',{withCredentials:true})
              setMessage(res.data.message)
              setconcert(res.data.concerts)
              } catch (error) {
                  setMessage(error?.response?.message)
          }
  }
  const getconcertbydate = async ()=>{
    try {
      const res = await axios.get('http://localhost:3000/v1/user/getsortedbydate',{withCredentials:true})
          setMessage(res.data.message)
          return setconcert(res.data.concerts)
    } catch (error) {
      setMessage(error.response.data.message)
    }
  }
  const getconcertbyprice = async ()=>{
    try {
        const res = await axios.get('http://localhost:3000/v1/user/getsortedbyprice',{withCredentials:true})
        setMessage(res.data.message)
        return setconcert(res.data.concerts)
    } catch (error) {
      setMessage(error.response.data.message)
    }
  }

console.log("FILETR VALUE",FilterValue)
 
  const handleChange = async (event)=>{
      try {
        console.log("Working----->")
       let baseValue = event.target.value
        dispatch(setFilterValue(baseValue))
        setSort(baseValue)
      } catch (error) {
        setMessage(error?.response?.message)
      }
  }
  useEffect(()=>{
    document.title=`BeatRush-Concerts`
  },[])
  return (
    <div>
  <div id="concerts" className="container py-4">
    {/* Filter / Select */}
    <div className="bg-dark d-flex flex-column flex-md-row justify-content-between align-items-center rounded mb-3 p-3 gap-3">
      {message ? <h4 className="m-0">{message}</h4> : <h6 className="m-0">Loading...</h6>}

      <select
        value={sortvalue}
        onChange={handleChange}
        className="form-select"
        style={{ maxWidth: "200px" }}
        aria-label="Sort concerts"
      >
        <option value="default" className="text-dark">Select Concert by</option>
        <option value="concerts" className="text-dark">Concerts</option>
        <option value="date" className="text-dark">Date</option>
        <option value="price" className="text-dark">Price</option>
      </select>
    </div>

    {/* Concert Cards */}
    <div className="row g-3">
      {concert && concert.length > 0 ? (
        concert.map((c) => (
          <div key={c._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Link className="text-decoration-none" to={`/concert/${c._id}`}>
              <div className="overflow-hidden rounded">
                <img
                  id="concertimg"
                  className="w-100"
                  style={{
                    height: "450px",
                    width:"100%",
                    objectFit: "cover",
                    borderRadius: "10px",
                  }}
                  src={
                    c.thumbnail ||
                    "https://baumgartnerlaw.com/wp-content/uploads/bb-plugin/cache/placeholder-landscape-portrait-4eea2dd1d1d9ff8f187f36b7e122959a-60d3e1bfe9c4c.jpg"
                  }
                  alt={c.concertName}
                />
              </div>

              <h5 className="mt-2">{c.concertName}</h5>

              {c.availableTickets <= 10 && c.availableTickets > 0 && (
                <p className="text-danger small">
                  Selling out fast! Only {c.availableTickets} tickets left.
                </p>
              )}
              {c.availableTickets <= 20 && c.availableTickets > 10 && (
                <p className="text-warning small">
                  Almost gone! Only {c.availableTickets} tickets left.
                </p>
              )}
              {c.availableTickets === 0 && (
                <p className="text-danger small">Booking Closed!</p>
              )}
            </Link>
          </div>
        ))
      ) : (
        <ConcertSketiton />
      )}
    </div>
  </div>
</div>

  )
}

export default Concerts