import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/pages/Homepage";
import "./App.css";
import Navbar from "./components/navbar";
import MobileBanners from "./components/cards/mobiles";
// import VivoMobiles from "./components/cards/mobiles/vivo"; 
// import MiMobiles from "./components/cards/mobiles/mi";
// import IqooMobiles from "./components/cards/mobiles/iqoo"; 
// import OnePlusMobiles from "./components/cards/mobiles/oneplus";
import CreditScore from "./components/api/creditscore";
import Login from "./components/pages/loginpage";
import Register from "./components/forms/register";  
import PayBills from "./components/cards/bills";    
import About from "./components/pages/aboutpage";
import Contact from "./components/pages/contactpage";
import Feature from "./components/pages/featurepage"

function App() {

  return (
    <Router>
      <Navbar />
      <div className="App">
        <Routes>
          <Route path="/homepage" element={<HomePage />} />
          <Route path="/mobile" element={<MobileBanners />} />
          {/* <Route path="/mobiles/vivo" element={<VivoMobiles />} /> */}
          {/* <Route path="/mobiles/mi" element={<MiMobiles />} /> */}
          {/* <Route path="/mobiles/iqoo" element={<IqooMobiles />} /> */}
          {/* <Route path="/mobiles/oneplus" element={<OnePlusMobiles />} /> */}
          <Route path="/creditscore" element={<CreditScore />} />
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/bills" element={<PayBills />} />
          <Route path="/aboutpage" element={<About />} />
          <Route path="/contactpage" element={<Contact />} />
          <Route path="/featurepage" element={<Feature />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
