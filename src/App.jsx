import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { getData } from "./services/api";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import Help from "./pages/Help";
import Account from "./pages/Account";
import Download from "./pages/Download";
import "./App.css";

function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getData().then(setData).catch((e) => setError(e.message));
  }, []);

  if (error) return <p style={{ padding: 40 }}>Data load nahi hua: {error}</p>;
  if (!data) return <p style={{ padding: 40 }}>Loading...</p>;
  console.log("FULL DATA:", data);
console.log("HOME DATA:", data.home);

 return (
  
    <div className="website">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home data={data.home} />} />
        <Route path="/features" element={<Features data={data.features} />} />
        <Route path="/pricing" element={<Pricing data={data.pricing} />} />
        <Route path="/help" element={<Help data={data.help} />} />
        <Route path="/account" element={<Account data={data.account} />} />
        <Route path="/download" element={<Download data={data.download} />} />
      </Routes>
      <Footer />
    </div>

);
}

export default App;