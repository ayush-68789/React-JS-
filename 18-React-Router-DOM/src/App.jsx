import {Routes, Route, Link} from 'react-router-dom'
import Home from '../pages/Home' ;
import About from '../pages/About' ;
import Contact from '../pages/Contact' ;

const App = () => {
  return (
    <div>
      <nav className="flex justify-between px-10 text-2xl py-5 bg-blue-800 text-white">
        React Router DOM
        <div className='flex gap-10'>
          <Link to='/'>Home</Link>
          <Link to='/about'>About</Link>
          <Link to='/contact'>Contact</Link>
        </div>
      </nav>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} /> 
        <Route path='/contact' element ={<Contact/>} />
      </Routes>
    </div>
  )
}

export default App ;