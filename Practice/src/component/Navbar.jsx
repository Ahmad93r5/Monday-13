
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='h-15 w-auto  '>
        <nav className=' bg-blue-100 h-14 grid grid-cols-6 gap-4  content-center '>
      <Link className=' bg-red-900 rounded-lg p-2.5  hover:scale-105 '  to="/">Home</Link> 
      <Link className=' bg-red-500 rounded-lg p-2.5 hover:scale-105  '  to="/car-detail">Car Details</Link> 
      <Link className=' bg-green-500 rounded-lg p-2.5 text-cyan-300  hover:scale-105 '  to="/book-detail">Book Details</Link>
      <Link className=' bg-red-300 rounded-lg p-2.5  hover:scale-105  '  to="/contact">Contacts</Link> 
      <Link className=' bg-yellow-950 rounded-lg p-2.5 hover:scale-105    '  to="/UseMemo">UseMemo</Link>
       <Link className=' bg-blue-500 rounded-lg p-2.5 hover:scale-105    '  to="/Tailwind">Tailwind</Link>

    </nav>
    </div>
  )
}

export default Navbar