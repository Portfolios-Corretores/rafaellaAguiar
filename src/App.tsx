import Nav from "./components/Nav";
import AltoPadrao from "./components/sections/AltoPadrao";
import About from "./components/sections/About";
import Footer from "./components/Footer";
import Cta from "./components/sections/Cta";
import Hero from "./components/sections/Hero";
import Litoral from "./components/sections/Litoral";
import Video from "./components/sections/Video";

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <AltoPadrao />
      <Video />
      <Litoral />
      <Cta />
      <Footer />
    </>
  );
}

export default App
