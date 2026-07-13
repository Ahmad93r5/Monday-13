
import { NavLink, Outlet } from 'react-router-dom'

const CarDetail = () => {
  return (
    <div>
      <h1>Car Intro </h1>
      <NavLink to={"/car-detail/carintro"}>Car Intro</NavLink>
      <NavLink to={"/car-detail/foodintro"}>Food Intro</NavLink>
      <Outlet />


    </div>
  )
}

export default CarDetail