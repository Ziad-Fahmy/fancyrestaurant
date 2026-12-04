import React from 'react';
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";

import { Navbar } from './components';
import './App.css';
import { BrowserRouter } from 'react-router-dom/cjs/react-router-dom.min';



function App() {
  return(
  <>
    <Navbar />
    <Home />
    <BrowserRouter>
      <router >
        
          <Route index path="/" element={<Home />} />
          {/* <Route index path="/about" element={<About />} /> */}
          {/* <Route path="/about" element={<Home />} /> */}
          {/* <Route path="/" element={<Home />} /> */}
          {/* <Route path="/men" element={<Home />} /> */}
        
        </router>
    </BrowserRouter>
  </>
);
}

export default App;
