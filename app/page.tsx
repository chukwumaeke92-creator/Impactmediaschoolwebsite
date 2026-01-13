import Hero from "./components/Hero";
import About from "./components/About";
import UpcomingEvents from "./components/UpcomingEvents";
import Gallery from "./components/Gallery";
import Partners from "./components/Partners";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <UpcomingEvents />
      <About />
      <Gallery />
      <Partners />
      <Footer />
    </main>
  );
}
