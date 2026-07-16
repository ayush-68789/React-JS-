import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
      <div className="flex px-9 py-5 bg-cyan-600 text-2xl justify-between">
          <h2 className="font-bold">InvisQ</h2>
          <div className="flex gap-10">
              <Link to='/'>Home </Link>
              <Link to='/about'>About</Link>
              <Link to='/courses'>Courses</Link>
              <Link to='/products'>Products</Link>
          </div>
      </div>
  );
}

export default Navbar