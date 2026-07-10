import { Head } from "@inertiajs/react";
import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import Stats from "../Components/Stats";
import Packages from "../Components/Packages";
import Gallery from "../Components/Gallery";
import About from "../Components/About";
import Contact from "../Components/Contact";
import Footer from "../Components/Footer";

export default function Home({ photos }) {
  return (
    <>
      <Head title="KSA Tour Travel - Umrah" />
      <Navbar />
      <Hero />
      <Stats />
      <Packages />
      <Gallery photos={photos} />
      <About />
      <Contact />
      <Footer />
    </>
  );
}
