import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";

import Footer from "../components/landing/Footer";

const Landing = () => (
  <div className="min-h-screen overflow-x-clip bg-white">
    <Navbar />
    {/* Hero variation A — centered headline + overlapping cards (original) */}
    <Hero />

    <Footer />
  </div>
);

export default Landing;
