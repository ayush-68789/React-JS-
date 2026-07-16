import React, { isValidElement } from 'react'
import Navbar from '../src/components/Navbar' ;
import Footer from '../src/components/Footer' ;
import { Routes, Route, Link, useNavigate, useParams } from "react-router-dom";
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product';
import NotFound from './pages/NotFound'
import Men from './pages/Men' ; 
import Women from './pages/Women'
import Courses from './pages/Courses' ;
import CourseDetails from './pages/CourseDetails' ;

const App = () => {
	const params = useParams();
    const navigate = useNavigate();

  return (
	<>
		<div className="h-screen bg-black text-white">
			<Navbar />
			<div className='flex justify-center gap-10'>
				<button
					className="bg-cyan-600 active:scale-95 px-4 py-2 rounded mt-5  cursor-pointer"
					onClick={()=>{
						navigate('/')
					}}
				>
					Return to Home
				</button>
				<button
					className="bg-cyan-600 active:scale-95 px-4 py-2 rounded mt-5  cursor-pointer"
					onClick={() => {
						navigate(-1);
					}}
				>
					Back
				</button>
				<button
					className="bg-cyan-600 active:scale-95 px-4 py-2 rounded mt-5  cursor-pointer"
					onClick={() => {
						navigate(+1);
					}}
				>
				Next
				</button>
			</div>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/about" element={<About />} />
				<Route path="/courses" element={<Courses />} />
				<Route path="/courses/:id" element={<CourseDetails />} />
				<Route path="/products" element={<Product />}>
					<Route path="men" element={<Men />} />
					<Route path="women" element={<Women />} />
				</Route>
				<Route path="*" element={<NotFound />} />
			</Routes>
			<Footer />
		</div>
	</>
  );
}

export default App