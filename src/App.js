import React from "react";
import Navbar from "./Components/Layout/Navbar";
import HeroSection from "./Components/Layout/HeroSection";
import Footer from "./Components/Layout/Footer";
import NestedCheckbox from "./Components/Checkbox/NestedCheckbox";

function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <NestedCheckbox />
      <Footer />
    </div>
  );
}

export default App;
