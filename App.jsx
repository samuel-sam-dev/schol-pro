import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Home from "./component/Home";
import About from "./component/About";
import Courses from "./component/Courses";
import CourseItem from "./component/CourseItem";
import Footer from "./component/Footer";


function App() {
  return (
    <>
    <Router>
      
      <header className="fixed top-0 left-0 right-0 bg-blue-200 text-dark shadow-md z-50">
        <nav className="container mx-auto px-4 py-4 flex justify-center space-x-6 ">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/about" className="hover:underline">About</Link>
          <Link to="/courses" className="hover:underline">Courses</Link>
          <Link to="/courseitem" className="hover:underline">CourseItem</Link>
          <div className="flex">
           <button className="ms-60 text-blue-900">Login</button>
            <button className="ms-3 ">Register</button>
          </div>
        </nav>
      </header>

      
      <main className="container mx-auto px-4 py-6 pt-24">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courseitem" element={<CourseItem />} />
        </Routes>
        
      </main>
    </Router>
    <Footer/>
    </>

  );
}

export default App;
