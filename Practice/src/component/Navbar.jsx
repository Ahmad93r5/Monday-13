
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <nav>
      <Link to="/">Home</Link> |{" "}
      <Link to="/car-detail">Car Details</Link> |{" "}
      <Link to="/book-detail">Book Details</Link> |{" "}
      <Link to="/contact">Contact</Link> |{" "}
       <Link to="/UseMemo">UseMemo</Link>
    </nav>
    </div>
  )
}

export default Navbar