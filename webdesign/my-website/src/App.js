import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Programs from "./pages/Programs";
import "./App.css";
import Contact from "./pages/Contact";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  let PageComponent;

  switch (currentPage) {
    case "home":
      PageComponent = <Home />;
      break;
    case "about":
      PageComponent = <About />;
      break;
     case "Programs":
      PageComponent = <Programs />;
      break;
    
    case "contact":
      PageComponent = <Contact />;
      break;
    default:
      PageComponent = <Home />;
  }

  return (
    <div>
      <Navbar setCurrentPage={setCurrentPage} />
      <div style={{ padding: "1rem", minHeight: "80vh" }}>
        {PageComponent}
      </div>
      <Footer />
    </div>
  );
}
