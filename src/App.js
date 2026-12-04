import React from 'react';
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";

import { Navbar } from './components';
import './App.css';




function App() {
  return(
  <>
    <Navbar />
    <Home />

  </>
);
}

export default App;
