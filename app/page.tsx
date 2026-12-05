import Navbar from "./components/NavBar";
import Hero from "./components/Hero";
import About from "./components/About";
import Events from "./components/Events";
import Execom from "./components/Execom";
import Reports from "./components/Reports";
import Footer from "./components/Footer";

export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[110] focus:bg-white focus:px-4 focus:py-3 focus:font-semibold"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Events />
        <Execom />
        <Reports />
      </main>
      <Footer />
    </>
  );
}
