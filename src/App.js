import React from "react";
import { BrowserRouter , Route ,Routes } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About"; 
import Contact from "./Contact";
import Services from "./Services";
import Gallery from "./Gallery"
const App = () => {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navbar />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
      </BrowserRouter>

    </>
  );
};

export default App;
