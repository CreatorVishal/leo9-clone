import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Showcase from "./components/Showcase";
import CTA from "./components/CTA";

function App(){
  return (
    <div>
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <Showcase />
        <CTA />
      </main>
    </div>
  );
}

export default App;
