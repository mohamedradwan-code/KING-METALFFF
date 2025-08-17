import Navbar from "./components/Navbar.jsx";
import DoorHero from "./sections/DoorHero.jsx";
import About from "./sections/About.jsx";
import Products from "./sections/Products.jsx";
import Gallery from "./sections/Gallery.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./sections/Footer.jsx";

export default function App(){
  return (
    <div className="bg-black text-white font-display">
      <Navbar/>
      <DoorHero/>
      <About/>
      <Products/>
      <Gallery/>
      <Contact/>
      <Footer/>
    </div>
  )
}
