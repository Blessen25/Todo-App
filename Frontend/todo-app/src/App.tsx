import React from "react";
import "./App.css";
import "./typography.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./screens/home";
import Login from "./screens/Login/login";
import My_Login from "./screens/Login/mylogin";


const App = () => {

  return(

    <>
      <Routes>
        <Route path="/login" element={<Login />}/>
        <Route path="/myr_Login" element={<My_Login />}/>
      </Routes>
    </>
  )
}

export default App;