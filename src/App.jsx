import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Story from "./components/Story.jsx";
import MenuBook from "./components/MenuBook.jsx";
import Ambience from "./components/Ambience.jsx";
import Gallery from "./components/Gallery.jsx";
import Visit from "./components/Visit.jsx";
import Footer from "./components/Footer.jsx";
import { useReveal } from "./hooks/useSite.js";

export default function App() {
  useReveal();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Story />
        <MenuBook />
        <Ambience />
        <Gallery />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
