import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
function BookDetail() {
 return (
    <div>
      <h1>Book Info </h1>
      <NavLink to={"/book-detail/bookinfo"}>Book info</NavLink>
      <Outlet />


    </div>
  )}

export default BookDetail;