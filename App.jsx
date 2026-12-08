
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Notifications from "./pages/Notifications";
import Home from "./pages/Home";
import Buses from "./pages/Buses";
import Booking from "./pages/Booking";
import Tickets from "./pages/Tickets";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

import BottomNav from "./components/BottomNav";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buses" element={<Buses />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/tickets" element={<Tickets />} />    
      <Route path="/profile" element={<Profile />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/settings" element={<Settings />} />
      </Routes>
      
      <BottomNav />
    </BrowserRouter>
  );
}

export default App;
