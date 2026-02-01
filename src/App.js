import { HashRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <HashRouter>
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Pricing />
      <Footer />
    </HashRouter>
  );
}

export default App;
