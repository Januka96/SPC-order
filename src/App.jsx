import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import ViewDrug from "./Pages/ViewDrug";
import Order from "./Pages/Order";
import PrivateRoute from "./Components/PrivateRoute"; // import the new wrapper

import './index.css';
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Tender from "./Pages/Tender";
import TenderProposal from "./Pages/TenderProposal";
import Admin from "./Pages/Admin";
import ManageUsers from "./Pages/ManageUsers";
import EditUser from "./Pages/EditUser";
import ManageTenders from "./Pages/ManageTenders";
import ViewProposal from "./Pages/ViewProposal";

const App = () => {
  return (
    <Router>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Register" element={<Register />} />
          <Route path="/About" element={<About/>}/>
          <Route path="/Contact" element={<Contact/>}/>
          <Route path="/Tender" element={<Tender/>}/>
          <Route path="/Tenderproposal/:id" element={<TenderProposal />} />
          <Route path="/Admin" element={<Admin/>}/>
          <Route path="/ManageUsers" element={<ManageUsers/>}/>
          <Route path="/ManageUsers/Edit/:id" element={<EditUser/>}/>
          <Route path="/ManageTenders" element={<ManageTenders/>}/>
          <Route path="ViewProposal" element={<ViewProposal/>}/>


          {/* Protect ViewDrug route with PrivateRoute */}
          <Route 
            path="/ViewDrug" 
            element={
              <PrivateRoute>
                <ViewDrug />
              </PrivateRoute>
            } 
          />

          <Route path="/Order/:drugID" element={<Order />} />
        </Routes>
      </div>
      <Footer />
      
       </Router>

  
  );
};

export default App;
